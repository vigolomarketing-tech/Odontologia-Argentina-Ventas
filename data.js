// Todo el contenido editable de la web vive acá. // PENDIENTE CLIENTE = dato a confirmar con Marcelo.
const CONFIG = {
  nombre: "Odonto Argentina Ventas",
  titular: "Innova tu clínica. Eleva tu estándar.",
  rubro: "Equipamiento odontológico, insumos e instrumental",
  zona: "Buenos Aires, Argentina",
  descripcion: "Equipamiento odontológico, insumos e instrumental para consultorios y clínicas. Financiación en cuotas y atención directa por WhatsApp.",
  whatsapp: "5491168232081",
  instagram: "https://instagram.com/odonto_argentina_ventas",
  instagramUser: "@odonto_argentina_ventas",
  horarios: "Atención las 24 hs por WhatsApp",
  direccion: "", // PENDIENTE CLIENTE (dirección / showroom)
  mapaUrl: "",   // PENDIENTE CLIENTE
  url: "https://vigolomarketing-tech.github.io/Odontologia-Argentina-Ventas/", // PENDIENTE CLIENTE (dominio final)
  adminPin: "1234", // PENDIENTE: cambiar. En producción el panel usa Supabase.
  colores: { navy: "#0b1f3a", teal: "#19b5c4", sky: "#e8f7fa" },

  pasos: [
    { t: "Elegí tu equipo", d: "Mirá el catálogo y tocá el producto que te interesa." },
    { t: "Consultanos por WhatsApp", d: "Te armamos el presupuesto con la mejor forma de pago." },
    { t: "Recibilo en tu clínica", d: "Coordinamos entrega e instalación en todo el país." }
  ],
  beneficios: [
    { t: "Cuotas sin vueltas", d: "Financiá tu equipamiento en cuotas fijas." },
    { t: "Marcas de confianza", d: "COXO, DTE, Woodpecker, Saevo, Esco, Pioon y más." },
    { t: "Atención 24 hs", d: "Escribinos cuando quieras, te respondemos rápido." },
    { t: "Instalación y soporte", d: "Te acompañamos antes y después de la compra." }
  ],

  categorias: [
    { id: "sillones", n: "Sillones y focos" },
    { id: "radiologia", n: "Radiología" },
    { id: "escaneres", n: "Escáneres y cámaras" },
    { id: "esteril", n: "Esterilización e higiene" },
    { id: "cirugia", n: "Implantes y cirugía" },
    { id: "lasers", n: "Láseres" },
    { id: "endo", n: "Endodoncia y periodoncia" },
    { id: "foto", n: "Fotocurado" },
    { id: "micro", n: "Micromotores y piezas" },
    { id: "compresores", n: "Compresores y aspiración" },
    { id: "lab", n: "Laboratorio" }
  ],

  // precios: [{ txt, v }]  (v = número en ARS). Sin precios => "Consultar".
  productos: [
    { id: "sillon-s203", cat: "sillones", n: "Sillón odontológico S203", d: "Sillón completo con equipo, ideal para consultorio nuevo.", destacado: 1, precios: [{ txt: "Precio", v: 6260000 }] },
    { id: "sillon-917-base", cat: "sillones", n: "Sillón 917 Keju", d: "Sillón con mesa de instrumental y foco LED.", destacado: 1, precios: [] }, // PENDIENTE CLIENTE
    { id: "sillon-917-colibri", cat: "sillones", n: "Sillón 917 Colibrí", d: "Versión Colibrí con bandeja de instrumental.", precios: [] }, // PENDIENTE CLIENTE
    { id: "sillon-918-colgante", cat: "sillones", n: "Sillón 918 Colgante", d: "Equipo colgante, tapizado naranja.", precios: [] }, // PENDIENTE CLIENTE (precio igual al 918 Colibrí en el flyer)
    { id: "sillon-918-colibri", cat: "sillones", n: "Sillón 918 Colibrí", d: "Equipo Colibrí, tapizado naranja.", precios: [] }, // PENDIENTE CLIENTE
    { id: "equipo-dtc325-colgante", cat: "sillones", n: "Equipo DTC-325 Colgante", d: "Foco de 4 LEDs con sensor, pedal multifunción, 3 salidas neumáticas.", precios: [] },
    { id: "equipo-dtc325-colibri", cat: "sillones", n: "Equipo DTC-325 Colibrí", d: "Comando en platina, triple jeringa y banqueta CX-009.", precios: [] },
    { id: "focos-vafu-btmarathon", cat: "sillones", n: "Focos LED VAFU + micromotor BTMarathon", d: "Focos de 6 y 12 LEDs, modelo KL-02 y KL-03.", precios: [] },

    { id: "saevo-slim", cat: "radiologia", n: "Radiovisiógrafo Saevo Slim", d: "Sensor digital intraoral delgado, alta definición.", destacado: 1, precios: [{ txt: "12 cuotas de", v: 161916 }] },
    { id: "combo-saevo", cat: "radiologia", n: "Combo Saevo (sensor + equipo)", d: "Combo para equiparte con sensor y equipo en cuotas.", precios: [{ txt: "12 cuotas de", v: 358667 }, { txt: "Contado", v: 3199000 }] }, // PENDIENTE CLIENTE: confirmar qué incluye
    { id: "sensor-digital-dte-h1", cat: "radiologia", n: "Sensor digital DTE I-Sensor H1", d: "Certificado IP68, resistente a polvo y agua, con IA.", precios: [] },
    { id: "isensor-woodpecker", cat: "radiologia", n: "I-Sensor Woodpecker", d: "Sensor intraoral de bordes redondeados.", precios: [] },
    { id: "rx-mini-ray", cat: "radiologia", n: "RX portátil Mini Ray", d: "Equipo de rayos portátil, liviano y de uso simple.", destacado: 1, precios: [] },
    { id: "rx-portatil-air", cat: "radiologia", n: "RX portátil Air", d: "Rayos X portátil Woodpecker.", precios: [{ txt: "Precio", v: 1990000 }] },
    { id: "rx-pared-foto", cat: "radiologia", n: "RX de pared", d: "Equipo de rayos X con brazo de pared.", precios: [] },
    { id: "rx-techo-foto", cat: "radiologia", n: "RX de techo", d: "Equipo de rayos X con brazo de techo.", precios: [] },
    { id: "rx-modelos-dsj", cat: "radiologia", n: "RX Dental San Justo", d: "Modelos de pared, techo (3 brazos) y rodante.", precios: [] },
    { id: "digitalizador-rx-iscan", cat: "radiologia", n: "Digitalizador RX I-Scan DTE", d: "Pantalla táctil de 7 pulgadas, resolución ultra alta.", precios: [] },

    { id: "escaner-coxo-dl300p", cat: "escaneres", n: "Escáner intraoral COXO DL-300P", d: "Escáner 3D para flujo digital completo.", destacado: 1, precios: [{ txt: "Precio", v: 508250 }] },
    { id: "camara-intraoral-hdi220c", cat: "escaneres", n: "Cámara intraoral HDI-220C", d: "Lente profesional, 6 LEDs, botones de comando.", precios: [] },
    { id: "camara-intraoral-hdi712d", cat: "escaneres", n: "Cámara intraoral HDI-712D", d: "Zoom 3D, excelente enfoque en dientes posteriores.", precios: [] },
    { id: "kit-multimedia-dte", cat: "escaneres", n: "Kit multimedia CX", d: "Cámara intraoral con pantalla, 17 pulgadas.", precios: [] },

    { id: "autoclave-21l-saevo", cat: "esteril", n: "Autoclave Saevo 21 L", d: "Esterilización rápida y segura para tu consultorio.", destacado: 1, precios: [{ txt: "12 cuotas de", v: 212962 }] },
    { id: "autoclave-23l-esco", cat: "esteril", n: "Autoclave Esco 23 L", d: "Autoclave con pantalla digital.", precios: [] },
    { id: "lavadora-langee", cat: "esteril", n: "Lavadora ultrasónica Langee", d: "Limpieza de instrumental por ultrasonido.", precios: [] },

    { id: "implanter", cat: "cirugia", n: "Implanter", d: "Motor para cirugía de implantes.", precios: [] },
    { id: "motor-implantes-coxo", cat: "cirugia", n: "Motor de implantes COXO", d: "Contra ángulos 20:1, 1:5, 16:1 y 4:1, luz LED.", precios: [] },
    { id: "piezosurgery-woodpecker", cat: "cirugia", n: "Piezosurgery Woodpecker", d: "Cirugía ultrasónica de precisión.", precios: [{ txt: "6 cuotas de", v: 621600 }] },
    { id: "electrobisturi-art", cat: "cirugia", n: "Electrobisturí ART", d: "Electrobisturí con accesorios.", precios: [{ txt: "6 cuotas de", v: 506600 }] },
    { id: "sierra-oscilante-202c11", cat: "cirugia", n: "Pieza quirúrgica sierra oscilante", d: "Ideal para cortar hueso. Reducción 4:1.", precios: [] },
    { id: "sierra-sagital-202c11", cat: "cirugia", n: "Pieza quirúrgica sierra sagital", d: "Ideal para cortar hueso. Reducción 4:1.", precios: [] },
    { id: "hemosuctor-greeloy-gsm400", cat: "cirugia", n: "Hemosuctor Greeloy GS-M400", d: "Aspiración silenciosa (55 dB).", precios: [] },

    { id: "laser-pioon-h1", cat: "lasers", n: "Láser Pioon H1", d: "Láser de diodo con pantalla táctil.", destacado: 1, precios: [] }, // PENDIENTE: specs distintas entre flyers
    { id: "laser-diodo-h1-pioon", cat: "lasers", n: "Láser de diodo H1", d: "Endodoncia, periodoncia, cirugía y blanqueamiento.", precios: [] },
    { id: "laser-diodo-s1-pioon", cat: "lasers", n: "Láser de diodo S1", d: "3 longitudes de onda, pantalla táctil.", precios: [] },
    { id: "helipen-blue-pioon", cat: "lasers", n: "Láser Helipen Blue inalámbrico", d: "Longitud de onda 450–650 nm.", precios: [] },
    { id: "helipen-red-pioon", cat: "lasers", n: "Láser Helipen Red inalámbrico", d: "Longitud de onda 980–650 nm.", precios: [] },
    { id: "wplx-16-plus", cat: "lasers", n: "WPLX 16 Plus Woodpecker", d: "Equipo láser Woodpecker.", precios: [{ txt: "12 cuotas de", v: 970833 }] },
    { id: "kit-pbm-gemini", cat: "lasers", n: "Kit adaptador PBM para láser Gemini", d: "Fotobiomodulación con pieza de mano.", precios: [] },

    { id: "cavitador-d2-led", cat: "endo", n: "Cavitador D2 LED + bomba de agua", d: "Cavitador ultrasónico con depósito.", precios: [] },
    { id: "cavitador-d6-led", cat: "endo", n: "Cavitador D6 LED", d: "6 tips incluidos, pedal incluido.", precios: [] },
    { id: "cavitador-d6-perio-endo", cat: "endo", n: "Cavitador LED Perio Endo D6", d: "Perio y endodoncia en un solo equipo.", precios: [] },
    { id: "cavitador-pt3-dte", cat: "endo", n: "Cavitador Perio Endo PT3", d: "Suministro de agua automático, vibración elíptica.", precios: [] },
    { id: "cavitador-pt3-dte-b", cat: "endo", n: "Cavitador Perio Endo PT3 DTE", d: "Caja de acero inoxidable autoclavable.", precios: [] },
    { id: "cavitador-pt5-dte", cat: "endo", n: "Cavitador Perio Endo PT5", d: "2 tanques de agua, 7 tips perio.", precios: [] },
    { id: "cavitador-pta-dte", cat: "endo", n: "Cavitador + aeropulidor PT-A", d: "Ultrasonido y aeropulido en un equipo.", precios: [] },
    { id: "cavitador-s6-dte", cat: "endo", n: "Cavitador DTE S6 + bomba de agua", d: "Pantalla digital y bomba de agua.", precios: [] },
    { id: "endo-motor-pace-dte", cat: "endo", n: "Motor de endodoncia inalámbrico DTE", d: "4 modos de trabajo, contra ángulo 6:1.", precios: [] },
    { id: "motor-endo-smart-pro", cat: "endo", n: "Motor de endodoncia Endo S-Mart Pro", d: "Motor Woodpecker de alta precisión.", precios: [{ txt: "3 cuotas de", v: 456000 }] },
    { id: "aeropulidor-aph", cat: "endo", n: "Aeropulidor AP-H", d: "Aeropulido supragingival Woodpecker.", precios: [] },

    { id: "lampara-bcure-dte", cat: "foto", n: "Lámpara B-Cure DTE", d: "5 modos de trabajo, hasta 3000 mW/cm².", precios: [] },
    { id: "lampara-olight-dte", cat: "foto", n: "Lámpara O-Light II DTE", d: "Fotocurado en 1 segundo.", precios: [] },
    { id: "lampara-ostar-dte", cat: "foto", n: "Lámpara LED O-Star DTE", d: "7 modos, base de carga con radiómetro.", precios: [] },
    { id: "led-h-ortodoncia", cat: "foto", n: "Lámpara LED H ortodoncia", d: "Fotocurado inalámbrico para ortodoncia.", precios: [{ txt: "3 cuotas de", v: 99900 }] },
    { id: "soluciones-valo", cat: "foto", n: "Soluciones VALO", d: "Radiovisiógrafo y fotocurado VALO Base, X y Grand.", precios: [] },

    { id: "micromotor-a50", cat: "micro", n: "Micromotor A-50", d: "Micromotor eléctrico con pieza de mano.", precios: [] },
    { id: "micromotor-micronx", cat: "micro", n: "Micromotor MicroNX", d: "Hasta 10 W, cable espiral.", precios: [] },
    { id: "micromotor-mt3-dte", cat: "micro", n: "Micromotor multiplicador MT-3 DTE", d: "Pantalla táctil, incluye contra ángulo 1:5 con luz LED.", precios: [] },
    { id: "turbina-1-5", cat: "micro", n: "Contra ángulo 1:5 Woodpecker", d: "Multiplicador rojo con luz.", precios: [] },
    { id: "turbina-beyes", cat: "micro", n: "Turbina Beyes Airblight LED", d: "Luz LED, rodamientos de cerámica, 380.000 rpm.", precios: [] },
    { id: "kit-stripping-besto", cat: "micro", n: "Kit stripping Besto", d: "Tiras de desgaste interproximal.", precios: [] },

    { id: "compresor-cx800-ficha", cat: "compresores", n: "Compresor silencioso 1.1 HP CX-800", d: "Bajo nivel de sonoridad, capacidad 30 L.", destacado: 1, precios: [] },
    { id: "hemosuctor-egeo", cat: "compresores", n: "Hemosuctor Egeo", d: "Equipo de aspiración quirúrgica.", precios: [] },

    { id: "termoformadora-jintai-jt18", cat: "lab", n: "Termoformadora Jintai JT18", d: "Unidad portátil con poderosa bomba de succión.", precios: [] }
  ],

  testimonios: [
    { img: "cliente-guadalupe", n: "Dra. Guadalupe" },
    { img: "cliente-maria", n: "Dra. María" },
    { img: "cliente-andres", n: "Dr. Andrés Gelfo" },
    { img: "cliente-ines", n: "Dra. Inés" },
    { img: "cliente-damian", n: "Dr. Damián" },
    { img: "cliente-rosanna", n: "Dra. Rosanna Ortega" }
  ]
};
