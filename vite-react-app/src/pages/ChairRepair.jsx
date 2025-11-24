import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function ChairRepair(){
  const [searchParams] = useSearchParams()
  const preModel = searchParams.get('model') || ''
  const preId = searchParams.get('id') || ''

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    model: preModel,
    modelId: preId,
    issue: '',
    preferredDate: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // if URL has model info after navigation, prefill
    if (preModel) setForm(f => ({ ...f, model: preModel, modelId: preId }))
  }, [preModel, preId])

  function handleChange(e){
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function validate(){
    if (!form.name.trim()) return 'Please enter your name.'
    if (!form.phone.trim()) return 'Please enter a phone number.'
    if (!form.address.trim()) return 'Please enter an address (service location).'
    if (!form.issue.trim()) return 'Please describe the issue.'
    return ''
  }

  function handleSubmit(e){
    e.preventDefault()
    const err = validate()
    if (err){ setError(err); return }
    setError('')

    // For now: log the inquiry and show a confirmation message.
    console.log('Chair repair inquiry submitted:', form)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section>
        <h2>Inquiry received</h2>
        <p>Thanks, {form.name}. Your inquiry has been recorded. We will contact you on {form.phone} to confirm details and schedule a visit.</p>
        <p><strong>Summary:</strong></p>
        <ul>
          <li>Model: {form.model || 'N/A'}</li>
          <li>Issue: {form.issue}</li>
          <li>Preferred date: {form.preferredDate || 'Flexible'}</li>
        </ul>
      </section>
    )
  }

  return (
    <section>
      <h2>Chair Repair — Inquiry</h2>
      <p>Fill out the form below to request a repair in Bangalore city. Provide as much detail as you can.</p>

      <form className="inquiry-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <label>Full name
          <input name="name" value={form.name} onChange={handleChange} />
        </label>

        <label>Phone number
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>

        <label>Service address (Bangalore)
          <input name="address" value={form.address} onChange={handleChange} />
        </label>

        <label>Chair model (optional)
          <input name="model" value={form.model} onChange={handleChange} />
        </label>

        <label>Issue description
          <textarea name="issue" value={form.issue} onChange={handleChange} rows={4} />
        </label>

        <label>Preferred date/time (optional)
          <input type="datetime-local" name="preferredDate" value={form.preferredDate} onChange={handleChange} />
        </label>

        <label>Additional message (optional)
          <textarea name="message" value={form.message} onChange={handleChange} rows={3} />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Send Inquiry</button>
          <button type="button" className="btn-secondary" onClick={() => {
            // open email client as an option
            const subject = encodeURIComponent(`Chair repair inquiry${form.model ? ' — ' + form.model : ''}`)
            const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\nIssue: ${form.issue}\nPreferred: ${form.preferredDate}\nMessage: ${form.message}`)
            window.location.href = `mailto:service@hammerandnails.example?subject=${subject}&body=${body}`
          }}>Send by Email</button>
        </div>
      </form>
    </section>
  )
}
