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

export interface ProfileTrack {
  id: 'docentes' | 'jubilados' | 'escuelas';
  label: string;
  audienceTag: string;
  headline: string;
  description: string;
  keyPoints: {
    title: string;
    detail: string;
  }[];
  ctaLabel: string;
}

export interface EcosystemValueAdd {
  id: 'cifraflow' | 'certificaciones' | 'jubilados';
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  {label: 'El propósito de formar', href: '#proposito'},
  {label: 'Cómo lo hacemos', href: '#como-lo-hacemos'},
  {label: 'Programas', href: '#programas'},
  {label: 'Para docentes y escuelas', href: '#perfiles'},
  {label: 'Contacto', href: '#contacto'},
];

export const HERO_IMAGE = {
  src: '/assets/images/hero_docente_venezuela_1797236690159.jpg',
  alt: 'Docente venezolana adulta liderando una sesión formativa con laptop, prototipo STEAM y pantalla interactiva junto a un colega',
};

export const PURPOSE_IMAGE = {
  src: '/assets/images/proposito_venezuela_1797236367286.jpg',
  alt: 'Educadores y directivos venezolanos reunidos en un taller formativo con materiales didácticos y módulos digitales sobre la mesa',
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
    surfaceClass: 'bg-[#F3F7FD]',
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
      'Aplicamos simuladores, plataformas interactivas y soluciones como Edutech Connect y CifraFlow: Educación Financiera Gamificada (para niños, jóvenes y adultos) para gestionar experiencias conectadas y con continuidad más allá de una clase puntual.',
    imageUrl: '/assets/images/software_venezuela_1797236369187.jpg',
    imageAlt:
      'Dos educadores venezolanos revisando simulaciones interactivas y un panel conectado en tablet y monitor dentro de un aula moderna',
    surfaceClass: 'bg-white',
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
    surfaceClass: 'bg-[#F5F3FB]',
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
      'Integración de IA + Software (simuladores, Edutech Connect y CifraFlow: Educación Financiera Gamificada) para crear rutas y retos aplicados.',
    toolsLine: 'IA aplicada · Edutech Connect · CifraFlow',
    deliverables: [
      'Diseño de retos y proyectos con seguimiento continuo en plataformas',
      'CifraFlow: Educación Financiera Gamificada para niños, jóvenes y adultos',
      'Estandarización de dinámicas conectadas a través de Edutech Connect',
    ],
    idealFor: 'Equipos docentes y departamentos académicos que buscan continuidad',
    durationHint: 'Ruta intermedia · Enfoque en proyectos y CifraFlow',
  },
  {
    id: 'nivel-3',
    levelNumber: 'Nivel 3',
    title: 'Laboratorios Vivos y Ecosistema',
    focusGoal: 'Transformar espacios y consolidar iniciativas con identidad propia',
    summary:
      'Articulación completa de IA + Software (Edutech Connect y CifraFlow: Educación Financiera Gamificada) + Hardware (pantallas interactivas, prototipos STEAM y VR) en entornos demostrativos.',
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
    kicker: 'Ecosistema aplicado',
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
    kicker: 'Valor agregado',
    title: 'Certificaciones para Docentes',
    description:
      'Cada ruta formativa ofrece certificaciones que acreditan las competencias desarrolladas en inteligencia artificial aplicada, entornos digitales como Edutech Connect y CifraFlow Financiero, y experiencias prácticas STEAM.',
    highlights: [
      'Acreditación progresiva por niveles de dominio práctico',
      'Respaldo curricular para crecimiento profesional y liderazgo',
      'Portafolio de proyectos reales creados durante la formación',
    ],
    ctaLabel: 'Consultar certificaciones',
  },
  {
    id: 'jubilados',
    kicker: 'Valor agregado',
    title: 'Propósito para Docentes Jubilados',
    description:
      'La vocación y la experiencia de quienes han dedicado su vida al aula siguen siendo indispensables. Creamos espacios de formación y propósito para que los docentes jubilados transformen su trayectoria en mentoría, proyectos propios y asesoría activa.',
    highlights: [
      'Reconexión activa con herramientas actuales de IA y entornos digitales',
      'Rutas de mentoría intergeneracional y acompañamiento escolar',
      'Autonomía para impulsar talleres, consultorías y educación financiera',
    ],
    ctaLabel: 'Conocer ruta para jubilados',
  },
];

