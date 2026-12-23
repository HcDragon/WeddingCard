import { useEffect, useRef, useState } from 'react'
import { burst, refresh } from '../animations.js'
import { whatsapp } from '../content.js'

const WhatsApp = () => (
  <a className="btn" href={whatsapp} target="_blank" rel="noopener">WhatsApp पर उपस्थिति बताएं</a>
)

export default function Rsvp() {
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [errors, setErrors] = useState({})
  const [guests, setGuests] = useState(2)
  const box = useRef(null)

  useEffect(() => {
    refresh() // the page height changed
    if (status !== 'done') return
    box.current.scrollIntoView({ block: 'center' })
    burst(box.current)
  }, [status])

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    setErrors({})
    let problems
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          phone: data.get('phone'),
          guests: Number(guests),
          wedding: data.has('wedding'),
          reception: data.has('reception'),
          message: data.get('message'),
        }),
      })
      if (res.ok) return setStatus('done')
      const body = await res.json()
      problems = body.errors ?? { form: body.error }
    } catch {
      problems = { form: 'संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें या WhatsApp पर बताएं।' }
    }
    setErrors(problems)
    setStatus('idle')
    form.elements[Object.keys(problems)[0].replace('events', 'wedding')]?.focus()
  }

  const errorFor = name => errors[name] && <span className="error" id={`${name}-error`}>{errors[name]}</span>
  const field = name => ({ name, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined })

  if (status === 'done') {
    return (
      <div className="card" ref={box} role="status">
        <h2>धन्यवाद!</h2>
        <p>आपकी उपस्थिति की सूचना मिल गई है। हमें आपकी प्रतीक्षा रहेगी।</p>
        <WhatsApp />
      </div>
    )
  }

  return (
    <div ref={box}>
      <h2 data-reveal>अपनी उपस्थिति बताएं</h2>
      <form className="card" onSubmit={submit} noValidate data-reveal>
        <label>आपका नाम<input {...field('name')} autoComplete="name" maxLength="80" />{errorFor('name')}</label>
        <label>मोबाइल नंबर<input {...field('phone')} type="tel" autoComplete="tel" maxLength="20" />{errorFor('phone')}</label>

        <div className="field">
          <label htmlFor="guests">कुल अतिथि</label>
          <div className="stepper">
            <button type="button" aria-label="एक कम करें" onClick={() => setGuests(g => Math.max(1, Number(g) - 1))}>−</button>
            <input id="guests" {...field('guests')} inputMode="numeric" value={guests} onChange={e => setGuests(e.target.value)} />
            <button type="button" aria-label="एक बढ़ाएं" onClick={() => setGuests(g => Math.min(50, (Number(g) || 0) + 1))}>+</button>
          </div>
          {errorFor('guests')}
        </div>

        <fieldset aria-describedby={errors.events ? 'events-error' : undefined}>
          <legend>किसमें पधारेंगे?</legend>
          <label className="check"><input type="checkbox" name="wedding" />विवाह, 24 जनवरी (त्रियुगीनारायण)</label>
          <label className="check"><input type="checkbox" name="reception" />आशीर्वाद समारोह, 28 जनवरी (इंदौर)</label>
          {errorFor('events')}
        </fieldset>

        <label>शुभकामना संदेश (वैकल्पिक)<textarea {...field('message')} rows="3" maxLength="500" />{errorFor('message')}</label>

        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'भेज रहे हैं…' : 'उपस्थिति भेजें'}</button>
      </form>
      <p data-reveal><WhatsApp /></p>
    </div>
  )
}
