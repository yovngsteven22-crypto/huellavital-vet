import {
  ArrowRight,
  BadgeCheck,
  Clock,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  Siren,
  Stethoscope,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { services } from '../data/clinic'

const trust = [
  {
    icon: HeartPulse,
    value: '+5.000',
    label: 'mascotas atendidas',
    detail: 'Historias de salud que cuidamos cada día.',
  },
  {
    icon: FlaskConical,
    value: 'Laboratorio',
    label: 'propio y en sitio',
    detail: 'Resultados confiables en menos tiempo.',
  },
  {
    icon: Siren,
    value: '24/7',
    label: 'urgencias veterinarias',
    detail: 'Siempre listos para lo inesperado.',
  },
]

const previewIcons = [Stethoscope, FlaskConical, ShieldCheck]

export default function Home() {
  const preview = services.slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary sm:text-sm">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              Atención Veterinaria Integral
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
              Cuidamos su salud,
              <span className="text-primary"> honramos su huella</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              En HuellaVital Vet combinamos experiencia, tecnología y un trato
              cercano para que cada mascota viva más y mejor, y su familia
              tenga tranquilidad en cada visita.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button to="/citas" size="lg">
                Agendar cita
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/servicios" variant="outline" size="lg">
                Ver servicios
              </Button>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                <dt className="sr-only">Equipo certificado</dt>
                <dd className="font-medium text-ink">Equipo certificado</dd>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                <dt className="sr-only">Reserva en línea</dt>
                <dd className="font-medium text-ink">Reserva en línea</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80"
                alt="Perro sonriente en la clínica veterinaria HuellaVital"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                width="1200"
                height="900"
              />
            </div>
            <div className="absolute -bottom-4 left-4 hidden items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-sm sm:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Siren className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">Urgencias 24/7</p>
                <p className="text-xs text-muted">Siempre disponible</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="confianza" className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="confianza" className="sr-only">
          Indicadores de confianza
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {trust.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.value}
                className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-2xl font-extrabold text-ink">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-primary">{item.label}</p>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section
        aria-labelledby="servicios-preview"
        className="mx-auto mt-14 max-w-6xl px-4 sm:px-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Nuestros servicios
            </p>
            <h2
              id="servicios-preview"
              className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl"
            >
              Todo lo que tu mascota necesita
            </h2>
          </div>
          <Link
            to="/servicios"
            className="inline-flex items-center gap-1 rounded-lg text-sm font-semibold text-primary transition-colors hover:text-primary-hover focus-ring"
          >
            Ver todos los servicios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((service, index) => {
            const Icon = previewIcons[index] ?? Stethoscope
            return (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                  width="800"
                  height="500"
                />
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">
                    {service.name}
                  </h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <div className="mt-4">
                    <Button to="/servicios" variant="outline" size="sm" className="w-full">
                      Conocer más
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}