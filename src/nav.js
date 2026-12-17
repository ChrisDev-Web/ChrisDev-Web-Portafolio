import {
  Briefcase,
  Code2,
  FolderKanban,
  House,
  Mail,
  UserRound,
  Building2,
} from 'lucide-react'

export const navLinks = [
  {
    id: 'inicio',
    label: 'Inicio',
    icon: House,
    title: 'Christhoper Sosa',
    text: 'Desarrollador de software.',
  },
  {
    id: 'sobre-mi',
    label: 'Sobre mí',
    icon: UserRound,
    title: 'Desarrollo soluciones digitales que convierten ideas en proyectos reales.',
    text: 'Desarrollo web, e-commerce, APIs y sistemas a medida. Los Olivos, Lima.',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    icon: Briefcase,
    title: 'Servicios',
    text: 'Sistemas a medida, APIs con panel y puesta en producción.',
  },
  {
    id: 'proyectos',
    label: 'Proyectos',
    icon: FolderKanban,
    title: 'Proyectos',
    text: 'Trabajo desplegado. Hoy, BalenziShop.',
  },
  {
    id: 'experiencia',
    label: 'Experiencia',
    icon: Building2,
    title: 'Experiencia',
    text: 'APM Inversiones y Elomux.',
  },
  {
    id: 'tecnologias',
    label: 'Tecnologías',
    icon: Code2,
    title: 'Tecnologías',
    text: 'Backend, front, datos e infraestructura.',
  },
  {
    id: 'contacto',
    label: 'Contacto',
    icon: Mail,
    title: 'Contacto',
    text: 'Los Olivos, Lima, Perú.',
  },
]

export const email = 'chris.dev.sosa.23@gmail.com'
export const phone = '+51 906 209 203'

export const whatsappHref =
  'https://wa.me/51906209203?text=' +
  encodeURIComponent(
    'Hola Christhoper, vi tu portafolio y me gustaría conversar.',
  )

export const socials = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@chrisdev20' },
  { label: 'Instagram', href: 'https://www.instagram.com/devbychris/' },
  { label: 'GitHub', href: 'https://github.com/ChrisDev-Web' },
]
