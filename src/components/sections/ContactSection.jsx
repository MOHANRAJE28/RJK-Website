import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../../data/company.js'
import SectionHeading from '../common/SectionHeading.jsx'

const whatsappUrl = (message) => `https://wa.me/${company.phoneLink.replace('+', '')}?text=${encodeURIComponent(message)}`

export default function ContactSection() {
  const [feedback, setFeedback] = useState(null)
  const [busy, setBusy] = useState(false)
  const submit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setBusy(true)
    const values = new FormData(form)
    const message = ['Hello, I would like to enquire about a project.', `Name: ${values.get('name')}`, `Phone: ${values.get('phone') || 'Not provided'}`, `Email: ${values.get('email')}`, `Service: ${values.get('service')}`, `Project details: ${values.get('message')}`].join('\n')
    if (event.nativeEvent.submitter?.value === 'email') {
      const href = `mailto:${company.email}?subject=${encodeURIComponent(`Project enquiry: ${values.get('service')}`)}&body=${encodeURIComponent(message)}`
      setFeedback({ text: 'Your email app should open with the enquiry ready. Press Send there to submit it.', href, label: 'Open email draft' })
      window.location.href = href
    } else {
      const href = whatsappUrl(message)
      const popup = window.open(href, '_blank', 'noopener,noreferrer')
      if (!popup) setFeedback({ text: 'Your enquiry is ready to send in WhatsApp.', href, label: 'Open WhatsApp', external: true })
      else setFeedback({ text: 'WhatsApp should open with your enquiry ready. Press Send there to submit it.' })
    }
    window.setTimeout(() => setBusy(false), 600)
  }
  return <section className="contact-section" id="contact"><div className="contact-section-inner section-wrap">
    <div className="contact-intro"><SectionHeading eyebrow="Start a conversation" title={<>Have a place<br/><i>in mind?</i></>}>Tell us about your construction or interior project in Gingee, Villupuram, or Thiruvannamalai.</SectionHeading>
      <div className="contact-details"><a href={company.mapUrl} target="_blank" rel="noreferrer"><MapPin/><span><small>Find us</small>{company.address}</span><ArrowUpRight/></a><a href={`tel:${company.phoneLink}`}><Phone/><span><small>Call us</small>{company.phone}</span><ArrowUpRight/></a><a href={`mailto:${company.email}`}><Mail/><span><small>Email</small>{company.email}</span><ArrowUpRight/></a></div>
    </div>
    <div className="contact-form-wrap"><span className="eyebrow">Project enquiry</span><h3>Share a few details.</h3><p>Choose WhatsApp or email to prepare your enquiry.</p>
      <form className="enquiry-form" onSubmit={submit}>
        <label>Full name<input name="name" autoComplete="name" required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>What do you need?<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Construction</option><option>Interior work</option><option>Renovation</option><option>Other listed service</option></select></label>
        <label className="form-message">Project location and details<textarea name="message" rows="4" maxLength="1200" required /></label>
        <div className="form-actions"><button className="button button-copper" type="submit" name="delivery" value="whatsapp" disabled={busy}>Continue to WhatsApp <ArrowUpRight size={16}/></button><button className="button button-outline" type="submit" name="delivery" value="email" disabled={busy}>Prepare email <Mail size={16}/></button></div>
      </form>
      {feedback && <p className="form-feedback" aria-live="polite">{feedback.text} {feedback.href && <a href={feedback.href} target={feedback.external ? '_blank' : undefined} rel={feedback.external ? 'noopener noreferrer' : undefined}>{feedback.label}</a>}</p>}
    </div>
  </div></section>
}
