export const services = [
  {
    id: 'consulta-general',
    name: 'Consulta General',
    category: 'Consulta',
    price: '$35.000',
    duration: '30 min',
    description:
      'Evaluación clínica completa, revisión de signos vitales y plan de salud preventivo para tu mascota.',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Perro siendo examinado por un veterinario',
  },
  {
    id: 'consulta-especializada',
    name: 'Consulta Especializada',
    category: 'Consulta',
    price: '$55.000',
    duration: '45 min',
    description:
      'Valoración por especialista en dermatología, cardiología o nutrición según la necesidad de tu mascota.',
    image:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Mascota en revisión veterinaria especializada',
  },
  {
    id: 'laboratorio',
    name: 'Laboratorio Clínico',
    category: 'Diagnóstico',
    price: '$48.000',
    duration: '20 min',
    description:
      'Hemogramas, perfil bioquímico y análisis de orina procesados en nuestro laboratorio propio.',
    image:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Equipo de laboratorio veterinario',
  },
  {
    id: 'ecografia',
    name: 'Ecografía y Radiografía',
    category: 'Diagnóstico',
    price: '$70.000',
    duration: '40 min',
    description:
      'Imagenología digital para diagnósticos precisos de abdomen, tórax y sistema musculoesquelético.',
    image:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Estudio de imagenología para mascotas',
  },
  {
    id: 'cirugia-menor',
    name: 'Cirugía Menor',
    category: 'Cirugía',
    price: '$180.000',
    duration: '60 min',
    description:
      'Procedimientos ambulatorios como esterilizaciones y suturas con anestesia monitorizada.',
    image:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Quirófano veterinario equipado',
  },
  {
    id: 'cirugia-mayor',
    name: 'Cirugía Mayor',
    category: 'Cirugía',
    price: '$320.000',
    duration: '90 min',
    description:
      'Intervenciones complejas con equipo quirúrgico, anestesia y hospitalización incluida.',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Perro en recuperación postquirúrgica',
  },
]

export const categories = ['Todos', 'Consulta', 'Diagnóstico', 'Cirugía']

export const firstAidGuides = [
  {
    id: 'intoxicacion',
    title: 'Intoxicación',
    icon: 'AlertTriangle',
    summary: 'Vómito, debilidad o convulsiones tras ingerir una sustancia.',
    steps: [
      'Retira el acceso a la sustancia y guarda el envase o una muestra.',
      'No provoques el vómito sin indicación profesional.',
      'Contacta de inmediato a la línea de urgencias 24/7.',
    ],
  },
  {
    id: 'traumatismo',
    title: 'Traumatismo',
    icon: 'Bone',
    summary: 'Golpe, caída o atropello con dolor o cojera evidente.',
    steps: [
      'Inmoviliza a la mascota y evita mover la zona afectada.',
      'Cubre heridas con gasa limpia sin aplicar torniquetes.',
      'Traslada en una superficie rígida y llama al 24/7.',
    ],
  },
  {
    id: 'golpe-calor',
    title: 'Golpe de calor',
    icon: 'ThermometerSun',
    summary: 'Jadeo excesivo, encías rojas y postración por calor.',
    steps: [
      'Lleva a tu mascota a un lugar fresco y ventilado.',
      'Humedece con agua fresca (no helada) patas y abdomen.',
      'Acude de inmediato a urgencias; no esperes a que mejore.',
    ],
  },
]

export const clinicInfo = {
  phone: '+57 324 308 9108',
  phoneHref: 'tel:+573243089108',
  whatsapp: 'https://wa.me/573243089108',
  email: 'contacto@huellavitalvet.com',
  address: 'Calle 45 # 12-30, Barrio La Floresta, Bogotá',
  hours: [
    { days: 'Lunes a Viernes', time: '7:00 a.m. — 8:00 p.m.' },
    { days: 'Sábados', time: '8:00 a.m. — 6:00 p.m.' },
    { days: 'Domingos y festivos', time: '9:00 a.m. — 2:00 p.m.' },
    { days: 'Urgencias', time: '24 horas, todos los días' },
  ],
}