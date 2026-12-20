"""Optional regression test. Run with Python Playwright and Chromium from project root."""
import http.server
import os
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright
from test_life import Pet, normalize, parse, state


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def setup(page):
    config = normalize({'dashboard': parse(Path('docs/v09/buttons.yaml').read_text(), 'dashboard', False)})
    page.evaluate("""async ([wardrobe,dashboard])=>{
        await import('./custom_components/pikoultimateha/frontend/panel.js')
        document.body.style.margin='0'
        document.body.innerHTML='<puiko-ultimat></puiko-ultimat>'
        window.panel=document.body.firstChild
        window.attrs={levels:{food:60,water:80,wash:70,rest:75,play:90},animal:'dino',
          show:true,wardrobe,language:'fr',pet_name:'Puiko',puiko_version:'test',dashboard}
        window.tiles=dashboard.elements; window.h={user:{is_admin:true},states:{'sensor.puiko_ultimat':{
          entity_id:'sensor.puiko_ultimat',attributes:attrs,state:'ok'}}}
        panel.hass=h
    }""", [state(Pet(config, 0), 0), config['dashboard']])
    page.wait_for_function('!!panel.card.deck')

def check(page):
    setup(page)
    page.evaluate("""async ()=>{
      const ids=tiles[1].tap_action.target.entity_id
      const set=(pos)=>{for(const id of ids)h.states[id]={state:'open',attributes:{current_position:pos}};panel.hass=h}
      window.calls=[];window.setpos=set
      h.callService=(d,n)=>{calls.push(n);if(n==='open_cover')return new Promise(resolve=>window.release=resolve)}
      set(95)
      if(!panel.card.deck.children[1].innerText.includes('Fermer'))throw Error('95%')
      set(20)
      panel.card.deck.children[1].click()
    }""")
    btn=page.locator('.deck button').nth(1)
    btn.hover()
    page.mouse.down()
    assert page.evaluate('calls.join()')=='open_cover,stop_cover'
    page.mouse.up()
    page.evaluate("release()")
    assert page.evaluate('calls.length')==2
    assert btn.inner_text().strip()=='Fermer',btn.inner_text()
    btn.click()
    assert page.evaluate('calls.join()')=='open_cover,stop_cover,close_cover'
    page.evaluate("""()=>{localStorage.clear();setpos(95);for(const k of Object.keys(h.states))if(k.startsWith('cover.'))h.states[k].attributes.current_position=95}""")
    print("Stop during delayed call passed")
    page.evaluate("()=>{localStorage.clear();panel.card.cfg.editor=false}")
    page.reload()
    setup(page)
    
    calls=page.evaluate("""async ()=>{
      const calls=[],ids=tiles[1].tap_action.target.entity_id,v=tiles[4].state_entity
      h.callService=async(d,n,data,t)=>calls.push([d+'.'+n,t.entity_id])
      const set=(state,pos)=>{for(const id of ids)h.states[id]={state,attributes:{current_position:pos}};panel.hass=h}
      const tap=async i=>{panel.card.deck.children[i].click();await Promise.resolve()}
      set('closed',0)
      await tap(1)
      await tap(1)
      set('opening',33)
      await tap(1)
      set('closing',22)
      await tap(1)
      set('open',22)
      await tap(1)
      set('open',100)
      await tap(1)
      set('unavailable',null)
      await tap(1)
      for(const state of ['docked','cleaning','paused','idle','unavailable']){
        h.states[v]={state,attributes:{}};panel.hass=h;await tap(4)
      }
      panel.card.cfg.editor=true
      set('open',100)
      await tap(1)
      return calls
    }""")
    assert [c[0] for c in calls]==['cover.open_cover','cover.stop_cover','cover.close_cover','cover.stop_cover','cover.open_cover','cover.close_cover','vacuum.start','vacuum.return_to_base','vacuum.return_to_base','vacuum.start'],calls
    assert all(len(c[1])==4 for c in calls[:6])
    print("Cover and vacuum commands passed")
    for w,h in [(1920,1080),(1664,1080),(375,812),(900,420)]:
        page.set_viewport_size(dict(width=w,height=h))
        for slots in [4,5,8,10]:
            for mode in ['right','left','off','top','bottom']:
                dims = page.evaluate("""([slots,layout])=>{
                    Object.assign(attrs.dashboard,{slots,layout,elements:tiles.slice(0,slots)})
                    panel.hass=h
                    const box=panel.card.getBoundingClientRect()
                    const pet=panel.card.shadowRoot.querySelector('article').getBoundingClientRect()
                    return [box.width,box.height,box.right,box.bottom,pet.width,pet.height]
                }""", [slots,mode])
                a,b,right,bottom,x,y=dims
                assert min(x,y)>170 and abs(x-y)<2 and right<=w+1 and bottom<=h+1, (w,h,slots,mode,dims)
                assert a>=w-2 or b>=h-58, (slots,mode,dims)


if __name__ == '__main__':
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(args=['--disable-webgl'],executable_path=os.getenv('CHROMIUM'))
        page=browser.new_page()
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        check(page)
        browser.close()
        server.shutdown()
        print('80 panel layouts passed')
