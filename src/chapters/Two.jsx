import { useEffect, useState } from 'react'
import { useSteps, img } from '../lib/motion.js'
import { identity as I, catalogue as C, profile as P } from '../content.js'
import { Lit, Tag, Photo, Compare } from '../components/ui.jsx'
import { Mark, Lockup, Pattern, Plan, FRAME, LIGHT, Signage, Label, Cards, Letterhead, Carton, Phone } from '../components/Mockups.jsx'

const Sketch = () => (
  <svg viewBox="0 0 460 300" className="ev-sketch" aria-hidden="true">
    <defs><filter id="pencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="5" /></filter></defs>
    <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" filter="url(#pencil)">
      <g transform="translate(6 20) scale(.92)"><path d="M60 7L112 47V126H8V47Z M58 9L114 49 M60 7V50 M44 62Q60 40 76 62Z M46 64L30 122 M74 64L90 122 M70 122V96Q84 88 98 96V122 M20 122V104H34V122" /></g>
      <g transform="translate(166 20) scale(.92)"><path d="M60 7L112 47V126H8V47Z M10 48L60 10 M60 7V56 M46 58H74L92 122H28Z M40 70L70 118 M46 62L84 118 M34 96L52 120" /></g>
      <g transform="translate(326 20) scale(.92)"><path d="M8 126V47L60 7L112 47V126 M60 7V60 M40 60H80 M40 60L22 126 M80 60L98 126 M50 74L74 100 M44 88L80 120" /></g>
      <g transform="translate(86 168) scale(.92)"><path d="M60 7L112 47V126H8V47Z M20 118V52L60 21L100 52V118Z M60 21V60 M48 60H72L88 118H32Z" /></g>
      <g transform="translate(246 168) scale(.92)"><path d="M60 7L112 47V126H8V47Z M60 7V57 M47 57H73L91 121H29Z M52 62L82 116 M46 74L74 118 M42 90L60 118 M4 130C40 136 90 134 118 128" /></g>
    </g>
  </svg>
)
const Construct = () => (
  <svg viewBox="-30 -20 180 172" className="ev-construct" aria-hidden="true">
    <g stroke="currentColor" strokeWidth=".35" opacity=".45">{Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${-30 + i * 10} -20V152 M-30 ${-20 + i * 10}H150`} />)}</g>
    <g fill="none" stroke="#8fb4ff" strokeWidth=".7"><circle cx="60" cy="66.5" r="59.5" /><path d="M-30 47H150 M-30 126H150 M60 -20V152 M8 -20V152 M112 -20V152 M60 7L-5 57 M60 7L125 57" /></g>
    <path d={FRAME} fill="none" stroke="currentColor" strokeWidth="10" opacity=".28" /><path d={FRAME} fill="none" stroke="currentColor" strokeWidth="1.2" />
    <path d={LIGHT} fill="none" stroke="#eebd64" strokeWidth="1.4" /><path d="M57.5 10V57M62.5 10V57" stroke="currentColor" strokeWidth=".8" />
  </svg>
)

export function Identity() {
  const n = I.stages.length
  const { ref, step, goTo } = useSteps(n)
  const [surface, setSurface] = useState('navy')
  const [lock, setLock] = useState('primary')
  const layers = [<img key="0" src={img('sis-logo-white')} alt="Current logo" />, <Sketch key="1" />, <Construct key="2" />, <Mark key="3" />, <Lockup key="4" />]
  return (
    <section id="identity" className="navy">
      <div className="wrap pad-t two-col"><Lit>{I.title}</Lit><p className="lead">{I.body}</p></div>
      <div ref={ref} style={{ height: `${n * 62 + 60}vh` }}>
        <div className="stick evolve">
          <div className="wrap evolve-in">
            <div className="ev-stage">{layers.map((l, i) => <div key={i} className={`ev-layer ${i === step ? 'on' : i < step ? 'past' : ''}`} aria-hidden={i !== step}>{l}</div>)}</div>
            <ol className="ev-steps">{I.stages.map((s, i) => (
              <li key={s.name} className={i === step ? 'on' : ''}><button type="button" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined}>{s.name}</button><p>{s.text}</p></li>))}</ol>
          </div>
          <div className="wrap"><Tag kind="concept">{I.conceptNote}</Tag></div>
        </div>
      </div>

      <div className="wrap">
        <h3 className="sub display">{I.systemTitle}</h3>
        <div className={`lab lab-${surface}`}>
          <Pattern id="lab" /><div className="lab-mark" key={lock}><Lockup type={lock} /></div>
        </div>
        <div className="lab-ctl">
          <div role="group" aria-label="Logo version">{I.lockups.map((l) => <button key={l.id} type="button" aria-pressed={lock === l.id} onClick={() => setLock(l.id)}>{l.name}</button>)}</div>
          <div role="group" aria-label="Surface">{I.surfaces.map((l) => <button key={l.id} type="button" aria-pressed={surface === l.id} onClick={() => setSurface(l.id)}><i className={`lab-${l.id}`} />{l.name}</button>)}</div>
        </div>

        <div className="sys">
          <div className="sys-pal">{I.palette.map((c) => <div key={c.hex} style={{ background: c.hex, color: ['#0B1F45', '#1D56D8'].includes(c.hex) ? '#fff' : '#0B1F45' }}><b>{c.name}</b><span>{c.hex}</span><span>{c.use}</span></div>)}</div>
          <div className="sys-type"><span aria-hidden="true">Aa</span><p>{I.typeNote}</p></div>
          <div className="sys-pat"><Pattern id="sys" /><p>{I.patternNote}</p></div>
          <figure className="sys-img"><Compare from={80} to={50} label="Compare photograph colour" before={<Photo name="laser-raw" alt="Original photograph" />} after={<Photo name="laser" alt="Photograph in neutral light" />} /><figcaption>{I.imageNote}</figcaption></figure>
          <div className="sys-guide"><svg viewBox="-34 -30 372 200" aria-hidden="true"><g color="#0B1F45"><Lockupish /></g></svg><p>{I.guidelinesNote}</p></div>
        </div>

        <h3 className="sub display">{I.applicationsTitle}</h3>
        <div className="apps">
          <figure className="a1"><Signage /><figcaption>Factory signage</figcaption></figure>
          <figure className="a2"><Phone /><figcaption>Digital</figcaption></figure>
          <figure className="a3"><Label /><figcaption>Product label</figcaption></figure>
          <figure className="a4"><Cards /><figcaption>Visiting cards</figcaption></figure>
          <figure className="a5"><Letterhead /><figcaption>Letterhead</figcaption></figure>
          <figure className="a6"><Carton /><figcaption>Packaging</figcaption></figure>
        </div>
        <p className="pad-b concept-line"><Tag kind="concept">{I.conceptNote}</Tag></p>
      </div>
    </section>
  )
}
/* Clear-space diagram for the guidelines tile */
const Lockupish = () => (
  <>
    <path d={FRAME} fill="none" stroke="currentColor" strokeWidth="10" /><path d="M60 10V57" stroke="currentColor" strokeWidth="5" /><path d={LIGHT} fill="#EEBD64" />
    <text x="136" y="62" fontFamily="Archivo Variable" fontWeight="640" fontSize="44" style={{ fontStretch: '100%' }} fill="currentColor">Steel</text>
    <text x="136" y="108" fontFamily="Archivo Variable" fontWeight="640" fontSize="44" fill="currentColor">in Style</text>
    <g fill="none" stroke="#1D56D8" strokeWidth="1.2"><path d="M-24 -20H328V152H-24Z" strokeDasharray="5 4" /><path d="M2 2H302V131H2Z" /><path d="M-24 66H2 M-24 60V72 M2 60V72" /></g>
  </>
)

/* ---------- Catalogue pages ---------- */
const TBC = () => <em>To be confirmed</em>
const pages = [
  <div className="pg pg-cover"><Photo name="kitchen-grey" /><Lockup /><h4>Product<br />catalogue</h4></div>,
  <div className="pg pg-index"><h4>Six ranges</h4><ol>{['Kitchens', 'Wardrobes', 'Office furniture', 'PG and hostel', 'Cafeteria', 'Laser cut designs'].map((c, i) => <li key={c}><img src={img(['lay-l', 'wardrobe-dark', 'office', 'bunk', 'cafe', 'laser-panel'][i])} alt="" /><b>{c}</b></li>)}</ol></div>,
  <div className="pg pg-full"><Photo name="kitchen-green" /><h4>Kitchens</h4><p>Built around how you cook, clean and move.</p></div>,
  <div className="pg pg-full pg-plain"><Photo name="lay-l" /></div>,
  <div className="pg pg-spec"><h4>L-shape kitchen</h4><p>Two connected runs keep the hob, sink and storage within easy reach.</p><Plan type="L-shape" />
    <dl>{[['Dimensions', 'Made to measure'], ['Steel grade', <TBC key="a" />], ['Sheet thickness', <TBC key="b" />], ['Finish', 'Powder coated'], ['Drawers', 'Soft close'], ['Storage', 'Pull-out racks'], ['Lighting', 'LED']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>,
  <div className="pg pg-compare"><h4>Compare layouts</h4><table><tbody>{[['Straight', 'One wall'], ['L-shape', 'Two walls'], ['U-shape', 'Three walls'], ['Island', 'Wall and centre'], ['Parallel', 'Two facing walls']].map(([t, d]) => <tr key={t}><td><Plan type={t} /></td><th scope="row">{t}</th><td>{d}</td></tr>)}</tbody></table></div>,
  <div className="pg pg-feat"><Photo name="drawer" /><h4>Drawers that close softly</h4><p>Smooth, silent channels under everyday load.</p><Photo name="pantry" /><h4>Storage that comes to you</h4><p>Pull-out racks bring every jar forward.</p></div>,
  <div className="pg pg-full"><Photo name="wardrobe-dark" /><h4>Wardrobes</h4><p>Laid out for your room and your routine.</p></div>,
  <div className="pg pg-var"><h4>Almirah finishes</h4><div>{['almirah-red', 'almirah-pink', 'almirah-blue'].map((i) => <img key={i} src={img(i)} alt="" />)}</div><dl>{[['Doors', 'Plain or mirror'], ['Colours', 'Custom'], ['Dimensions', 'Made to measure'], ['Locking', <TBC key="c" />]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>,
  <div className="pg pg-back"><Pattern id="bk" /><Lockup /><p>Tell us about your space.<br /><b>+91 95663 95714</b><br />steelinstyle.in</p></div>,
]
const spreadNames = ['Cover', 'Contents and category introduction', 'Product and specification', 'Layout comparison and features', 'Applications and variations', 'Enquiry']

export function Catalogue() {
  const leaves = pages.length / 2
  const [turn, setTurn] = useState(0)
  const go = (d) => setTurn((t) => Math.max(0, Math.min(leaves, t + d)))
  return (
    <section id="catalogue" className="light">
      <div className="wrap pad-t two-col"><Lit>{C.title}</Lit><p className="lead">{C.body}</p></div>
      <div className="wrap">
        <div className="book-stage" tabIndex={0} role="group" aria-label={`Sample catalogue. ${spreadNames[turn]}`} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
          <div className={`book ${turn === 0 ? 'at-start' : turn === leaves ? 'at-end' : ''}`}>
            {Array.from({ length: leaves }, (_, i) => {
              const flipped = i < turn
              return (
                <div key={i} className={`leaf ${flipped ? 'flipped' : ''}`} style={{ zIndex: flipped ? i + 1 : leaves - i }} data-cursor={flipped ? 'Back' : 'Turn'} onClick={() => go(flipped ? -1 : 1)}>
                  <div className="face">{pages[i * 2]}</div><div className="face face-b">{pages[i * 2 + 1]}</div>
                </div>)
            })}
          </div>
        </div>
        <div className="book-strip" tabIndex={0} role="region" aria-label="Sample catalogue pages">{pages.map((p, i) => <div key={i}>{p}</div>)}</div>
        <div className="book-ctl"><button type="button" onClick={() => go(-1)} disabled={turn === 0}>Previous page</button><p aria-live="polite">{spreadNames[turn]}</p><button type="button" onClick={() => go(1)} disabled={turn === leaves}>Next page</button></div>
        <p className="book-note"><Tag kind="concept">{C.note}</Tag></p>
      </div>
      <div className="wrap pad-b outs">{C.outputs.map((o) => <div key={o.name}><h3>{o.name}</h3><p>{o.text}</p></div>)}</div>
    </section>
  )
}

export function Profile() {
  const [i, setI] = useState(0)
  const s = P.sections[i]
  useEffect(() => { P.sections.forEach((x) => { new Image().src = img(x.img) }) }, [])
  return (
    <section id="profile" className="navy">
      <div className="wrap pad-t two-col"><Lit>{P.title}</Lit><p className="lead">{P.body}</p></div>
      <div className="wrap pad-b prof">
        <div className="prof-list" role="group" aria-label="Profile sections">{P.sections.map((x, k) => (
          <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{x.name}{x.missing.length > 0 && <i title={P.collect} />}</button>))}
          <p className="prof-key"><i aria-hidden="true" />Has content to be collected</p>
        </div>
        <div className="prof-book mk" aria-live="polite">
          <div className="pr-l" key={`l${i}`}><Photo name={s.img} /><Lockup /></div>
          <div className="pr-r" key={`r${i}`}>
            <span>{s.name}</span><h4>{s.head}</h4>
            {s.points.length > 0 && <div><Tag>{P.found}</Tag><ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul></div>}
            {s.missing.length > 0 && <div className="pr-miss"><Tag kind="collect">{P.collect}</Tag><ul>{s.missing.map((p) => <li key={p}>{p}</li>)}</ul></div>}
          </div>
        </div>
      </div>
    </section>
  )
}
