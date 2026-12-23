import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { Navbar, Footer, FloatingWhatsApp } from './components/Shared'
import { BackToTop } from './components/BackToTop'
import { Home, Services, Gallery, Academy, About, Contact } from './pages/Pages'

const titles: Record<string, string> = {
  '/': 'Beauty Lounge in Asaba', '/services': 'Beauty Services', '/gallery': 'Beauty Gallery',
  '/academy': 'Beauty Academy', '/about': 'About Us', '/contact': 'Contact & Booking',
}

export default function App() {
  const location = useLocation()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
    const title = titles[location.pathname] || 'Beauty Lounge'
    document.title = title + ' | MICHGOLD NAIL LOUNGE'
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute('content', title + ' at MICHGOLD NAIL LOUNGE in Bonsaac, Asaba, Delta State. Enquire on WhatsApp.')
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
  }, [location.pathname, location.hash])
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <AnimatePresence mode="wait">
      <motion.main id="main" tabIndex={-1} key={location.pathname} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} /><Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} /><Route path="/academy" element={<Academy />} />
          <Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
    <Footer /><FloatingWhatsApp /><BackToTop />
  </MotionConfig>
}

