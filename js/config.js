/* ===================================================================
   CONFIGURACIÓN DEL SITIO: datos, precios, paquetes y fotos.
   Aquí cambias teléfonos, redes, precios y los nombres de las fotos.
   Los textos que van en dos idiomas se escriben así: ['español', 'english']
   Los textos largos del sitio están en el archivo textos.js
   =================================================================== */

const NUBE = ['Entrega a la nube en alta definición', 'Cloud delivery in high definition'];

const SITE = {
  nombre: 'Eznoor Photography',
  nombreCompleto: 'David Benavides',
  sitio: 'https://eznoor.github.io/',
  tarjetaUrl: 'https://eznoor.github.io/tarjeta.html',
  whatsapp: '50687902940',              // solo números, con 506 al inicio
  whatsappVisible: '+506 8790-2940',
  correo: 'eznooryt@gmail.com',
  ubicacion: ['San José, Costa Rica', 'San José, Costa Rica'],
  instagram: 'https://instagram.com/eznoor_/',
  facebook: 'https://www.facebook.com/EZN00R',
  flickr: 'https://www.flickr.com/photos/158588474@N05/',
  formulario: 'https://docs.google.com/forms/d/e/1FAIpQLSdNxPC6dzujX4dAv4LveiS9JJDLp1I6NwXjg7krl2TnB_aevw/viewform',   // enlace para responder el formulario (no el de edición)
  resena: '',                            // enlace para dejar una reseña en Google (déjalo vacío hasta tenerlo)
  reservaPct: 50,                        // porcentaje de la reserva
  horasVigencia: 48,                     // horas que se guarda la fecha sin pago
  plazoEntrega: ['15 días hábiles', '15 business days'],   // revisa que sea el plazo real
  semanasEnlace: 2,                      // semanas que dura el enlace de descarga
  kmGratis: 10,                          // radio sin costo desde San José

  /* Cifras de "Sobre nosotros": [número, [texto es, texto en]] */
  stats: [
    ['+11', ['Años de experiencia en eventos fotográficos', 'Years of experience in photographic events']],
    [['Foto & Video', 'Photo & Video'], ['Tu evento completo, de inicio a fin', 'Your whole event, start to finish']],
    [['Reserva fácil', 'Easy booking'], ['Aparta tu fecha con un porcentaje del total', 'Secure your date with a deposit']],
    [['Alta definición', 'High definition'], ['Entregas digitales**', 'Digital delivery**']]
  ],

  /* Programa de referidos: déjalo vacío para ocultarlo. Cuando lo definas, escribe aquí el texto.
     Ejemplo: ['Recomiéndanos: tu amigo recibe 5% de descuento y tú 10 fotos extra editadas.',
               'Refer a friend: they get 5% off and you get 10 extra edited photos.'] */
  referidos: ['', ''],

  categoriasPaquetes: {
    bodas:['Bodas','Weddings'], xv:['XV años','XV'], eventos:['Eventos sociales','Social events'],
    sesiones:['Sesiones','Sessions'], medida:['A medida','Custom']
  },
  /* Paquetes: price en colones; pop = destacado; dur = duración; fotos = fotos editadas */
  paquetes: [
    {cat:'bodas', n:['Boda íntima','Intimate wedding'], price:115000, dur:['3 horas','3 hours'], fotos:'100', video:'—',
      inc:[['Retratos de la pareja','Couple portraits'], NUBE]},
    {cat:'bodas', n:['Boda clásica','Classic wedding'], price:180000, dur:['4 horas','4 hours'], fotos:'180', video:'—', pop:true,
      inc:[['Ceremonia y recepción','Ceremony and reception'], NUBE]},
    {cat:'bodas', n:['Boda completa','Complete wedding'], price:210000, dur:['5 horas','5 hours'], fotos:'250', video:'—',
      inc:[['Preparativos, ceremonia y recepción','Getting ready, ceremony and reception'], ['Video y tomas aéreas (con drone*) como extra','Video and aerial footage (with drone*) as extras'], NUBE]},

    {cat:'xv', n:['XV años · Esencial','XV · Essential'], price:85000, dur:['2 horas','2 hours'], fotos:'60', video:'—',
      inc:[['Vals y momentos clave','Waltz and key moments'], NUBE]},
    {cat:'xv', n:['XV años · Clásico','XV · Classic'], price:120000, dur:['3 horas','3 hours'], fotos:'120', video:'—', pop:true,
      inc:[['Ceremonia, vals y fiesta','Ceremony, waltz and party'], NUBE]},
    {cat:'xv', n:['XV años · Completo','XV · Complete'], price:205000, dur:['5 horas','5 hours'], fotos:'220', video:'—',
      inc:[['Preparativos, ceremonia, vals y fiesta','Getting ready, ceremony, waltz and party'], ['Video y tomas aéreas (con drone*) como extra','Video and aerial footage (with drone*) as extras'], NUBE]},

    {cat:'eventos', n:['Evento esencial','Essential event'], price:70000, dur:['2 horas','2 hours'], fotos:'60', video:'—',
      inc:[['Cumpleaños, bautizo o baby shower','Birthday, baptism or baby shower'], NUBE]},
    {cat:'eventos', n:['Evento estándar','Standard event'], price:155000, dur:['3 horas','3 hours'], fotos:'100', video:['3 reels verticales','3 vertical reels'], pop:true,
      inc:[['Segundo fotógrafo 1 hora','Second photographer, 1 hour'], NUBE]},
    {cat:'eventos', n:['Evento completo','Complete event'], price:215000, dur:['4 horas','4 hours'], fotos:'150', video:['3 reels verticales','3 vertical reels'],
      inc:[['Segundo fotógrafo 1 hora','Second photographer, 1 hour'], ['Tomas aéreas (con drone*)','Aerial footage (with drone*)'], NUBE]},

    {cat:'sesiones', n:['Mini sesión','Mini session'], price:45000, dur:['1 hora','1 hour'], fotos:'8', video:'—',
      inc:[['Una locación','One location'], NUBE]},
    {cat:'sesiones', n:['Pareja o familia','Couple or family'], price:60000, dur:['1,5 horas','1.5 hours'], fotos:'20', video:'—', pop:true,
      inc:[['Hasta 2 locaciones','Up to 2 locations'], NUBE]},
    {cat:'sesiones', n:['Compromiso','Engagement'], price:75000, dur:['2 horas','2 hours'], fotos:'30', video:'—',
      inc:[['2 looks o locaciones','2 looks or locations'], NUBE]},

    {cat:'medida', n:['Foto profesional','Professional portrait'], price:25000, dur:['30 minutos','30 minutes'], fotos:['3 retocadas','3 retouched'], video:'—',
      inc:[['Una persona: LinkedIn, currículum o perfiles','One person: LinkedIn, résumé or profiles'], NUBE]},
    {cat:'medida', n:['Evento corporativo','Corporate event'], desde:true, price:75000, dur:['Desde 2 horas','From 2 hours'], fotos:['Según el evento','Depends on the event'], video:['Opcional','Optional'],
      inc:[['Charlas, lanzamientos y actividades','Talks, launches and team activities'], ['Licencia comercial opcional','Optional commercial license']]},
    {cat:'medida', custom:true}
  ],

  /* Ocultar recuadros vacíos: en true solo se muestran las fotos que subiste (recomendado con el sitio publicado).
     Ponlo en false si quieres ver un recuadro con el nombre del archivo donde falte cada foto. */
  ocultarVacias: true,

  /* Flechas del carrusel: 'simple' = solo el símbolo < > en blanco sobre la sombra; 'cuadro' = el símbolo dentro de un cuadro pequeño. */
  estiloFlechas: 'simple',

  /* Botón flotante de WhatsApp: efecto de cámara (destello y sonido de obturador al tocarlo o pasar el mouse).
     Pon false para quitar solo el sonido. */
  sonidoCamara: true,

  /* Sonido también al pasar el mouse por el botón (false = solo suena al hacer clic o tocar). */
  sonidoAlPasarMouse: false,

  /* Clic suave de cámara al escoger una fecha en el calendario del formulario. */
  sonidoCalendario: true,

  /* Sugerencias de lugares al escribir en «Lugar o zona» (datos de OpenStreetMap vía Photon, sin costo).
     Pon false para desactivarlas; el campo sigue funcionando escribiendo a mano. */
  buscadorLugares: true,

  /* FOTOS DESTACADAS: el carrusel con flechas de arriba y la mini galería de la tarjeta.
     Hay espacio para 16 fotos propias (no se repiten en el portafolio); si subes menos, se muestran solo las que existan. Carpeta: images/destacadas/
     Formato: [archivo, [descripción es, descripción en]] */
  destacadas: [
    ['images/destacadas/destacada-1.jpg',['Fotografía destacada 1','Featured photograph 1']],
    ['images/destacadas/destacada-2.jpg',['Fotografía destacada 2','Featured photograph 2']],
    ['images/destacadas/destacada-3.jpg',['Fotografía destacada 3','Featured photograph 3']],
    ['images/destacadas/destacada-4.jpg',['Fotografía destacada 4','Featured photograph 4']],
    ['images/destacadas/destacada-5.jpg',['Fotografía destacada 5','Featured photograph 5']],
    ['images/destacadas/destacada-6.jpg',['Fotografía destacada 6','Featured photograph 6']],
    ['images/destacadas/destacada-7.jpg',['Fotografía destacada 7','Featured photograph 7']],
    ['images/destacadas/destacada-8.jpg',['Fotografía destacada 8','Featured photograph 8']],
    ['images/destacadas/destacada-9.jpg',['Fotografía destacada 9','Featured photograph 9']],
    ['images/destacadas/destacada-10.jpg',['Fotografía destacada 10','Featured photograph 10']],
    ['images/destacadas/destacada-11.jpg',['Fotografía destacada 11','Featured photograph 11']],
    ['images/destacadas/destacada-12.jpg',['Fotografía destacada 12','Featured photograph 12']],
    ['images/destacadas/destacada-13.jpg',['Fotografía destacada 13','Featured photograph 13']],
    ['images/destacadas/destacada-14.jpg',['Fotografía destacada 14','Featured photograph 14']],
    ['images/destacadas/destacada-15.jpg',['Fotografía destacada 15','Featured photograph 15']],
    ['images/destacadas/destacada-16.jpg',['Fotografía destacada 16','Featured photograph 16']]
  ],

  categoriasFotos: {
    bodas:['Bodas','Weddings'], xv:['XV años','XV'], eventos:['Eventos sociales','Social events'],
    sesiones:['Sesiones','Sessions'], producto:['Producto','Product'], drone:['Drone','Drone']
  },
  /* PORTAFOLIO (la galería con filtros por categoría): carpeta images/portafolio/, 4 fotos por categoría.
     Aquí van fotos distintas a las destacadas. Puedes cambiar los nombres o la cantidad.
     Formato: [categoría, archivo, [descripción es, descripción en]]
     Si falta una foto, se muestra un recuadro vacío con el nombre de la categoría. */
  portafolio: [
    ['bodas','images/portafolio/bodas-1.jpg',['Fotografía de boda','Wedding photograph']],
    ['xv','images/portafolio/xv-1.jpg',['Fotografía de XV años','XV photograph']],
    ['sesiones','images/portafolio/sesiones-1.jpg',['Fotografía de sesión','Session photograph']],
    ['eventos','images/portafolio/eventos-1.jpg',['Fotografía de evento','Event photograph']],
    ['producto','images/portafolio/producto-1.jpg',['Fotografía de producto','Product photograph']],
    ['drone','images/portafolio/drone-1.jpg',['Toma aérea con drone','Aerial drone shot']],
    ['bodas','images/portafolio/bodas-2.jpg',['Fotografía de boda','Wedding photograph']],
    ['xv','images/portafolio/xv-2.jpg',['Fotografía de XV años','XV photograph']],
    ['sesiones','images/portafolio/sesiones-2.jpg',['Fotografía de sesión','Session photograph']],
    ['eventos','images/portafolio/eventos-2.jpg',['Fotografía de evento','Event photograph']],
    ['producto','images/portafolio/producto-2.jpg',['Fotografía de producto','Product photograph']],
    ['drone','images/portafolio/drone-2.jpg',['Toma aérea con drone','Aerial drone shot']],
    ['bodas','images/portafolio/bodas-3.jpg',['Fotografía de boda','Wedding photograph']],
    ['xv','images/portafolio/xv-3.jpg',['Fotografía de XV años','XV photograph']],
    ['sesiones','images/portafolio/sesiones-3.jpg',['Fotografía de sesión','Session photograph']],
    ['eventos','images/portafolio/eventos-3.jpg',['Fotografía de evento','Event photograph']],
    ['producto','images/portafolio/producto-3.jpg',['Fotografía de producto','Product photograph']],
    ['drone','images/portafolio/drone-3.jpg',['Toma aérea con drone','Aerial drone shot']],
    ['bodas','images/portafolio/bodas-4.jpg',['Fotografía de boda','Wedding photograph']],
    ['xv','images/portafolio/xv-4.jpg',['Fotografía de XV años','XV photograph']],
    ['sesiones','images/portafolio/sesiones-4.jpg',['Fotografía de sesión','Session photograph']],
    ['eventos','images/portafolio/eventos-4.jpg',['Fotografía de evento','Event photograph']],
    ['producto','images/portafolio/producto-4.jpg',['Fotografía de producto','Product photograph']],
    ['drone','images/portafolio/drone-4.jpg',['Toma aérea con drone','Aerial drone shot']]
  ],

  /* Testimonios: [texto es, texto en, nombre, [etiqueta es, etiqueta en]] */
  testimonios: [
    ['Nos gustó mucho el trato y comunicación, también el precio en el que quedó nuestra boda en la iglesia de San Ignacio. Mi foto favorita fue la del beso en el altar.',
     'We really appreciated the service and communication, as well as the price of our wedding at the San Ignacio church. My favorite photo was the one of the kiss at the altar.',
     'Y. Barrantes', ['Boda','Wedding']],
    ['La respuesta fue rapidísima y el equipo hizo un trabajo genial en el cumpleaños de mi mamá. Capturaron cada risa y momento especial al lado de ella, buen precio brindado. Me encantó cómo salieron las fotos, y mi mamá está feliz. ¡Gracias por todo, de verdad!',
     'Super fast reply and the team did a great job at my mom’s birthday. They captured every laugh and special moment with her, and the price was good. I loved how the photos turned out, and my mom is thrilled. Thank you for everything, truly!',
     'D. Carvajal', ['Cumpleaños','Birthday']],
    ['¡Increíble experiencia con ellos! Fotos de alta calidad, colores muy vivos en la postproducción y un servicio súper rápido. El fotógrafo fue muy profesional. ¡Simplemente enamorado de las fotos!',
     'An amazing experience! High-quality photos, vivid colors in the post-production and super fast service. The photographer was very professional. I’m simply in love with the photos!',
     'F. Mora', ['Cliente','Client']],
    ['Estoy tan agradecida por el maravilloso trabajo en el cumpleaños de mi hija. Capturaron cada sonrisa y momento mágico, haciendo que esos recuerdos duren para siempre. ¡Gracias por hacer este día aún más especial y memorable!',
     'I’m so grateful for the wonderful work at my daughter’s birthday. They captured every smile and magical moment, making those memories last forever. Thank you for making this day even more special and memorable!',
     'R. Lanza', ['Cumpleaños','Birthday']]
  ]
};
