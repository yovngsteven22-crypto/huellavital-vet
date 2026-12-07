import { Menu, PawPrint, Phone, Siren, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { clinicInfo } from '../data/clinic'
import Button from './Button'

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/citas', label: 'Agendar cita' },
  { to: '/urgencias', label: 'Urgencias' },
]

const linkClasses = ({ isActive }) =>
  [
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-ring',
    isActive
      ? 'bg-primary/10 text-primary'
      : 'text-muted hover:bg-slate-100 hover:text-ink',
  ].join(' ')

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80 print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg focus-ring"
          aria-label="HuellaVital Vet, ir al inicio"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <PawPrint className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">
            Huella<span className="text-primary">Vital</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={clinicInfo.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-primary focus-ring"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden lg:inline">{clinicInfo.phone}</span>
          </a>
          <Button to="/urgencias" variant="accent" size="sm">
            <Siren className="h-4 w-4" aria-hidden="true" />
            Urgencias 24/7
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:bg-slate-100 focus-ring md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Móvil"
          className="border-t border-border bg-surface px-4 pb-4 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    [
                      'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-ring',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted hover:bg-slate-100 hover:text-ink',
                    ].join(' ')
                  }
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={clinicInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-slate-100 focus-ring"
              onClick={() => setOpen(false)}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {clinicInfo.phone}
            </a>
            <Button
              to="/urgencias"
              variant="accent"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              <Siren className="h-4 w-4" aria-hidden="true" />
              Urgencias 24/7
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}