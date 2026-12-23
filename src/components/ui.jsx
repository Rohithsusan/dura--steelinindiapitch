import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduced, img } from '../lib/motion.js'
import { chapters } from '../content.js'
import { DURA } from './dura-logo.js'

/* Dura wordmark. Placeholder drawn in type: swap for the official logo file when available. */
export const DuraLogo = ({ className = '' }) => <svg className={`dura-logo ${className}`} viewBox="0 0 1620 754" role="img" aria-label="Dura Dzin"><path fill="currentColor" fillRule="evenodd" d={DURA} /></svg>

/* Headline that is lit from left to right as it scrolls into view. */
export function Lit({ as: T = 'h2', children, className = '' }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced()) return
    gsap.fromTo(ref.current, { '--p': -30 }, { '--p': 115, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 92%', end: 'top 38%', scrub: 0.6 } })
  }, { scope: ref })
  return <T ref={ref} className={`lit display ${className}`}>{children}</T>
}

export const Tag = ({ kind = 'site', children }) => <span className={`tag tag-${kind}`}>{children}</span>

export const Photo = ({ name, alt = '', className = '', eager }) =>
  <img src={img(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`photo ${className}`} />

/* Before / after slider. Works with drag, touch and arrow keys. */
export function Compare({ before, after, label, className = '', from = 88, to = 42 }) {
  const box = useRef(null), input = useRef(null), touched = useRef(false)
  const [v, setV] = useState(to)
  useGSAP(() => {
    if (reduced()) return
    const s = { v: from }; setV(from)
    gsap.to(s, { v: to, ease: 'none', scrollTrigger: { trigger: box.current, start: 'top 70%', end: 'center 45%', scrub: 0.5 }, onUpdate: () => { if (!touched.current) setV(s.v) } })
  }, { scope: box })
  const drag = (e) => {
    if (e.type === 'pointermove' && !e.buttons) return
    if (e.type === 'pointerdown') { e.currentTarget.setPointerCapture(e.pointerId); input.current.focus({ preventScroll: true }) }
    touched.current = true
    const b = box.current.getBoundingClientRect()
    setV(Math.max(0, Math.min(100, ((e.clientX - b.left) / b.width) * 100)))
  }
  return (
    <div ref={box} className={`compare ${className}`} style={{ '--v': `${v}%` }} data-cursor="Drag" onPointerDown={drag} onPointerMove={drag}>
      <div className="compare-side">{after}</div>
      <div className="compare-side compare-before">{before}</div>
      <div className="compare-light" aria-hidden="true"><i /></div>
      <input ref={input} type="range" min="0" max="100" value={Math.round(v)} aria-label={label} onChange={(e) => { touched.current = true; setV(+e.target.value) }} />
    </div>
  )
}

/* Fixed header, chapter menu and the light that marks progress. */
export function Chrome() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const rail = useRef(null), btn = useRef(null)
  useGSAP(() => {
    gsap.to(rail.current, { '--s': 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: true } })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })
  // The chapter under the header is measured live, so it stays right after any layout change.
  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id))
    let raf = 0
    const read = () => { raf = 0; let i = 0; els.forEach((e, k) => { if (e.getBoundingClientRect().top <= 44) i = k }); setActive(i) }
    const on = () => { raf ||= requestAnimationFrame(read) }
    let last = document.body.offsetHeight, timer
    const ro = new ResizeObserver(() => {
      on(); clearTimeout(timer)
      timer = setTimeout(() => { if (Math.abs(document.body.offsetHeight - last) > 2) { ScrollTrigger.refresh(); last = document.body.offsetHeight } }, 250)
    })
    ro.observe(document.body); window.addEventListener('scroll', on, { passive: true }); read()
    // The page renders after the browser looks for the #chapter in a shared link, so go there now.
    const linked = chapters.some((c) => `#${c.id}` === window.location.hash) && document.getElementById(window.location.hash.slice(1))
    if (linked) document.fonts.ready.then(() => { ScrollTrigger.refresh(); linked.scrollIntoView({ behavior: 'instant' }) })
    return () => { ro.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf); window.removeEventListener('scroll', on) }
  }, [])
  useEffect(() => {
    if (!open) return
    const k = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current.focus() } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open])
  return (
    <>
      <a href="#pitch" className="skip">Skip to content</a>
      <header className="chrome" data-tone={open ? 'clear' : chapters[active].tone} data-first={active === 0 && !open}>
        <a href="#opening" aria-label="Dura, back to the opening"><DuraLogo /></a>
        <button ref={btn} type="button" aria-expanded={open} aria-controls="chapter-menu" onClick={() => setOpen(!open)}>
          <span>{open ? 'Close' : chapters[active].name}</span>
          <b aria-hidden="true"><i /><i /></b>
        </button>
      </header>
      <div ref={rail} className="rail" data-tone={chapters[active].tone} aria-hidden="true"><i /></div>
      <nav id="chapter-menu" className={`menu ${open ? 'is-open' : ''}`} aria-label="Chapters" inert={!open}>
        <ol>{chapters.map((c, i) => <li key={c.id}><a href={`#${c.id}`} aria-current={i === active || undefined} onClick={() => setOpen(false)}>{c.name}</a></li>)}</ol>
      </nav>
    </>
  )
}

export function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduced()) return
    const el = ref.current
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    const mv = (e) => {
      x(e.clientX); y(e.clientY); el.classList.add('is-on')
      const lab = e.target.closest?.('[data-cursor]')
      el.classList.toggle('is-label', !!lab); if (lab) el.firstChild.textContent = lab.dataset.cursor
      el.classList.toggle('is-link', !lab && !!e.target.closest?.('a,button,input,textarea,label'))
    }
    const out = () => el.classList.remove('is-on')
    window.addEventListener('pointermove', mv, { passive: true }); document.documentElement.addEventListener('pointerleave', out)
    return () => { window.removeEventListener('pointermove', mv); document.documentElement.removeEventListener('pointerleave', out) }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true"><span /></div>
}
