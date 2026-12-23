import { useState } from 'react'
import { films as K } from '../content.js'
import { SDS } from '../components/sds-films-logo.js'
import { Lit, Tag } from '../components/ui.jsx'
import { img } from '../lib/motion.js'

const page = { youtube: (v) => `https://youtu.be/${v}`, instagram: (v) => `https://www.instagram.com/reel/${v}/` }

export default function Films() {
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(false)
  const f = K.list[i]
  const link = page[f.host]?.(f.video)
  const face = <><img src={img(`film/${f.id}`)} alt="" loading="lazy" decoding="async" /><span className="film-go"><i aria-hidden="true" />{f.host === 'instagram' ? 'Watch on Instagram' : 'Play film'}</span></>
  return (
    <section id="films" className="light">
      <div className="wrap pad-t two-col"><Lit>{K.title}</Lit>
        <div><p className="lead">{K.body}</p><p className="film-with"><span>{K.partner}</span><svg viewBox="0 0 2040 1000" role="img" aria-label="SDS Films"><path fill="currentColor" fillRule="evenodd" d={SDS} /></svg></p></div></div>
      <div className="wrap films">
        <div className="film-main">
          <div className="film-stage">
            {play && f.host === 'file' ? <video key={f.id} src={`${import.meta.env.BASE_URL}film/${f.id}.mp4`} poster={img(`film/${f.id}`)} controls autoPlay playsInline aria-label={`${f.name}, ${f.kind.toLowerCase()}`} />
              : play ? <iframe key={f.id} src={`https://www.youtube-nocookie.com/embed/${f.video}?autoplay=1&rel=0`} title={`${f.name}, ${f.kind.toLowerCase()}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
              : f.host === 'instagram' ? <a href={link} target="_blank" rel="noreferrer">{face}</a>
                : <button type="button" onClick={() => setPlay(true)} aria-label={`Play film: ${f.name}`}>{face}</button>}
          </div>
          <div className="film-cap" aria-live="polite"><p><b>{f.name}.</b> {f.text}</p>{f.host === 'youtube' && <a href={link} target="_blank" rel="noreferrer">Watch on YouTube</a>}</div>
        </div>
        <ul className="film-list">{K.list.map((x, k) => (
          <li key={x.id}><button type="button" aria-pressed={k === i} onClick={() => { setI(k); setPlay(false) }}>
            <img src={img(`film/${x.id}`)} alt="" loading="lazy" decoding="async" /><span><b>{x.name}</b>{x.kind}</span></button></li>))}</ul>
      </div>
      <div className="wrap pad-b film-idea"><div className="map-head"><h3>{K.ideaTitle}</h3><Tag kind="concept">Dura recommendation</Tag></div>
        <ul>{K.ideas.map((x) => <li key={x.name}><b>{x.name}</b><p>{x.text}</p></li>)}</ul></div>
    </section>
  )
}
