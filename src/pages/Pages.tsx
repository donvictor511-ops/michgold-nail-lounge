import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, MapPin, Mail, MessageCircle, X, ChevronLeft, ChevronRight, Sparkles, GraduationCap, Heart, Play } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { business, services, galleryItems } from '../data/business'
import { academyMessage, serviceMessage, whatsappLink } from '../lib/whatsapp'
import { BookingBanner, Reveal, SectionHeading, TextLink, WhatsAppButton } from '../components/Shared'
import { ReviewCarousel } from '../components/ReviewCarousel'

function PageIntro({ title, text, label }: { title: string; text: string; label: string }) {
  return <section className="page-intro"><div className="container"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{text}</p></div></section>
}

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

export function Home() {
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroParallax = useTransform(scrollYProgress, [0, 1], [0, 32])
  return <>
    <section className="hero" ref={heroRef}>
      <div className="hero-copy">
        <motion.div initial={reduced ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}>
          <motion.p variants={reduced ? undefined : heroItem} className="eyebrow hero-label"><span /> Beauty lounge in Asaba</motion.p>
          <motion.h1 variants={reduced ? undefined : heroItem}>Beauty, in every <em>detail.</em></motion.h1>
          <motion.p variants={reduced ? undefined : heroItem} className="hero-description">Nail artistry, lashes and brows, thoughtfully tailored to you. Discover your beauty moment at MICHGOLD NAIL LOUNGE.</motion.p>
          <motion.div variants={reduced ? undefined : heroItem} className="hero-actions"><WhatsAppButton /><Link className="button button-outline" to="/services">Explore Our Services <ArrowRight size={17} /></Link></motion.div>
        </motion.div>
      </div>
      <div className="hero-image hero-image--floral">
        <motion.img src="/images/nude-floral-manicure.png" alt="Nude manicure with white floral detailing and gold accents" fetchPriority="high" style={{ y: reduced ? 0 : heroParallax }}
          initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)', scale: 1 }}
          animate={reduced ? { clipPath: 'inset(0)', scale: 1 } : { clipPath: 'inset(0)', scale: [1, 1.035, 1] }}
          transition={{ clipPath: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }, scale: { duration: 14, delay: 1, repeat: Infinity, ease: 'easeInOut' } }} />
        <motion.div className="image-caption" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reduced ? 0 : 0.65 }}>
          <span>Nail artistry</span><span>Nude florals</span>
        </motion.div>
      </div>
    </section>
    <div className="hero-ribbon"><div className="container ribbon-inner"><span><MapPin size={17} /> Bonsaac, Asaba</span><span><CalendarDays size={17} /> Monday – Saturday</span><span><Clock size={17} /> Sundays by appointment</span></div></div>
    <section className="section container">
      <Reveal><SectionHeading note="The lounge" title="Our beauty services"><TextLink to="/services">View all services</TextLink></SectionHeading></Reveal>
        <p className="gallery-note showcase-note">Some service images are beauty inspiration references.</p>
        <div className="service-preview">{services.slice(0, 3).map((s, index) => <Reveal key={s.slug} delay={index * 0.1}><Link className="preview-item" to={'/services#' + s.slug}>
          <div className="preview-image"><img src={s.image} alt={s.slug === 'nails' ? 'Red floral nail art' : 'Inspiration for ' + s.name.toLowerCase()} loading="lazy" /><span className="image-index">{s.slug === 'nails' ? 'Gallery photo' : 'Inspiration'}</span></div>
          <div className="preview-title"><h3>{s.name}</h3><ArrowUpRight size={21} /></div>
        </Link></Reveal>)}</div>
    </section>
    <section className="featured-video-section"><Reveal className="container featured-video-grid">
      <div><p className="eyebrow">From the gallery</p><h2>Watch the details.</h2><p>Explore nail artistry in motion. Play the video or browse the full beauty gallery.</p><TextLink to="/gallery">Visit the gallery</TextLink></div>
      <video className="featured-video" controls playsInline preload="none" poster="/images/gallery/nail-session-01.jpg" aria-label="Blue glitter nail video"><source src="/videos/nail-session-01.mp4" type="video/mp4" />Your browser does not support video playback.</video>
    </Reveal></section>
    <section className="feature-section"><div className="container feature-grid">
      <Reveal className="feature-photo" direction="left"><img src="/images/inspiration-nail-burgundy.jpg" alt="Burgundy manicure reference" loading="lazy" /><small>Inspiration image</small></Reveal>
      <Reveal className="feature-copy" direction="right"><p className="eyebrow">The gallery</p><h2>A closer look at beauty.</h2><p>Explore visual inspiration for nails, lashes, brows and piercing. Your next look starts with a conversation.</p><TextLink to="/gallery">Explore the gallery</TextLink></Reveal>
    </div></section>
    <section className="section container"><Reveal><SectionHeading note="The MICHGOLD approach" title="Why choose the lounge" />
      <div className="values-grid">{[
        [Sparkles, 'Attention to detail', 'A beauty experience centered on careful finishing and your personal style.'],
        [Heart, 'Your preferences first', 'Discuss the look you want and find the right service for your visit.'],
        [MapPin, 'Convenient options', 'Visit us in Asaba or enquire about home beauty services.'],
      ].map(([Icon, title, desc]) => { const I = Icon as typeof Sparkles; return <div className="value" key={String(title)}><I size={25} /><h3>{String(title)}</h3><p>{String(desc)}</p></div> })}</div>
    </Reveal></section>
    <section className="academy-promo"><Reveal className="container academy-promo-inner"><div><p className="eyebrow">Beauty Academy</p><h2>Learn the art of beauty.</h2><p>Interested in developing professional beauty skills? Explore training enquiries at MICHGOLD.</p><TextLink to="/academy">Discover the academy</TextLink></div><GraduationCap className="academy-icon" strokeWidth={0.7} /></Reveal></section>
    <ReviewCarousel />
    <section className="visit-section"><Reveal className="container visit-grid"><div><p className="eyebrow">Visit the lounge</p><h2>Find us in Asaba.</h2></div><div><p><MapPin size={19} /> {business.location}</p><p><Clock size={19} /> {business.hours} · {business.sunday}</p><a className="text-link" href={business.maps} target="_blank" rel="noreferrer">Open location in Maps <ArrowUpRight size={17} /></a></div></Reveal></section>
    <BookingBanner />
  </>
}

