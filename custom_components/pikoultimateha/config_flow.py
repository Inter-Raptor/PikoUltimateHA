import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import selector as sel
from . import DOMAIN

ACTIONS={
 'hello':'Retour à la maison','clean':'Aspirateur','leak':'Fuite d’eau','fire':'Fumée',
 'air':'Air / CO₂','sneeze':'Pollen','heat':'Chaleur','cold':'Froid','coffee':'Café',
 'power':'Consommation','charge':'Téléphone en charge','clock':'Réveil','music':'Musique',
 'play':'Jeu vidéo','food':'Repas','wash':'Douche','toilet':'Toilettes','mail':'Courrier',
 'done':'Cycle terminé','info':'Message libre'}
MESSAGES=dict(hello='Bonjour !',clean='L’aspirateur est en route',leak='Fuite d’eau détectée',fire='Fumée détectée',
 air='CO₂ · {valeur} ppm',sneeze='Atchoum !',heat='Il fait chaud',cold='Brrr…',coffee='Pause café',
 power='Maison · {valeur} W',charge='Téléphone en charge',clock='Debout !',music='En musique !',play='Une partie ?',
 food='À table !',wash='Sous la douche',toilet='Petite pause…',mail='Du courrier !',done='Cycle terminé',info='{valeur}')

def weather_form(cfg):
    fields={}
    if cfg.get('weather'):
        fields['default']=cfg['weather']
    return vol.Schema({vol.Optional('weather',**fields):sel.EntitySelector(sel.EntitySelectorConfig(domain='weather')),
        vol.Required('heat',default=cfg.get('heat',32)):vol.All(vol.Coerce(int),vol.Range(min=15,max=55))})

class Flow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION=1
    async def async_step_user(self,user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is not None:
            return self.async_create_entry(title='PikoUltimateHA',data={},options=user_input)
        return self.async_show_form(step_id='user',data_schema=weather_form({}))

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return Options()

class Options(config_entries.OptionsFlow):
    async def async_step_init(self,user_input=None):
        self.cfg=dict(self.config_entry.options)
        self.rules=list(self.cfg.get('rules',[]))
        return self.async_show_menu(step_id='init',menu_options=['weather','add']+(['edit','remove'] if self.rules else []))

    def finish(self):
        return self.async_create_entry(title='',data={**self.cfg,'rules':self.rules})

    async def async_step_weather(self,user_input=None):
        if user_input is not None:
            self.cfg.pop('weather',None)
            self.cfg.update(user_input)
            return self.finish()
        return self.async_show_form(step_id='weather',data_schema=weather_form(self.cfg))

    def choose(self,step):
        items={str(i):ACTIONS[r['action']]+' · '+r['message']+' · '+r['sources'][0] for i,r in enumerate(self.rules)}
        return self.async_show_form(step_id=step,data_schema=vol.Schema({vol.Required('index'):vol.In(items)}))

    async def async_step_remove(self,user_input=None):
        if user_input is None:
            return self.choose('remove')
        self.rules.pop(int(user_input['index']))
        return self.finish()

    async def async_step_edit(self,user_input=None):
        if user_input is None:
            return self.choose('edit')
        self.index=int(user_input['index'])
        self.seed=self.rules[self.index]
        return await self.async_step_rule()

    async def async_step_add(self,user_input=None):
        if user_input is None:
            return self.async_show_form(step_id='add',data_schema=vol.Schema({vol.Required('action'):vol.In(ACTIONS)}))
        self.index=len(self.rules)
        a=user_input['action']
        critical=a in ('leak','fire')
        self.seed=dict(action=a,message=MESSAGES[a],priority=5 if critical else 2,hold=critical or a=='clean',
            target={'hello':'home','clean':'cleaning','music':'playing','sneeze':'3','power':'4000','coffee':'800','air':'1200','cold':'18','heat':'26'}.get(a,'on'),
            op='lt' if a=='cold' else 'gt' if a in ('sneeze','air','power','coffee','heat') else 'eq',
            repeat=10 if a=='sneeze' else 0,delay=5 if a=='coffee' else 0)
        return await self.async_step_rule()

    async def async_step_rule(self,user_input=None):
        errors={}
        r=self.seed
        if user_input is not None:
            r={**user_input,'action':r['action']}
            try:
                if r['op']!='eq':
                    if float(r['target'])>r['upper'] and r['op']=='range':
                        errors['upper']='range'
            except ValueError:
                errors['target']='numeric'
            if not errors:
                self.rules[self.index:self.index+1]=[r]
                return self.finish()
        def f(k,d):
            return vol.Required(k,default=r.get(k,d))
        def num(maximum,minimum=0):
            return vol.All(vol.Coerce(int),vol.Range(min=minimum,max=maximum))
        schema=vol.Schema({
            vol.Required('sources',**({'default':r['sources']} if 'sources' in r else {})):vol.All(sel.EntitySelector(sel.EntitySelectorConfig(multiple=True)),vol.Length(min=1)),
            f('all',False):bool,
            f('op','eq'):vol.In({'eq':'État exact','gt':'Supérieur à','lt':'Inférieur à','range':'Entre deux valeurs incluses'}),
            f('target','on'):str,f('upper',0):vol.Coerce(float),
            f('message',''):vol.All(str,vol.Length(min=1,max=120)),
            f('delay',0):num(86400),f('seconds',12):num(3600,1),f('hold',False):bool,
            f('repeat',0):num(1440),f('priority',2):num(5,1)})
        return self.async_show_form(step_id='rule',data_schema=schema,errors=errors,description_placeholders={'action':ACTIONS[r['action']]})
