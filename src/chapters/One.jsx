import { useRef, useState } from 'react'
import { gsap, useGSAP, useSteps, reduced, img } from '../lib/motion.js'
import { opening, pitch as K, understanding as U, opportunity as O, strategy as S } from '../content.js'
import { Lit, Tag, Photo, Compare, DuraLogo } from '../components/ui.jsx'
import { Lockup, LogoTile, Cover, Web, Foundation } from '../components/Mockups.jsx'
import Steel from '../components/Steel.jsx'

export function Opening() {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced()) return
    gsap.from('.op-line > span', { yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: 0.12, delay: 0.5 })
    gsap.from('.op-fade', { opacity: 0, duration: 1.2, delay: 1.5, stagger: 0.15 })
    gsap.to('.op-inner', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom 35%', scrub: true } })
  }, { scope: ref })
  const words = opening.title.split(' ')
  const lines = [words.slice(0, 3), words.slice(3, 5), words.slice(5)].map((l) => l.join(' '))
  return (
    <section id="opening" ref={ref} className="opening">
      <Steel />
      <div className="op-inner wrap">
        <p className="op-names op-fade"><DuraLogo /><span>for</span><img src={img('sis-logo-white')} alt="Steel in Style" /></p>
        <div>
          <p className="op-kind op-fade">{opening.kind}</p>
          <h1 className="display" aria-label={opening.title}>{lines.map((l) => <span key={l} className="op-line" aria-hidden="true"><span>{l}</span></span>)}</h1>
          <div className="op-foot op-fade"><p>{opening.body}</p><a href="#pitch" className="op-scroll">{opening.scroll}<i aria-hidden="true" /></a></div>
        </div>
      </div>
    </section>
  )
}

const PART = { strategy: <Foundation />, identity: <LogoTile />, collateral: <Cover />, website: <Web /> }
export function Pitch() {
  return (
    <section id="pitch" className="blue">
      <div className="wrap pad-t two-col"><Lit>{K.title}</Lit><p className="lead">{K.body}</p></div>
      <div className="wrap pad-b"><ul className="parts">{K.parts.map((p) => (
        <li key={p.name}><a href={`#${p.link}`}><div aria-hidden="true">{PART[p.kind]}</div><h3>{p.name}</h3><p>{p.text}</p></a></li>))}</ul><p className="parts-note"><Tag kind="concept">{K.note}</Tag></p></div>
    </section>
  )
}

export function Understanding() {
  return (
    <section id="understanding" className="light">
      <div className="wrap pad-t two-col">
        <Lit>{U.title}</Lit>
        <p className="lead">{U.body}</p>
      </div>
      <div className="wrap pad-b facts">
        <div className="facts-id">
          <div className="facts-logo"><img src={img('sis-logo')} alt="Current Steel in Style logo" loading="lazy" /></div>
          <h3>{U.identityTitle}</h3><p>{U.identityText}</p>
        </div>
        <div>
          <div className="facts-head"><h3>{U.factsTitle}</h3><Tag>From steelinstyle.in</Tag></div>
          <dl>{U.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  )
}

export function Opportunity() {
  return (
    <section id="opportunity" className="blue">
      <div className="wrap pad-t two-col"><Lit>{O.title}</Lit><p className="lead">{O.body}</p></div>
      <div className="wrap pad-b">
        <Compare label="Compare product presentation before and after" className="opp-compare"
          before={<div className="opp-before"><Photo name="kitchen-l-raw" alt="Kitchen photograph as used today" /><div><h4>Kitchens</h4><p>Modern kitchen designs.</p><span>View more</span></div></div>}
          after={<div className="opp-after mk"><Photo name="kitchen-l" alt="The same kitchen in the proposed presentation" />
            <aside><Lockup /><div><h4>L-shape kitchen</h4><p>Two runs, one easy reach between hob, sink and storage.</p></div>
              <dl><div><dt>Size</dt><dd>Made to measure</dd></div><div><dt>Drawers</dt><dd>Soft close</dd></div><div><dt>Storage</dt><dd>Pull-out racks</dd></div></dl></aside></div>} />
        <div className="opp-lists">
          <div><h3>Today</h3><ul>{O.before.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>With one brand system</h3><ul>{O.after.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div>
    </section>
  )
}

export function Strategy() {
  const n = S.steps.length
  const { ref, step, goTo } = useSteps(n)
  return (
    <section id="strategy" className="light">
      <div className="wrap pad-t two-col"><Lit>{S.title}</Lit><p className="lead">{S.body}</p></div>
      <div ref={ref} style={{ height: `${n * 52 + 60}vh` }}>
        <div className="stick strat">
          <div className="wrap strat-in">
            <ol className="strat-list">{S.steps.map((s, i) => (
              <li key={s.name} className={i === step ? 'on' : i < step ? 'done' : ''}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined}><span>{i + 1}</span>{s.name}</button><p>{s.text}</p>
              </li>))}</ol>
            <div className="stack" aria-hidden="true">
              {S.steps.map((s, i) => <div key={s.name} className={`plate ${i <= step ? 'in' : ''} ${i === step ? 'now' : ''}`} style={{ '--i': i }}><span>{s.name}</span></div>)}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap pad-b">
        <div className="q-head"><h3>{S.questionsTitle}</h3><p>{S.questionsNote}</p></div>
        <div className="qs">{S.questions.map((q) => <div key={q.q}><h4>{q.q}</h4><p>{q.a}</p></div>)}</div>
      </div>
    </section>
  )
}
