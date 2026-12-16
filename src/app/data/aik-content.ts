export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TriadTool {
  id: 'ia' | 'software' | 'hardware';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  surfaceClass: string;
  workshopFocus: string;
  practicalOutputs: string[];
}

export interface ProgramLevel {
  id: 'nivel-1' | 'nivel-2' | 'nivel-3';
  levelNumber: string;
  title: string;
  focusGoal: string;
  summary: string;
  motto?: string;
  toolsLine: string;
  deliverables: string[];
  idealFor: string;
  durationHint: string;
}

export interface EcosystemValueAdd {
  id: 'cifraflow' | 'certificaciones';
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface FormadoresStep {
  step: string;
  title: string;
  description: string;
}

export interface TradeCategory {
  id:
    | 'gastronomia'
    | 'textil'
    | 'tecnologia'
    | 'administracion'
    | 'oficios'
    | 'recreacion';
  index: string;
  shortLabel: string;
  title: string;
  courses: string[];
}

export const NAV_LINKS: NavLinkItem[] = [
  {label: 'El propósito de formar', href: '#proposito'},
  {label: 'Cómo lo hacemos', href: '#como-lo-hacemos'},
  {label: 'Programas', href: '#programas'},
  {label: 'Docentes Jubilados', href: '#docentes-jubilados'},
  {label: 'Contacto', href: '#contacto'},
];

export interface HeroBannerSlide {
  id: string;
  src: string;
  alt: string;
  shortLabel: string;
  category: string;
  title: string;
  subtitle: string;
  highlights: string[];
}

export const HERO_BANNER_SLIDES: HeroBannerSlide[] = [
  {
    id: 'clase-online-historia',
    src: '/assets/images/aik_original/slider_clase_online_historia.jpg',
    alt: 'Lección Digital Interactiva y Aprendizaje Activo en el Aula',
    shortLabel: 'Lección Digital en Vivo',
    category: 'Educación Activa · Doble Pantalla y Tablets',
    title: 'Lección Digital Interactiva y Aprendizaje Activo en el Aula',
    subtitle:
      'Docentes en vivo guiando lecciones multimedia con pantallas interactivas 3D, mapas históricos digitales y tablets para cada estudiante venezolano.',
    highlights: [
      'Pantalla Táctil 3D',
      'Doble Pantalla y Tablets',
      'Docentes en Vivo',
      'Participación Proactiva',
    ],
  },
  {
    id: 'seminario-edutech',
    src: '/assets/images/aik_original/slider_seminario_edutech.jpg',
    alt: 'Innovación Docente en Vivo con Recursos y Herramientas Digitales',
    shortLabel: 'Seminario Edutech',
    category: 'Herramientas Digitales e Inteligencia Artificial',
    title: 'Innovación Docente en Vivo con Recursos y Herramientas Digitales',
    subtitle:
      'Demostración práctica de herramientas digitales, simuladores interactivos, prototipos STEAM y tecnologías aplicadas al aula escolar.',
    highlights: [
      'Pantallas Interactivas',
      'Edutech Connect',
      'Prototipos STEAM',
      'Simuladores y VR',
    ],
  },
  {
    id: 'capacitacion-docente-circulo',
    src: '/assets/images/aik_original/slider_capacitacion_circulo.jpg',
    alt: 'Círculos Pedagógicos de Formación Docente en Innovación Educativa',
    shortLabel: 'Capacitación Docente',
    category: 'Formación AIK · Círculos Pedagógicos',
    title: 'Círculos Pedagógicos de Formación Docente en Innovación Educativa',
    subtitle:
      'Mesas de trabajo colaborativo y diálogo formativo con educadores venezolanos para repensar dinámicas de enseñanza desde la práctica.',
    highlights: [
      'Diálogo Pedagógico',
      'Docentes Venezolanos',
      'Metodologías Activas',
      'Acompañamiento Directo',
    ],
  },
  {
    id: 'taller-docentes-venezuela',
    src: '/assets/images/aik_original/slider_taller_docentes_venezuela.jpg',
    alt: 'Conferencias y Talleres Interactivos para el Magisterio',
    shortLabel: 'Talleres Prácticos',
    category: 'Formación y Actualización Docente',
    title: 'Conferencias y Talleres Interactivos para el Magisterio',
    subtitle:
      'Facilitación presencial con retroalimentación continua, debate pedagógico y diseño curricular adaptado a la realidad de cada centro.',
    highlights: [
      'Facilitadores Especializados',
      'Interacción Directa',
      'Evaluación Formativa',
      'Adaptabilidad Curricular',
    ],
  },
  {
    id: 'mesa-interactiva-estudiantes',
    src: '/assets/images/aik_original/slider_mesa_interactiva_estudiantes.jpg',
    alt: 'Aprendizaje Activo en Ciencias con Pantallas Táctiles e Interactivas',
    shortLabel: 'Estudiantes Activos',
    category: 'Ciencias y Colaboración en Aula',
    title: 'Aprendizaje Activo en Ciencias con Pantallas Táctiles e Interactivas',
    subtitle:
      'Jóvenes de liceo explorando modelos biológicos tridimensionales y resolviendo retos científicos guiados por sus docentes.',
    highlights: [
      'Mesas Táctiles Interactivas',
      'Modelos 3D en Ciencias',
      'Trabajo Colaborativo',
      'Ciencias Aplicadas',
    ],
  },
];

export const RETIRED_TEACHER_IMAGE = {
  src: '/assets/images/aik_original/slider_capacitacion_circulo.jpg',
  alt: 'Círculo pedagógico de capacitación docente en Venezuela con educadores experimentados compartiendo saberes',
};

export const BRAND_LOGO = {
  src: '/assets/aistudio/Gemini_Generated_Image_aqg4haqg4haqg4ha_e4ddbd7b.jpeg',
  alt: 'Logotipo de AIK Soluciones Estratégicas',
};

export const TRIAD_TOOLS: TriadTool[] = [
  {
    id: 'ia',
    index: '01',
    title: 'Inteligencia Artificial aplicada',
    subtitle: 'Criterio pedagógico y diseño ágil',
    description:
      'Aprende a utilizar la IA dentro de la formación para diseñar propuestas pedagógicas más ágiles, estructurar proyectos propios, optimizar tiempos y descubrir nuevas formas de aportar valor en el entorno educativo.',
    imageUrl: '/assets/images/aik_original/slider_taller_docentes_venezuela.jpg',
    imageAlt:
      'Facilitadores y docentes venezolanos participando en un taller presencial de metodologías activas y evaluación formativa',
    surfaceClass: 'bg-[#DCE7F0]',
    workshopFocus:
      'Talleres prácticos donde cada docente transforma sus objetivos de aprendizaje en secuencias didácticas, rúbricas y recursos originales asistidos por IA con criterio propio.',
    practicalOutputs: [
      'Diseño ágil de unidades y experiencias de aprendizaje',
      'Estructuración de proyectos interdisciplinarios propios',
      'Síntesis de contenidos y adaptación a distintos ritmos de aula',
    ],
  },
  {
    id: 'software',
    index: '02',
    title: 'Software y Entornos Digitales',
    subtitle: 'Continuidad y experiencias conectadas',
    description:
      'Aplicamos simuladores, plataformas interactivas y soluciones como Edutech Connect y CifraFlow: Educación Financiera Gamificada (para niños, jóvenes y adultos) para que docentes y centros educativos gestionen experiencias dinámicas, conectadas y con continuidad más allá de una clase puntual.',
    imageUrl: '/assets/images/aik_original/slider_seminario_edutech.jpg',
    imageAlt:
      'Docentes venezolanos demostrando Edutech Connect, laptops, tablets y herramientas digitales de aprendizaje en el aula',
    surfaceClass: 'bg-[#ECEFF3]',
    workshopFocus:
      'Integración real de entornos digitales en la ruta pedagógica para fomentar cultura financiera con CifraFlow (Educación Financiera Gamificada) y dar seguimiento continuo mediante Edutech Connect.',
    practicalOutputs: [
      'CifraFlow: Educación Financiera Gamificada (para niños, jóvenes y adultos)',
      'Gestión de rutas y seguimiento mediante Edutech Connect',
      'Simuladores interactivos para decisiones reales en el aula',
    ],
  },
  {
    id: 'hardware',
    index: '03',
    title: 'Hardware y Experiencias Tangibles',
    subtitle: 'Del concepto a la demostración en vivo',
    description:
      'Incorporamos pantallas interactivas, prototipos STEAM y recursos de realidad virtual dentro de las prácticas formativas para que las ideas cobren cuerpo, se demuestren en vivo y transformen los espacios de aprendizaje.',
    imageUrl: '/assets/images/aik_original/slider_mesa_interactiva_estudiantes.jpg',
    imageAlt:
      'Docente y estudiantes venezolanos explorando modelos científicos sobre una mesa y pantalla táctil interactiva con tablet y laptop',
    surfaceClass: 'bg-[#DAE9E1]',
    workshopFocus:
      'Prácticas presenciales donde docentes y equipos escolares experimentan con prototipos físicos, pantallas inteligentes y entornos inmersivos listos para llevar al aula.',
    practicalOutputs: [
      'Prototipos modulares STEAM para experimentación directa',
      'Dinámicas colaborativas sobre pantallas interactivas',
      'Exploración guiada con recursos de realidad virtual (VR)',
    ],
  },
];

export const PROGRAM_LEVELS: ProgramLevel[] = [
  {
    id: 'nivel-1',
    levelNumber: 'Nivel 1',
    title: 'Fundamentos y Nueva Mirada',
    focusGoal: 'Renovar el criterio pedagógico y operativo',
    summary:
      'Aplicación de inteligencia artificial para planificación, diseño de experiencias, síntesis y creación de materiales propios.',
    toolsLine: 'Inteligencia Artificial aplicada · Diseño instruccional',
    deliverables: [
      'Revisión del enfoque pedagógico frente a los retos actuales del aula',
      'Flujos prácticos con IA para planificar clases y sintetizar recursos',
      'Creación de un banco inicial de materiales y guías con sello propio',
    ],
    idealFor: 'Docentes y coordinadores que inician su ruta de actualización aplicada',
    durationHint: 'Ruta inicial · Enfoque en criterio y creación propia',
  },
  {
    id: 'nivel-2',
    levelNumber: 'Nivel 2',
    title: 'Diseño de Experiencias y Proyectos',
    focusGoal: 'Mejorar las dinámicas de aula e institucionales',
    summary:
      'Integración de IA + Software (simuladores, plataformas interactivas, Edutech Connect y CifraFlow: Educación Financiera Gamificada) para crear rutas y retos aplicados.',
    toolsLine: 'IA aplicada · Edutech Connect · CifraFlow',
    deliverables: [
      'Diseño de retos y proyectos con seguimiento continuo en plataformas',
      'CifraFlow: Educación Financiera Gamificada para niños, jóvenes y adultos',
      'Estandarización de dinámicas conectadas a través de Edutech Connect',
    ],
    idealFor: 'Equipos docentes y departamentos académicos que buscan continuidad',
    durationHint: 'Ruta intermedia · Enfoque en proyectos y entornos conectados',
  },
  {
    id: 'nivel-3',
    levelNumber: 'Nivel 3',
    title: 'Laboratorios Vivos y Ecosistema',
    focusGoal: 'Transformar espacios y consolidar iniciativas con identidad propia',
    summary:
      'Articulación completa de IA + Software (Edutech Connect y CifraFlow) + Hardware (pantallas interactivas, prototipos STEAM y VR) en entornos demostrativos.',
    motto: '«Aprender haciendo para transformar el entorno real»',
    toolsLine: 'IA + Edutech Connect · CifraFlow · STEAM y VR',
    deliverables: [
      'Puesta en marcha de espacios demostrativos y laboratorios activos',
      'Integración tangible de prototipos STEAM, pantallas y experiencias VR',
      'Consolidación de proyectos educativos y financieros sostenibles',
    ],
    idealFor: 'Colegios y líderes educativos comprometidos con transformar su ecosistema',
    durationHint: 'Ruta avanzada · Enfoque en espacios vivos y autonomía institucional',
  },
];

export const ECOSYSTEM_VALUE_ADDS: EcosystemValueAdd[] = [
  {
    id: 'cifraflow',
    kicker: 'Ecosistema aplicado · Para niños, jóvenes y adultos',
    title: 'CifraFlow: Educación Financiera Gamificada (para niños, jóvenes y adultos)',
    description:
      'Incorporamos CifraFlow como una experiencia de Educación Financiera Gamificada diseñada para niños, jóvenes y adultos. A través de retos dinámicos y simulaciones prácticas, cada participante aprende a planificar presupuestos, gestionar proyectos y tomar decisiones económicas reales.',
    highlights: [
      'Educación Financiera Gamificada (para niños, jóvenes y adultos)',
      'Retos lúdicos, niveles progresivos y aprendizaje práctico en aula o familia',
      'Evaluación de sostenibilidad para proyectos educativos y STEAM',
    ],
    ctaLabel: 'Explorar CifraFlow',
  },
  {
    id: 'certificaciones',
    kicker: 'Valor agregado para educadores',
    title: 'Certificaciones para Docentes',
    description:
      'Cada ruta formativa ofrece certificaciones que acreditan las competencias desarrolladas en inteligencia artificial aplicada, entornos digitales como Edutech Connect y CifraFlow, y experiencias prácticas STEAM, fortaleciendo la proyección profesional de cada docente.',
    highlights: [
      'Acreditación progresiva por niveles de dominio práctico',
      'Respaldo curricular para crecimiento profesional y liderazgo',
      'Portafolio de proyectos reales creados durante la formación',
    ],
    ctaLabel: 'Consultar certificaciones',
  },
];

export const FORMADORES_STEPS: FormadoresStep[] = [
  {
    step: '01',
    title: 'Actualización y Empaquetado del Saber',
    description:
      'Uso de inteligencia artificial y metodologías activas para organizar su experiencia en módulos y talleres claros y atractivos.',
  },
  {
    step: '02',
    title: 'Integración de Software y Recursos Digitales',
    description:
      'Uso de nuestra plataforma educativa, entornos virtuales y simuladores para dictar clases en vivo, híbridas o bajo demanda.',
  },
  {
    step: '03',
    title: 'Respaldo de Espacios y Hardware',
    description:
      'Acceso a laboratorios, pantallas interactivas y equipamiento práctico para demostraciones presenciales de alto valor.',
  },
  {
    step: '04',
    title: 'Vitrina y Monetización Directa',
    description:
      'Publicación de su oferta en el ecosistema AIK para conectar con colegios, jóvenes y adultos y generar ingresos por cada cohorte o mentoría.',
  },
];

export const TRADE_CATEGORIES: TradeCategory[] = [
  {
    id: 'gastronomia',
    index: '01',
    shortLabel: 'Gastronomía y Panadería',
    title: 'Gastronomía, Panadería y Procesamiento Artesanal',
    courses: [
      'Panes y masas básicas de pastelería',
      'Chocolatería y transformación del cacao',
      'Cocina básica e internacional',
      'Técnicas de salsas',
      'Higiene y manipulación de alimentos',
    ],
  },
  {
    id: 'textil',
    index: '02',
    shortLabel: 'Textil y Artesanía',
    title: 'Textil, Moda y Artesanía Productiva',
    courses: [
      'Patronaje y confección de prendas y uniformes',
      'Tejidos artesanales y elaboración de bolsos',
      'Diseño y modelado básico de calzado',
      'Marroquinería',
    ],
  },
  {
    id: 'tecnologia',
    index: '03',
    shortLabel: 'Tecnología e Informática',
    title: 'Tecnología, Telecomunicaciones e Informática',
    courses: [
      'Alfabetización digital aplicada',
      'Diseño de interfaces y herramientas digitales',
      'Soporte técnico básico',
      'Uso productivo de software de oficina e inteligencia artificial',
    ],
  },
  {
    id: 'administracion',
    index: '04',
    shortLabel: 'Administración y Finanzas',
    title: 'Administración, Finanzas y Gestión',
    courses: [
      'Contabilidad básica y presupuestos',
      'Administración de pequeñas unidades económicas',
      'Redacción comercial, ortografía y comunicación efectiva',
      'Atención al usuario',
    ],
  },
  {
    id: 'oficios',
    index: '05',
    shortLabel: 'Oficios Técnicos',
    title: 'Oficios Técnicos, Mantenimiento e Industria',
    courses: [
      'Electricidad básica residencial',
      'Principios de refrigeración y climatización',
      'Lectura e interpretación de planos',
      'Seguridad y salud laboral',
      'Mantenimiento preventivo',
    ],
  },
  {
    id: 'recreacion',
    index: '06',
    shortLabel: 'Recreación y Turismo',
    title: 'Recreación, Bienestar y Turismo Local',
    courses: [
      'Juegos como herramientas de aprendizaje',
      'Actividades recreativas y socioemocionales para el adulto mayor',
      'Guiatura de grupos, ceremonial y protocolo',
      'Turismo local y patrimonio',
    ],
  },
];

export const CONTACT_DETAILS = {
  institutionalEmail: 'aiksolucionesca@gmail.com',
  directEmail: 'ircar.rojas@aiksoluciones.com',
  phoneDisplay: '+58 426-5425290',
  phoneHref: 'tel:+584265425290',
  whatsappHref: 'https://wa.me/584265425290',
  domain: 'aiksoluciones.com',
};

export type MarketplaceCategory = 'tablets' | 'minipc' | 'interactivos' | 'servicio-tecnico';

export interface MarketplaceItem {
  id: string;
  category: MarketplaceCategory;
  categoryLabel: string;
  icon: string;
  name: string;
  subtitle: string;
  description: string;
  specs: string[];
  surfaceClass: string;
  ctaLabel: string;
}

export const MARKETPLACE_CONTACT = {
  phoneDisplay: '+58 414-2011849',
  phoneHref: 'tel:+584142011849',
  whatsappHref: 'https://wa.me/584142011849',
};

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'tablet-aula-10',
    category: 'tablets',
    categoryLabel: 'Tablets',
    icon: 'tablet_mac',
    name: 'Tablet Educativa 10.1" Aula',
    subtitle: 'Para estudiantes, lectura y entornos interactivos',
    description:
      'Equipo ágil y resistente pensado para dinámicas en clase, lectura digital, plataformas educativas y prácticas con CifraFlow.',
    specs: [
      'Pantalla IPS 10.1" HD antirreflejo · 4 GB RAM / 64 GB',
      'Funda protectora reforzada y batería de larga jornada',
      'Lista para plataformas web y aplicaciones educativas AIK',
    ],
    surfaceClass: 'bg-[#DCE7F0]',
    ctaLabel: 'Consultar tablet',
  },
  {
    id: 'tablet-docente-11',
    category: 'tablets',
    categoryLabel: 'Tablets',
    icon: 'tablet_android',
    name: 'Tablet Pro 11" para Docentes',
    subtitle: 'Movilidad, planificación con IA y control en vivo',
    description:
      'Herramienta ligera para docentes y coordinadores que diseñan recursos con inteligencia artificial y proyectan contenidos en el aula.',
    specs: [
      'Pantalla 11" 2K · 8 GB RAM / 128 GB expandible',
      'Compatible con lápiz digital y teclado portátil',
      'Conexión inalámbrica rápida hacia pantallas interactivas',
    ],
    surfaceClass: 'bg-[#ECEFF3]',
    ctaLabel: 'Consultar tablet',
  },
  {
    id: 'minipc-aula-esencial',
    category: 'minipc',
    categoryLabel: 'Mini PC',
    icon: 'desktop_windows',
    name: 'Mini PC Compacta Aula & Gestión',
    subtitle: 'Estación silenciosa de bajo consumo eléctrico',
    description:
      'Computador ultracompacto ideal para escritorios docentes, direcciones escolares, cajas administrativas y puntos de consulta.',
    specs: [
      'Procesador Intel N100 · 8 GB RAM · SSD NVMe 256 GB',
      'Doble salida HDMI 4K · Wi-Fi y puerto Gigabit Ethernet',
      'Montaje VESA discreto detrás de monitores o pantallas',
    ],
    surfaceClass: 'bg-[#DAE9E1]',
    ctaLabel: 'Consultar Mini PC',
  },
  {
    id: 'minipc-lab-steam',
    category: 'minipc',
    categoryLabel: 'Mini PC',
    icon: 'memory',
    name: 'Mini PC Pro Laboratorio STEAM',
    subtitle: 'Alto rendimiento compacto para laboratorios vivos',
    description:
      'Pensada para programación, simuladores educativos, edición multimedia, herramientas de IA y aulas tecnológicas de alto flujo.',
    specs: [
      'Procesador Ryzen 5 / Core i5 · 16 GB RAM · SSD 512 GB',
      'Soporte multipantalla 4K y puertos USB-C / USB 3.2',
      'Preparada para trabajo continuo en laboratorios escolares',
    ],
    surfaceClass: 'bg-[#DCE7F0]',
    ctaLabel: 'Consultar Mini PC',
  },
  {
    id: 'estacion-interactiva-tactil',
    category: 'interactivos',
    categoryLabel: 'Pantallas y Mesas Táctiles',
    icon: 'touch_app',
    name: 'Pantalla y Mesa Interactiva Colaborativa',
    subtitle: 'Superficies táctiles para trabajo en equipo',
    description:
      'Soluciones táctiles multipunto que integran Mini PC y tablets en el aula para demostraciones en vivo y proyectos STEAM.',
    specs: [
      'Panel táctil multipunto 4K con vidrio templado',
      'Pizarra digital integrada y proyección inalámbrica',
      'Compatible con módulos de hardware y realidad virtual',
    ],
    surfaceClass: 'bg-[#ECEFF3]',
    ctaLabel: 'Consultar solución',
  },
  {
    id: 'servicio-tecnico-equipos',
    category: 'servicio-tecnico',
    categoryLabel: 'Servicio Técnico',
    icon: 'build',
    name: 'Diagnóstico y Reparación de Tablets y Mini PC',
    subtitle: 'Mantenimiento preventivo y correctivo especializado',
    description:
      'Revisión técnica integral para extender la vida útil de tablets, Mini PC, laptops y equipos de trabajo docente o personal.',
    specs: [
      'Reparación de pantallas, baterías y puertos de carga',
      'Limpieza interna, cambio de pasta térmica y ampliación SSD/RAM',
      'Optimización de sistema operativo y respaldo de datos',
    ],
    surfaceClass: 'bg-[#DAE9E1]',
    ctaLabel: 'Solicitar servicio técnico',
  },
  {
    id: 'servicio-tecnico-institucional',
    category: 'servicio-tecnico',
    categoryLabel: 'Servicio Técnico',
    icon: 'engineering',
    name: 'Soporte Técnico e Instalación para Escuelas',
    subtitle: 'Puesta a punto de aulas y laboratorios tecnológicos',
    description:
      'Acompañamiento técnico presencial o remoto para instituciones educativas que requieren habilitar, actualizar o mantener sus equipos.',
    specs: [
      'Instalación y cableado de Mini PC, pantallas y redes locales',
      'Configuración masiva de tablets y perfiles educativos',
      'Atención directa y seguimiento técnico al +58 414-2011849',
    ],
    surfaceClass: 'bg-[#DCE7F0]',
    ctaLabel: 'Coordinar soporte',
  },
];

