import time
from pathlib import Path

import voluptuous as vol
from homeassistant.components import frontend, panel_custom
from homeassistant.components import websocket_api as ws
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError, Unauthorized

from . import yaml_io, progression
from .dashboard import services
from .engine import NEEDS, normalize

DOMAIN = "pikoultimateha"
BASE = "/puiko-ultimat-assets"
PANELS = [
    ("puiko-ultimat", "Puiko Ultimat", "mdi:paw", False),
    ("puiko-reglages", "Puiko · Réglages", "mdi:tune", True),
]


@ws.websocket_command(
    {
        vol.Required("type"): "pikoultimateha/config",
        vol.Optional("settings"): dict,
        vol.Optional("revision"): int,
    }
)
@ws.require_admin
@callback
def settings(hass, conn, msg):
    pet = hass.data.get(DOMAIN)
    if not pet:
        conn.send_error(
            msg["id"], "offline", "Puiko démarre. Réessaie dans un instant."
        )
        return
    if "settings" in msg:
        if msg.get("revision") != pet.revision:
            conn.send_error(
                msg["id"], "conflict", "Réglages modifiés ailleurs. Recharge la page."
            )
            return
        try:
            cfg = normalize(msg["settings"])
            for name in set(services(cfg['dashboard']))-set(services(pet.cfg['dashboard'])):
                if not hass.services.has_service(*name.split(".")):
                    raise ValueError("Action inconnue — "+name)
        except (ValueError, TypeError, KeyError, AttributeError, OverflowError) as err:
            conn.send_error(msg["id"], "invalid", str(err))
            return
        if cfg != pet.cfg:
            history = [{"at":time.time(),"settings":pet.cfg}, *pet.entry.options.get("_history",[])][:10]
            hass.config_entries.async_update_entry(pet.entry, options={**cfg,"_history":history})
            pet.configure(cfg)
    conn.send_result(
        msg["id"],
        {"history":[x["at"] for x in pet.entry.options.get("_history",[])],"settings": pet.cfg, "revision": pet.revision, "entity": pet.entity_id},
    )


@ws.websocket_command(
    {vol.Required("type"): "pikoultimateha/care", vol.Required("action"): vol.In(NEEDS)}
)
@callback
def care(hass, conn, msg):
    pet = hass.data.get(DOMAIN)
    if not pet or not conn.user.permissions.check_entity(pet.entity_id, "control"):
        conn.send_error(msg["id"], "not_allowed", "Soin indisponible ou non autorisé.")
        return
    now = time.time()
    try:
        pet.pet.care(msg["action"], now)
    except ValueError as err:
        conn.send_error(msg["id"], "sleep", str(err))
        return
    pet.update_view()
    conn.send_result(msg["id"])


@ws.websocket_command({
    vol.Required("type"): "pikoultimateha/yaml",
    vol.Required("scope"): vol.In(["full","animal","dashboard","element","rule","alerts","reactions"]),
    vol.Optional("index",default=0): vol.All(int,vol.Range(min=0,max=100)),
    vol.Optional("history"): vol.All(int,vol.Range(min=0,max=9)),
    vol.Optional("alert",default=False): bool,
    vol.Optional("text"): str,
    vol.Optional("settings"): dict,
})
@ws.require_admin
@ws.async_response
async def yaml_command(hass,conn,msg):
    pet=hass.data.get(DOMAIN)
    if not pet:
        conn.send_error(msg["id"],"offline","Puiko indisponible")
        return
    try:
        if "text" in msg:
            data=await hass.async_add_executor_job(yaml_io.parse,msg["text"],msg["scope"],msg["alert"])
        else:
            cfg=msg.get("settings",pet.cfg)
            if "history" in msg:
                cfg=pet.entry.options["_history"][msg["history"]]["settings"]
            data=await hass.async_add_executor_job(yaml_io.dump,cfg,msg["scope"],msg["index"])
        conn.send_result(msg["id"],data)
    except (ValueError,TypeError,KeyError,AttributeError,IndexError,OverflowError,RecursionError) as err:
        conn.send_error(msg["id"],"invalid",str(err)[:300])


