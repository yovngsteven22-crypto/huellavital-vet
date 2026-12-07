import { ArrowRight, Clock, Wallet } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import Button from '../components/Button'
import { API_URL } from '../config/api'
import { categories, services as localServices } from '../data/clinic'

export default function Services() {
  const [active, setActive] = useState('Todos')
  const [services, setServices] = useState(localServices)

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/api/servicios`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item, idx) => {
            const fallback = localServices[idx % localServices.length]
            return {
              id: item.id,
              name: item.nombre ?? item.name,
              category: item.categoria ?? item.category,
              price: !Number.isNaN(Number(item.precio))
                ? `$${Number(item.precio).toLocaleString('es-CO')}`
                : (item.precio ?? item.price),
              duration: item.duracion ?? item.duration,
              description: item.descripcion ?? item.description,
              image: item.imagen ?? fallback.image,
              imageAlt: item.nombre ?? fallback.imageAlt,
            }
          })
          setServices(mapped)
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = useMemo(
    () =>
      active === 'Todos'
        ? services
        : services.filter((service) => service.category === active),
    [active, services],
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
          Catálogo de servicios
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Soluciones integrales para su bienestar
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Filtra por categoría y reserva el servicio que tu mascota necesita.
          Los valores son estimados y se confirman tras la valoración clínica.
        </p>
      </header>

      <div
        role="group"
        aria-label="Filtrar servicios por categoría"
        className="mt-8 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = active === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(category)}
              className={[
                'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                isActive
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-teal-700 hover:text-teal-700',
              ].join(' ')}
            >
              {category}
            </button>
          )
        })}
      </div>

      <p className="mt-6 text-sm text-slate-600" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'servicio' : 'servicios'} en
        «{active}»
      </p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <article
            key={service.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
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
              <span className="inline-flex w-fit rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                {service.category}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">
                {service.name}
              </h2>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <dt className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                    <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                    Precio est.
                  </dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {service.price}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Duración
                  </dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {service.duration}
                  </dd>
                </div>
              </dl>

              <div className="mt-4">
                <Button
                  to={`/citas?servicio=${service.id}`}
                  className="w-full"
                  size="sm"
                >
                  Reservar este servicio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600 shadow-sm">
          No hay servicios en esta categoría por ahora.
        </p>
      )}
    </div>
  )
}