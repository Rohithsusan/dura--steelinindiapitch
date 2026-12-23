import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import { website as W, touchpoints as T, deliverables as D, journey as J, why as Y, closing as Z, settings } from '../content.js'
import { Lit, Tag, Photo, Compare, DuraLogo } from '../components/ui.jsx'
import { Foundation, MOCKS, Mark, WebHome, WebCategory, WebProduct, Phone, Cards, Label, Cover, Carton, Web, Slides } from '../components/Mockups.jsx'
import Steel from '../components/Steel.jsx'

export function Website() {
  const [tab, setTab] = useState('home')
  const t = W.tabs.find((x) => x.id === tab)
  return (
    <section id="website" className="light">
      <div className="wrap pad-t two-col"><Lit>{W.title}</Lit><p className="lead">{W.body}</p></div>
      <div className="wrap">
        <div className="web-tabs"><div role="group" aria-label="Website page">{W.tabs.map((x) => <button key={x.id} type="button" aria-pressed={tab === x.id} onClick={() => setTab(x.id)}>{x.name}</button>)}</div><p>{t.text}</p></div>
        <div className="web-stage">
          <div className="browser"><div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>steelinstyle.in</span></div>
            {tab === 'home' && <Compare key="h" label="Compare current and proposed homepage" before={<Photo name="current-home" alt="Current Steel in Style homepage" />} after={<WebHome />} />}
            {tab === 'category' && <Compare key="c" label="Compare current and proposed kitchens page" before={<Photo name="current-category" alt="Current kitchens page" />} after={<WebCategory />} />}
            {tab === 'product' && <WebProduct />}
          </div>
          <div className="web-phone"><Phone /></div>
        </div>
        <div className="web-legend">{tab !== 'product' && <Tag>Left: current website, December 2026</Tag>}<Tag kind="concept">{tab !== 'product' ? 'Right: Dura concept' : 'Dura concept'}</Tag></div>
      </div>
      <div className="wrap findings"><h3>{W.findingsTitle}</h3><dl>{W.findings.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl></div>
      <div className="wrap pad-b">
        <div className="map-head"><h3>{W.mapTitle}</h3><Tag kind="concept">Dura recommendation</Tag></div>
        <ul className="map">{W.map.map((m) => <li key={m.name}><b>{m.name}</b><span>{m.text}</span></li>)}</ul>
        <ul className="improve">{W.improvements.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  )
}

export function Touchpoints() {
  const [sel, setSel] = useState(0)
  const n = T.items.length
  const pos = T.items.map((_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [50 + 41 * Math.cos(a), 50 + 39 * Math.sin(a)] })
  const Big = MOCKS[T.items[sel].id]
  return (
    <section id="touchpoints" className="blue">
      <div className="wrap pad-t two-col"><Lit>{T.title}</Lit><p className="lead">{T.body}</p></div>
      <div className="wrap pad-b">
        <div className="eco">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{pos.map(([x, y], i) => <path key={i} d={`M50 50L${x} ${y}`} className={i === sel ? 'on' : ''} vectorEffect="non-scaling-stroke" />)}</svg>
          {T.items.map((it, i) => { const M = MOCKS[it.id]; return (
            <button key={it.id} type="button" className="eco-node" aria-pressed={i === sel} style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%` }} onClick={() => setSel(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setSel(i)}>
              <M /><span>{it.name}</span></button>) })}
          <div className="eco-core"><div key={sel} className="eco-big"><Big /></div><div className="eco-cap"><Mark light="#eebd64" /><p aria-live="polite"><b>{T.items[sel].name}.</b> {T.items[sel].text}</p></div></div>
        </div>
      </div>
    </section>
  )
}

const DMOCK = { strategy: <Foundation />, identity: <><Cards /><Label /></>, collateral: <><Cover /><Carton /></>, website: <><Web /><Slides /></> }
const PEEK = { strategy: <Foundation />, identity: <Label />, collateral: <Cover />, website: <Web /> }
export function Deliverables() {
  const [open, setOpen] = useState(0)
  return (
    <section id="deliverables" className="light">
      <div className="wrap pad-t"><Lit>{D.title}</Lit></div>
      <div className="wrap pad-b deliver">{D.groups.map((g, i) => (
        <article key={g.name} className={`dl ${i === open ? 'on' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
          <h3><button type="button" aria-expanded={i === open} onClick={() => setOpen(i)}>{g.name}</button></h3>
          <div className="dl-peek" aria-hidden="true">{PEEK[g.kind]}</div><div className="dl-body"><ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul><div className="dl-mocks" aria-hidden="true">{DMOCK[g.kind]}</div></div>
        </article>))}</div>
    </section>
  )
}

const KEY = 'dura-timeline'
export function Journey() {
  const ref = useRef(null)
  const [d, setD] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY)) || J.phases.map((p) => p.duration) } catch { return J.phases.map((p) => p.duration) } })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(d)) } catch { /* private window: values stay for this visit only */ } }, [d])
  useGSAP(() => {
    if (reduced()) return
    gsap.fromTo(ref.current, { '--b': 0 }, { '--b': 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 60%', scrub: 0.5 } })
  }, { scope: ref })
  return (
    <section id="journey" className="graphite">
      <div className="wrap pad-t two-col"><Lit>{J.title}</Lit><p className="lead">{J.body}</p></div>
      <div className="wrap pad-b"><div ref={ref} className="beam"><div className="beam-bar" aria-hidden="true"><i /></div>
        <ol>{J.phases.map((p, i) => <li key={p.name} style={{ '--i': i }}><span>Phase {i + 1}</span><h3>{p.name}</h3><p>{p.text}</p>
          <label>Duration<input value={d[i] || ''} placeholder={J.placeholder} onChange={(e) => setD(d.map((x, k) => (k === i ? e.target.value : x)))} /></label></li>)}</ol></div></div>
    </section>
  )
}

export function Why() {
  return (
    <section id="why" className="blue">
      <div className="wrap pad-t pad-b"><Lit className="why-h">{Y.title}</Lit>
        <div className="why-in"><p className="lead">{Y.body}</p><ul>{Y.principles.map((p) => <li key={p.name}><h3 className="display">{p.name}</h3><p>{p.text}</p></li>)}</ul></div></div>
    </section>
  )
}

export function Closing() {
  const [state, setState] = useState({ kind: 'idle' })
  const name = useRef(null)
  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (settings.formEndpoint) {
      setState({ kind: 'busy' })
      try {
        const r = await fetch(settings.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        if (!r.ok) throw new Error(r.status)
        setState({ kind: 'ok', msg: 'Message sent. Dura will reply to the email you gave.' })
      } catch { setState({ kind: 'err', msg: 'The message did not send. Check your connection and try again. Your details are still in the form.' }) }
    } else if (settings.contactEmail) {
      const body = `Name: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\nPhone: ${data.phone}\n\n${data.message}`
      window.location.href = `mailto:${settings.contactEmail}?subject=${encodeURIComponent('Steel in Style brand project')}&body=${encodeURIComponent(body)}`
      setState({ kind: 'ok', msg: 'Your email app has the message ready. Press send there to finish.' })
    } else setState({ kind: 'err', msg: 'Preview only: nothing was sent. Add an email or form address in src/content.js to switch this on.' })
  }
  const focusForm = (e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); name.current.focus({ preventScroll: true }) }
  return (
    <section id="closing" className="closing">
      <div className="closing-top"><Steel center power={1.15} />
        <div className="wrap"><Lit>{Z.title}</Lit><p className="lead">{Z.body}</p>
          <div className="cta"><a href="#contact" className="btn" onClick={focusForm}>{Z.start}</a><a className="btn btn-line" {...(settings.bookingUrl ? { href: settings.bookingUrl, target: '_blank', rel: 'noreferrer' } : { href: '#contact', onClick: focusForm })}>{Z.book}</a></div></div>
      </div>
      <div className="wrap contact" id="contact">
        <p className="contact-line display">{Z.line}</p>
        <form onSubmit={submit}>
          <label>Name<input ref={name} name="name" autoComplete="name" required /></label><label>Company<input name="company" autoComplete="organization" /></label>
          <label>Email<input type="email" name="email" autoComplete="email" required /></label><label>Phone<input type="tel" name="phone" autoComplete="tel" /></label>
          <label className="full">Message<textarea name="message" rows="4" required /></label>
          <button className="btn" disabled={state.kind === 'busy'}>{state.kind === 'busy' ? 'Sending' : 'Send message'}</button>
          <p role="status" className={`form-msg ${state.kind}`}>{state.msg}</p>
        </form>
      </div>
      <footer className="wrap"><p><DuraLogo /> <span>{Z.footer}</span></p><p>{Z.credit}</p></footer>
    </section>
  )
}
