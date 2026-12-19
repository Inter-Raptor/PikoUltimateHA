const pictures={
 cat:'<path fill="#ffb553" d="M7 17 6 5l11 6q7-2 14 0l11-6-1 13C53 47-3 47 7 17Z"/><path fill="#ff8f80" d="m10 11 1 5 4-2zm28 0-5 3 4 2z"/><path d="M15 22v3m18-3v3m-12 5q3 4 6 0M3 27l7 1m-6 5 7-2m33-4-7 1m6 5-7-2"/><path fill="#ff7469" d="M21 27h6l-3 3z"/>',
 shutters:'<rect x="5" y="6" width="38" height="36" rx="4" fill="#dbf2ff"/><path fill="#59bded" d="M10 12h28v26H10z"/><path d="M24 13v25M11 26h26"/><path stroke="#fff" d="m14 22 5-5m9 17 5-5"/><rect x="4" y="4" width="40" height="11" rx="3" fill="#53b196"/><path d="M5 10h38M41 15v18"/>',
 closed:'<rect x="5" y="5" width="38" height="38" rx="4" fill="#fff1d2"/><path fill="#5ed5ca" d="M10 8h28v31H10z"/><path d="M10 14h28M10 20h28M10 26h28M10 32h28"/>',
 bulb:'<path fill="#ffe064" d="M17 33c0-6-7-7-7-16a14 14 0 0 1 28 0c0 9-7 10-7 16z"/><path fill="#acddec" d="M17 33h14l-2 8-5 3-5-3z"/><path d="m21 33-2-13 5 4 5-4-2 13M18 37h12M3 16h3m36 0h3"/><path stroke="white" stroke-width="3" d="M16 15q1-5 6-6"/>',
 fire:'<path fill="#ff673f" d="M25 44C5 44 2 25 14 14q-1 6 5 7Q28 12 22 3q14 6 12 20l5-6c8 13 1 27-14 27Z"/><path fill="#ffe663" d="M25 43c-8 0-11-8-6-13l3 3 5-10c10 12 4 20-2 20Z"/>',
 stop:'<circle cx="24" cy="24" r="20" fill="#ff7266"/><rect x="14" y="14" width="20" height="20" rx="4" fill="#fff7df"/>'
}
export const illustrated=Object.keys(pictures).map(k=>'puiko:'+k)
export function setIcon(el,id){
 if(el.dataset.symbol===id)return
 el.dataset.symbol=id
 const key=id?.startsWith('puiko:')?id.slice(6):''
 const custom=Object.hasOwn(pictures,key)
 el.style.display=custom?'none':''
 el.parentNode.querySelector('svg.puikoArt')?.remove()
 if(!custom){el.icon=id;return}
 el.insertAdjacentHTML('afterend','<svg aria-hidden="true" class="puikoArt" viewBox="0 0 48 48" style="width:var(--art,26px);height:var(--art,26px);flex-shrink:1" fill="none" stroke="#173c40" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+pictures[key]+'</svg>')
}
