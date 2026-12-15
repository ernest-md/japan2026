/* Direct links work in the Maps app and in mobile browsers, without an API key. */
window.JapanDaily = (() => {
  const days = window.JAPAN_DAILY;
  const labels = {walking:'A pie',transit:'Transporte público',driving:'En coche',place:'Ubicación'};
  const date = (d,opts) => new Date(d+'T12:00:00Z').toLocaleDateString('es-ES',{timeZone:'UTC',...opts});
  const long = d => date(d,{weekday:'long',day:'numeric',month:'long'});
  const short = d => date(d,{day:'numeric',month:'short'});
  const html = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const name = p => p.replace(/^:/,'').split(',')[0];
  const dayHref = d => '#dias/'+d;
  const findIndex = value => {
    const n = days.findIndex(d=>d[0]===value);
    if(n>=0)return n;
    const japanDate = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    return Math.max(0,days.findIndex(d=>d[0]===japanDate));
  };
  const maps = (mode,places) => {
    const base = 'https://www.google.com/maps/';
    if(mode==='place')return base+'search/?'+new URLSearchParams({api:'1',query:places[0]});
    const p=new URLSearchParams({api:'1',destination:places.at(-1).replace(/^:/,''),travelmode:mode});
    if(!places[0].startsWith(':'))p.set('origin',places[0]);
    if(places.length>2)p.set('waypoints',places.slice(1,-1).join('|'));
    return base+'dir/?'+p;
  };
  const styleLink = (url,caption,cls='') => '<a '+(cls?'class="'+cls+'" ':'')+'href="'+html(url)+'" target="_blank" rel="noopener noreferrer">'+html(caption)+' <span aria-hidden="true">↗</span></a>';
  const neighbor = (i,step) => !days[i+step]
    ? '<span class="jd-disabled" aria-hidden="true">'+(step<0?'← Anterior':'Siguiente →')+'</span>'
    : '<a href="'+dayHref(days[i+step][0])+'" aria-label="'+(step<0?'Día anterior':'Día siguiente')+': '+short(days[i+step][0])+'">'+(step<0?'← Anterior':'Siguiente →')+'</a>';
  const leg = ([when,mode,raw,tip],j) => {
    const stops = raw.split('|');
    return '<li class="jd-leg"><span class="jd-order" aria-hidden="true">'+String(j+1).padStart(2,'0')+'</span><div class="jd-leg-main"><p class="jd-mode">'+labels[mode]+'</p><h4>'+html(when)+'</h4><ol class="jd-stops" aria-label="Paradas en orden">'+stops.map(p=>'<li>'+styleLink(maps('place',[p.replace(/^:/,'')]),name(p))+'</li>').join('')+'</ol>'+(tip?'<p class="jd-tip">'+html(tip)+'</p>':'')+styleLink(maps(mode,stops),'Abrir en Google Maps','jd-map')+'</div></li>';
  };
  const render = (value,opts={}) => {
    const i=findIndex(value);
    const [day,title,sleep,region,legs,refs,warning]=days[i];
    const linkedStay = ({'Osaka':'osaka','Kinosaki Onsen':'kinosaki','Himeji':'himeji','Hiroshima':'hiroshima','Kioto':'kyoto','Tokio':'tokyo','Takayama':'takayama'})[sleep];
    return '<div class="jd-shell"><aside class="jd-index" aria-label="Índice del itinerario"><p class="jd-kicker">CUADERNO DE VIAJE</p><h2>Día a día</h2><p class="jd-meta">30 dic 2026 – 21 ene 2027</p><ol class="jd-date-links">'+days.map(([d,t,s])=>'<li><a href="'+dayHref(d)+'"'+(d===day?' aria-current="date"':'')+'><span>'+short(d)+'</span><b>'+html(t)+'</b></a></li>').join('')+'</ol></aside><section class="jd-content" aria-labelledby="jd-title"><div class="jd-controls">'+neighbor(i,-1)+'<label for="jd-day"><span class="sr">Elegir fecha</span><select id="jd-day">'+days.map(([d,t])=>'<option value="'+d+'"'+(d===day?' selected':'')+'>'+html(short(d)+' · '+t)+'</option>').join('')+'</select></label>'+neighbor(i,1)+'</div><article id="day-'+day+'" class="jd-day"><p class="jd-kicker">DÍA '+String(i+1).padStart(2,'0')+' / '+days.length+' <span>·</span> <time datetime="'+day+'">'+html(long(day))+'</time></p><h2 id="jd-title" tabindex="-1">'+html(title)+'</h2><div class="jd-sleep"><div><span class="jd-kicker">'+(sleep?'DÓNDE DORMIMOS':'FIN DEL VIAJE')+'</span><strong>'+html(sleep||'Sin alojamiento en Japón · vuelo de vuelta')+'</strong>'+(opts.hotel?'<span class="jd-hotel">'+html(opts.hotel)+'</span>':'')+'</div>'+(linkedStay?'<a href="#stay-'+linkedStay+'">Ver alojamiento <span aria-hidden="true">↗</span></a>':'')+'</div>'+(warning?'<p class="jd-warning">'+html(warning)+'</p>':'') +JapanToday.render(day)+'<div class="jp-offline">'+JapanToday.offlineButton(day)+'<small>Guárdala antes de salir para abrirla sin datos.</small></div><div class="jd-visual">'+(opts.gallery?'<div class="jd-gallery" aria-label="Fotografías de las paradas">'+opts.gallery+'</div>':'')+JapanDailyVisual.panel(legs)+'</div>'+JapanLogisticsUI.daily(day)+'<section aria-labelledby="jd-steps"><h3 id="jd-steps">Ruta en orden</h3><p class="jd-meta">Cada tramo se abre directamente en Google Maps.</p><ol class="jd-legs">'+legs.map(leg).join('')+'</ol></section><div class="jd-extras"><details><summary>Notas del día <span>Solo en este navegador</span></summary><label class="sr" for="jd-note">Notas del '+html(long(day))+'</label><textarea id="jd-note" data-note="'+day+'" placeholder="Una reserva, una dirección o algo que no queráis olvidar…">'+html(opts.note||'')+'</textarea></details><details><summary>Fuentes y horarios</summary><ul>'+refs.map(([n,u])=>'<li>'+styleLink(u,n)+'</li>').join('')+'</ul></details>'+(opts.places?'<details><summary>Lugares para guardar</summary><div class="compact-places">'+opts.places+'</div></details>':'')+'</div><div class="jd-bottom">'+neighbor(i,-1)+'<button class="button" type="button" data-copy-day="'+i+'">Copiar enlace del día</button>'+neighbor(i,1)+'</div></article></section></div>';
  };
  return {render,findIndex,maps,days};
})();
