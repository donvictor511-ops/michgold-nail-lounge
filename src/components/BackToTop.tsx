import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY)
    let frame = 0

    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      if (y < 160) {
        setVisible(false)
        lastY = y
      } else if (Math.abs(y - lastY) >= 12) {
        setVisible(y > lastY)
        lastY = y
      }
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const goToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
    setVisible(false)
  }

  return <button type="button" className={'back-to-top' + (visible ? ' is-visible' : '')}
    aria-label="Back to top" title="Back to top" tabIndex={visible ? 0 : -1}
    aria-hidden={!visible} onClick={goToTop}>
    <ArrowUp size={22} strokeWidth={1.8} />
  </button>
}
