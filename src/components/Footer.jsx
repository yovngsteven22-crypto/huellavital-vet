import { Clock, Mail, MapPin, PawPrint, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { clinicInfo } from '../data/clinic'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface print:hidden">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <PawPrint className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-ink">
              Huella<span className="text-primary">Vital</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Atención veterinaria integral con enfoque humano, tecnología de
            diagnóstico y urgencias disponibles todos los días.
          </p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Navegación
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { to: '/', label: 'Inicio' },
              { to: '/servicios', label: 'Servicios' },
              { to: '/citas', label: 'Agendar cita' },
              { to: '/urgencias', label: 'Urgencias y contacto' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="rounded text-muted transition-colors hover:text-primary focus-ring"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Contacto
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{clinicInfo.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a
                href={clinicInfo.phoneHref}
                className="rounded transition-colors hover:text-primary focus-ring"
              >
                {clinicInfo.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a
                href={`mailto:${clinicInfo.email}`}
                className="break-all rounded transition-colors hover:text-primary focus-ring"
              >
                {clinicInfo.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Horarios
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {clinicInfo.hours.map((slot) => (
              <li key={slot.days} className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="block font-medium text-ink">{slot.days}</span>
                  {slot.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {year} HuellaVital Vet. Todos los derechos reservados.</p>
          <p>Hecho con cuidado para mascotas y sus familias.</p>
        </div>
      </div>
    </footer>
  )
}