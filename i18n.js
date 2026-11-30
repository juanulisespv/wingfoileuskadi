// Wingfoil Euskadi - Bilingual ES / EN translation system
(function () {
  const TRANSLATIONS = {
    es: {
      // Nav
      'nav.about': 'Quiénes Somos',
      'nav.school': 'Escuela',
      'nav.spots': 'Spots',
      'nav.gear': 'Material',
      'nav.gallery': 'Galería',
      'nav.faq': 'Preguntas Frecuentes',
      'nav.contact': 'Contacta',

      // Hero & About
      'hero.subtitle': 'Aprende Wingfoil, Parawing y Snowkite con un instructor con radio-casco pendiente de ti en todo momento. Cursos en dos jornadas en agua plana, campa o nieve, aprovechando las mejores condiciones en el embalse de Ullibarri-Gamboa y spots de Euskadi.',
      'hero.cta_courses': 'Ver Cursos',
      'hero.cta_contact': 'Contactar',
      'about.title': '¿Quiénes Somos?<br><span class="highlight-teal">Escuela Wingfoil Euskadi</span>',
      'about.p1': 'El Wingfoil combina un ala de mano (wing) con un foil que eleva la tabla sobre el agua, creando una sensación de vuelo única. Y aunque desde fuera pueda parecer complicado, con la técnica adecuada es un deporte que se aprende de forma progresiva y divertida.',
      'about.p2': 'Somos <strong>Wingfoil Euskadi</strong>, una escuela especializada en la enseñanza de <strong>Wingfoil, Parawing y Snowkite</strong>, con base acuática en el embalse de Ullibarri-Gamboa, en Álava.',
      'about.p3': 'Hemos elegido este entorno porque sus condiciones de agua plana y su particular orografía permiten aprovechar vientos de diferentes direcciones, incluidos los vientos del Sur. Esto nos da más posibilidades para adaptar cada sesión a las condiciones del día.',
      'about.p4': 'Nuestro objetivo es sencillo: <strong>que aprendas, disfrutes y puedas seguir navegando por tu cuenta</strong>.',
      'about.p5': 'Tanto si partes desde cero como si ya navegas y quieres mejorar tu técnica, <strong>cada clase la ajustamos a tu nivel, experiencia y objetivos</strong>.',
      'about.cta': 'Saber más sobre clases',

      // School Section
      'school.badge': 'Nuestros Cursos · 2 Jornadas',
      'school.title': 'Aprende Wingfoil, Parawing y Snowkite',
      'school.subtitle': 'Nuestros cursos constan de <strong>dos jornadas</strong>: la primera de <strong>iniciación</strong> y la segunda de <strong>perfeccionamiento</strong>, adaptadas a tu ritmo y con acompañamiento continuo después del curso.',

      // Wingfoil Cards
      'wf.d1.badge': 'Jornada 1 · 70 €/h',
      'wf.d1.title': 'Día 1 · Iniciación',
      'wf.d1.dur': '/ 3 horas (70€/h)',
      'wf.d1.desc': 'Mecanización de los movimientos en tierra para ejecutarlos después en el agua de forma progresiva.',
      'wf.d1.li1': 'Posición de ceñida (upwind) y de deriva (downwind).',
      'wf.d1.li2': 'Navegación, cambio de dirección, cambio de manos y de pies.',
      'wf.d1.li3': 'Paso de rodillas a ponerse de pie sobre la tabla.',
      'wf.d1.li4': 'Bombeo de wing y de tabla en tierra y en el agua.',
      'wf.d1.li5': 'Todo el equipamiento F-One / Manera y radio-casco incluidos.',
      'wf.d1.btn': 'Reservar Día 1 — 210€',

      'wf.d2.badge': 'Jornada 2 · 70 €/h',
      'wf.d2.title': 'Día 2 · Perfeccionamiento',
      'wf.d2.dur': '/ 2 horas (70€/h)',
      'wf.d2.desc': 'Repaso del primer día e incidencia en el bombeo para sentir velocidad y buscar tus primeros vuelos.',
      'wf.d2.li1': 'Repaso de todos los movimientos y transiciones del Día 1.',
      'wf.d2.li2': 'Trabajo intensivo en bombeos de wing y de tabla.',
      'wf.d2.li3': 'Objetivo cumplido al ejecutar bien el bombeo (aunque aún no te eleves).',
      'wf.d2.li4': 'Opción de curso adicional de perfeccionamiento para asentar el vuelo.',
      'wf.d2.btn': 'Reservar Día 2 — 140€',

      'wf.pair.title': 'Curso por Parejas',
      'wf.pair.dur': '/ 3 horas (150€/pers)',
      'wf.pair.desc': 'También puedes hacer la jornada de iniciación con un amigo o pareja y compartir la experiencia.',
      'wf.pair.li1': 'Instrucción compartida para 2 personas.',
      'wf.pair.li2': 'Conceptos básicos de seguridad, viento y ceñida.',
      'wf.pair.li3': 'Mecanización en tierra y práctica activa en agua plana.',
      'wf.pair.li4': 'Todo el material técnico F-One / Manera incluido.',
      'wf.pair.btn': 'Reservar Parejas — 300€',

      // Parawing Cards
      'pw.d1.title': 'Día 1 · Iniciación Parawing',
      'pw.d1.desc': 'Misma metodología progresiva en dos jornadas: mecanización en tierra y traslado directo al agua.',
      'pw.d1.li1': 'Posición de ceñida (upwind) y de deriva (downwind).',
      'pw.d1.li2': 'Navegación, cambio de dirección, manos y pies.',
      'pw.d1.li3': 'Paso de rodillas a ponerse de pie y bombeo de tabla.',
      'pw.d1.li4': 'Práctica guiada en el agua para mecanizar movimientos.',

      'pw.d2.desc': 'Repaso del Día 1 y foco en bombeo para experimentar la velocidad en la tabla y los primeros vuelos.',
      'pw.d2.li1': 'Repaso completo de las maniobras del primer día.',
      'pw.d2.li2': 'Bombeo de parawing y tabla para despegar sobre el foil.',
      'pw.d2.li3': 'Objetivos cumplidos al ejecutar bien la técnica de bombeo.',
      'pw.d2.li4': 'Curso adicional disponible para consolidar el vuelo.',

      'pw.pack.title': 'Pack Completo / Parejas',
      'pw.pack.dur': '/ 2 jornadas (5h)',
      'pw.pack.desc': 'Reserva las dos jornadas juntas o consulta modalidad en pareja para aprender Parawing desde cero.',
      'pw.pack.li1': '3 horas Día 1 + 2 horas Día 2 a 70 €/h.',
      'pw.pack.li2': 'Adaptación total al nivel previo del alumno.',
      'pw.pack.li3': 'Material completo y comunicación por radio-casco.',
      'pw.pack.li4': 'Posibilidad de formato compartido bajo consulta.',
      'pw.pack.btn': 'Reservar Pack 2 Días — 350€',

      // Snowkite Cards
      'sk.d1.badge': 'Jornada 1 · Iniciación',
      'sk.d1.title': 'Día 1 · Iniciación Snowkite',
      'sk.rate.snow': '<strong>80 €/h</strong> en nieve <span>(sesiones de 3 a 4h)</span>',
      'sk.rate.field': '<strong>70 €/h</strong> en campa o playa <span>(sesiones de 2 a 3h)</span>',
      'sk.d1.desc': 'Mecanización del kite en nieve o en campa, nociones aerodinámicas y control autónomo con seguridad.',
      'sk.d1.li1': 'Aerodinámica: vientos de valle, meteorológicos, térmicos, altura y ventana de viento.',
      'sk.d1.li2': 'Subir/bajar el kite de forma autónoma con 5.ª línea y asegurarlo en la nieve.',
      'sk.d1.li3': 'Ceñida (upwind), deriva (downwind) en plano o poca pendiente, navegación y cambios de dirección.',
      'sk.d1.li4': 'Transición sentado a de pie (snowboard) o desplazamiento lateral (esquís).',
      'sk.d1.li5': 'Subida con ochos o kiteloops y bajada en el borde de la ventana apoyándonos en la cometa.',
      'sk.d1.btn': 'Solicitar / Reservar Día 1',

      'sk.d2.badge': 'Jornada 2 · Perfeccionamiento',
      'sk.d2.title': 'Día 2 · Perfeccionamiento Snowkite',
      'sk.d2.desc': 'Repaso completo del primer día y evolución hacia pendientes con mayor inclinación y control de potencia.',
      'sk.d2.li1': 'Repaso de seguridad, 5.ª línea y maniobras del Día 1.',
      'sk.d2.li2': 'Paso a pendientes con más inclinación para gestionar la potencia del kite en subida.',
      'sk.d2.li3': 'Cambios de dirección y control de velocidad en bajada apoyándonos en el kite.',
      'sk.d2.li4': 'Objetivos cumplidos al ejecutar correctamente todos los movimientos.',
      'sk.d2.btn': 'Solicitar / Reservar Día 2',

      // Post-course support
      'support.badge': 'Después del Curso',
      'support.title': 'Acompañamiento y Progresión Continua',
      'support.subtitle': 'Nuestro trabajo no termina al acabar las dos jornadas: seguimos contigo en tu evolución.',
      'support.c1.title': 'Material de Compra o Alquiler con Supervisión',
      'support.c1.desc': 'Una vez seas capaz de elevarte, te ofrecemos material de compra o alquiler para que sigas practicando por tu cuenta lo aprendido en el curso con una pequeña supervisión puntual.',
      'support.c2.title': 'Spots y Previsiones Meteorológicas',
      'support.c2.desc': 'La escuela te acompaña también cuando ya navegas con tu propio material, indicándote los lugares y las previsiones meteorológicas de los diferentes spots apropiados para tu nivel.',

      // Spots
      'spots.badge': 'Spots de navegación',
      'spots.title': 'Embalse de Ullibarri-Gamboa',
      'spots.subtitle': 'Damos los cursos en el embalse de Ullibarri, con sus 146 hm³ el embalse más grande del País Vasco, a 12 km al NE de Vitoria-Gasteiz. Gracias a la orografía que rodea el embalse, son navegables los vientos del Norte y los Sures, Surestes y Suroestes. Ullibarri es uno de los pocos lugares de Euskadi donde podemos aprovechar los vientos del Sur para navegar. Todas las zonas están apartadas de las zonas de baño, con agua plana ideal para el aprendizaje.',
      'spots.tab.garaio': 'Garaio <span style="font-weight:400; font-size:0.8rem; opacity:0.85;">(Spot habitual)</span>',

      // Material & Gallery
      'gear.badge': 'Equipamiento Técnico',
      'gear.title': 'Material Wingfoil y Accesorios',
      'gallery.badge': 'Multimedia',
      'gallery.title': 'Galería en Acción en Ullibarri',

      // FAQ
      'faq.badge': 'FAQ / Dudas',
      'faq.title': 'Preguntas Frecuentes',
      'faq.subtitle': '¿Tienes dudas sobre cómo empezar en el Wingfoil? Aquí damos respuesta a las preguntas más habituales sobre seguridad, edad, viento y requisitos mínimos.',
      'faq.search': 'Buscar preguntas (ej: viento, edad, nadar)...',
      'faq.q1': '¿Qué edad hay que tener para poder empezar a hacer Wingfoil?',
      'faq.a1': 'Con el material adecuado, el Wingfoil es un deporte que no tiene edad. Se puede aprender desde los 12 años aproximadamente y, por arriba, ¡lo que tu cuerpo aguante! De hecho, el Wingfoil está siendo el deporte náutico al que están regresando deportistas que por edad abandonaron el Windsurf o el Kitesurf — y también el que muchos descubren al jubilarse. Te sorprenderías de la cantidad de personas de más de 65 años que han encontrado en el Wingfoil ese deporte que siempre soñaron y que aún pueden practicar.',
      'faq.q2': '¿Qué pasa si en mitad del curso se quita el viento?',
      'faq.a2': 'El tiempo que falte para su finalización bien se recupera otro día, bien se devuelve la parte proporcional del tiempo no consumido.',
      'faq.q3': '¿Hay que saber nadar?',
      'faq.a3': 'Sí, es necesario saber nadar. El chaleco de flotación y el neopreno ayudan, pero no sustituyen a saber nadar. La escuela dispone de chalecos para todos los alumnos.',
      'faq.q4': '¿El wingfoil es un deporte peligroso o agresivo?',
      'faq.a4': 'Como casi todos los deportes, tiene sus riesgos, pero la prudencia y el conocimiento los minimizan. A pesar de que pueda parecer una actividad peligrosa, con la técnica que se enseña en los cursos y aprendiendo en un pantano de agua plana, el aprendizaje puede hacerse de forma progresiva y controlada.',
      'faq.q5': '¿Cuánto tiempo se tarda en aprender?',
      'faq.a5': 'No hay una fórmula concreta: en las primeras 3 horas se adquieren las bases para desenvolverte con seguridad en el agua. A partir de ahí, el número de sesiones necesarias para ganar autonomía depende de cada alumno — la edad, la experiencia previa en deportes de viento y la habilidad personal influyen en el ritmo de progresión. Por eso adaptamos cada curso a las condiciones de cada alumno.',
      'faq.q6': '¿Todo el mundo puede hacer Wingfoil?',
      'faq.a6': '¡Todo el mundo puede hacer Wingfoil! Por eso es el deporte náutico que más está explotando en todo el mundo. Cada vez más niños y mayores lo practican porque, aunque parece un deporte de fuerza, con la técnica y enseñanza adecuada no requiere de esa fuerza aparente, ni es agresivo con el cuerpo.',

      // Contact
      'contact.badge': 'Contacto directo',
      'contact.title': 'Escríbenos tu Consulta',
      'contact.subtitle': 'Rellena el siguiente formulario para consultar disponibilidad de fechas, tarifas de grupos o solicitar asesoramiento técnico para compra de material F-One o Manera.',
      'contact.form_title': 'Formulario de Contacto',
      'contact.name': 'Nombre Completo <span style="color: #ef4444;">*</span>',
      'contact.name_ph': 'Escribe tu nombre...',
      'contact.email': 'Correo Electrónico <span style="color: #ef4444;">*</span>',
      'contact.phone': 'Teléfono de Contacto',
      'contact.phone_ph': 'Ej: 600 000 000',
      'contact.msg': 'Mensaje o Consulta <span style="color: #ef4444;">*</span>',
      'contact.msg_ph': 'Cuéntanos tu nivel previo, fechas deseadas o dudas...',
      'contact.submit': 'Enviar Mensaje',
      'contact.other': 'Otros Canales',

      // Modal & Footer & Cookies
      'modal.choose': 'Elige cómo prefieres completar tu reserva:',
      'modal.stripe': 'Pagar con Tarjeta (Stripe)',
      'modal.secure': 'Seguro',
      'modal.form': 'Reservar sin pago previo (Formulario)',
      'modal.ssl': 'Pasarela encriptada SSL &middot; Cancelación o cambio de fecha flexible por meteorología.',
      'footer.tagline': 'Aprende Wingfoil en el pantano de Ullibarri, Álava.',
      'cookie.text': '<strong>Uso de cookies:</strong> Utilizamos cookies analíticas anónimas para medir el tráfico y mejorar la experiencia. <a href="#" id="link-cookie-policy">Ver Política</a>.',
      'cookie.accept': 'Aceptar',
      'cookie.reject': 'Rechazar',
      'mobile.cta': 'Reservar Curso de Wingfoil'
    },

    en: {
      // Nav
      'nav.about': 'About Us',
      'nav.school': 'School',
      'nav.spots': 'Spots',
      'nav.gear': 'Gear',
      'nav.gallery': 'Gallery',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',

      // Hero & About
      'hero.subtitle': 'Learn Wingfoil, Parawing and Snowkite with an instructor via radio helmet watching your progress at all times. Two-day courses on flat water, open fields or snow at the Ullibarri-Gamboa reservoir and top spots in the Basque Country.',
      'hero.cta_courses': 'View Courses',
      'hero.cta_contact': 'Contact Us',
      'about.title': 'About Us<br><span class="highlight-teal">Wingfoil Euskadi School</span>',
      'about.p1': 'Wingfoiling combines a handheld wing with a hydrofoil that lifts the board above the water, creating a unique sensation of flight. Although it may look complex from the outside, with the right technique it is learned progressively and safely.',
      'about.p2': 'We are <strong>Wingfoil Euskadi</strong>, a school specialized in teaching <strong>Wingfoil, Parawing and Snowkite</strong>, with our water base at the Ullibarri-Gamboa reservoir in Álava.',
      'about.p3': 'We chose this setting because its flat-water conditions and unique orography allow us to sail in multiple wind directions, including Southerly winds—giving us more opportunities to adapt every session to the day’s conditions.',
      'about.p4': 'Our goal is simple: <strong>that you learn, enjoy, and become able to ride independently</strong>.',
      'about.p5': 'Whether you are starting from scratch or already riding and looking to refine your technique, <strong>we tailor every session to your level, experience and goals</strong>.',
      'about.cta': 'More about classes',

      // School Section
      'school.badge': 'Our Courses · 2 Days',
      'school.title': 'Learn Wingfoil, Parawing & Snowkite',
      'school.subtitle': 'Our courses consist of <strong>two days</strong>: the first is for <strong>beginners</strong>, and the second is for <strong>advanced training</strong>, tailored to your pace with ongoing support after the course.',

      // Wingfoil Cards (Xabi's English text)
      'wf.d1.badge': 'Day 1 · 70 €/h',
      'wf.d1.title': 'Day 1 · Beginners',
      'wf.d1.dur': '/ 3 hours (70€/h)',
      'wf.d1.desc': 'The first day focuses on practicing the movements on land, which will then be executed on the water to help the student internalize them.',
      'wf.d1.li1': 'Upwind and downwind positions.',
      'wf.d1.li2': 'Navigation, changing direction, switching hands and feet.',
      'wf.d1.li3': 'Transitioning from knees to standing on the board.',
      'wf.d1.li4': 'Pumping the wing and board on land and on the water.',
      'wf.d1.li5': 'All F-One / Manera gear and radio helmet included.',
      'wf.d1.btn': 'Book Day 1 — 210€',

      'wf.d2.badge': 'Day 2 · 70 €/h',
      'wf.d2.title': 'Day 2 · Advanced Training',
      'wf.d2.dur': '/ 2 hours (70€/h)',
      'wf.d2.desc': 'All movements from the first day are reviewed, with a focus on pumping the wing and board to experience speed and your first flights.',
      'wf.d2.li1': 'Full review of all Day 1 movements and transitions.',
      'wf.d2.li2': 'Focused training on pumping the wing and the board.',
      'wf.d2.li3': 'Course objectives met when pumping movements are executed well, even if not yet airborne.',
      'wf.d2.li4': 'Follow-up advanced training course available to solidify pumping and flight.',
      'wf.d2.btn': 'Book Day 2 — 140€',

      'wf.pair.title': 'Couples / Duo Course',
      'wf.pair.dur': '/ 3 hours (150€/pers)',
      'wf.pair.desc': 'You can also take the beginner session with a friend or partner and share the experience on the water.',
      'wf.pair.li1': 'Shared instruction for 2 people.',
      'wf.pair.li2': 'Safety fundamentals, wind theory and upwind technique.',
      'wf.pair.li3': 'Land drills and active practice on flat water.',
      'wf.pair.li4': 'Full F-One / Manera equipment included.',
      'wf.pair.btn': 'Book Duo — 300€',

      // Parawing Cards
      'pw.d1.title': 'Day 1 · Parawing Beginners',
      'pw.d1.desc': 'Same two-day progressive methodology: practicing movements on land and transferring them directly to the water.',
      'pw.d1.li1': 'Upwind and downwind positions.',
      'pw.d1.li2': 'Navigation, changing direction, switching hands and feet.',
      'pw.d1.li3': 'Transitioning from knees to standing and board pumping.',
      'pw.d1.li4': 'Guided water practice to internalize every movement.',

      'pw.d2.desc': 'Day 1 review and focus on pumping to experience board speed and your first flights on the foil.',
      'pw.d2.li1': 'Complete review of Day 1 maneuvers.',
      'pw.d2.li2': 'Pumping the parawing and board to lift onto the foil.',
      'pw.d2.li3': 'Objectives met when pumping movements are executed cleanly.',
      'pw.d2.li4': 'Additional advanced course available to consolidate flight.',

      'pw.pack.title': 'Full 2-Day Pack / Duo',
      'pw.pack.dur': '/ 2 days (5h)',
      'pw.pack.desc': 'Book both days together or ask about our duo option to learn Parawing from scratch.',
      'pw.pack.li1': '3 hours Day 1 + 2 hours Day 2 at 70 €/h.',
      'pw.pack.li2': 'Fully adapted to the student’s previous experience.',
      'pw.pack.li3': 'Complete equipment and radio-helmet coaching.',
      'pw.pack.li4': 'Shared format available upon request.',
      'pw.pack.btn': 'Book 2-Day Pack — 350€',

      // Snowkite Cards
      'sk.d1.badge': 'Day 1 · Beginners',
      'sk.d1.title': 'Day 1 · Snowkite Beginners',
      'sk.rate.snow': '<strong>80 €/h</strong> on snow <span>(3 to 4h sessions)</span>',
      'sk.rate.field': '<strong>70 €/h</strong> on field or beach <span>(2 to 3h sessions)</span>',
      'sk.d1.desc': 'Practicing kite handling on snow or open grass, basic aerodynamics, and autonomous safety control.',
      'sk.d1.li1': 'Aerodynamics: valley, meteorological and thermal winds, altitude effects, and wind window.',
      'sk.d1.li2': 'Autonomous kite launch/landing using the 5th line and securing the kite on snow.',
      'sk.d1.li3': 'Upwind and downwind on flat or gentle slopes, riding, and changing direction.',
      'sk.d1.li4': 'Sitting-to-standing transitions (snowboard) or lateral movement (skis).',
      'sk.d1.li5': 'Climbing with figure-eights or kiteloops and descending with the kite at the edge of the window.',
      'sk.d1.btn': 'Request / Book Day 1',

      'sk.d2.badge': 'Day 2 · Advanced Training',
      'sk.d2.title': 'Day 2 · Snowkite Advanced',
      'sk.d2.desc': 'Full review of Day 1 and progression to steeper slopes to manage kite power and downhill speed.',
      'sk.d2.li1': 'Review of safety, 5th line, and all Day 1 maneuvers.',
      'sk.d2.li2': 'Moving to steeper slopes to familiarize yourself with kite power while climbing.',
      'sk.d2.li3': 'Direction changes and downhill speed control supported by the kite.',
      'sk.d2.li4': 'Course objectives met when all movements are executed cleanly.',
      'sk.d2.btn': 'Request / Book Day 2',

      // Post-course support (Xabi's English text)
      'support.badge': 'After the Course',
      'support.title': 'Ongoing Support & Progression',
      'support.subtitle': 'Our support continues after your two-day course as you gain independence.',
      'support.c1.title': 'Equipment Purchase or Rental with Supervision',
      'support.c1.desc': 'Once you are able to take to the air, equipment is offered for purchase or rental so you can continue practicing what you learned in the course on your own, with occasional supervision.',
      'support.c2.title': 'Spots & Weather Forecasts',
      'support.c2.desc': 'The school will also support you in your learning process with your own equipment, indicating locations and weather forecasts for the different spots considered appropriate for your level.',

      // Spots
      'spots.badge': 'Sailing Spots',
      'spots.title': 'Ullibarri-Gamboa Reservoir',
      'spots.subtitle': 'We teach at the Ullibarri reservoir, the largest in the Basque Country (146 hm³), 12 km NE of Vitoria-Gasteiz. Thanks to the surrounding terrain, North as well as South, Southeast and Southwest winds are sailable. All areas are away from swimming zones, offering ideal flat water for learning.',
      'spots.tab.garaio': 'Garaio <span style="font-weight:400; font-size:0.8rem; opacity:0.85;">(Main spot)</span>',

      // Material & Gallery
      'gear.badge': 'Technical Gear',
      'gear.title': 'Wingfoil Gear & Accessories',
      'gallery.badge': 'Media',
      'gallery.title': 'Action Gallery at Ullibarri',

      // FAQ
      'faq.badge': 'FAQ',
      'faq.title': 'Frequently Asked Questions',
      'faq.subtitle': 'Have questions about getting started? Here we answer the most common questions about safety, age, wind and minimum requirements.',
      'faq.search': 'Search questions (e.g. wind, age, swimming)...',
      'faq.q1': 'What age do you need to be to start Wingfoiling?',
      'faq.a1': 'With the right equipment, Wingfoiling has no age limit. You can learn from around 12 years old and keep going as long as your body allows. Many former windsurfers, kitesurfers and retirees over 65 are discovering Wingfoiling as an accessible, enjoyable water sport.',
      'faq.q2': 'What happens if the wind drops halfway through the course?',
      'faq.a2': 'Any remaining course time is either rescheduled for another day or refunded proportionally.',
      'faq.q3': 'Do I need to know how to swim?',
      'faq.a3': 'Yes, swimming ability is required. Impact vests and wetsuits help with buoyancy, but do not replace knowing how to swim. The school provides vests for all students.',
      'faq.q4': 'Is wingfoiling a dangerous or aggressive sport?',
      'faq.a4': 'Like any water sport it carries some risk, but proper technique and flat-water learning minimize it. At the reservoir, progression is controlled and safe.',
      'faq.q5': 'How long does it take to learn?',
      'faq.a5': 'In the first 3 hours you build the foundation to handle yourself safely on the water. From there, progression depends on age, previous board/wind sport experience, and personal pace—which is why we adapt every session to each student.',
      'faq.q6': 'Can everyone do Wingfoil?',
      'faq.a6': 'Yes! With proper technique and equipment, Wingfoiling does not require brute strength and is gentle on the body.',

      // Contact
      'contact.badge': 'Direct Contact',
      'contact.title': 'Send Us Your Inquiry',
      'contact.subtitle': 'Fill out the form below to check available dates, group rates, or request technical advice for purchasing F-One or Manera gear.',
      'contact.form_title': 'Contact Form',
      'contact.name': 'Full Name <span style="color: #ef4444;">*</span>',
      'contact.name_ph': 'Enter your name...',
      'contact.email': 'Email Address <span style="color: #ef4444;">*</span>',
      'contact.phone': 'Phone Number',
      'contact.phone_ph': 'e.g. +34 600 000 000',
      'contact.msg': 'Message or Inquiry <span style="color: #ef4444;">*</span>',
      'contact.msg_ph': 'Tell us your previous experience, preferred dates or questions...',
      'contact.submit': 'Send Message',
      'contact.other': 'Other Channels',

      // Modal & Footer & Cookies
      'modal.choose': 'Choose how you prefer to complete your booking:',
      'modal.stripe': 'Pay by Card (Stripe)',
      'modal.secure': 'Secure',
      'modal.form': 'Pre-book without payment (Form)',
      'modal.ssl': 'SSL encrypted checkout &middot; Flexible rescheduling due to weather conditions.',
      'footer.tagline': 'Learn Wingfoil at the Ullibarri-Gamboa reservoir, Álava.',
      'cookie.text': '<strong>Cookie notice:</strong> We use anonymous analytics cookies to measure traffic and improve your experience. <a href="#" id="link-cookie-policy">View Policy</a>.',
      'cookie.accept': 'Accept',
      'cookie.reject': 'Reject',
      'mobile.cta': 'Book Wingfoil Course'
    }
  };

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    document.documentElement.lang = lang;
    localStorage.setItem('wingfoil_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('wingfoil_lang') || 'es';
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });
    if (saved !== 'es') {
      applyLanguage(saved);
    }
  });
})();
