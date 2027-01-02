/* ===================================================================
   TEXTOS DEL SITIO en español e inglés.
   Cada texto se escribe así:  'clave': ['español', 'english'],
   El asterisco (*) de drone se explica en la nota al pie de cada sección.
   =================================================================== */
const TX = {
  /* Menú */
  'menu': ['Menú', 'Menu'],
  'nav.about': ['Sobre nosotros', 'About us'],
  'nav.portfolio': ['Portafolio', 'Portfolio'],
  'nav.prices': ['Precios', 'Pricing'],
  'nav.book': ['Reservar', 'How to book'],
  'nav.contact': ['Contacto', 'Contact'],
  'nav.name': ['El nombre', 'The name'],
  'nav.quote': ['Cotizar', 'Get a quote'],
  'lang.aria': ['Idioma', 'Language'],
  'social.aria': ['Redes sociales', 'Social media'],

  /* Portada */
  'hero.t1': ['Foto', 'Photo'],
  'hero.t2': ['grafía', 'graphy'],
  'hero.h1sr': ['Fotografía y video para bodas, XV años y eventos en Costa Rica', 'Photography and video for weddings, XV and events in Costa Rica'],
  'hero.kicker': ['Bodas · XV años · Eventos · Video', 'Weddings · XV · Events · Video'],
  'hero.lede': ['Contamos tus momentos más importantes con cuidado, luz y mucha atención a los detalles. En todo Costa Rica.', 'We tell the story of your most important moments with care, light and attention to detail. All across Costa Rica.'],
  'hero.cta1': ['Cotizar ahora', 'Get a quote'],
  'hero.cta2': ['Ver precios', 'See pricing'],
  'hero.alt': ['Fotografía destacada de Eznoor Photography', 'Featured photograph by Eznoor Photography'],

  /* Sobre nosotros */
  'about.title': ['Sobre<br>nosotros', 'About<br>us'],
  'about.p1': ['Somos narradores visuales: fotógrafos y videógrafos apasionados por capturar las historias que hacen única cada vida. Detrás de cada lente hay un equipo dedicado a convertir momentos fugaces en recuerdos que duran.',
               'We are visual storytellers: photographers and videographers passionate about capturing the stories that make every life unique. Behind every lens there is a team dedicated to turning fleeting moments into memories that last.'],
  'about.p2': ['Cubrimos <b>bodas, XV años, cumpleaños, bautizos, eventos corporativos, sesiones y fotografía de producto</b>, en foto y en video (con drone*).',
               'We cover <b>weddings, XV, birthdays, baptisms, corporate events, photo sessions and product photography</b>, in photo and video (with drone*).'],
  'fn.prints': ['** También hacemos impresiones: tus fotos se pueden entregar impresas, con marco si lo prefieres.', '** We also offer prints: your photos can be delivered printed, framed if you prefer.'],
  'fn.drone': ['* El drone se usa solo en espacios abiertos y con buen clima.', '* The drone is only used in open spaces and in good weather.'],

  /* Fotos */
  'strip.aria': ['Fotos destacadas', 'Featured photos'],
  'strip.prev': ['Fotos anteriores', 'Previous photos'],
  'strip.next': ['Fotos siguientes', 'Next photos'],
  'port.title': ['Portafolio', 'Portfolio'],
  'port.all': ['Todas', 'All'],
  'port.more': ['Ver más', 'See more'],
  'port.expand': ['Ver más', 'See more'],
  'port.collapse': ['Ver menos', 'See less'],
  'port.filter': ['Filtrar portafolio', 'Filter portfolio'],
  'lb.close': ['Cerrar', 'Close'],

  /* Por qué */
  'why.title': ['¿Por qué<br>Eznoor?', 'Why<br>Eznoor?'],
  'why.lede': ['Un servicio cercano, con precios claros y un proceso simple de principio a fin.', 'A close, personal service with clear pricing and a simple process from start to finish.'],

  /* Testimonios */
  'testi.title': ['Testimonios', 'Testimonials'],
  'testi.note': ['', 'Translated from Spanish.'],
  'testi.prev': ['Testimonio anterior', 'Previous testimonial'],
  'testi.next': ['Testimonio siguiente', 'Next testimonial'],

  /* Precios */
  'pk.title': ['Lista de<br>precios', 'Price<br>list'],
  'pk.tabs': ['Tipo de paquete', 'Package type'],
  'pk.note': ['<p>Precios en colones. La reserva se hace con un porcentaje del total.</p><p>Contamos con servicios extra, como fotos impresas, uso de drone*, fotos extra editadas y horas extra de cobertura, entre otros.</p><p>Los precios son ajustables: nos adaptamos a tu presupuesto, hacemos los cambios y te enviamos la cotización vía móvil.</p>',
              '<p>Prices in Costa Rican colones (₡). Your booking is secured with a deposit, a percentage of the total.</p><p>We also offer extra services such as printed photos, drone* use, additional edited photos and extra coverage hours, among others.</p><p>Prices are flexible: we work with your budget, make the adjustments and send the quote straight to your phone.</p>'],
  'pk.custom.t': ['A tu medida', 'Made to measure'],
  'pk.custom.price': ['Indícanos por WhatsApp', 'Tell us on WhatsApp'],
  'pk.custom.txt': ['Fotografía de producto (desde ₡70.000), eventos especiales u otras ideas. Los precios son ajustables: nos adaptamos a tu presupuesto, hacemos los cambios y te enviamos la cotización vía móvil.', 'Product photography (from ₡70,000), special events or other ideas. Prices are flexible: we work with your budget, make the adjustments and send the quote straight to your phone.'],
  'pk.btn.wa': ['Cotizar por WhatsApp', 'Quote via WhatsApp'],
  'pk.btn.form': ['Llenar el formulario', 'Fill in the form'],
  'wa.custom': ['Hola, quiero una cotización a mi medida. Mi presupuesto es: ', 'Hi, I’d like a custom quote. My budget is: '],
  'pk.popular': ['MÁS ELEGIDO', 'MOST POPULAR'],
  'pk.dur': ['Duración', 'Duration'],
  'pk.photos': ['Fotos editadas', 'Edited photos'],
  'pk.video': ['Video', 'Video'],
  'pk.from': ['desde', 'from'],
  'pk.book': ['Reservar por WhatsApp', 'Book via WhatsApp'],

  /* Reservar */
  'book.title': ['Cómo<br>reservar', 'How to<br>book'],
  'book.s1t': ['Escríbenos', 'Message us'],
  'book.s1.btn': ['Pedir mi cotización', 'Request my quote'],
  'book.s1': ['Cuéntanos qué evento es, la fecha, la hora y el lugar. Te respondemos con una cotización a tu medida.', 'Tell us about your event: date, time and place. We’ll reply with a quote made for you.'],
  'book.s2t': ['Aparta tu fecha', 'Secure your date'],
  'book.s3t': ['Recibe tus fotos', 'Get your photos'],
  'book.pol': ['Política de reservas y pagos', 'Booking and payment policy'],
  'book.pol.link': ['Ver la política de reservas y pagos →', 'Read the booking and payment policy →'],
  'foot.policy': ['Política de reservas y pagos', 'Booking and payment policy'],
  'pol.eyebrow': ['Antes de reservar', 'Before you book'],
  'pol.title': ['Política de<br>reservas y pagos', 'Booking and<br>payment policy'],
  'pol.intro': ['Estas son las condiciones que aplican a tu reserva con Eznoor Photography. Si tienes dudas, escríbenos y con gusto te ayudamos.', 'These are the terms that apply to your booking with Eznoor Photography. If you have any questions, message us and we’ll be happy to help.'],
  'pol.cta': ['Cotizar mi evento', 'Get a quote for my event'],

  /* Sobre mí */
  'me.eyebrow': ['Sobre mí', 'About me'],
  'me.title': ['Hola,<br>soy David', 'Hi,<br>I’m David'],
  'me.p1': ['Soy fotógrafo, videógrafo y fundador de Eznoor, en San José. Utilizamos equipo de alta calidad para entregarte las mejores fotografías y cubrir tu evento de la mejor manera.',
            'I’m a photographer, videographer and the founder of Eznoor, based in San José. We use high-quality equipment to deliver the best photographs and cover your event the best way possible.'],
  'me.p2': ['Tu evento es único: es un momento que no se repite. Nuestro trabajo es detener ese tiempo y sellarlo para siempre, para que puedas revivirlo una y otra vez. Una de nuestras metas es que, dentro de unos años, abras tu álbum y vuelvas a sentirte como en ese día.',
            'Your event is unique: it’s a moment that never happens twice. Our job is to hold that time still and seal it forever, so you can relive it again and again. One of our goals is that, years from now, you open your album and feel like you’re back on that day.'],
  'me.p3': ['<b>¿Por qué Eznoor?</b> El nombre une a dos personajes de una saga de videojuegos que me marcó por sus gráficos y su uso de la luz, algo que me inspiró a tomar fotografías. Queremos estar en tus eventos para plasmarlos para siempre.',
            '<b>Why Eznoor?</b> The name combines two characters from a video game saga that left a mark on me with its graphics and its use of light, which inspired me to start taking photographs. We want to be at your events to capture them forever.'],
  'me.more': ['Conoce la historia del nombre →', 'Read the story behind the name →'],
  'me.cta': ['Hablemos de tu evento', 'Let’s talk about your event'],
  'me.alt': ['David Benavides, fotógrafo y fundador de Eznoor', 'David Benavides, photographer and founder of Eznoor'],

  /* Preguntas */
  'faq.title': ['Preguntas <br>frecuentes', 'Frequently <br>asked questions'],

  /* Contacto */
  'contact.title': ['Hablemos de<br>tu <a class="h-link formbtn" href="#contacto" aria-label="Abrir el formulario de cotización completo">evento</a>', 'Let’s talk<br>about your <a class="h-link formbtn" href="#contacto" aria-label="Open the full quote form">event</a>'],
  'contact.lede': ['Elige cómo prefieres: el formulario completo para recibir una cotización detallada, o un mensaje rápido por WhatsApp.', 'Choose what suits you: the full form for a detailed quote, or a quick WhatsApp message.'],
  'contact.full': ['Formulario de cotización completo', 'Full quote form'],
  'contact.form': ['Pide tu cotización', 'Request your quote'],
  'contact.name': ['Tu nombre', 'Your name'],
  'contact.type': ['¿Qué necesitas?', 'What do you need?'],
  'contact.typeph': ['Escoge tu evento (Boda, XV…)', 'Choose your event (Wedding…)'],
  'contact.date': ['Fecha del evento (si ya la tienes)', 'Event date (if you have it)'],
  'contact.place': ['Lugar o zona', 'Place or area'],
  'contact.ph': ['Por ejemplo, Cartago', 'For example, Cartago'],
  'contact.dph': ['DD/MM/AAAA', 'DD/MM/YYYY'],
  'contact.nph': ['Ingresa tu nombre y apellido', 'Enter your first and last name'],
  'contact.mph': ['¿Qué otros detalles debemos saber antes de tu gran evento?…', 'What other details should we know before your big event?…'],
  'cal.today': ['Hoy', 'Today'], 'cal.clear': ['Limpiar', 'Clear'], 'cal.prev': ['Mes anterior', 'Previous month'], 'cal.next': ['Mes siguiente', 'Next month'],
  'cal.pick': ['Escoge un día', 'Pick a day'], 'map.attr': ['Sugerencias: datos © OpenStreetMap', 'Suggestions: data © OpenStreetMap'], 'map.label': ['Sugerencias de lugares', 'Place suggestions'], 'map.link': ['Mapa', 'Map'], 'cal.label': ['Calendario para escoger la fecha', 'Calendar to pick the date'],
  'contact.msg': ['Algo más que debamos saber', 'Anything else we should know'],
  'contact.hint': ['Te responderemos con un formulario para preparar tu cotización a la medida.', 'We’ll reply with a short form to prepare your custom quote.'],
  'contact.send': ['Enviar por WhatsApp', 'Send via WhatsApp'],
  'contact.email': ['Correo', 'Email'],
  'contact.where': ['Ubicación', 'Location'],
  'contact.cover': ['Cubrimos todo el país', 'We cover all of Costa Rica'],
  'wa.generic': ['Hola, quiero cotizar un servicio de fotografía.', 'Hi, I’d like a quote for a photography service.'],
  'wa.david': ['Hola David, vi tu sitio y quiero conversar sobre mi evento.', 'Hi David, I saw your website and I’d like to talk about my event.'],
  'wa.hero': ['Hola, quiero cotizar mi evento. ¿Me ayudan?', 'Hi, I’d like a quote for my event. Can you help?'],
  'wa.btn': ['WhatsApp', 'WhatsApp'],

  /* Página del nombre */
  'name.eyebrow': ['La curiosidad', 'The curiosity'],
  'name.title': ['De dónde viene el nombre', 'Where the name comes from'],
  'name.p1': ['Eznoor nace de la unión de dos nombres: <b>Ezio</b> y <b>Connor</b>, dos personajes de una saga de videojuegos que me marcó por sus gráficos y su uso de la luz en su momento.',
              'Eznoor comes from the union of two names: <b>Ezio</b> and <b>Connor</b>, two characters from a video game saga that left a mark on me with its graphics and its use of light.'],
  'name.big': ['Ver cómo la luz le daba vida a cada escena me hizo mirar el mundo de otra forma.', 'Seeing how light brought every scene to life made me look at the world differently.'],
  'name.p2': ['Esa mirada me inspiró a tomar mis primeras fotografías, y hasta hoy sigue guiando mi trabajo: buscar la luz, cuidar los detalles y contar bien cada historia.',
              'That way of seeing inspired me to take my first photographs, and it still guides my work today: finding the light, caring for the details and telling every story well.'],
  'name.p3': ['Por eso, cuando decimos que queremos estar en tus eventos, es en serio: queremos plasmarlos para siempre, para que puedas revivirlos una y otra vez.',
              'That’s why, when we say we want to be at your events, we mean it: we want to capture them forever, so you can relive them again and again.'],
  'name.back': ['Volver al inicio', 'Back to home'],
  'name.cta': ['Cotizar mi evento', 'Get a quote for my event']
};
