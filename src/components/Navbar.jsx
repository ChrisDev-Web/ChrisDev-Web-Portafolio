import { clsx } from 'clsx'
import { Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { email, navLinks, whatsappHref } from '../nav'
import { useTheme } from '../useTheme'

const logoLight = '/Logo%20Navbar%20-%20ChrisDev.png'
const logoDark = '/Logo%20Navbar%20Oscuro%20-%20ChrisDev.png'
const markLight = '/Logo%20Pesta%C3%B1a%20-%20ChrisDev.png'
const markDark = '/Logo%20Pesta%C3%B1a%20Oscuro%20-%20ChrisDev.png'
const lineTransition = { type: 'spring', stiffness: 480, damping: 38 }
const scrollMarker = 104

function resolveActiveSection() {
  const atBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 24

  if (atBottom) return navLinks[navLinks.length - 1].id

  let current = navLinks[0].id
  let nearestTop = Infinity

  for (const link of navLinks) {
    const section = document.getElementById(link.id)
    if (!section) continue

    const { top, bottom } = section.getBoundingClientRect()
    if (bottom <= scrollMarker) continue

    if (top < nearestTop) {
      nearestTop = top
      current = link.id
    }
  }

  if (nearestTop === Infinity) {
    for (let index = navLinks.length - 1; index >= 0; index -= 1) {
      const section = document.getElementById(navLinks[index].id)
      if (section && section.getBoundingClientRect().bottom > scrollMarker) {
        return navLinks[index].id
      }
    }
  }

  return current
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.1A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c0-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.4 3.9 14 14 0 0 0 1.5.5 3.6 3.6 0 0 0 1.6.1 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.1-.4-.2z" />
    </svg>
  )
}

function NavLink({ link, active, onSelect, layoutId, panel = false }) {
  const Icon = link.icon

  return (
    <a
      href={`#${link.id}`}
      aria-current={active ? 'page' : undefined}
      onClick={(event) => {
        event.preventDefault()
        onSelect(link.id)
      }}
      className={clsx(
        'relative flex items-center gap-2.5 rounded-md font-medium tracking-tight whitespace-nowrap transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue',
        panel ? 'w-full px-3 py-2.5 text-base' : 'px-2.5 py-2 text-base',
        active ? 'text-ink' : 'text-mist hover:text-ink',
      )}
    >
      <Icon
        aria-hidden="true"
        className={clsx('size-4 shrink-0', active && 'text-blue')}
        strokeWidth={1.75}
      />
      {link.label}
      {active && (
        <motion.span
          layoutId={layoutId}
          className={clsx(
            'absolute h-0.5 rounded-full bg-blue',
            panel ? 'inset-x-3 bottom-1' : 'inset-x-2.5 -bottom-px',
          )}
          transition={lineTransition}
        />
      )}
    </a>
  )
}

function ThemeSwitch({ dark, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      onClick={onToggle}
      className="relative h-10 w-[4.5rem] shrink-0 rounded-full bg-switch shadow-[inset_0_0_0_1px_var(--line)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
    >
      <Sun
        aria-hidden="true"
        strokeWidth={1.75}
        className={clsx(
          'pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2',
          dark ? 'text-mist' : 'text-transparent',
        )}
      />
      <Moon
        aria-hidden="true"
        strokeWidth={1.75}
        className={clsx(
          'pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2',
          dark ? 'text-transparent' : 'text-mist',
        )}
      />
      <motion.span
        className="absolute top-1 left-1 flex size-8 items-center justify-center rounded-full bg-white shadow-sm"
        animate={{ x: dark ? 32 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 34 }}
      >
        {dark ? (
          <Moon aria-hidden="true" className="size-4 text-blue" strokeWidth={1.75} />
        ) : (
          <Sun aria-hidden="true" className="size-4 text-[#e39b12]" strokeWidth={1.75} />
        )}
      </motion.span>
    </button>
  )
}