@ws.websocket_command({
    vol.Required("type"):"pikoultimateha/wardrobe",
    vol.Required("op"):vol.In(["wear","store","put"]),
    vol.Required("slot"):vol.All(int,vol.Range(min=0,max=8)),
    vol.Required("item"):vol.All(int,vol.Range(min=0,max=50)),
    vol.Required("opened"):vol.All(int,vol.Range(min=0,max=308)),
})
@callback
def wardrobe(hass,conn,msg):
    pet=hass.data.get(DOMAIN)
    if not pet or not conn.user.permissions.check_entity(pet.entity_id,"control"):
        conn.send_error(msg["id"],"not_allowed","Action non autorisée")
        return
    try:
        progression.change(pet.pet,time.time(),msg["slot"],msg["item"],msg["opened"],msg["op"])
    except ValueError as exc:
        conn.send_error(msg["id"],"invalid",str(exc))
        return
    pet.update_view()
    conn.send_result(msg["id"],progression.state(pet.pet,time.time()))

@ws.websocket_command({vol.Required("type"):"pikoultimateha/notice",
    vol.Required("rule"):str,vol.Required("at"):vol.Coerce(float),vol.Required("pause"):bool})
@callback
def notice(hass,conn,msg):
    entity=hass.data.get(DOMAIN)
    if not entity or not conn.user.permissions.check_entity(entity.entity_id,"control") or not entity.pet.dismiss(msg["rule"],msg["at"],time.time(),msg["pause"]):
        conn.send_error(msg["id"],"invalid","Alerte indisponible")
        return
    entity.update_view()
    conn.send_result(msg["id"])

@ws.websocket_command({vol.Required("type"):"pikoultimateha/status"})
@ws.require_admin
@callback
def status(hass,conn,msg):
    entity=hass.data.get(DOMAIN)
    if not entity:
        conn.send_error(msg["id"],"offline","Puiko")
        return
    p=entity.pet
    conn.send_result(msg['id'],dict(wait=p.waiting,last={k:m.get('fired') for k,m in p.d['memory'].items()},logs=p.d.get('technical',[]),now=time.time()))

async def async_setup(hass, config):
    await hass.http.async_register_static_paths(
        [StaticPathConfig(BASE, str(Path(__file__).parent / "frontend"), False)]
    )
    async def message(call):
        pet = hass.data.get(DOMAIN)
        if pet is None:
            raise HomeAssistantError("Puiko est indisponible.")
        if uid := call.context.user_id:
            user = await hass.auth.async_get_user(uid)
            if not user or not user.permissions.check_entity(pet.entity_id, "control"):
                raise Unauthorized()
        now = time.time()
        try:
            pet.messages.add(call.data["message"], call.data["icon"],
                             call.data.get("duration", pet.cfg["message_seconds"]), now)
        except ValueError as exc:
            raise HomeAssistantError(str(exc)) from exc
        pet.update_view()

    hass.services.async_register(DOMAIN, "message", message, schema=vol.Schema({
        vol.Required("message"): vol.All(str, vol.Strip, vol.Length(min=1, max=160)),
        vol.Optional("duration"): vol.All(vol.Coerce(int), vol.Range(min=1, max=3600)),
        vol.Optional("icon", default="💬"): vol.All(str, vol.Length(max=16)),
    }))
    ws.async_register_command(hass, yaml_command)
    ws.async_register_command(hass, settings)
    ws.async_register_command(hass, notice)
    ws.async_register_command(hass, status)
    ws.async_register_command(hass, care)
    ws.async_register_command(hass, wardrobe)
    return True


async def async_setup_entry(hass, entry):
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor"])
    for path, title, icon, admin in PANELS:
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path=path,
            webcomponent_name=path,
            sidebar_title=title,
            sidebar_icon=icon,
            module_url=BASE + "/panel.js?v=097",
            require_admin=admin,
            trust_external=True,
            embed_iframe=False,
        )
    return True


async def async_unload_entry(hass, entry):
    if not await hass.config_entries.async_unload_platforms(entry, ["sensor"]):
        return False
    for path, *_ in PANELS:
        frontend.async_remove_panel(hass, path)
    return True


async def async_remove_entry(hass, entry):
    from homeassistant.helpers.storage import Store

    await Store(hass, 1, DOMAIN + "." + entry.entry_id).async_remove()
