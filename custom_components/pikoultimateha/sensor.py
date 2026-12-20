import time
from datetime import timedelta

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt

from . import DOMAIN, progression
from .engine import Messages
from .engine import Pet, degrees, normalize, outlook


async def async_setup_entry(hass, entry, async_add_entities):
    store = Store(hass, 1, DOMAIN + "." + entry.entry_id)
    saved = await store.async_load()
    cfg = normalize(dict(entry.options))
    if cfg != {k:v for k,v in entry.options.items() if k!="_history"}:
        hass.config_entries.async_update_entry(entry, options={**cfg,"_history":entry.options.get("_history",[])})
    async_add_entities([Piko(entry, store, cfg, saved)])


class Piko(SensorEntity):
    _attr_name = "Puiko Ultimat"
    _attr_should_poll = False
    _attr_icon = "mdi:paw"

    def __init__(self, entry, store, cfg, saved):
        self._attr_unique_id = entry.entry_id
        self.entry = entry
        self.store = store
        self.messages = Messages()
        self.pet = Pet(cfg, time.time(), saved)
        self.revision = int(time.time() * 1000)
        self.lastsave = time.time()
        self.rows = []
        self.daily = False
        self.busy = False
        self.alive = True
        self.fetched = 0
        self.unlisten = None
        self.weather = None
        self._attr_native_value = "idle"
        self._attr_extra_state_attributes = {}

    async def async_added_to_hass(self):
        self.hass.data[DOMAIN] = self
        self.async_on_remove(
            async_track_time_interval(self.hass, self.refresh, timedelta(seconds=1))
        )
        self.configure(self.pet.cfg)

    @callback
    def configure(self, cfg):
        self.revision += 1
        self.pet.advance(time.time())
        old = {r["id"]: r for r in self.pet.cfg["rules"]}
        memory = self.pet.d["memory"]
        self.pet.d["memory"] = {
            r["id"]: memory[r["id"]]
            for r in cfg["rules"]
            if r["id"] in memory and old.get(r["id"]) == r
        }
        self.cfg = self.pet.cfg = cfg
        self.pet.dirty = True
        if self.unlisten:
            self.unlisten()
        self.ids = {s for r in cfg["rules"] if r["enabled"] for s in r["sources"]}
        self.pet.edges.intersection_update(self.pet.d["memory"])
        self.pet.observed={k:v for k,v in self.pet.observed.items() if k in self.ids}
        if not any(r.get("advanced",{}).get("debug") for r in cfg['rules']):
            self.pet.d.pop('technical',None)
        for r in cfg['rules']:
            a=r.get('advanced',{})
            if not r['enabled']:continue
            if a.get('presence'):self.ids.add(a['presence'])
            if a.get('sun'):self.ids.add('sun.sun')
        if self.weather != cfg["weather"]:
            self.weather = cfg["weather"]
            self.rows = []
            self.fetched = 0
        ids = self.ids | ({self.weather} if self.weather else set())
        self.unlisten = (
            async_track_state_change_event(self.hass, list(ids), self.changed)
            if ids
            else None
        )
        self.update_view()

    async def async_will_remove_from_hass(self):
        self.alive = False
        if self.unlisten:
            self.unlisten()
        self.hass.data.pop(DOMAIN, None)
        await self.store.async_save(self.pet.d)

    @callback
    def changed(self, event):
        self.update_view()

    async def refresh(self, _):
        if not self.alive:
            return
        self.update_view()
        if (
            self.weather
            and not self.busy
            and time.time() - self.fetched > (900 if self.rows else 120)
        ):
            self.entry.async_create_background_task(
                self.hass, self.forecast(), "Puiko forecast"
            )

    async def forecast(self):
        if self.busy or not self.alive:
            return
        self.busy = True
        source = self.weather
        try:
            for kind in ("hourly", "daily"):
                try:
                    if not self.alive or source != self.weather:
                        return
                    result = await self.hass.services.async_call(
                        "weather",
                        "get_forecasts",
                        {"type": kind, "entity_id": source},
                        blocking=True,
                        return_response=True,
                    )
                    if source != self.weather:
                        return
                    rows = (result or {}).get(self.weather, {}).get("forecast") or []
                    preview = outlook(rows, dt.now(), "°C", kind == "daily")
                    if preview["sky"] or preview["high"] is not None:
                        self.rows, self.daily = rows, kind == "daily"
                        break
                except (HomeAssistantError, ValueError, TimeoutError):
                    continue
            else:
                self.rows = []
        finally:
            self.fetched = time.time() if source == self.weather else 0
            self.busy = False
            if self.alive:
                self.update_view()

    @callback
    def update_view(self):
        now = time.time()
        get = self.hass.states.get
        values = {s: x.state if (x := get(s)) else None for s in self.ids}
        units = {
            s: x.attributes.get("unit_of_measurement")
            for s in self.ids
            if (x := get(s))
        }
        meta={s:x.name for s in self.ids if (x:=get(s))}
        for v in set(values.values()):
            if v and len(v)<=120 and v.isascii() and v.replace('_','').isalnum() and (zone:=get('zone.'+v.lower())):
                meta['zone:'+v]=zone.name
        events = self.pet.run(values, units, now,dt.now(),meta)
        notice = self.messages.current(now, bool(events and events[0]["priority"] == 5))
        if notice:
            events.insert(0, notice)
        d = self.pet.d
        if self.pet.dirty or now - self.lastsave >= 300:
            self.store.async_delay_save(lambda: self.pet.d, 2)
            self.lastsave = now
            self.pet.dirty = False
        w = get(self.weather) if self.weather else None
        attrs = w.attributes if w else {}
        unit = attrs.get("temperature_unit", "°C")
        info = outlook(self.rows, dt.now(), unit, self.daily)
        info.update(
            current=w.state if w else None,
            temp=degrees(attrs.get("temperature"), unit),
            limit=self.cfg["heat"],
            events=events[:10],
            journal=d["journal"].copy(),
            forecast_type=("daily" if self.daily else "hourly") if self.rows else None,
            weather_set=bool(self.weather),
            missing=sorted(
                s for s, v in values.items() if v in (None, "unknown", "unavailable")
            )[:12],
            levels={k: round(v) for k, v in d["levels"].items()},
            sleeping=d["until"] > now or self.pet.auto_sleep,
            linked_sleep=self.pet.auto_sleep,
            animal=self.cfg["animal"],
            pet_name=self.cfg["name"],
            show=self.cfg["show"],
            show_shop=self.cfg["show_shop"],
            show_journal=self.cfg["show_journal"],
            autonomous=self.cfg["auto"],
            language=self.cfg["language"],
            wardrobe=progression.state(self.pet,now),
            puiko_version="1.0.0",
        )
        if self.cfg["dashboard"]["layout"]!="off":
            info["dashboard"]=self.cfg["dashboard"]
        if info != self._attr_extra_state_attributes:
            self._attr_extra_state_attributes = info
            self._attr_native_value = events[0]["action"] if events else "idle"
            self.async_write_ha_state()
