import {
  Bone,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Siren,
  ThermometerSun,
  Triangle,
} from 'lucide-react'
import { useState } from 'react'
import { clinicInfo, firstAidGuides } from '../data/clinic'

const iconMap = {
  AlertTriangle: Triangle,
  Bone,
  ThermometerSun,
}

export default function Emergency() {
  const [openId, setOpenId] = useState(firstAidGuides[0].id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <section
        aria-labelledby="urgencias-title"
        className="overflow-hidden rounded-2xl border border-accent/30 bg-accent text-ink shadow-sm"
      >
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink/10">
              <Siren className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ink/80">
                Atención inmediata
              </p>
              <h1
                id="urgencias-title"
                className="mt-1 font-display text-2xl font-extrabold sm:text-3xl"
              >
                Urgencias veterinarias 24/7
              </h1>
              <p className="mt-1 max-w-md text-sm text-ink/80">
                Si tu mascota presenta una emergencia, llámanos ahora. Nuestro
                equipo está disponible todos los días, a toda hora.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:shrink-0">
            <a
              href={clinicInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm transition-colors hover:bg-slate-100 focus-ring"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {clinicInfo.phone}
            </a>
            <a
              href={clinicInfo.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/20 px-5 py-3 text-sm font-bold text-ink shadow-sm transition-colors hover:bg-white/30 focus-ring"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-ink/15 bg-ink/10 px-6 py-3 text-xs font-medium text-ink/80 sm:px-8">
          <Clock className="h-4 w-4" aria-hidden="true" />
          Urgencias 24 horas · No necesitas cita previa
        </div>
      </section>

      <section aria-labelledby="primeros-auxilios" className="mt-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Mientras llegas
          </p>
          <h2
            id="primeros-auxilios"
            className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl"
          >
            Guía rápida de primeros auxilios
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Estas recomendaciones no reemplazan la atención profesional. Ante
            cualquier duda, comunícate con nuestra línea de urgencias.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {firstAidGuides.map((guide) => {
            const Icon = iconMap[guide.icon] ?? Triangle
            const isOpen = openId === guide.id
            const panelId = `panel-${guide.id}`
            const buttonId = `button-${guide.id}`
            return (
              <article
                key={guide.id}
                className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? '' : guide.id)}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50 focus-ring"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-base font-bold text-ink">
                        {guide.title}
                      </span>
                      <span className="block text-xs text-muted">
                        {guide.summary}
                      </span>
                    </span>
                    <ChevronDown
                      className={[
                        'h-5 w-5 shrink-0 text-muted transition-transform duration-200',
                        isOpen ? 'rotate-180' : '',
                      ].join(' ')}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-border px-5 py-4"
                >
                  <ol className="space-y-2.5">
                    {guide.steps.map((step, index) => (
                      <li key={step} className="flex gap-3 text-sm text-muted">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {index + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <a
                    href={clinicInfo.phoneHref}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-primary focus-ring"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Llamar a urgencias
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section
        aria-labelledby="contacto"
        className="mt-12 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
      >
        <h2 id="contacto" className="font-display text-xl font-extrabold text-ink">
          Encuéntranos
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Dirección</p>
              <p className="text-sm text-muted">{clinicInfo.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Horario de urgencias</p>
              <p className="text-sm text-muted">24 horas, todos los días</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}