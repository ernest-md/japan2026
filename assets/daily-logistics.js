window.JapanLogistics=(()=>{
  const n='https://www.nouhibus.co.jp/route_bus/shirakawago_en/';
  const j='https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/';
  const s='https://smart-ex.jp/en/';
  const days={
    '2026-12-30':[['Traslado','KIX → Nankai Namba','Tomad la línea Nankai desde Kansai Airport Station. Buscad Nankai Namba, no JR Namba.']],
    '2026-12-31':[['Confirmar','Vuelta después de medianoche','Consultad el servicio especial de vuestra línea antes de ir a Shitennō-ji.']],
    '2027-01-03':[['Confirmar','Universal Studios Japan','Comprobad la fecha del Studio Pass y, si lo tenéis, los horarios del Express Pass.','https://www.usj.co.jp/web/en/us']],
    '2027-01-04':[['Confirmar','Tren y llegada al ryokan','Comprobad el tren desde Osaka Station a Kinosaki Onsen Station y la hora límite de llegada si tenéis cena.']],
    '2027-01-05':[['Confirmar','Kinosaki → Himeji','Elegid coche o tren. Si vais en tren, buscad el directo Hamakaze desde Kinosaki Onsen Station o comprobad el transbordo que os proponga el operador.']],
    '2027-01-06':[['Traslado','Himeji Station → Hiroshima Station','Sanyō Shinkansen; consultad el tren y el asiento antes de salir del castillo.',j]],
    '2027-01-07':[['Traslado','Hiroshima → Miyajima','JR hasta Miyajimaguchi y luego ferry JR. La tasa de acceso a la isla va aparte si usáis el pase regional.',j]],
    '2027-01-08':[['Traslado','Hiroshima → Shin-Osaka → Kioto','Con el pase regional, Shinkansen hasta Shin-Osaka y cambio a JR Kyoto Line. El pase no cubre el Tōkaidō Shinkansen hasta Kioto.',j]],
    '2027-01-09':[['Traslado','Kioto → JR Uji → JR Nara → Kioto','Haced los tres tramos en la línea JR Nara. A la vuelta, salid de JR Nara (no Kintetsu Nara). El pase del 4 al 8 ya no está activo; pagad el trayecto con ICOCA o billete normal.']],
    '2027-01-10':[['Confirmar','Noche del 10 de enero','El documento no indica dónde dormís. Kioto es la base sugerida.']],
    '2027-01-11':[['Confirmar','Kimono y ceremonia del té','Comprobad la ubicación del local, la hora y si el kimono está incluido antes de ordenar las paradas.']],
    '2027-01-13':[
      ['Traslado','Hida 25 directo · 08:31 → 12:14','En JR West, buscad HIDA, Kyoto → Takayama, 13 de enero. El horario está publicado; comprobad plazas y precio antes de comprar.','https://www.westjr.co.jp/travel-information/en/tickets-passes/route-search/'],
      ['Alternativa','Vía Nagoya','Si el directo no os encaja o ya tenéis billetes, mantened el Shinkansen Tōkaidō Kioto → Nagoya y el Hida Nagoya → Takayama. Dejad margen para el transbordo.',s]
    ],
    '2027-01-14':[['Confirmar','Autobuses de Shirakawa-go','Comprobad la ida y la vuelta entre Takayama Nōhi Bus Center y Shirakawago Bus Terminal; algunas salidas requieren reserva.',n]],
    '2027-01-15':[['Traslado','Cambio de tren en Nagoya','Limited Express Hida desde Takayama; en Nagoya, cambio al Shinkansen Tōkaidō hacia Tokio.',s]],
    '2027-01-16':[['Confirmar','Shibuya Sky · opcional','Si queréis el mirador, comprobad la fecha y franja de entrada.','https://www.shibuya-scramble-square.com/sky/ticket/']],
    '2027-01-18':[['Confirmar','teamLab Planets','Comprobad la hora del billete y el acceso desde Shin-Toyosu antes de ordenar Toyosu y Odaiba.','https://teamlab-planets.com/en/guide/access_method/'],
      ['Cierre','DiverCity · 18 y 19 de enero','El centro comercial cierra ambos días. No contéis con Gundam Base ni Mugiwara allí.','https://mitsui-shopping-park.com/divercity-tokyo/hour/index.html'],
      ['Traslado','Rainbow Bridge · cruzad en Yurikamome','La pasarela cierra el tercer lunes de cada mes. El tren va de Odaiba-kaihinkoen a Shimbashi.','https://www.city.minato.tokyo.jp/easyjp/en/about/sightseeing/shibaura-konan.html']],
    '2027-01-20':[['Confirmar','ONE PIECE BASE SHOP · opcional','Mantened Asakusa y Nakano como plan base. Añadid Shinjuku solo si confirmáis el acceso.','https://baseshop.onepiece-base.com/en']],
    '2027-01-21':[['Confirmar','Aeropuerto de vuelta','Mirad el código (HND o NRT) y la terminal en el billete antes de elegir el traslado. No está indicado en la propuesta.']]
  };
  const pending=Object.entries(days).flatMap(([date,rows])=>rows.filter(([kind])=>kind==='Confirmar').map(([,title,detail,url])=>[date,title,detail,url]));
  return {days,pending};
})();

window.JapanLogisticsUI=(()=>{
  const data=window.JapanLogistics;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const source=url=>/^https:\/\//.test(url||'')?' <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Fuente oficial ↗</a>':'';
  const reviewKey=(d,t)=>'japan-planned-check-v1-'+d+'-'+t;
  function checked(d,t){try{return localStorage.getItem(reviewKey(d,t))==='yes'}catch{return false}}
  const label=(d,t)=>'<label class="jp-check"><input type="checkbox" data-jp-review="'+esc(reviewKey(d,t))+'"'+(checked(d,t)?' checked':'')+'> Revisado por mí</label>';
  function daily(day){
    const rows=data.days[day];
    if(!rows?.length)return '';
    return '<section class="jp-logistics" aria-labelledby="jp-logistics-title"><h3 id="jp-logistics-title">Traslados y reservas</h3><ul>'+
      rows.map(([kind,title,help,url])=>'<li><span class="jp-pill" data-kind="'+kind+'">'+kind+'</span><div><strong>'+esc(title)+'</strong><p>'+esc(help)+source(url)+'</p>'+(kind==='Confirmar'?label(day,title):'')+'</div></li>').join('')+
      '</ul><a href="#reservas">Ver todos los pendientes ↗</a></section>';
  }
  function pending(){
    return '<section class="jp-logistics jp-pending" aria-labelledby="jp-pending-title"><p class="jd-kicker">POR FECHA</p><h3 id="jp-pending-title">Qué queda por comprobar</h3><p class="jd-meta">Puedes marcar lo que hayas revisado. La web no comprueba tus reservas y las marcas solo se guardan en este navegador.</p><ul>'+
      data.pending.map(([d,t,help,url])=>'<li><a class="jp-pending-date" href="#dias/'+d+'">'+new Date(d+'T12:00:00Z').toLocaleDateString('es-ES',{timeZone:'UTC',day:'numeric',month:'short'})+' ↗</a><div><strong>'+esc(t)+'</strong><p>'+esc(help)+source(url)+'</p>'+label(d,t)+'</div></li>').join('')+'</ul></section>';
  }
  document.addEventListener('change',e=>{
    const id=e.target.dataset?.jpReview;
    if(!id)return;
    try{localStorage.setItem(id,e.target.checked?'yes':'no');}
    catch{e.target.checked=!e.target.checked;window.alert('No se pudo guardar la marca en este navegador.');}
  });
  return {daily,pending};
})();
