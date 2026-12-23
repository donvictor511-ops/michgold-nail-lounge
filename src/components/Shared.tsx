import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X, MessageCircle, MapPin } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { business } from '../data/business'
import { whatsappLink, serviceMessage } from '../lib/whatsapp'

const links = [
  ['/', 'Home'], ['/services', 'Services'], ['/gallery', 'Gallery'],
  ['/academy', 'Beauty Academy'], ['/about', 'About'], ['/contact', 'Contact'],
]

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return <Link className="brand" to="/" onClick={onNavigate} aria-label="MICHGOLD NAIL LOUNGE home">
    <span className="brand-mark" aria-hidden="true">M<span>✦</span></span>
    <span className="brand-type">MICHGOLD<small>NAIL LOUNGE</small></span>
  </Link>
}

export function WhatsAppButton({ message = serviceMessage('beauty services'), children = 'Book an Appointment', className = 'button button-dark' }: { message?: string; children?: ReactNode; className?: string }) {
  return <a className={className} href={whatsappLink(message)} target="_blank" rel="noreferrer"><MessageCircle size={18} strokeWidth={1.7} />{children}</a>
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => { setOpen(false) }, [pathname, hash])
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus() }
    }
    const desktop = window.matchMedia('(min-width: 1051px)')
    const resize = () => { if (desktop.matches) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    desktop.addEventListener('change', resize)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
      desktop.removeEventListener('change', resize)
    }
  }, [open])
  const navigationLinks = () => links.map(([to, label]) =>
    <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>,
  )
  return <header className="site-header" ref={headerRef}>
    <div className="nav-inner">
      <Brand onNavigate={() => setOpen(false)} />
      <nav className="desktop-navigation" aria-label="Main navigation">{navigationLinks()}</nav>
      <WhatsAppButton className="button button-dark desktop-book">Book on WhatsApp</WhatsAppButton>
      <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation"
        initial={reduced ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0 : 0.18 }}>
        {navigationLinks()}
        <WhatsAppButton className="button button-dark mobile-book">Book on WhatsApp</WhatsAppButton>
      </motion.nav>}
    </AnimatePresence>
  </header>
}

export function Reveal({ children, className = '', direction = 'up', delay = 0 }: { children: ReactNode; className?: string; direction?: 'up' | 'left' | 'right'; delay?: number }) {
  const reduced = useReducedMotion()
  const offset = direction === 'left' ? { x: -36, y: 12 } : direction === 'right' ? { x: 36, y: 12 } : { x: 0, y: 38 }
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, ...offset }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

export function SectionHeading({ title, note, children }: { title: string; note?: string; children?: ReactNode }) {
  return <div className="section-heading"><div>{note && <p className="eyebrow">{note}</p>}<h2>{title}</h2></div>{children}</div>
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Brand /><p>Beauty services and professional training in Asaba, Delta State.</p></div>
      <div><h3>Explore</h3><div className="footer-links">{links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div></div>
      <div><h3>Visit & contact</h3><p><MapPin size={15} /> {business.location}</p><p>{business.hours}<br />{business.sunday}</p><a href={'mailto:' + business.email}>{business.email}</a></div>
    </div>
    <div className="container footer-bottom">© {new Date().getFullYear()} MICHGOLD NAIL LOUNGE <span>Asaba, Nigeria</span></div>
  </footer>
}

export function FloatingWhatsApp() {
  return <a className="floating-wa" aria-label="Enquire on WhatsApp" title="Enquire on WhatsApp" href={whatsappLink(serviceMessage('beauty services'))} target="_blank" rel="noreferrer"><MessageCircle size={25} /></a>
}

export function BookingBanner() {
  return <section className="booking-banner"><Reveal className="container banner-inner"><div><p className="eyebrow">Appointments</p><h2>Ready for your next visit?</h2></div><WhatsAppButton className="button button-light" /></Reveal></section>
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}>{children}<ArrowUpRight size={17} /></Link>
}