export const PROFILE_TRACKS: Record<'docentes' | 'jubilados' | 'escuelas', ProfileTrack> = {
  docentes: {
    id: 'docentes',
    label: 'Para Docentes',
    audienceTag: 'Crecimiento profesional y certificación',
    headline: 'Amplía tu horizonte profesional a través de la formación aplicada',
    description:
      'Tu experiencia en el aula es el punto de partida para crear propuestas con mayor alcance. A través de nuestras rutas formativas certificadas aprendes a integrar inteligencia artificial, CifraFlow Financiero, software y recursos físicos para diseñar iniciativas propias y liderar proyectos de innovación.',
    keyPoints: [
      {
        title: 'Certificaciones con respaldo práctico',
        detail:
          'Acredita tus competencias en IA aplicada, CifraFlow (Educación Financiera Gamificada), simuladores y recursos STEAM.',
      },
      {
        title: 'De herramientas estándar a soluciones propias',
        detail:
          'Pasa de replicar actividades genéricas a diseñar experiencias pedagógicas y financieras con autoría propia.',
      },
      {
        title: 'Proyectos estructurados y replicables',
        detail:
          'Convierte tus ideas de aula en iniciativas documentadas, demostrables y escalables dentro y fuera de tu centro.',
      },
    ],
    ctaLabel: 'Consultar ruta para docentes',
  },
  jubilados: {
    id: 'jubilados',
    label: 'Docentes Jubilados',
    audienceTag: 'Propósito activo y mentoría educativa',
    headline: 'Convierte tu experiencia docente en un nuevo propósito formativo y productivo',
    description:
      'El retiro del aula tradicional no significa el fin del aporte educativo. Acompañamos a docentes jubilados a actualizar sus herramientas con inteligencia artificial, CifraFlow (Educación Financiera Gamificada para niños, jóvenes y adultos) y metodologías prácticas para seguir guiando comunidades, mentorizar colegas e impulsar iniciativas propias.',
    keyPoints: [
      {
        title: 'Actualización amigable en IA y entorno digital',
        detail:
          'Aprende paso a paso a usar herramientas digitales y CifraFlow Financiero sin tecnicismos ni barreras.',
      },
      {
        title: 'Mentoría y acompañamiento a nuevas generaciones',
        detail:
          'Aporta tu criterio pedagógico asesorando a docentes jóvenes y equipos directivos en la transformación escolar.',
      },
      {
        title: 'Nuevos proyectos con sentido e independencia',
        detail:
          'Estructura talleres, asesorías educativas o programas comunitarios respaldados por certificación AIK.',
      },
    ],
    ctaLabel: 'Explorar propósito para jubilados',
  },
  escuelas: {
    id: 'escuelas',
    label: 'Para Escuelas',
    audienceTag: 'Transformación institucional',
    headline: 'Renueva la propuesta de tu colegio formando a quienes lo hacen posible',
    description:
      'La verdadera evolución de una institución ocurre cuando su equipo humano sabe cómo aprovechar la tecnología con propósito. Diseñamos procesos de formación institucional donde directivos y docentes integran IA, Edutech Connect, CifraFlow Financiero y hardware STEAM con certificaciones para todo el equipo.',
    keyPoints: [
      {
        title: 'Acompañamiento adaptado al ritmo del centro',
        detail:
          'Rutas escalonadas y certificadas diseñadas según la cultura, calendario y madurez digital de cada comunidad.',
      },
      {
        title: 'Coherencia entre formación, plataformas y finanzas educativas',
        detail:
          'Articulamos la capacitación docente con Edutech Connect, CifraFlow Financiero, simuladores y recursos físicos.',
      },
      {
        title: 'Diferenciación con laboratorios activos',
        detail:
          'Espacios vivos donde estudiantes, docentes y familias perciben una propuesta educativa renovada y sostenible.',
      },
    ],
    ctaLabel: 'Conversar sobre mi institución',
  },
};

export const CONTACT_DETAILS = {
  institutionalEmail: 'aiksolucionesca@gmail.com',
  directEmail: 'ircar.rojas@aiksoluciones.com',
  phoneDisplay: '+58 426-5425290',
  phoneHref: 'tel:+584265425290',
  whatsappHref: 'https://wa.me/584265425290',
  domain: 'aiksoluciones.com',
};