export function Services() {
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])
  return <><PageIntro label="The lounge" title="Beauty services" text="Explore the services available at MICHGOLD NAIL LOUNGE. Contact us for pricing and availability. Some photos are inspiration references." />
    <div className="container services-list">{services.map(s => <Reveal className="service-row" key={s.slug}><div id={s.slug} className="service-anchor"><img src={s.image} alt={'Editorial ' + s.name.toLowerCase()} loading="lazy" /></div><div className="service-copy"><h2>{s.name}</h2><p>{s.description}</p><p className="pricing">Contact us for pricing</p><WhatsAppButton message={serviceMessage(s.enquiry)}>Enquire on WhatsApp</WhatsAppButton></div></Reveal>)}</div><BookingBanner /></>
}

export function Gallery() {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const isOpen = active !== null
  const categories = ['Nails', 'Lashes', 'Eyebrows', 'Piercing']
  const groups = categories.map(category => galleryItems.filter(item => item.category === category && !item.source))
  const references = Array.from({ length: Math.max(...groups.map(group => group.length)) }, (_, index) =>
    groups.flatMap(group => group[index] ? [group[index]] : []),
  ).flat()
  const ordered = [...galleryItems.filter(item => item.source === 'supplied'), ...references]
  const filtered = ordered.filter(item => filter === 'All' || item.category === filter)
  const close = () => setActive(null)
  const move = (n: number) => setActive(i => i === null ? null : (i + n + filtered.length) % filtered.length)
  useEffect(() => {
    if (!isOpen) return
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector('button')?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previous?.focus()
    }
  }, [isOpen])
  useEffect(() => {
    if (active === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight' && !(e.target instanceof HTMLVideoElement)) setActive(i => i === null ? null : (i + 1) % filtered.length)
      if (e.key === 'ArrowLeft' && !(e.target instanceof HTMLVideoElement)) setActive(i => i === null ? null : (i - 1 + filtered.length) % filtered.length)
      if (e.key === 'Tab' && dialogRef.current) {
        const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button, video[controls]'))
        const first = controls[0], last = controls[controls.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [active, filtered.length])
  return <><PageIntro label="The gallery" title="Beauty gallery" text="Browse photos and videos by service, alongside clearly marked inspiration references." />
    <section className="container section gallery-section"><div className="filters" aria-label="Filter gallery">{['All', ...categories].map(c => <button key={c} aria-pressed={filter === c} className={filter === c ? 'active' : ''} onClick={() => { setFilter(c); setActive(null) }}>{c}</button>)}</div>
      <p className="gallery-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'item' : 'items'}</p>
      <div className="gallery-grid">{filtered.map((item, i) => <motion.button className="gallery-tile" key={item.id} onClick={() => setActive(i)}
        initial={reduced ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, delay: reduced ? 0 : (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}>
        <div className="gallery-media"><img src={item.image} alt={item.alt} loading="lazy" />{item.video && <span className="play-badge" aria-hidden="true"><Play size={19} fill="currentColor" /></span>}</div><span className="gallery-tile-label">{item.category} · {item.source === 'supplied' ? (item.video ? 'Video' : 'Photo') : (item.video ? 'Inspiration video' : 'Inspiration')} <ArrowUpRight size={17} /></span>
      </motion.button>)}</div>
    </section>
    {active !== null && filtered[active] && <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery media" onClick={close}>
      <button className="lightbox-close" onClick={close} aria-label="Close gallery"><X /></button>
      <div className="lightbox-content">
        <div className="lightbox-stage">{filtered[active].video
          ? <video key={filtered[active].id} src={filtered[active].video} poster={filtered[active].image} aria-label={filtered[active].alt} controls playsInline autoPlay muted preload="none" onClick={e => e.stopPropagation()} />
          : <img src={filtered[active].image} alt={filtered[active].alt} onClick={e => e.stopPropagation()} />}</div>
        <div className="lightbox-controls"><button onClick={e => { e.stopPropagation(); move(-1) }} aria-label="Previous item"><ChevronLeft /></button><p>{filtered[active].alt}</p><button onClick={e => { e.stopPropagation(); move(1) }} aria-label="Next item"><ChevronRight /></button></div>
      </div>
    </div>}
    <BookingBanner /></>
}

export function Academy() {
  return <><section className="academy-hero"><div className="container academy-hero-grid"><div><p className="eyebrow">MICHGOLD Beauty Academy</p><h1>Learn the art of beauty.</h1><p>Enquire about professional beauty training and take the next step toward developing your skills.</p><WhatsAppButton message={academyMessage}>Enquire about training</WhatsAppButton></div><img src="/images/hero.jpg" alt="Editorial nail art detail" /></div></section>
    <section className="container section"><Reveal><SectionHeading title="Explore training areas" /><p className="lead">Contact the lounge to discuss available training and your learning interests.</p><div className="training-list">{['Nail artistry', 'Lash services', 'Brow shaping'].map(t => <div key={t}><Sparkles size={19} />{t}</div>)}</div></Reveal></section>
    <section className="visit-section"><div className="container visit-grid"><div><p className="eyebrow">Learning at MICHGOLD</p><h2>Build your beauty skills.</h2></div><div><p>Professional training can help you develop technique, build confidence and explore creative approaches. Ask the lounge about current training options and registration.</p><WhatsAppButton message={academyMessage}>WhatsApp registration enquiry</WhatsAppButton></div></div></section>
  </>
}

export function About() {
  return <><PageIntro label="About the lounge" title="Welcome to MICHGOLD." text="A beauty lounge in Bonsaac, Asaba, offering beauty services and professional training." />
    <section className="container section about-grid"><img src="/images/about-green-floral.png" alt="Deep green manicure and pedicure with white floral accents" /><div><h2>Beauty with a personal touch.</h2><p>MICHGOLD NAIL LOUNGE brings nail artistry, lash services, brow shaping and piercing together in one beauty destination. Home beauty services and training enquiries are also welcome.</p><p>Our focus is on listening to your preferences and making your beauty visit feel considered from start to finish.</p><TextLink to="/contact">Get in touch</TextLink></div></section>
    <section className="owner-section" aria-labelledby="owner-heading">
      <Reveal className="container owner-layout">
        <figure className="owner-portrait"><img src="/images/michgold-owner-portrait.jpg" alt="Professional portrait of the MICHGOLD NAIL LOUNGE owner" width="712" height="772" loading="lazy" /></figure>
        <div className="owner-copy">
          <p className="eyebrow">The owner</p>
          <h2 id="owner-heading">Meet the owner</h2>
          <p>The face behind MICHGOLD NAIL LOUNGE. Explore a beauty experience centered on nail artistry, lashes and attentive service in Bonsaac, Asaba.</p>
          <TextLink to="/contact">Get in touch</TextLink>
        </div>
      </Reveal>
    </section><BookingBanner /></>
}

function BookingForm() {
  const [sent, setSent] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = 'Hello MICHGOLD NAIL LOUNGE, I would like to enquire about an appointment.\nName: ' + data.get('name') + '\nService: ' + data.get('service') + '\nPreferred date: ' + data.get('date') + '\nAdditional message: ' + (data.get('message') || 'None')
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }
  const now = new Date()
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
  return <form className="booking-form" onSubmit={submit}><h2>Appointment enquiry</h2><p>Send your details through WhatsApp. Your appointment is confirmed only when the lounge replies.</p>
    <label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Enter your name" /></label>
    <label>Service<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s.slug}>{s.name}</option>)}<option>Beauty training</option></select></label>
    <label>Preferred date<input type="date" name="date" required min={today} /></label>
    <label>Additional message<textarea name="message" rows={4} maxLength={1000} placeholder="Tell us about your preferred look or timing" /></label>
    <button className="button button-dark" type="submit"><MessageCircle size={18} /> Continue to WhatsApp</button>
    {sent && <p role="status">Your enquiry is ready in WhatsApp. Please send it and wait for the lounge’s confirmation.</p>}
  </form>
}

export function Contact() {
  return <><PageIntro label="Appointments" title="Contact & booking" text="Get in touch to ask about services, pricing and appointment availability." />
    <section className="container section contact-grid"><div className="contact-details"><h2>Visit or contact us</h2>
      <p><MapPin size={20} /> <span>{business.location}<br /><a href={business.maps} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={14} /></a></span></p>
      <p><Clock size={20} /> <span>{business.hours}<br />{business.sunday}</span></p>
      <p><Mail size={20} /> <a href={'mailto:' + business.email}>{business.email}</a></p>
      <p><MessageCircle size={20} /> <a href={whatsappLink(serviceMessage('beauty services'))} target="_blank" rel="noreferrer">WhatsApp {business.phone}</a></p>
    </div><BookingForm /></section></>
}
