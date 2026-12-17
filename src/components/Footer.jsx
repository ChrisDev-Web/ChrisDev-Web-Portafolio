import { Database, Kanban, Mail, Radio } from 'lucide-react'
import { useState } from 'react'
import {
  siDjango,
  siDocker,
  siGit,
  siJavascript,
  siLaravel,
  siLinux,
  siMysql,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
} from 'simple-icons'
import { email, navLinks, phone, socials, whatsappHref } from '../nav'
import { useTheme } from '../useTheme'

const logoLight = '/Logo%20Navbar%20-%20ChrisDev.png'
const logoDark = '/Logo%20Navbar%20Oscuro%20-%20ChrisDev.png'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.1A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c0-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.4 3.9 14 14 0 0 0 1.5.5 3.6 3.6 0 0 0 1.6.1 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.1-.4-.2z" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M14.5 3c.4 2.4 1.8 4.1 4.2 4.4v2.5c-1.4 0-2.7-.4-4-1.2v6.6c0 3.4-2.6 6.2-6.1 6.2S2.5 18.7 2.5 15.3c0-3.3 2.5-6 5.8-6.2v2.6c-1.6.2-2.8 1.6-2.8 3.3 0 1.8 1.4 3.3 3.2 3.3s3.2-1.5 3.2-3.3V3h2.6z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 1.8H8A3.2 3.2 0 0 0 4.8 8v8A3.2 3.2 0 0 0 8 19.2h8a3.2 3.2 0 0 0 3.2-3.2V8A3.2 3.2 0 0 0 16 4.8zM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6a2.2 2.2 0 1 0 2.2 2.2A2.2 2.2 0 0 0 12 9.8zm4.35-2.55a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.04 1.53 1.04.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.8a9.56 9.56 0 0 1 2.5.34c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  )
}

const socialIcons = {
  TikTok: TikTokIcon,
  Instagram: InstagramIcon,
  GitHub: GitHubIcon,
}

const services = [
  {
    title: 'Landing page',
    text: 'Una página para presentar un negocio, un servicio o un producto, con secciones claras y un botón de contacto.',
  },
  {
    title: 'E-commerce',
    text: 'Catálogo web para mostrar productos y un panel administrativo para pedidos, clientes y stock.',
  },
  {
    title: 'Sistema a medida',
    text: 'Hecho para el proceso del negocio, para reemplazar el trabajo manual con un flujo que el equipo usa.',
  },
]

const technologies = [
  { name: 'PHP', icon: siPhp },
  { name: 'Laravel', icon: siLaravel },
  { name: 'Python', icon: siPython },
  { name: 'Django', icon: siDjango },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'React', icon: siReact },
  { name: 'WebSockets', icon: Radio, color: '#2596BE' },
  { name: 'MySQL', icon: siMysql },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'SQL Server', icon: Database, color: '#CC2927' },
  { name: 'Docker', icon: siDocker },
  { name: 'Linux', icon: siLinux },
  { name: 'Postman', icon: siPostman },
  { name: 'Git/GitHub Desktop', icon: siGit },
  { name: 'Scrum', icon: Kanban, color: '#0093D0' },
]

function luminance(hex) {
  const n = Number.parseInt(hex, 16)
  const channel = (shift) => ((n >> shift) & 255) / 255
  const tone = (value) =>
    value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4

  return 0.2126 * tone(channel(16)) + 0.7152 * tone(channel(8)) + 0.0722 * tone(channel(0))
}

function TechIcon({ icon, color }) {
  const { dark } = useTheme()

  if (icon.path) {
    const brand = `#${icon.hex}`
    const pale = !dark && luminance(icon.hex) > 0.6

    if (pale) {
      return (
        <span
          className="grid size-4 shrink-0 place-items-center rounded-[3px]"
          style={{ backgroundColor: brand }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3">
            <path fill="#14181f" d={icon.path} />
          </svg>
        </span>
      )
    }

    const fill = dark && luminance(icon.hex) < 0.18 ? '#8fd4b0' : brand

    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0" style={{ fill }}>
        <path d={icon.path} />
      </svg>
    )
  }

  const Icon = icon

  return (
    <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} style={{ color }} />
  )
}

const columnTitle =
  'border-b border-line pb-3 text-xl font-semibold tracking-tight text-ink'

export default function Footer() {
  const { dark } = useTheme()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const input = document.createElement('textarea')
      input.value = email
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.left = '-9999px'
      document.body.append(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer className="border-t border-line bg-nav px-6 pt-12 pb-4 min-[1360px]:px-10">
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 min-[900px]:grid-cols-[minmax(0,1.2fr)_max-content_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="min-w-0">
          <a
            href="#inicio"
            aria-label="Christhoper Sosa"
            className="inline-block w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
          >
            <img
              src={dark ? logoDark : logoLight}
              alt=""
              className="h-auto max-h-14 w-full object-contain object-left"
            />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-mist">
            Desarrollador de software. Sistemas a medida, APIs con panel y puesta
            en producción. Los Olivos, Lima.
          </p>
          <a
            href="https://balenzishop.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-between gap-4 rounded-xl border border-line px-4 py-3 transition-colors hover:border-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
          >
            <span>
              <span className="block text-sm text-mist">Proyecto en línea</span>
              <span className="block text-base font-semibold text-ink">BalenziShop</span>
            </span>
            <span className="text-sm font-semibold text-blue">Visitar</span>
          </a>
        </div>

        <nav aria-label="Secciones" className="min-w-0">
          <p className={columnTitle}>Secciones</p>
          <ul className="mt-4 grid gap-2.5">
            {navLinks.map((link) => {
              const Icon = link.icon

              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-flex items-center gap-2.5 text-base font-medium text-ink transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                  >
                    <Icon aria-hidden="true" className="size-4 text-mist" strokeWidth={1.75} />
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="min-w-0">
          <p className={columnTitle}>Servicios</p>
          <ul className="mt-4 flex flex-col gap-4">
            {services.map((item, index) => (
              <li key={item.title}>
                <a
                  href="#servicios"
                  className="group flex items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-blue text-sm font-semibold text-white"
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-base font-medium text-ink transition-colors group-hover:text-blue">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-5 text-mist">{item.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className={columnTitle}>Tecnologías</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5">
            {technologies.map((item) => (
              <li key={item.name}>
                <a
                  href="#tecnologias"
                  className="inline-flex items-center gap-1.5 text-sm font-medium leading-tight text-ink transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                >
                  <TechIcon icon={item.icon} color={item.color} />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className={columnTitle}>Contacto</p>
          <ul className="mt-4 flex flex-col gap-3">
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                  <WhatsAppIcon />
                </span>
                {phone}
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center gap-3 text-left text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue text-white">
                  <Mail aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  {copied ? 'Correo copiado' : email.replace('@', '\u200b@')}
                </span>
              </button>
            </li>
            {socials.map((item) => {
              const Icon = socialIcons[item.label]

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-nav">
                      <Icon />
                    </span>
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <p className="mt-6 border-t border-line pt-3 text-center text-sm text-mist">
        © 2026 Todos los derechos reservados.
      </p>
    </footer>
  )
}
