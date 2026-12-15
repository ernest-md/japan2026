window.JapanDailyVisual = (() => {
  let map;
  const modeNames={walking:'A pie',transit:'Tren, bus o ferry',driving:'En coche',place:'Visita'};
  const colors={walking:'#177b68',transit:'#375cb1',driving:'#a75320',place:'#5e488b'};
  const titles=raw=>raw.replace(/^:/,'').split(',')[0];
  const coords=raw=>{
    const ref=window.JAPAN_DAILY_POINTS[titles(raw)];
    return Array.isArray(ref)?ref:window.PLACES[ref]?.slice(1,3);
  };
  const photos=[
    ['osaka','hozenji'],['shitennoji'],['osakacastle'],['hozenji','osaka'],['usj'],
    ['kinosaki'],['kinosaki'],['himeji'],['miyajima'],['hiroshima'],['nara','byodoin'],
    ['kinkakuji'],['fushimi','nishiki'],['arashiyama','kyoto'],['takayama'],['shirakawago','takayama'],
    ['takayama','tokyostation'],['meiji','shibuya'],['akihabara'],['odaiba'],['ikebukuro'],['asakusa','nakano'],['tokyostation']
  ];
  const esc=raw=>String(raw).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const panel=legs=>`<section class="jd-map-panel" aria-labelledby="jd-map-title">
    <div class="jd-map-heading"><div><p class="jd-kicker">DE UNA PARADA A LA SIGUIENTE</p><h3 id="jd-map-title">Mapa del día</h3></div><p class="jd-map-key">● Paradas en orden <span>·</span> trazado orientativo</p></div>
    <div class="jd-map-filters"><label for="jd-map-leg">Mostrar</label><select id="jd-map-leg"><option value="all">Todo el día</option>${legs.map(([label,mode],i)=>`<option value="${i}">${i+1}. ${esc(label)} · ${modeNames[mode]}</option>`).join('')}</select><a id="jd-map-open" target="_blank" rel="noopener noreferrer" href="#jd-steps">Google Maps ↗</a></div>
    <div id="jd-map-view" aria-label="Mapa interactivo con las paradas del día"></div>
    <p class="jd-map-caption">Las líneas unen las paradas previstas. Para navegar por calles y consultar conexiones, abre el tramo en Google Maps.</p>
    </section>`;
  function destroy(){if(map){map.remove();map=null}}
  function mount(legs){
    const select=document.getElementById('jd-map-leg');
    const direct=document.getElementById('jd-map-open');
    const view=document.getElementById('jd-map-view');
    if(!view||!select||!direct)return;
    const groups=legs.map(([label,mode,raw],i)=>({label,mode,i,stops:raw.split('|')}));
    const rawToOrder=new Map();
    for(const g of groups)for(const p of g.stops)if(!rawToOrder.has(titles(p)))rawToOrder.set(titles(p),rawToOrder.size+1);
    const first=groups.find(g=>g.mode==='walking')||groups[0];
    const updateLink=g=>{direct.href=JapanDaily.maps(g.mode,g.stops);direct.textContent=select.value==='all'?'Tramo '+(g.i+1)+' en Google Maps ↗':'Abrir tramo en Google Maps ↗'};
    updateLink(first);
    if(!window.L){view.textContent='El mapa no se ha podido cargar. Los recorridos están en Ruta en orden.';return}
    map=L.map(view,{scrollWheelZoom:false,zoomControl:true,attributionControl:true,keyboard:true});
    L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',{maxZoom:19,maxNativeZoom:18,attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院 · GSI Japón</a>'}).addTo(map);
    const layer=L.featureGroup().addTo(map);
    function draw(){
      if(!map)return;
      const selected=select.value==='all'?groups:[groups[Number(select.value)]];
      layer.clearLayers();
      const bounds=[],pins=new Set();
      for(const {mode,stops} of selected){
        const valid=stops.map(p=>[p,coords(p)]).filter(p=>p[1]);
        const points=valid.map(([,p])=>p);
        if(points.length>1)L.polyline(points,{color:colors[mode],weight:mode==='walking'?5:4,opacity:.83,dashArray:mode==='walking'?null:'7 7'}).addTo(layer);
        for(const [raw,pos] of valid){
          bounds.push(pos);
          const title=titles(raw);
          if(pins.has(title))continue;
          pins.add(title);
          const n=rawToOrder.get(title);
          const icon=L.divIcon({className:'jd-pin',html:`<span style="--pin-color:${colors[mode]}">${n}</span>`,iconSize:[25,25],iconAnchor:[12,12]});
          const content=`<strong>${esc(title)}</strong><br><a href="${esc(JapanDaily.maps('place',[raw.replace(/^:/,'')]))}" target="_blank" rel="noopener noreferrer">Abrir lugar en Google Maps ↗</a>`;
          L.marker(pos,{icon,title:n+'. '+title,alt:n+'. '+title}).bindPopup(content).addTo(layer);
        }
      }
      if(bounds.length)map.fitBounds(bounds,{padding:[27,26],maxZoom:16,animate:false});
      else map.setView([36,138],5);
      updateLink(select.value==='all'?first:selected[0]);
    }
    select.addEventListener('change',draw);
    draw();
  }
  return {photos,panel,mount,destroy,coords};
})();
