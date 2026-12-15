// Proposed daily priorities, based on the two Word documents in DOCS.
window.TRIP_SOURCES = ['proposta ordre (1).docx', 'HOTELS.docx'];
window.TRIP_STAYS = [
  ['osaka','Osaka','大阪','30 dic — 4 ene y noche del 9 ene',6,'El hotel de la primera estancia no está confirmado para el día 9.',0,'osaka',34.667,135.501],
  ['kinosaki','Kinosaki Onsen','城崎温泉','4 — 5 ene',1,'Ryokan y onsen previstos',5,'kinosaki',35.626,134.813],
  ['himeji','Himeji','姫路','5 — 6 ene',1,'Con desayuno',6,'himeji',34.839,134.694],
  ['hiroshima','Hiroshima','広島','6 — 8 ene',2,'Con desayuno',7,'miyajima',34.385,132.455],
  ['kyoto','Kioto','京都','Noches del 8, 11 y 12 ene; 10 por confirmar',4,'Apartamento · confirmad la noche del día 10',9,'kyoto',35.011,135.768],
  ['takayama','Takayama','高山','13 — 15 ene',2,'',14,'takayama',36.142,137.251],
  ['tokyo','Tokio','東京','15 — 21 ene',6,'Apartamento',16,'tokyo',35.69,139.70]
];

// Public property pages from the hyperlinks in HOTELS.docx.
window.TRIP_HOTELS = {
  osaka: ['谷町君Hotel 恵美須町72','gu-ting-jun-hui-mei-xu-ting-72'],
  kinosaki: ['Shinzan Rakutei','shinzan-rakutei'],
  himeji: ['Hotel Monterey Himeji','hoterumontoreji-lu'],
  hiroshima: ['Candeo Hotels Hiroshima Hatchobori','candeo-hotels-hiroshima-hatchobori'],
  kyoto: ['Naganoya','naganoya-kyoto'],
  takayama: ['Takayama Ouan','takayama-ouan'],
  tokyo: ['Akasaka Residence','akasaka-residence-1102']
};

