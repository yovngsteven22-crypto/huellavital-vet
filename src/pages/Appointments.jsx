import {
  ArrowRight,
  CalendarCheck,
  Check,
  Download,
  PawPrint,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import { API_URL } from '../config/api'
import { clinicInfo, services } from '../data/clinic'

const speciesOptions = ['Perro', 'Gato', 'Exótico']

const timeSlots = (() => {
  const slots = []
  for (let hour = 8; hour <= 19; hour += 1) {
    slots.push(`${String(hour).padStart(2, '0')}:00`)
    if (hour < 19) slots.push(`${String(hour).padStart(2, '0')}:30`)
  }
  return slots
})()

const todayISO = () => {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60 * 1000)
    .toISOString()
    .slice(0, 10)
}

const emptyForm = {
  owner: '',
  phone: '',
  email: '',
  pet: '',
  species: '',
  service: '',
  date: '',
  time: '',
}

const fieldClasses =
  'w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-ink shadow-sm transition-colors placeholder:text-muted/70 hover:border-primary/50 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const labelClasses = 'mb-1.5 block text-sm font-semibold text-ink'

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1 text-xs font-medium text-red-600" role="alert">
      {message}
    </p>
  )
}

export default function Appointments() {
  const [searchParams] = useSearchParams()
  const preselected = searchParams.get('servicio') ?? ''

  const [form, setForm] = useState(() => ({
    ...emptyForm,
    service: services.some((s) => s.id === preselected) ? preselected : '',
  }))
  const [errors, setErrors] = useState({})
  const [ticket, setTicket] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [registered, setRegistered] = useState([])
  const [loadingList, setLoadingList] = useState(false)
  const [cancellingId, setCancellingId] = useState(null)

  const selectedService = useMemo(
    () => services.find((service) => service.id === form.service),
    [form.service],
  )

  const loadAppointments = useCallback(() => {
    setLoadingList(true)
    fetch(`${API_URL}/api/citas`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data)) setRegistered(data)
      })
      .catch(() => {})
      .finally(() => setLoadingList(false))
  }, [])

  useEffect(() => {
    loadAppointments()
  }, [loadAppointments])

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.owner.trim()) next.owner = 'Ingresa el nombre del propietario.'
    if (!form.phone.trim()) next.phone = 'Ingresa el teléfono de contacto.'
    if (!form.pet.trim()) next.pet = 'Ingresa el nombre de la mascota.'
    if (!form.species) next.species = 'Selecciona una especie.'
    if (!form.service) next.service = 'Selecciona un servicio.'
    if (!form.date) {
      next.date = 'Selecciona una fecha.'
    } else if (form.date < todayISO()) {
      next.date = 'La fecha no puede ser anterior a hoy.'
    }
    if (!form.time) next.time = 'Selecciona una hora.'
    return next
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch(`${API_URL}/api/citas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propietario: form.owner.trim(),
          telefono: form.phone.trim(),
          email: form.email.trim() || null,
          mascota: form.pet.trim(),
          especie: form.species,
          servicio_id: Number(form.service) || form.service,
          fecha: form.date,
          hora: form.time,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'No se pudo registrar la cita.')
      }
      const created = await res.json()
      setTicket({
        code: created.codigo_reserva,
        owner: created.propietario_nombre,
        phone: created.propietario_telefono,
        pet: created.mascota_nombre,
        species: created.mascota_especie,
        service: created.servicio_nombre,
        price: selectedService?.price ?? '',
        duration: selectedService?.duration ?? '',
        date: created.fecha,
        time: created.hora,
      })
      loadAppointments()
    } catch (error) {
      setSubmitError(error.message || 'Ocurrió un error al registrar la cita.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancel = async (id) => {
    setCancellingId(id)
    try {
      await fetch(`${API_URL}/api/citas/${id}/cancelar`, { method: 'PATCH' })
      loadAppointments()
    } catch {
      // ignore
    } finally {
      setCancellingId(null)
    }
  }

  const resetForm = () => {
    setTicket(null)
    setForm(emptyForm)
    setErrors({})
    setSubmitError(null)
  }

  const downloadTicket = () => {
    if (!ticket) return
    const lines = [
      'HUELLAVITAL VET — COMPROBANTE DE RESERVA',
      '----------------------------------------',
      `Código: ${ticket.code}`,
      `Propietario: ${ticket.owner}`,
      `Mascota: ${ticket.pet} (${ticket.species})`,
      `Servicio: ${ticket.service}`,
      `Precio estimado: ${ticket.price}`,
      `Duración: ${ticket.duration}`,
      `Fecha: ${ticket.date}`,
      `Hora: ${ticket.time}`,
      '',
      `Ubicación: ${clinicInfo.address}`,
      `Teléfono: ${clinicInfo.phone}`,
      '',
      'Por favor llega 10 minutos antes de tu cita.',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `comprobante-${ticket.code}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (ticket) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="print-ticket overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <div className="flex items-center gap-3 bg-primary px-5 py-4 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
              <Check className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-bold">¡Cita registrada!</p>
              <p className="text-sm text-white/80">
                Te esperamos con tu mascota.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-1 border-b border-dashed border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Código de reserva
                </p>
                <p className="font-display text-2xl font-extrabold tracking-wider text-primary">
                  {ticket.code}
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Confirmada
              </span>
            </div>

            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                  Propietario
                </dt>
                <dd className="text-sm font-semibold text-ink">{ticket.owner}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                  Mascota
                </dt>
                <dd className="text-sm font-semibold text-ink">
                  {ticket.pet}{' '}
                  <span className="font-normal text-muted">({ticket.species})</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                  Servicio
                </dt>
                <dd className="text-sm font-semibold text-ink">{ticket.service}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                  Precio estimado
                </dt>
                <dd className="text-sm font-semibold text-ink">{ticket.price}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                  Fecha
                </dt>
                <dd className="text-sm font-semibold text-ink">{ticket.date}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                  Hora
                </dt>
                <dd className="text-sm font-semibold text-ink">{ticket.time}</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-background p-3 text-xs text-muted">
              <PawPrint className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p>
                Llega 10 minutos antes. Si necesitas reprogramar, comunícate al{' '}
                <a
                  href={clinicInfo.phoneHref}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  {clinicInfo.phone}
                </a>
                .
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row print:hidden">
              <Button onClick={downloadTicket} className="flex-1">
                <Download className="h-4 w-4" aria-hidden="true" />
                Descargar
              </Button>
              <Button variant="outline" onClick={() => window.print()} className="flex-1">
                <Printer className="h-4 w-4" aria-hidden="true" />
                Imprimir
              </Button>
            </div>
            <div className="mt-2 print:hidden">
              <Button variant="ghost" onClick={resetForm} className="w-full">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Agendar otra cita
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Agendar cita
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
          Reserva en pocos pasos
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Completa los datos y recibe un comprobante con tu código de reserva.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="owner" className={labelClasses}>
              Nombre del propietario
            </label>
            <input
              id="owner"
              name="owner"
              type="text"
              autoComplete="name"
              value={form.owner}
              onChange={update('owner')}
              placeholder="Ej. Ana María Torres"
              className={fieldClasses}
              aria-invalid={Boolean(errors.owner)}
              aria-describedby={errors.owner ? 'owner-error' : undefined}
              required
            />
            <FieldError id="owner-error" message={errors.owner} />
          </div>

          <div>
            <label htmlFor="phone" className={labelClasses}>
              Teléfono
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={update('phone')}
              placeholder="Ej. +57 310 555 0199"
              className={fieldClasses}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              required
            />
            <FieldError id="phone-error" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="email" className={labelClasses}>
              Email (opcional)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              placeholder="Ej. ana@correo.com"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="pet" className={labelClasses}>
              Nombre de la mascota
            </label>
            <input
              id="pet"
              name="pet"
              type="text"
              value={form.pet}
              onChange={update('pet')}
              placeholder="Ej. Luna"
              className={fieldClasses}
              aria-invalid={Boolean(errors.pet)}
              aria-describedby={errors.pet ? 'pet-error' : undefined}
              required
            />
            <FieldError id="pet-error" message={errors.pet} />
          </div>

          <div>
            <label htmlFor="species" className={labelClasses}>
              Especie
            </label>
            <select
              id="species"
              name="species"
              value={form.species}
              onChange={update('species')}
              className={fieldClasses}
              aria-invalid={Boolean(errors.species)}
              aria-describedby={errors.species ? 'species-error' : undefined}
              required
            >
              <option value="">Selecciona una especie</option>
              {speciesOptions.map((species) => (
                <option key={species} value={species}>
                  {species}
                </option>
              ))}
            </select>
            <FieldError id="species-error" message={errors.species} />
          </div>

          <div>
            <label htmlFor="service" className={labelClasses}>
              Servicio requerido
            </label>
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={update('service')}
              className={fieldClasses}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'service-error' : undefined}
              required
            >
              <option value="">Selecciona un servicio</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name} — {service.price}
                </option>
              ))}
            </select>
            <FieldError id="service-error" message={errors.service} />
          </div>

          <div>
            <label htmlFor="date" className={labelClasses}>
              Fecha
            </label>
            <input
              id="date"
              name="date"
              type="date"
              min={todayISO()}
              value={form.date}
              onChange={update('date')}
              className={fieldClasses}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'date-error' : undefined}
              required
            />
            <FieldError id="date-error" message={errors.date} />
          </div>

          <div>
            <label htmlFor="time" className={labelClasses}>
              Hora
            </label>
            <select
              id="time"
              name="time"
              value={form.time}
              onChange={update('time')}
              className={fieldClasses}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? 'time-error' : undefined}
              required
            >
              <option value="">Selecciona una hora</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <FieldError id="time-error" message={errors.time} />
          </div>
        </div>

        {selectedService && (
          <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
            <p className="font-semibold text-ink">
              {selectedService.name}
              <span className="ml-2 font-normal text-muted">
                {selectedService.duration} · {selectedService.price}
              </span>
            </p>
            <p className="mt-1 text-muted">{selectedService.description}</p>
          </div>
        )}

        {submitError && (
          <p className="mt-4 text-sm font-medium text-red-600" role="alert">
            {submitError}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            Al enviar aceptas ser contactado para confirmar disponibilidad.
          </p>
          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
            {submitting ? 'Registrando...' : 'Confirmar cita'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </form>

      <RegisteredAppointments
        appointments={registered}
        loading={loadingList}
        cancellingId={cancellingId}
        onCancel={handleCancel}
      />
    </div>
  )
}

function RegisteredAppointments({ appointments, loading, cancellingId, onCancel }) {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-ink">
          Citas Registradas en Sistema
        </h2>
        <span className="text-sm text-muted">
          {appointments.length}{' '}
          {appointments.length === 1 ? 'cita' : 'citas'}
        </span>
      </div>

      {loading ? (
        <p className="mt-4 rounded-xl border border-border bg-surface p-6 text-center text-muted shadow-sm">
          Cargando citas...
        </p>
      ) : appointments.length === 0 ? (
        <p className="mt-4 rounded-xl border border-border bg-surface p-6 text-center text-muted shadow-sm">
          Aún no hay citas registradas.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {appointments.map((item) => {
            const isCancelled = item.estado === 'Cancelada'
            return (
              <li
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold tracking-wider text-primary">
                      {item.codigo_reserva}
                    </span>
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
                        isCancelled
                          ? 'bg-slate-100 text-muted'
                          : 'bg-primary/10 text-primary',
                      ].join(' ')}
                    >
                      <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.estado}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {item.mascota_nombre}{' '}
                    <span className="font-normal text-muted">
                      ({item.mascota_especie})
                    </span>
                  </p>
                  <p className="text-sm text-muted">
                    {item.propietario_nombre} · {item.propietario_telefono}
                  </p>
                  <p className="text-sm text-muted">
                    {item.servicio_nombre} · {item.fecha} · {item.hora}
                  </p>
                </div>
                {!isCancelled && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onCancel(item.id)}
                    disabled={cancellingId === item.id}
                    className="sm:shrink-0"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    {cancellingId === item.id ? 'Cancelando...' : 'Cancelar'}
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}