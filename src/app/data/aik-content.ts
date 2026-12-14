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

export const HERO_IMAGE = {
  src: '/assets/images/hero_aula_caracas_1797243688419.jpg',
  alt: 'Docentes venezolanos colaborando en un aula luminosa en Caracas con vista a las montañas del Ávila, con laptop, prototipos STEAM y pantalla interactiva',
};

export const RETIRED_TEACHER_IMAGE = {
  src: '/assets/images/docente_jubilada_taller_1797243690570.jpg',
  alt: 'Docente venezolana experimentada con cabello canoso guiando un taller práctico con laptop, cuadernos y materiales de oficio junto a participantes',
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
    imageUrl: '/assets/images/ia_venezuela_1797236369087.jpg',
    imageAlt:
      'Docente venezolana planificando clases y estructurando ideas en su laptop y cuaderno dentro de un aula luminosa',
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
    imageUrl: '/assets/images/software_venezuela_1797236369187.jpg',
    imageAlt:
      'Dos educadores venezolanos revisando simulaciones interactivas y un panel conectado en tablet y monitor dentro de un aula moderna',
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
    imageUrl: '/assets/images/hardware_venezuela_1797236369525.jpg',
    imageAlt:
      'Facilitadora venezolana guiando a un estudiante en el armado de un prototipo electrónico STEAM frente a una pantalla interactiva',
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
