import { useEffect, useRef, useState } from 'react'
import { work as K } from '../content.js'
import sizes from '../work-sizes.json'
import { Lit } from '../components/ui.jsx'
import { img } from '../lib/motion.js'

export default function Work() {
  const [i, setI] = useState(-1)
  const box = useRef(null), scroller = useRef(null)
  const p = K.projects[i]
  useEffect(() => {
    if (i < 0) return
    if (!box.current.open) box.current.showModal()
    scroller.current.scrollTop = 0
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [i])
  return (
    <section id="work" className="navy">
      <div className="wrap pad-t two-col"><Lit>{K.title}</Lit><p className="lead">{K.body}</p></div>
      <div className="wrap pad-b"><ul className="works">{K.projects.map((x, k) => (
        <li key={x.id} className={`wk-${x.size}`}><button type="button" aria-haspopup="dialog" onClick={() => setI(k)}>
          <span className="wk-img"><img src={img(`work/${x.id}-cover`)} alt="" loading="lazy" decoding="async" style={{ objectPosition: x.focus }} /></span>
          <b>{x.name}</b><span className="wk-kind">{x.kind}</span></button></li>))}</ul></div>
      <dialog ref={box} className="viewer" aria-label={p?.name} onClose={() => setI(-1)} onClick={(e) => e.target === box.current && box.current.close()}>
        {p && <>
          <header><p><b>{p.name}</b><span>{p.kind}</span></p>
            <div><button type="button" onClick={() => setI((i + 1) % K.projects.length)}>Next project</button><button type="button" onClick={() => box.current.close()}>Close</button></div></header>
          <div ref={scroller} className="viewer-pages" tabIndex={0} role="group" aria-label={`${p.name} pages`}>{sizes[p.id].map(([w, h], k) => (
            <img key={`${p.id}${k}`} src={img(`work/${p.id}-${k + 1}`)} width={w} height={h} className={w > h * 1.05 ? 'wide' : ''} loading={k < 2 ? 'eager' : 'lazy'} alt={`${p.name}, ${p.kind.toLowerCase()}, page ${k + 1} of ${sizes[p.id].length}`} />))}</div>
        </>}
      </dialog>
    </section>
  )
}
