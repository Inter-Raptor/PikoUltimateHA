import {names,starter,gifts,art} from './catalog.js?v=101'
// The first five slots reuse items 1–20 for palette variants 21–40.
const captions={"fr": [["Retirer", "Casquette", "Haut-de-forme", "Canotier", "Bonnet", "Couronne", "Mage", "Viking", "Sombrero", "Béret", "Diadème", "Astronaute", "Toque", "Cornes", "Lapin", "Fête", "Chantier", "Auréole", "Antenne", "Fez", "Champignon", "Cerise", "Soufflé", "Peintre", "Volcan", "Château", "Fleurs", "Robot", "Pastèque", "Saturne", "Poulpe"], ["Retirer", "Rondes", "Solaires", "Plongée", "Monture", "Monocle", "3D", "Visière", "Étoiles", "Carrées", "Cache-œil", "Pilote", "Hexagones", "Cœurs", "Loupe", "Connecté", "Héros", "Fleurs", "Ski", "Nuit", "Papillon"], ["Retirer", "Sac", "Fée", "Réacteur", "Carapace", "Carquois", "Ange", "Plongée", "Cartable", "Surf", "Bouclier", "Trésor", "Pousse", "Chauve-souris", "Drapeau", "Rouleau", "Fusée", "Aileron", "Guitare", "Cadeau", "Arc-en-ciel"], ["Retirer", "Nœud", "Écharpe", "Médaillon", "Collier", "Cravate", "Clochette", "Fleurs", "Chaîne", "Noël", "Lune", "Cristal", "Pics", "Rubans", "Feuilles", "Foulard", "Rosace", "Cœur", "Casque", "Dent", "Étoile"], ["Solo", "Grenouille", "Papillon", "Poussin", "Tortue", "Abeille", "Chat", "Lapin", "Hérisson", "Pieuvre", "Poisson", "Renard", "Chouette", "Chenille", "Souris", "Panda", "Coccinelle", "Chien", "Pingouin", "Méduse", "Dragon"], ["Retirer", "Marinière", "Abeille", "Astronaute", "Pirate", "Explorateur", "Coccinelle", "Chevalier", "Roi", "Pompier", "Kimono", "Course", "Smoking", "Jardinier", "Pull", "Pilote", "Poncho", "Médecin", "Néon", "Pâtissier", "Écuyer"], ["Retirer", "Tournesol", "Azalée", "Cactus", "Agave", "Prunier", "Gerbera", "Jasmin", "Cactus", "Aloé", "Cerisier", "Souci", "Hibiscus", "Cactus", "Échevéria", "Pommier", "Zinnia", "Camomille", "Cactus", "Agave", "Oranger"], ["Nature", "Plage", "Lucioles", "Grotte", "Lagune", "Dunes", "Canyon", "Prairie", "Cristal", "Givre", "Volcan", "Jardin", "Étoiles", "Baie", "Lavande", "Désert", "Thé", "Aurore", "Cerisiers", "Minuit", "Récif", "Bambous", "Braises", "Marais", "Cimes"], ["Libre", "Foot", "Tambour", "Cible", "Boomerang", "Ours", "Basket", "Piano", "Arc", "Disque", "Poupée", "Volley", "Guitare", "Bowling", "Cerf-volant", "Robot", "Rugby", "Trompette", "Fusée", "OVNI", "Puzzle", "Train", "Manège", "Tennis", "Yo-yo", "Voilier", "Avion", "Patins", "Canard", "Dé", "Pistolet", "Tracteur", "Hélico", "Moto", "Bulle", "Crayon", "Baseball", "Badminton", "Skate", "Brique", "Baguette"]], "en": [["Remove", "Cap", "Top hat", "Boater", "Beanie", "Crown", "Wizard", "Viking", "Sombrero", "Beret", "Tiara", "Space", "Chef", "Horns", "Bunny", "Party", "Hard hat", "Halo", "Antenna", "Fez", "Mushroom", "Cherry", "Soufflé", "Painter", "Volcano", "Castle", "Daisies", "Robot", "Melon", "Saturn", "Octopus"], ["Remove", "Round", "Shades", "Diving", "Frames", "Monocle", "3D", "Visor", "Stars", "Square", "Eye patch", "Pilot", "Hexagons", "Hearts", "Magnifier", "Digital", "Hero", "Flowers", "Ski", "Night", "Butterfly"], ["Remove", "Backpack", "Fairy", "Jetpack", "Shell", "Quiver", "Angel", "Scuba", "Schoolbag", "Surfboard", "Shield", "Treasure", "Sprout", "Bat", "Flag", "Scroll", "Rocket", "Fin", "Guitar", "Gift", "Rainbow"], ["Remove", "Bow tie", "Scarf", "Medal", "Necklace", "Tie", "Bell", "Flowers", "Chain", "Christmas", "Moon", "Crystal", "Spikes", "Ribbons", "Leaves", "Bandana", "Rosette", "Heart", "Headset", "Tooth", "Star"], ["Solo", "Frog", "Butterfly", "Chick", "Turtle", "Bee", "Cat", "Rabbit", "Hedgehog", "Octopus", "Fish", "Fox", "Owl", "Caterpillar", "Mouse", "Panda", "Ladybird", "Dog", "Penguin", "Jellyfish", "Dragon"], ["Remove", "Sailor", "Bee", "Astronaut", "Pirate", "Explorer", "Ladybird", "Knight", "King", "Firefighter", "Kimono", "Racer", "Tuxedo", "Gardener", "Sweater", "Pilot", "Poncho", "Doctor", "Neon", "Baker", "Squire"], ["Remove", "Sunflower", "Azalea", "Cactus", "Agave", "Plum", "Gerbera", "Jasmine", "Cactus", "Aloe", "Cherry", "Marigold", "Hibiscus", "Cactus", "Echeveria", "Apple", "Zinnia", "Chamomile", "Cactus", "Agave", "Orange"], ["Nature", "Beach", "Fireflies", "Cave", "Lagoon", "Dunes", "Canyon", "Meadow", "Crystal", "Frost", "Volcano", "Garden", "Stars", "Bay", "Lavender", "Desert", "Tea", "Aurora", "Cherries", "Midnight", "Reef", "Bamboo", "Embers", "Marsh", "Peaks"], ["Free", "Football", "Drum", "Target", "Boomerang", "Bear", "Basketball", "Piano", "Bow", "Disc", "Doll", "Volleyball", "Guitar", "Bowling", "Kite", "Robot", "Rugby", "Trumpet", "Rocket", "UFO", "Puzzle", "Train", "Carousel", "Tennis", "Yo-yo", "Sailboat", "Plane", "Skates", "Duck", "Die", "Water gun", "Tractor", "Helicopter", "Bike", "Bubble", "Pencil", "Baseball", "Badminton", "Skateboard", "Brick", "Wand"]], "es": [["Quitar", "Gorra", "Chistera", "Canotier", "Gorro", "Corona", "Mago", "Vikingo", "Sombrero", "Boina", "Tiara", "Espacial", "Chef", "Cuernos", "Conejo", "Fiesta", "Casco", "Halo", "Antena", "Fez", "Hongo", "Cereza", "Suflé", "Pintor", "Volcán", "Castillo", "Flores", "Robot", "Sandía", "Saturno", "Pulpo"], ["Quitar", "Redondas", "Sol", "Buceo", "Montura", "Monóculo", "3D", "Visera", "Estrellas", "Cuadradas", "Parche", "Piloto", "Hexágonos", "Corazones", "Lupa", "Digital", "Héroe", "Flores", "Esquí", "Noche", "Mariposa"], ["Quitar", "Mochila", "Hada", "Propulsor", "Caparazón", "Carcaj", "Ángel", "Buceo", "Cartera", "Surf", "Escudo", "Tesoro", "Brote", "Murciélago", "Bandera", "Rollo", "Cohete", "Aleta", "Guitarra", "Regalo", "Arcoíris"], ["Quitar", "Pajarita", "Bufanda", "Medalla", "Collar", "Corbata", "Campana", "Flores", "Cadena", "Navidad", "Luna", "Cristal", "Púas", "Cintas", "Hojas", "Pañuelo", "Roseta", "Corazón", "Cascos", "Diente", "Estrella"], ["Solo", "Rana", "Mariposa", "Pollito", "Tortuga", "Abeja", "Gato", "Conejo", "Erizo", "Pulpo", "Pez", "Zorro", "Búho", "Oruga", "Ratón", "Panda", "Mariquita", "Perro", "Pingüino", "Medusa", "Dragón"], ["Quitar", "Marinero", "Abeja", "Astronauta", "Pirata", "Explorador", "Mariquita", "Caballero", "Rey", "Bombero", "Kimono", "Carrera", "Esmoquin", "Jardinero", "Jersey", "Piloto", "Poncho", "Médico", "Neón", "Pastelero", "Escudero"], ["Quitar", "Girasol", "Azalea", "Cactus", "Agave", "Ciruelo", "Gerbera", "Jazmín", "Cactus", "Aloe", "Cerezo", "Caléndula", "Hibisco", "Cactus", "Echeveria", "Manzano", "Zinnia", "Manzanilla", "Cactus", "Agave", "Naranjo"], ["Natural", "Playa", "Luciérnagas", "Cueva", "Laguna", "Dunas", "Cañón", "Prado", "Cristal", "Escarcha", "Volcán", "Jardín", "Estrellas", "Bahía", "Lavanda", "Desierto", "Té", "Aurora", "Cerezos", "Medianoche", "Arrecife", "Bambú", "Brasas", "Pantano", "Cimas"], ["Libre", "Fútbol", "Tambor", "Diana", "Bumerán", "Oso", "Baloncesto", "Piano", "Arco", "Disco", "Muñeca", "Vóley", "Guitarra", "Bolos", "Cometa", "Robot", "Rugby", "Trompeta", "Cohete", "OVNI", "Puzle", "Tren", "Carrusel", "Tenis", "Yo-yo", "Velero", "Avión", "Patines", "Pato", "Dado", "Pistola", "Tractor", "Helicóptero", "Moto", "Burbuja", "Lápiz", "Béisbol", "Bádminton", "Patín", "Bloque", "Varita"]], "de": [["Ablegen", "Kappe", "Zylinder", "Strohhut", "Mütze", "Krone", "Zauberer", "Wikinger", "Sombrero", "Baskenmütze", "Diadem", "Raumhelm", "Kochhut", "Hörner", "Hase", "Party", "Bauhelm", "Heiligenschein", "Antenne", "Fes", "Pilz", "Kirsche", "Soufflé", "Maler", "Vulkan", "Burg", "Blumen", "Roboter", "Melone", "Saturn", "Krake"], ["Ablegen", "Rund", "Sonne", "Tauchen", "Brille", "Monokel", "3D", "Visier", "Sterne", "Eckig", "Augenklappe", "Pilot", "Sechseck", "Herzen", "Lupe", "Digital", "Held", "Blumen", "Ski", "Nacht", "Falter"], ["Ablegen", "Rucksack", "Fee", "Jetpack", "Panzer", "Köcher", "Engel", "Tauchen", "Ranzen", "Surfbrett", "Schild", "Schatz", "Spross", "Fledermaus", "Fahne", "Rolle", "Rakete", "Flosse", "Gitarre", "Geschenk", "Regenbogen"], ["Ablegen", "Fliege", "Schal", "Medaille", "Kette", "Krawatte", "Glocke", "Blumen", "Kette", "Weihnacht", "Mond", "Kristall", "Nieten", "Bänder", "Blätter", "Tuch", "Rosette", "Herz", "Kopfhörer", "Zahn", "Stern"], ["Allein", "Frosch", "Falter", "Küken", "Schildkröte", "Biene", "Katze", "Hase", "Igel", "Krake", "Fisch", "Fuchs", "Eule", "Raupe", "Maus", "Panda", "Marienkäfer", "Hund", "Pinguin", "Qualle", "Drache"], ["Ablegen", "Matrose", "Biene", "Astronaut", "Pirat", "Entdecker", "Marienkäfer", "Ritter", "König", "Feuerwehr", "Kimono", "Rennfahrer", "Smoking", "Gärtner", "Pullover", "Pilot", "Poncho", "Arzt", "Neon", "Bäcker", "Knappe"], ["Ablegen", "Sonnenblume", "Azalee", "Kaktus", "Agave", "Pflaume", "Gerbera", "Jasmin", "Kaktus", "Aloe", "Kirsche", "Ringelblume", "Hibiskus", "Kaktus", "Echeverie", "Apfel", "Zinnie", "Kamille", "Kaktus", "Agave", "Orange"], ["Natur", "Strand", "Leuchten", "Höhle", "Lagune", "Dünen", "Canyon", "Wiese", "Kristall", "Frost", "Vulkan", "Garten", "Sterne", "Bucht", "Lavendel", "Wüste", "Tee", "Polarlicht", "Kirschen", "Mitternacht", "Riff", "Bambus", "Glut", "Moor", "Gipfel"], ["Frei", "Fußball", "Trommel", "Ziel", "Bumerang", "Bär", "Basketball", "Klavier", "Bogen", "Frisbee", "Puppe", "Volleyball", "Gitarre", "Bowling", "Drachen", "Roboter", "Rugby", "Trompete", "Rakete", "UFO", "Puzzle", "Zug", "Karussell", "Tennis", "Jo-Jo", "Segelboot", "Flugzeug", "Rollschuh", "Ente", "Würfel", "Wasserpistole", "Traktor", "Helikopter", "Motorrad", "Blase", "Stift", "Baseball", "Badminton", "Skateboard", "Stein", "Zauberstab"]]}
function caption(lang,slot,item){
  const n=slot<5&&item>20?item-20:item
  return (captions[lang]||captions.fr)[slot][n]
}
export function closet(card){
 const host=card.q('article'), layer=document.createElement('div')
 layer.className='closet'
 const css=document.createElement('style')
 css.textContent=`
 .fitting:not(.landscape)>header,.fitting:not(.landscape)>footer,.fitting>.fx,.fitting>.veil,.fitting>b,.fitting>output:not(.danger),.fitting>.meters{visibility:hidden}
 .fitting>output.danger{z-index:9;pointer-events:none}
 .zoomFit:not(.landscape)>iframe{transform:scale(1.38);transform-origin:50% 56%}
 .closet.tryOn{background:none;inset:0;padding:4cqw}
 .tryOn .row{padding:1cqw;background:#102f34ec;border-radius:4cqw}
 .tryOn .focus{font-size:4cqw}
 .tryOn .row:last-child button{flex:1}
 .closet{position:absolute;inset:1.6%;background:#102f34f7;border-radius:4cqw;padding:3cqw;z-index:7;color:#fff9dd;display:flex;flex-direction:column;gap:2cqw;box-sizing:border-box;font:650 4cqw system-ui}
 .closet button{display:flex;align-items:center;justify-content:center;flex-direction:column;font:inherit;min-width:0;min-height:0;overflow:hidden;padding:1cqw;background:#245659;border-radius:3cqw;line-height:1.15}
 .closet button:focus-visible{outline:2px solid white}.closet button:hover,.closet button.chosen{background:#ffdf75;color:#132f35}
 .closet .grid{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:1cqw;min-height:0}
 .closet .cats{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);font-size:3.3cqw;gap:2cqw}
 .closet .row{display:flex;align-items:center;justify-content:space-between;gap:1cqw;min-height:10cqw}
 .closet .row button{padding:2cqw 3cqw;min-width:10cqw}
 .closet img{object-fit:contain;max-height:100%;max-width:100%}
 .closet .reveal{display:grid;place-items:center;flex:1;min-height:0;text-align:center;font-size:5cqw}
 .closet .reveal img{width:37cqw}
 .closet .reveal i{font:normal 22cqw system-ui}
 .closet .cats i{font:normal 9cqw system-ui}
 .closet .grid button{font-size:7cqw;padding:.5cqw;gap:.35cqw}
 .closet .grid img,.closet .grid i{flex:1;min-height:0;width:100%;height:0;display:grid;place-items:center;font-style:normal}
 .closet .grid span{font:650 3cqw/1.1 system-ui;white-space:nowrap;display:block}
 .landscape .closet,.landscape .closet.tryOn{inset:calc(var(--edge) + var(--info-h) + 4px) var(--edge) var(--edge) var(--panel-left);padding:5px;background:#102f34;border-radius:6px;gap:5px;overflow:auto;container-type:inline-size;font-size:clamp(11px,2.4cqw,16px)}
 .landscape .closet .row{min-height:32px;flex-shrink:0;gap:4px}
 .landscape .closet .row button{min-width:26px;padding:5px;font-size:clamp(10px,4.7cqw,14px);border-radius:5px}
 .landscape .closet .grid{min-height:100px;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:4px}
 .landscape .closet .cats{min-height:100px;grid-template-rows:repeat(3,minmax(0,1fr));gap:4px;font-size:clamp(10px,4.7cqw,14px)}
 .landscape .closet .cats i{font-size:clamp(16px,10cqw,27px)}
 .landscape .closet .grid button{font-size:clamp(16px,10cqw,28px);padding:2px;border-radius:5px}
 .landscape .closet .grid span{font-size:clamp(9px,4.4cqw,12px)!important;width:100%;overflow:hidden;text-overflow:ellipsis}
 .landscape .closet .focus{font-size:clamp(10px,4.7cqw,14px)}
 .landscape .closet .reveal{min-height:0}
 .landscape .closet .reveal i{font-size:clamp(32px,22cqw,80px)}
 .landscape .closet .reveal img{max-height:100%}
 .landscape .closet button{touch-action:manipulation}
 .closet .focus{flex:1;text-align:center;font-size:3.2cqw;overflow-wrap:anywhere}
 `
 card.shadowRoot.append(css)
 const cats=['Tête','Yeux','Dos','Cou','Compagnons','Tenues','Plantes','Lieux','Jouets'],icons=['🧢','👓','🎒','🧣','🐸','👕','🌻','🏝️','⚽']
 let section=-1,page=0,busy=false,opened=false,focus=null,idle=null
 const idleMs=120000
 function touch(){clearTimeout(idle);if(layer.isConnected)idle=setTimeout(()=>{if(busy)touch();else close()},idleMs)}
 for(const event of ['pointerdown','keydown','wheel','scroll'])layer.addEventListener(event,touch,{passive:true})
 const node=(p,tag,cl='',text='')=>{let e=document.createElement(tag);e.className=cl;e.textContent=text;p.append(e);return e}
 const btn=(p,label,fn)=>{const b=node(p,'button','',label);b.onclick=()=>{if(!busy)fn()};return b}
 function preview(slot,item){
   card.fitting=slot==null?null:{slot,item}
   host.classList.toggle('fitting',!!card.fitting)
   host.classList.toggle('zoomFit',[0,1,2,3,5].includes(slot))
   layer.classList.toggle('tryOn',!!card.fitting)
   card.send()
 }
 const close=()=>{clearTimeout(idle);idle=null;layer.remove();host.classList.remove('shopOpen');preview();section=-1;opened=false;focus=null;card.q('.closetBtn').focus()}
 layer.onkeydown=e=>{if(e.key==='Escape')close()}
 function draw(){
  const v=card.wardrobe,T=card.tr
  if(!v)return close()
  if(section===9&&!v.next||section!==9&&!card.showShop)return close()
  const trial=section===9?opened:focus!=null
  if(!trial&&card.fitting)preview()
  layer.replaceChildren()
  const top=node(layer,'div','row')
  if(section!==-1&&card.showShop)btn(top,'‹',()=>{if(focus!=null)focus=null;else section=-1;opened=false;draw()}).title=T('Retour')
  const title=node(top,'div','focus',T(section===-1?'Garde-robe':section===9?'Cadeaux':cats[section]))
  const back=btn(top,card.landscape?'← '+T('Retour'):'×',close);back.title=T('Fermer');back.setAttribute('aria-label',T('Fermer'))
  const pic=(p,s,i)=>{
    if(!i)node(p,'i','','⊘')
    else if(s>=7||s===0&&i>40)node(p,'i','',art[s][i])
    else {const img=node(p,'img');const alt=s<5&&i>20;img.src=art[s][alt?i-20:i];if(alt)img.style.filter='sepia(.4) saturate(1.7) hue-rotate('+[300,130,220,175][(s+i)%4]+'deg)';img.alt=T(names[s][i])}
  }
  async function send(op,slot,item){
    if(busy)return
    busy=true
    try{
     const updated=await card.h.callWS({type:'pikoultimateha/wardrobe',op,slot,item,opened:v.opened})
     card.wardrobe=updated;card.send();card.updateCloset?.()
     opened=false
     if(layer.isConnected){if(op==='store'&&updated.pending){section=9;draw();touch()}
     else close()}
    }catch{node(layer,'div','focus',T('Action impossible, réessaie.'))}
    finally{busy=false}
  }
  if(section===-1){
    const c=node(layer,'div','cats')
    cats.forEach((key,s)=>{
      const b=btn(c,'',()=>{section=s;page=0;focus=null;draw()})
      node(b,'i','',icons[s]);node(b,'span','',T(key))
    })
    if(v.pending)btn(layer,'🎁 '+T('Cadeaux')+' · '+v.pending,()=>{section=9;opened=false;draw()}).style.minHeight='11cqw'
  }else if(section===9){
    if(!v.next){section=-1;return draw()}
    const [s,i]=v.next,area=node(layer,'div','reveal')
    if(!opened){
      node(area,'i','','🎁');btn(area,T('Ouvrir')+' · '+v.pending,()=>{opened=true;draw()}).className='chosen'
    }else{
      preview(s,i);title.textContent=T(cats[s])+' · '+T(names[s][i])
      const row=node(layer,'div','row')
      btn(row,T('Ranger'),()=>send('store',s,i))
      btn(row,T('Équiper'),()=>send('put',s,i)).className='chosen'
    }
  }else if(focus!=null){
    const s=section,i=focus
    preview(s,i)
    title.textContent=T(names[s][i])+(s===6&&i?' · '+v.plants[i-1]+'/30':'')
    node(layer,'div','reveal')
    const row=node(layer,'div','row')
    btn(row,T('Retour'),()=>{focus=null;draw()})
    btn(row,T(i?'Équiper':'Retirer'),()=>send('wear',s,i)).className='chosen'
  }else{
    const perPage=card.landscape?9:16,s=section,ids=[0,...starter.concat(v.unlock_all?gifts:(v.claimed??gifts.slice(0,v.opened))).filter(x=>x[0]===s).map(x=>x[1])].sort((a,b)=>a-b),grid=node(layer,'div','grid')
    const measure=document.createElement('canvas').getContext('2d')
    measure.font='650 100px system-ui'
    ids.slice(page*perPage,page*perPage+perPage).forEach(i=>{
      const b=btn(grid,'',()=>{focus=i;draw()})
      b.title=T(names[s][i]);b.setAttribute('aria-label',b.title);pic(b,s,i)
      const label=node(b,'span','',caption(card.trLang,s,i))
      label.style.fontSize=Math.min(3.1,2000/measure.measureText(label.textContent).width)+'cqw'
      if(i===(focus??v.wear[s]))b.className='chosen'
    })
    const row=node(layer,'div','row')
    if(page)btn(row,'‹',()=>{page--;focus=null;draw()})
    node(row,'div','focus',T(names[s][focus??v.wear[s]])+(s===6&&(focus??v.wear[s])?' · '+v.plants[(focus??v.wear[s])-1]+'/30':''))
    if(ids.length>perPage*(page+1))btn(row,'›',()=>{page++;focus=null;draw()})
  }
 }
 return {dismiss(){if(layer.isConnected)close()},show(gift){focus=null;section=gift?9:-1;opened=false;host.append(layer);host.classList.add('shopOpen');draw();touch();layer.querySelector('button')?.focus()},refresh(){if(layer.isConnected){focus=null;opened=false;draw()}}}
}