const proposedDays = [
  ['Osaka · Llegada y Dotonbori','osaka','osaka','dotonbori shinsaibashi hozenji',
    'Tras dejar el equipaje, paseo por Dotonbori, Hozenji y Shinsaibashi según la hora de llegada.',
    'Si llegáis con ganas, adelantad alguna parada del 2 de enero y liberad ese rato.'],
  ['Osaka · Tennoji y fin de año','osaka','osaka','shitennoji shinsekai sumiyoshi',
    'Imamiya Ebisu, Isshinji y Tennoji. Por la tarde, Shinsekai y Tsutenkaku.',
    'Sumiyoshi Taisha o Abeno Harukas si hay margen. Para fin de año, confirmad el programa de Shitennoji.'],
  ['Osaka · Castillo y Umeda','osaka','osaka','castle umeda',
    'Castillo y parque de Osaka. Continuad por Osaka Tenmangu, Tenjinbashi-suji y Nakanoshima.',
    'Tarde en Umeda. Elegid entre HEP Five y Umeda Sky Building según apertura y visibilidad. Gate Tower y Big Man quedan como extras.'],
  ['Osaka · Namba a pie','osaka','osaka','nambayasaka nambaparks denden kuromon hozenji',
    'Namba Yasaka, Namba Parks, Den Den Town y Kuromon. Cerrad con Ebisubashi-suji o Amerika-mura.',
    'Recuperad lo que quedara pendiente de la llegada. Comprobad horarios de Año Nuevo.'],
  ['Osaka · Universal Studios Japan','osaka','usj','usj','Reservad la jornada entera para USJ.'],
  ['Kinosaki Onsen · Ryokan y baños','kinosaki','kinosaki','kinosaki',
    'Traslado desde Osaka y llegada al ryokan. Tarde de yukata y baños, dejando margen para la cena kaiseki si está incluida.'],
  ['Kinosaki Onsen → Himeji','kinosaki','kinosaki','onsenji kinosaki himejistation',
    'Por la mañana, teleférico, Onsen-ji y mirador si están operativos. Yakushi y los recintos del templo quedan como extras.',
    'Traslado a Himeji por la tarde. El Word propone coche. Confirmad el medio y la hora antes de cerrar visitas.'],
  ['Himeji → Hiroshima','west','himeji','himeji himejistation hiroshimastation',
    'Castillo de Himeji por la mañana. Traslado a Hiroshima después y tarde libre para instalaros.'],
  ['Miyajima · Santuario y torii','west','miyajima','itsukushima daisho',
    'Tren y ferry. Priorizad Itsukushima, el torii y Daishō-in. Ajustad el orden a la marea si queréis verlo con agua.'],
  ['Hiroshima → Kioto','west','miyajima','peacepark dome museum kyotostation',
    'Parque de la Paz, cúpula y museo. Dejad margen para recoger el equipaje y tomar el tren a Kioto.'],
  ['Kioto → Uji y Nara → Osaka','kyoto','nara','uji narapark todai kasuga',
    'Uji a primera hora. En Nara, priorizad Tōdai-ji, el parque y Kasuga Taisha.',
    'Confirmad el alojamiento en Osaka. El paseo por Tenjinbashi-suji es opcional.'],
  ['Kioto · Templos del noroeste','kyoto','kyoto','kinkaku ryoanji ninnaji kitano nijo',
    'Kinkaku-ji, Ryōan-ji y Ninna-ji. Si queda tiempo, Kitano Tenmangū y Kamishichiken.',
    'Volved de Osaka a Kioto. Elegid Nijō o el Palacio Imperial si queda tiempo.'],
  ['Kioto · Fushimi, kimono y té','kyoto','fushimi','fushimi tofuku nishiki pontocho',
    'Fushimi Inari temprano. Tōfuku-ji si encaja antes del kimono y la ceremonia del té.',
    'Nishiki y Pontochō después. Higashiyama norte queda como paseo opcional según la hora de la reserva.'],
  ['Kioto · Arashiyama e Higashiyama','kyoto','arashiyama','bamboo tenryu kiyomizu ninenzaka',
    'Arashiyama por la mañana: bosque de bambú y Tenryū-ji. Por la tarde, Higashiyama sur si queda margen.',
    'Si Kinkaku-ji sigue pendiente, hacedlo después de Arashiyama y dejad Higashiyama sur como opcional.'],
  ['Kioto → Takayama','takayama','takayama','kyotostation takayamastation sanmachi jinya',
    'Traslado por la mañana. Al llegar, Sanmachi Suji, Jinya si da tiempo y cena de carne de Hida.'],
  ['Shirakawa-go desde Takayama','takayama','shirakawago','takayamastation shirakawago sanmachi',
    'Bus de ida y vuelta a Shirakawa-go. Reservad el servicio si lo requiere y dejad margen por nieve.',
    'A la vuelta, elegid bodega de sake, Kokubunji o Sakurayama. Si se suspende el bus, dedicad el día a Takayama.'],
  ['Takayama → Tokio','takayama','takayama','miyagawamarket takayamastation',
    'Mercado matinal de Miyagawa y paseo corto si el tren lo permite. Después, traslado a Tokio e instalación.'],
  ['Tokio · Meiji, Harajuku y Shibuya','tokyo','shibuya','meiji takeshita crossing sky',
    'Meiji Jingu y Harajuku por la mañana. Shibuya por la tarde, ajustando la visita a la hora de Shibuya Sky si reserváis.'],
  ['Tokio · Akihabara','tokyo','akihabara','akiba','Día completo para Akihabara, con margen para tiendas, recreativas y descansos.'],
  ['Tokio · teamLab, Toyosu y Odaiba','tokyo','odaiba','teamlab toyosu decks odaiba',
    'Organizad Toyosu alrededor de la entrada de teamLab Planets. En Odaiba, pasead junto a la bahía, con parada opcional en DECKS, y volved en Yurikamome.'],
  ['Tokio · Ikebukuro','tokyo','ikebukuro','sunshine animate',
    'Sunshine City y Pokémon Center. Animate queda como extra para completar la tarde.'],
  ['Tokio · Asakusa y Nakano','tokyo','asakusa','sensoji nakamise nakano',
    'Asakusa y Sensō-ji por la mañana, Nakano por la tarde. Si conseguís reserva para ONE PIECE BASE SHOP, encajadla alrededor de esa hora.'],
  ['Tokio · Regreso','tokyo','tokyo','',
    'Últimas compras cerca del apartamento si el vuelo deja margen. Confirmad el aeropuerto y reservad tiempo para el traslado.']
];

const stayByDay = ['Osaka','Osaka','Osaka','Osaka','Osaka','Kinosaki Onsen','Himeji','Hiroshima','Hiroshima','Kioto','Osaka','Kioto (por confirmar)','Kioto','Kioto','Takayama','Takayama','Tokio','Tokio','Tokio','Tokio','Tokio','Tokio'];
window.ITINERARIES = [{
  id: 'final',
  name: 'Itinerario final',
  days: proposedDays.map(([title, region, photo, stops, ...lines], index) => {
    const date = new Date(Date.UTC(2026, 11, 30 + index)).toISOString().slice(0, 10);
    if (stayByDay[index]) lines.push('Noche en ' + stayByDay[index] + '.');
    return {date, title, region, photo, places: stops.split(' ').filter(Boolean), lines};
  }),
  sections: [{title: 'RESERVES', lines: [
    '- Comprobar las confirmaciones y los horarios de entrada de los alojamientos.',
    '- Comprobar horarios especiales del 31 de diciembre y 1–2 de enero.',
    '- Confirmar entradas de USJ, Shibuya Sky y teamLab Planets.',
    '- Confirmar ryokan, cena y transporte de Kinosaki Onsen a Himeji.',
    '- Comprobar conexiones a Takayama y Tokio y reservar el bus de Shirakawa-go si corresponde.',
    '- Reservar kimono y ceremonia del té según el recorrido de Kioto.',
    '- Comprobar acceso a ONE PIECE BASE SHOP para el 20 de enero.',
    '- Confirmar aeropuerto, terminal y traslado del vuelo de vuelta.'
  ]}]
}];
