/* Local day progress. No tracking, geolocation, account or reservation status inferred. */
window.JapanToday = (() => {
  const flex = [
    'Si llegáis cansados, haced canal y cena. Amerikamura puede esperar al 2.',
    'Si vais justos, dejad Kuromon para el 2 y priorizad Shitennō-ji si queréis la campana.',
    'Elegid HEP FIVE o Umeda Sky. Gate Tower es la primera parada que recortaría.',
    'Saltad Hōzenji si ya lo visteis al llegar; Namba Parks también es prescindible.',
    'Conservad las franjas de vuestra entrada; dejad las atracciones sin hora para cuando haya menos cola.',
    'Con un baño y un paseo por el canal basta; no os apuréis antes de la cena del ryokan.',
    'Si el tiempo o el traslado aprietan, saltad la cima y haced el templo de la base.',
    'Kōko-en es opcional; guardad el margen para el castillo, las maletas y el tren.',
    'Priorizad Itsukushima y Daishō-in. El paseo de tiendas es lo primero que quitaría.',
    'Priorizad el museo y dejad el paseo largo por el parque si se acerca el tren.',
    'Haced una visita corta a Uji. Si vais tarde, conservad Tōdai-ji y el parque de Nara; saltad Kasuga y Tenjinbashi-suji, que también está el día 1.',
    'Quedaos con Kinkaku-ji y elegid Nijō o el Palacio Imperial. No intentéis entrar a todos los recintos.',
    'La hora del té manda. Acortad la subida de Fushimi Inari o elegid un solo templo en el norte de Higashiyama.',
    'No repitáis Kinkaku-ji si ya lo visteis. Si se hace tarde, conservad el bambusal y un paseo corto por Kiyomizu o Gion.',
    'Si el tren llega tarde, priorizad Jinya si sigue abierto; el paseo por Sanmachi es más flexible.',
    'El mirador depende de la lanzadera. Si hay nieve o retrasos, quedaos en el pueblo y recortad Takayama por la tarde.',
    'Una vuelta corta por el mercado si queda margen; lo importante hoy es llegar a Tokio.',
    'Mantened la franja de Shibuya Sky si la reservasteis. Omotesandō o Miyashita son fáciles de acortar.',
    'Elegid dos o tres tiendas que os hagan más ilusión; no hace falta recorrerlas todas.',
    'Priorizad la hora de teamLab y el Gundam. Si hace frío, volved por Yurikamome sin alargar el paseo.',
    'Pokémon Center primero. Animate o el mirador son intercambiables según colas y ganas.',
    'Sin entrada del BASE SHOP, quedaos con Sensō-ji y Nakano. No crucéis la ciudad solo para probar suerte.',
    'Primero confirmad aeropuerto y terminal. Las compras son opcionales; dejad margen para recoger maletas.'
  ];
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const japanDate = (at = new Date()) => new Intl.DateTimeFormat('sv-SE',{
    timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'
  }).format(at);
  const targetDate = (at = new Date()) => {
    const days=window.JAPAN_DAILY, now=japanDate(at);
    return now<days[0][0]?days[0][0]:now>days.at(-1)[0]?days.at(-1)[0]:now;
  };
  const path = raw => raw.split('|').map(p=>p.replace(/^:/,'').split(',')[0]).join(' → ');
  const key = day => 'japan-daily-done-v1-'+day;
  const get = day => {
    try{const values=JSON.parse(localStorage.getItem(key(day))||'[]');return Array.isArray(values)?values:[];}
    catch{return [];}
  };
  const trackable = leg => !/^(alternativa|opcional|mirador opcional|si el vuelo)/i.test(leg[0]);
  const legId = leg => leg[0]+'|'+leg[1]+'|'+leg[2];
  const btn = (act, label) => '<button type="button" class="jp-soft" data-jp-progress="'+act+'">'+label+'</button>';
  function markup(day){
    const i=window.JAPAN_DAILY.findIndex(d=>d[0]===day);
    if(i<0)return '';
    const data=window.JAPAN_DAILY[i], isToday=day===japanDate(), done=get(day);
    const track=data[4].filter(trackable), pending=track.find(leg=>!done.includes(legId(leg)));
    const n=track.filter(leg=>done.includes(legId(leg))).length;
    let follow='<p class="jp-current">Habéis terminado los tramos principales de este día.</p>';
    if(pending){
      const url=window.JapanDaily.maps(pending[1],pending[2].split('|'));
      follow='<p class="jp-current"><strong>'+esc(pending[0])+'</strong><span>'+esc(path(pending[2]))+'</span></p><div class="jp-actions"><a class="jd-map" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Abrir en Google Maps ↗</a>'+btn('advance','Marcar tramo hecho')+'</div>';
    }
    const now=japanDate(), todayLabel=now<window.JAPAN_DAILY[0][0]?'Ir al primer día':now>window.JAPAN_DAILY.at(-1)[0]?'Ir al último día':'Ir a hoy en Japón';
    const note=i===22?'<p class="jp-airport"><strong>Vuelo:</strong> todavía no consta el aeropuerto. Usa Haneda o Narita solo según tu billete.</p>':'';
    return '<div class="jp-quick-top"><div><p class="jd-kicker">'+(isToday?'HOY EN JAPÓN':'VISTA RÁPIDA')+'</p><h3 id="jp-quick-title">Siguiente tramo</h3></div><a class="jp-soft" href="#hoy">'+todayLabel+'</a></div>'+
      follow+note+'<p class="jp-flex"><strong>Si vais justos:</strong> '+esc(flex[i])+'</p>'+
      '<div class="jp-progress-foot"><span aria-live="polite">'+n+' de '+track.length+' tramos marcados · solo en este navegador</span>'+(n?btn('undo','Deshacer último'):'')+'</div>';
  }
  function change(panel,op){
    const day=panel.dataset.jpDay;
    const d=window.JAPAN_DAILY.find(x=>x[0]===day);
    if(!d)return;
    const ids=d[4].filter(trackable).map(legId);
    let list=get(day).filter(v=>ids.includes(v));
    if(op==='advance'){
      const next=ids.find(v=>!list.includes(v));
      if(!next)return;
      list=[...list,next];
    }else if(op==='undo'){list=list.slice(0,-1);}else{return;}
    try{localStorage.setItem(key(day),JSON.stringify(list));}
    catch{panel.querySelector('[aria-live="polite"]').textContent='El navegador no ha podido guardar el progreso.';return;}
    panel.innerHTML=markup(day);
    (panel.querySelector('[data-jp-progress="'+op+'"]')||panel.querySelector('a'))?.focus({preventScroll:true});
  }
  const offlineButton = day=>'<button type="button" class="jp-soft" data-offline-day="'+esc(day)+'">Descargar ficha sin conexión ↓</button>';
  const render = day=>'<section class="jp-quick" aria-labelledby="jp-quick-title" data-jp-day="'+esc(day)+'">'+markup(day)+'</section>';
  document.addEventListener('click',event=>{
    const action=event.target.closest('[data-jp-progress]');
    if(action){const panel=action.closest('[data-jp-day]');if(panel)change(panel,action.dataset.jpProgress);}
  });
  return {render,flex,japanDate,targetDate,offlineButton};
})();
