import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { reviewCards } from '../data/reviews'
import { Reveal } from './Shared'

export function ReviewCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<number | null>(null)
  const inView = useInView(carouselRef, { amount: 0.25 })
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [playing, setPlaying] = useState(() =>
    typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (reduced) setPlaying(false)
  }, [reduced])

  useEffect(() => {
    if (!playing || hovered || !inView) return
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % reviewCards.length), 6500)
    return () => window.clearTimeout(timer)
  }, [index, playing, hovered, inView])

  function move(step: number) {
    setPlaying(false)
    setIndex(i => (i + step + reviewCards.length) % reviewCards.length)
  }

  return <section className="reviews-section" aria-labelledby="reviews-heading">
    <Reveal className="container reviews-layout">
      <div className="reviews-intro">
        <p className="eyebrow">Client voices</p>
        <h2 id="reviews-heading">Review highlights</h2>
        <p>Browse review cards for nail artistry, lashes, piercing and beauty training.</p>
      </div>
      <div className="reviews-carousel" ref={carouselRef} role="region" aria-roledescription="carousel" aria-label="Review cards"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocusCapture={e => { if (!(e.target as HTMLElement).closest('[data-play-control]')) setPlaying(false) }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            move(e.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        onTouchStart={e => { touchStart.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          if (touchStart.current === null) return
          const distance = touchStart.current - e.changedTouches[0].clientX
          if (Math.abs(distance) > 50) move(distance > 0 ? 1 : -1)
          touchStart.current = null
        }}>
        <div className="review-slide" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={reviewCards[index].title} role="group" aria-roledescription="slide"
              aria-label={(index + 1) + ' of ' + reviewCards.length + ', ' + reviewCards[index].title}
              initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0 : 0.3 }}>
              <img src={reviewCards[index].image} alt={reviewCards[index].text} width="306" height="386" />
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="review-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous review"><ChevronLeft size={20} /></button>
          <div className="review-dots" aria-label="Choose a review">
            {reviewCards.map((card, i) => <button key={card.title} type="button" className={i === index ? 'active' : ''}
              aria-label={'Show ' + card.title + ' review'} aria-current={i === index ? 'true' : undefined}
              onClick={() => { setPlaying(false); setIndex(i) }} />)}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next review"><ChevronRight size={20} /></button>
          <button type="button" data-play-control onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
        </div>
        <p className="review-position">{index + 1} / {reviewCards.length} · {reviewCards[index].title}</p>
      </div>
    </Reveal>
  </section>
}
