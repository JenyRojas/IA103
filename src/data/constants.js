// Datos estáticos para la página personal
export const PROFILE = {
  name: 'Jeny Rojas',
  title: 'Física aplicada, astrónoma e ingeniera asociada de IA de Microsoft',
  email: 'jenyrojas@example.com', // Cambiar por email real
  bio: 'Investigadora apasionada por los fenómenos cósmicos extremos y su aplicación en tecnologías emergentes.',
  avatar: '/profile.jpeg',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/jeny-rojas-00b883151/',
    twitter: 'https://x.com/_JenyRojas_',
    instagram: 'https://www.instagram.com/_jenyrojas/'
  }
};

export const RESEARCH = {
  title: 'Investigación en GRBs',
  description: 'Catálogo de más de 1000 estallidos de rayos gamma detectados por el telescopio Fermi. Análisis de propiedades espectrales y temporales para comprender la física de estos fenómenos extremos.',
  image: 'https://www.nasa.gov/wp-content/uploads/2023/08/gamma-ray-burst.jpg', // Imagen pública NASA
  credit: 'NASA/Fermi Gamma-ray Space Telescope',
  stats: {
    bursts: '1000+',
    telescope: 'Fermi',
    focus: 'Espectral & Temporal'
  }
};

export const OUTREACH = {
  title: 'Divulgación Científica',
  description: 'Compartiendo la maravilla del universo a través de charlas, talleres y contenido digital. Creando puentes entre la ciencia y la sociedad.',
  events: [
    {
      title: 'Noche de las Estrellas 2024',
      description: 'Observación astronómica y charla sobre agujeros negros',
      date: '15 de agosto 2024',
      location: 'Observatorio Nacional'
    },
    {
      title: 'Taller de Astrofísica para Jóvenes',
      description: 'Introducción a conceptos básicos de relatividad y cosmología',
      date: '22 de septiembre 2024',
      location: 'Universidad Central'
    }
  ],
  image: 'https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2020/04/webb_first_images/22147483-1-eng-GB/Webb_first_images_pillars.jpg', // ESA
  credit: 'ESA/Webb Space Telescope'
};

export const INTERESTS = [
  {
    title: 'Ingeniera Asociada',
    description: 'Desarrollo de soluciones tecnológicas innovadoras aplicando principios científicos.',
    icon: '⚙️',
    image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400', // Placeholder
    credit: 'Unsplash'
  },
  {
    title: 'Big Data Analyst',
    description: 'Análisis de grandes volúmenes de datos astronómicos para extraer patrones y conocimientos.',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400', // Placeholder
    credit: 'Unsplash'
  },
  {
    title: 'Operadora GTM',
    description: 'Gestión técnica de operaciones en entornos complejos y de alta precisión.',
    icon: '🚀',
    image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400', // Placeholder
    credit: 'Unsplash'
  }
];

export const DAILY_LIFE = {
  title: 'Vida Cotidiana',
  description: 'Equilibrando la pasión por las estrellas con momentos terrenales.',
  sections: {
    hobbies: [
      'Fotografía astronómica',
      'Lectura de ciencia ficción',
      'Senderismo en la naturaleza',
      'Programación de aplicaciones científicas'
    ],
    books: [
      {
        title: 'Cosmos',
        author: 'Carl Sagan',
        description: 'Un viaje personal a través del universo científico'
      },
      {
        title: 'Breve historia del tiempo',
        author: 'Stephen Hawking',
        description: 'Una explicación accesible de los misterios del universo'
      },
      {
        title: 'El universo en una cáscara de nuez',
        author: 'Stephen Hawking',
        description: 'Los fundamentos de la física moderna explicados'
      },
      {
        title: 'Astrophysics for People in a Hurry',
        author: 'Neil deGrasse Tyson',
        description: 'Una introducción rápida y clara a la astrofísica moderna'
      }
    ],
    travel: [
      {
        place: 'Observatorio de La Silla, Chile',
        description: 'Visita a telescopios profesionales',
        image: 'https://www.eso.org/public/archives/images/screen/eso_observatory_lasilla.jpg',
        credit: 'ESO'
      },
      {
        place: 'Desierto de Atacama',
        description: 'Observación de cielos oscuros',
        image: 'https://www.eso.org/public/archives/images/screen/eso_atacama.jpg',
        credit: 'ESO'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', // Placeholder
      'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400', // Placeholder
      'https://images.unsplash.com/photo-1516339901601-2e1b62dc0d45?w=400'  // Placeholder
    ]
  }
};

export const NAVIGATION = [
  { path: '/', label: 'Inicio', icon: '🏠' },
  { path: '/investigacion', label: 'Investigación', icon: '🔬' },
  { path: '/divulgacion', label: 'Divulgación', icon: '📢' },
  { path: '/intereses', label: 'Intereses', icon: '💡' },
  { path: '/vida-cotidiana', label: 'Vida Cotidiana', icon: '🌟' },
  { path: '/contacto', label: 'Contacto', icon: '📧' }
];

export const CONTACT_FORM = {
  fields: [
    { name: 'name', label: 'Nombre', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'subject', label: 'Asunto', type: 'text', required: true },
    { name: 'message', label: 'Mensaje', type: 'textarea', required: true }
  ],
  submitText: 'Enviar Mensaje'
};