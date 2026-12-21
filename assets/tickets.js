window.JapanTickets=(()=>{
  const jrWest='https://www.westjr.co.jp/travel-information/en/tickets-passes/';
  const pass=jrWest+'jrwest-rail-pass/kansai_hiroshima/';
  const hida=jrWest+'route-search/';
  const items=[
    ['shirakawago','14 ene · Ida y vuelta','Bus de Shirakawa-go','Takayama 09:35 → Shirakawa-go 10:25. Vuelta 13:30 → 14:20. Reservad ambos sentidos. ¥11.600 para dos.','https://www.nouhibus.co.jp/route_bus/shirakawago_en/','Reservar con Nōhi Bus','2027-01-14'],
    ['kansai-pass','4–8 ene · Dos adultos','Kansai–Hiroshima Area Pass','¥34.000 para dos, más ¥200 de tasa de Miyajima. Elegid el 4 como inicio, no el día de llegada.',pass,'Comprar pases en JR West','2027-01-04'],
    ['kansai-seats','4, 5, 6 y 8 ene · Incluidos','Asientos con el pase','4: Kōnotori a Kinosaki. 5: Hamakaze a Himeji. 6: Shinkansen Himeji → Hiroshima. 8: Shinkansen solo hasta Shin-Osaka y JR convencional a Kioto. No compréis billetes por duplicado.',pass,'Reservar asientos con JR West','2027-01-08'],
    ['hida-25','13 ene · Dos plazas','Hida 25 directo','Kioto 08:31 → Takayama 12:14. Seleccionad HIDA en JR West. Horario orientativo: comprobad que coincide al reservar.',hida,'Buscar Kioto → Takayama','2027-01-13'],
    ['hida-nagoya','15 ene · Dos plazas','Hida a Nagoya','Opción: Hida 8, Takayama 11:35 → Nagoya 14:04. Comprobad el horario y reservad el billete completo, no solo el suplemento.',hida,'Buscar Takayama → Nagoya','2027-01-15'],
    ['nozomi-tokyo','15 ene · Dos plazas','Shinkansen a Tokio','Nagoya → Tokio. Si cogéis el Hida 8, buscad una salida a partir de las 14:35 para cambiar con margen. Este tramo no entra en el pase.','https://smart-ex.jp/en/','Reservar en SmartEX','2027-01-15']
  ];
  const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const key=id=>'japan-ticket-v1-'+id;
  const checked=id=>{try{return localStorage.getItem(key(id))==='1'}catch{return false}};
  const progress=()=>items.filter(([id])=>checked(id)).length+' de '+items.length+' marcados';
  const link=(url,caption,btn=false)=>'<a '+(btn?'class="jp-soft" ':'')+'href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(caption)+' ↗</a>';
  const render=()=>'<div class="jp-tickets"><p class="jp-ticket-lead">Un pase regional y billetes sueltos para Takayama y Tokio. No necesitáis el JR Pass nacional.</p>'+
    '<div class="jp-ticket-summary"><h3>Presupuesto orientativo: ¥96.000–100.000 para dos</h3><p>Pase, trenes de Takayama, Shinkansen a Tokio y bus de Shirakawa-go. Aparte: transporte urbano, aeropuertos y envío de maletas.</p><p>Horarios en hora de Japón. Comprobad las plazas en la web del operador.</p></div>'+
    '<section class="jp-ticket-cards" aria-labelledby="ticket-book"><h3 id="ticket-book">Reservad antes de salir</h3><p class="jp-ticket-status"><span id="jp-ticket-progress" aria-live="polite">'+progress()+'</span>. Las marcas solo se guardan en este navegador; no verifican ninguna compra.</p>'+
    '<ol class="jp-ticket-grid">'+items.map(([id,meta,title,what,url,caption,day])=>{
      const done=checked(id);
      return '<li data-bought="'+done+'"><div class="jp-ticket-meta">'+e(meta)+'</div><h4>'+e(title)+'</h4><p>'+e(what)+'</p><div class="jp-ticket-foot">'+link(url,caption,true)+'<a href="#dias/'+day+'">Ver el día</a></div><label class="jp-ticket-check"><input type="checkbox" data-ticket="'+id+'"'+(done?' checked':'')+' aria-label="'+e('Ya tenemos: '+title)+'"> Ya lo tenemos</label></li>';
    }).join('')+'</ol></section>'+
    '<section class="jp-ticket-info"><h3>Pagad allí</h3><p><strong>Una ICOCA por persona:</strong> Nankai desde KIX, JR a Universal City, Uji/Nara y transporte urbano de Osaka, Kioto y Tokio. No hace falta un bono urbano ni reservar estos trayectos. '+link('https://www.westjr.co.jp/global/en/howto/icoca/','ICOCA oficial')+'</p><p><strong>Miyajima:</strong> el pase cubre el ferry JR West; ¥100 por persona de tasa. <strong>Vuelta:</strong> no compréis el traslado hasta confirmar HND o NRT en el billete.</p></section>'+
    '<details class="jp-ticket-info"><summary>Maletas: asiento especial o envío</summary><p>Hasta 160 cm, sin espacio especial. Si una maleta supera 160 cm y no pasa de 250 cm, en el Shinkansen reservad un asiento con espacio para equipaje grande, al mismo precio que el reservado normal. No es un asiento adicional. '+link('https://global.jr-central.co.jp/en/info/oversized-baggage/','Normas de JR')+'</p>'+
    '<p><strong>El 12 ene:</strong> enviad las grandes de Kioto a Tokio y llevad equipaje de mano a Takayama. Confirmad la recepción en el apartamento antes de enviarlas. Si no recibe, podéis pedir el envío pagado a la oficina Yamato de Akasaka-dōri (código 136198) para recogida el 15 o el 16, previa confirmación del plazo en el mostrador. '+link('https://www.kuronekoyamato.co.jp/ytc/en/send/services/tc-receive/','Recogida Yamato')+'</p></details></div>';
  document.addEventListener('change',ev=>{
    const input=ev.target,id=input.dataset?.ticket;
    if(!id||!items.some(([k])=>k===id))return;
    try{localStorage.setItem(key(id),input.checked?'1':'0')}
    catch{input.checked=checked(id);const status=document.querySelector('#jp-ticket-progress');if(status)status.textContent='No se ha podido guardar la marca';return}
    const row=input.closest('li');
    if(row)row.dataset.bought=String(input.checked);
    const status=document.querySelector('#jp-ticket-progress');
    if(status)status.textContent=progress();
  });
  return {render};
})();
