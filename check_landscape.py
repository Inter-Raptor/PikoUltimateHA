"""Browser regression test: run with Python Playwright and Chromium.

The card uses a fake Home Assistant object and simulated sensor data.
No real care or device services are called.
"""
import http.server
import os
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page):
    page.evaluate("""async () => {
      await import('./custom_components/pikoultimateha/frontend/pikoultimateha.js')
      document.body.style.margin = '0'
      const entity = 'sensor.puiko_ultimat'
      window.attrs = {
        levels: {food:60,water:80,wash:70,rest:75,play:90},
        animal:'dino',show:true,show_shop:true,show_journal:true,language:'fr',
        pet_name:'Puiko',puiko_version:'test',temp:8.3,cur:'cloudy',
        sky:['cloudy'],high:9,forecast_type:'today',
        wardrobe:{wear:[0,0,0,0,0,0,0,0,0],stage:1,opened:0,pending:1,next:[0,1],plants:[],claimed:[]},
        dashboard:{layout:'right',slots:5,elements:Array.from({length:5},()=>({type:'empty'}))}
      }
      window.calls = []
      window.h = {states:{[entity]:{entity_id:entity,attributes:attrs,state:'ok'}},
        callWS:async x=>{calls.push(x)}}
      window.make = (c,width) => {
        const card = document.createElement('puiko-ultimat-card')
        const container = document.createElement('div')
        container.style.width = width+'px'
        container.append(card);document.body.append(container)
        card.setConfig({entity,...c});card.hass=h
        return card
      }
      window.wide = make({layout:'landscape',height:'180px'},540)
      window.square = make({},540)
    }""")
    page.wait_for_function("!!square.deck")
    sizes = page.evaluate("""() => {
      const dims=e=>{const r=e.getBoundingClientRect();return {w:r.width,h:r.height,x:r.x,y:r.y,b:r.bottom,r:r.right}}
      const article=wide.q('article'),a=dims(article),s=dims(wide.q('iframe'))
      return {article:a,stage:s,meters:[...wide.q('.meters').children].map(dims),
        wideDeck:!!wide.deck,squareDeck:!!square.deck,square:dims(square.q('article'))}
    }""")
    assert sizes["article"]["w"] == 540 and sizes["article"]["h"] == 180, sizes
    assert abs(sizes["stage"]["w"] - (540 * .60 - 9)) < 1, sizes
    assert sizes["stage"]["h"] == 168, sizes
    assert len(sizes["meters"]) == 5 and not sizes["wideDeck"] and sizes["squareDeck"], sizes
    assert abs(sizes["square"]["w"] - sizes["square"]["h"]) < 1, sizes
    assert all(m["w"] >= 90 and m["h"] >= 12 and m["b"] <= sizes["article"]["b"] for m in sizes["meters"]), sizes
    print("540 x 180 px, 5 stacked care targets, square unchanged:", sizes)
    # The scene fills the rectangular iframe; the drawing buffer and CSS
    # canvas have the same aspect ratio, so the animal is not stretched.
    frame = page.locator("puiko-ultimat-card").first.locator("iframe").content_frame
    frame.locator("header canvas").wait_for()
    scene = frame.locator("header").evaluate("""e => {
      const c=e.querySelector('canvas'), a=e.getBoundingClientRect(), r=c.getBoundingClientRect()
      return { w:a.width,h:a.height,visual:r.width/r.height,buffer:c.width/c.height }
    }""")
    assert abs(scene["w"] - sizes["stage"]["w"]) < 2, scene
    assert abs(scene["h"] - sizes["stage"]["h"]) < 2, scene
    assert abs(scene["visual"] - scene["buffer"]) < .03, scene
    page.evaluate("wide.q('[data-key=food]').click()")
    page.wait_for_function("calls.length === 1")
    assert page.evaluate("calls[0]") == {"type": "pikoultimateha/care", "action": "food"}
    # Both more complex native controls open at normal size and close again.
    page.evaluate("wide.q('header button').click()")
    page.wait_for_function("wide.wideOverlay && !wide.q('aside').hidden")
    assert page.evaluate("wide.q('article').getBoundingClientRect().height > 300")
    page.evaluate("wide.q('aside button').click()")
    page.wait_for_function("!wide.wideOverlay && wide.q('article').classList.contains('landscape')")
    page.evaluate("wide.q('.closetBtn').click()")
    page.wait_for_function("wide.wideOverlay && !!wide.q('.closet')")
    assert page.evaluate("wide.q('article').getBoundingClientRect().height > 300")
    page.evaluate("wide.q('.closet button[title=Fermer]').click()")
    page.wait_for_function("!wide.wideOverlay && !wide.q('.closet')")
    page.evaluate("wide.q('.giftBtn').click()")
    page.wait_for_function("wide.wideOverlay && !!wide.q('.closet')")
    page.keyboard.press("Escape")
    page.wait_for_function("!wide.wideOverlay && !wide.q('.closet')")
    print("Care call mocked; original journal, wardrobe and gift UI open and close.")
    for width in (360, 540, 800):
        for height in (150, 180, 240):
            dims = page.evaluate("""([width,height]) => {
                wide.parentElement.style.width=width+'px';
                wide.setConfig({entity:'sensor.puiko_ultimat',layout:'landscape',height});
                const a=wide.q('article').getBoundingClientRect(),s=wide.q('iframe').getBoundingClientRect();
                const buttons=[...wide.q('.meters').children].map(x=>x.getBoundingClientRect());
                return {width:a.width,height:a.height,stage:[s.width,s.height],
                    overflows:buttons.some(b=>b.right>a.right+1||b.bottom>a.bottom+1||b.top<a.top-1)}
            }""", [width, height])
            assert dims["width"] == width and dims["height"] == height and not dims["overflows"], dims
            assert abs(dims["stage"][0] - (width * .60 - 9)) < 1, dims
            assert abs(dims["stage"][1] - (height - 12)) < 1, dims
    page.evaluate("wide.setConfig({entity:'sensor.puiko_ultimat',layout:'landscape',height:'not-css'})")
    assert page.evaluate("wide.q('article').getBoundingClientRect().height") == 180
    page.evaluate("wide.setConfig({entity:'sensor.puiko_ultimat'})")
    page.wait_for_function("!!wide.deck")
    assert page.evaluate("!wide.q('article').classList.contains('landscape')")
    page.evaluate("wide.setConfig({entity:'sensor.puiko_ultimat',layout:'landscape',height:'180px'})")
    assert page.evaluate("!wide.deck && wide.q('article').classList.contains('landscape')")
    assert page.evaluate("attrs.dashboard.layout") == "right"
    print("9 responsive size pairs, invalid height and switching layout passed; shared settings unchanged.")


def main():
    os.chdir(Path(__file__).resolve().parent)
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(
            args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
            executable_path=os.getenv("CHROMIUM"),
        )
        page = browser.new_page(viewport={"width":1000,"height":760})
        page.on("pageerror", lambda e: print("Browser error:", e))
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        check(page)
        browser.close()
        server.shutdown()


if __name__ == "__main__":
    main()
