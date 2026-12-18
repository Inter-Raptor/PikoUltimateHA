from datetime import timedelta
import time
from homeassistant.components.sensor import SensorEntity
from homeassistant.helpers.event import async_track_time_interval, async_track_state_change_event
from homeassistant.util import dt
from homeassistant.exceptions import HomeAssistantError
from homeassistant.core import callback
from .engine import Brain, outlook, degrees

async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([Piko(entry)])

class Piko(SensorEntity):
    _attr_name='PikoUltimateHA'
    _attr_should_poll=False
    _attr_icon='mdi:paw'
    def __init__(self,entry):
        self._attr_unique_id=entry.entry_id
        self.cfg={**entry.data,**entry.options}
        self.rules=self.cfg.get('rules',[])
        self.weather=self.cfg.get('weather')
        self.ids={s for r in self.rules for s in r['sources']}
        self.brain=Brain()
        self.rows=[]
        self.daily=False
        self.busy=False
        self.alive=True
        self.fetched=0
        self._attr_native_value='idle'

    async def async_added_to_hass(self):
        ids=self.ids|({self.weather} if self.weather else set())
        if ids:
            self.async_on_remove(async_track_state_change_event(self.hass,list(ids),self.changed))
        self.async_on_remove(async_track_time_interval(self.hass,self.refresh,timedelta(seconds=5)))
        self.update_view()
        if self.weather:
            self.hass.async_create_task(self.forecast())

    async def async_will_remove_from_hass(self):
        self.alive=False

    @callback
    def changed(self,event):
        self.update_view()

    async def refresh(self,_):
        self.update_view()
        if self.weather and time.time()-self.fetched>(900 if self.rows else 120):
            await self.forecast()

    async def forecast(self):
        if self.busy or not self.alive:
            return
        self.busy=True
        try:
            for kind in ('hourly','daily'):
                try:
                    result=await self.hass.services.async_call('weather','get_forecasts',
                        {'type':kind,'entity_id':self.weather},blocking=True,return_response=True)
                    rows=(result or {}).get(self.weather,{}).get('forecast') or []
                    preview=outlook(rows,dt.now(),'°C',kind=='daily')
                    if preview['sky'] or preview['high'] is not None:
                        self.rows,self.daily=rows,kind=='daily'
                        break
                except (HomeAssistantError,ValueError,TimeoutError):
                    continue
            else:
                self.rows=[]
        finally:
            self.fetched=time.time()
            self.busy=False
            if self.alive:
                self.update_view()

    @callback
    def update_view(self):
        get=self.hass.states.get
        values={s:x.state if (x:=get(s)) else None for s in self.ids}
        events=self.brain.run(self.rules,values,time.time())
        w=get(self.weather) if self.weather else None
        attrs=w.attributes if w else {}
        unit=attrs.get('temperature_unit','°C')
        info=outlook(self.rows,dt.now(),unit,self.daily)
        info.update(current=w.state if w else None,temp=degrees(attrs.get('temperature'),unit),
          limit=self.cfg.get('heat',32),events=events,journal=self.brain.log.copy(),
          forecast_type=('daily' if self.daily else 'hourly') if self.rows else None,
          weather_set=bool(self.weather),missing=[s for s,v in values.items() if v in (None,'unknown','unavailable')])
        if info!=self._attr_extra_state_attributes:
            self._attr_extra_state_attributes=info
            self._attr_native_value=events[0]['action'] if events else 'idle'
            self.async_write_ha_state()
