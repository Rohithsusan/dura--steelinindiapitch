import { useCallback, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const img = (name) => `${import.meta.env.BASE_URL}img/${name}.webp`
export { gsap, ScrollTrigger, useGSAP }

/* Splits a tall section (with a sticky child) into n scroll steps. */
export function useSteps(n) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: ref.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => setStep(Math.min(n - 1, Math.floor(s.progress * n))),
    })
  }, { scope: ref })
  const goTo = useCallback((i) => {
    const el = ref.current
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight), behavior: reduced() ? 'auto' : 'smooth' })
  }, [n])
  return { ref, step, goTo }
}