function WhatsAppButton({ compact = false }) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#1ebe57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
    >
      <WhatsAppIcon />
      <span className={compact ? 'sr-only' : 'max-sm:sr-only'}>WhatsApp</span>
    </a>
  )
}

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const [active, setActive] = useState('inicio')
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const pendingSection = useRef(null)
  const scrollUnlockTimer = useRef(undefined)

  const markActiveFromScroll = () => {
    setActive(resolveActiveSection())
  }

  useEffect(() => {
    const releasePending = () => {
      pendingSection.current = null
      markActiveFromScroll()
    }

    const scheduleRelease = () => {
      window.clearTimeout(scrollUnlockTimer.current)
      scrollUnlockTimer.current = window.setTimeout(releasePending, 160)
    }

    const onScroll = () => {
      if (pendingSection.current) {
        setActive(pendingSection.current)
        scheduleRelease()
        return
      }

      markActiveFromScroll()
    }

    const onScrollEnd = () => {
      if (pendingSection.current) releasePending()
    }

    const syncFromHash = () => {
      const id = window.location.hash.replace('#', '')
      if (navLinks.some((link) => link.id === id)) {
        setActive(id)
      }
    }

    syncFromHash()
    markActiveFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd)
    window.addEventListener('hashchange', syncFromHash)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      window.removeEventListener('hashchange', syncFromHash)
      window.clearTimeout(scrollUnlockTimer.current)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1360) setOpen(false)
    }

    window.addEventListener('resize', closeOnDesktop)
    return () => window.removeEventListener('resize', closeOnDesktop)
  }, [])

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

  const select = (id) => {
    pendingSection.current = id
    setActive(id)
    setOpen(false)

    const target = document.getElementById(id)
    if (!target) return

    window.history.replaceState(null, '', `#${id}`)
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-nav">
      <div className="grid h-20 grid-cols-[1fr_auto] items-center gap-3 px-4 sm:px-6 min-[1360px]:grid-cols-[1fr_auto_1fr] min-[1360px]:px-8">
        <a
          href="#inicio"
          onClick={(event) => {
            event.preventDefault()
            select('inicio')
          }}
          aria-label="Christhoper Sosa"
          className="flex w-fit items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          <img
            src={dark ? markDark : markLight}
            alt=""
            className="h-10 w-auto shrink-0 sm:hidden"
          />
          <img
            src={dark ? logoDark : logoLight}
            alt=""
            className="hidden h-10 w-auto shrink-0 sm:block min-[1360px]:h-11"
          />
        </a>

        <nav
          aria-label="Secciones"
          className="hidden items-center gap-0.5 min-[1360px]:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              link={link}
              active={active === link.id}
              onSelect={select}
              layoutId="nav-underline"
            />
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2.5">
          <ThemeSwitch dark={dark} onToggle={toggle} />
          <WhatsAppButton />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md text-ink min-[1360px]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" strokeWidth={1.75} />
            ) : (
              <Menu className="size-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.button
            key="menu-backdrop"
            type="button"
            aria-label="Cerrar menú"
            className="fixed inset-0 z-40 bg-ink/40 min-[1360px]:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
        {open && (
          <motion.nav
            key="menu-panel"
            id="menu-movil"
              aria-label="Secciones"
              className="fixed inset-y-0 right-0 z-50 flex h-dvh w-[min(19rem,82vw)] flex-col border-l border-line bg-nav px-4 py-5 shadow-2xl min-[1360px]:hidden"
              initial={{ x: '110%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '110%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            >
              <div className="mb-2 flex items-center justify-between border-b border-line px-3 pb-3">
                <p className="text-xl font-semibold tracking-tight text-ink">Menú</p>
                <button
                  type="button"
                  aria-label="Cerrar menú"
                  className="grid size-9 place-items-center rounded-full text-ink hover:bg-switch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-5" strokeWidth={1.75} />
                </button>
              </div>
              <div className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.22 }}
                  >
                    <NavLink
                      link={link}
                      active={active === link.id}
                      onSelect={select}
                      layoutId="nav-underline-mobile"
                      panel
                    />
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 px-3">
                <p className="border-b border-line pb-3 text-xl font-semibold tracking-tight text-ink">
                  Contacto
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-3 flex w-full items-center gap-2 text-left text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-blue" strokeWidth={1.75} />
                  <span className="min-w-0 break-all">
                    {copied ? 'Correo copiado' : email}
                  </span>
                </button>
              </div>
            </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
