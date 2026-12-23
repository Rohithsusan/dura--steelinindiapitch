import { img } from '../lib/motion.js'

/* ---------- Proposed identity (concept) ---------- */
export const FRAME = 'M60 7 L112 47 V126 H8 V47 Z'
export const LIGHT = 'M47 57 H73 L91 121 H29 Z'
export const MarkShapes = ({ light = 'var(--lamp)' }) => (
  <>
    <path d={FRAME} fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="miter" />
    <path d="M60 10 V57" stroke="currentColor" strokeWidth="5" />
    <path d={LIGHT} fill={light} />
  </>
)
export const Mark = ({ className = '', light }) => (
  <svg viewBox="0 0 120 133" className={`mark ${className}`} aria-hidden="true"><MarkShapes light={light} /></svg>
)
export const Word = ({ stacked }) => <span className={`word ${stacked ? 'word-stacked' : ''}`}>{stacked ? <>Steel<br />in Style</> : 'Steel in Style'}</span>
export const Lockup = ({ type = 'primary', className = '', light }) => (
  <span className={`lockup lockup-${type} ${className}`} role="img" aria-label="Steel in Style, proposed concept logo">
    {type !== 'wordmark' && <Mark light={light} />}
    {type !== 'symbol' && <Word stacked={type === 'primary'} />}
  </span>
)

export const Pattern = ({ id = 'p', className = '', stroke = 'currentColor' }) => (
  <svg className={`pattern ${className}`} aria-hidden="true" width="100%" height="100%">
    <defs>
      <pattern id={`pat-${id}`} width="60" height="66" patternUnits="userSpaceOnUse">
        <path d="M30 4 L56 24 V62 H4 V24 Z M30 18 L45 30 V53 H15 V30 Z" fill="none" stroke={stroke} strokeWidth="2" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#pat-${id})`} />
  </svg>
)

/* ---------- Layout plans used in the catalogue ---------- */
const PLANS = {
  Straight: ['M10 10H110V28H10Z'],
  'L-shape': ['M10 10H110V28H28V90H10Z'],
  'U-shape': ['M10 10H110V90H92V28H28V90H10Z'],
  Island: ['M10 10H110V28H10Z', 'M34 52H86V74H34Z'],
  Parallel: ['M10 10H110V28H10Z', 'M10 72H110V90H10Z'],
}
export const Plan = ({ type }) => (
  <svg viewBox="0 0 120 100" className="plan" role="img" aria-label={`${type} kitchen plan`}>
    <path d="M4 96V4H116V96" fill="none" stroke="currentColor" strokeWidth="1.5" />
    {PLANS[type].map((d) => <path key={d} d={d} fill="var(--steelblue)" fillOpacity=".16" stroke="var(--steelblue)" strokeWidth="1.8" />)}
  </svg>
)

/* ---------- Applications ---------- */
export const Signage = () => (
  <div className="mk mk-signage">
    <div className="sg-wall" />
    <div className="sg-sign"><Lockup /></div>
    <div className="sg-band" />
    <div className="sg-door"><i /><i /><i /><i /><i /><i /></div>
    <div className="sg-win"><i /><i /><i /></div>
    <div className="sg-ground" />
  </div>
)
export const Label = () => (
  <div className="mk mk-label">
    <div className="lb-plate">
      <i className="rv" /><i className="rv" /><i className="rv" /><i className="rv" />
      <Lockup />
      <dl><div><dt>Product</dt><dd>Wardrobe</dd></div><div><dt>Finish</dt><dd>Powder coated</dd></div><div><dt>Made in</dt><dd>Coimbatore</dd></div></dl>
    </div>
  </div>
)
export const Cards = () => (
  <div className="mk mk-cards">
    <div className="cd cd-back"><Pattern id="cd" /><Mark /></div>
    <div className="cd cd-front"><Lockup /><p><b>Name Surname</b><br />Role<br /><br />+91 95663 95714<br />steelinstyle.in</p></div>
  </div>
)
export const Letterhead = () => (
  <div className="mk mk-letter">
    <div className="lt-sheet"><header><Lockup /><p>Anna Nagar Extension<br />Coimbatore 641033</p></header>
      <h6>Quotation</h6>{[92, 100, 96, 60, 0, 98, 88, 94, 40].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}<footer /></div>
  </div>
)
export const Carton = () => (
  <div className="mk mk-carton">
    <svg viewBox="0 0 400 360" aria-hidden="true">
      <defs>
        <linearGradient id="ctl" x1="0" x2="1"><stop stopColor="#1b51cc" /><stop offset="1" stopColor="#1546b8" /></linearGradient>
        <linearGradient id="ctr" x1="0" x2="1"><stop stopColor="#0f2f7c" /><stop offset="1" stopColor="#0b2360" /></linearGradient>
      </defs>
      <ellipse cx="205" cy="318" rx="170" ry="24" fill="#04102c" opacity=".28" />
      <path d="M200 60 L360 120 L200 184 L40 120Z" fill="#3a74ee" />
      <path d="M112 93 L276 152 L288 147 L125 88Z" fill="#c9d8f7" opacity=".6" />
      <path d="M40 120 L200 184 V336 L40 266Z" fill="url(#ctl)" />
      <path d="M200 184 L360 120 V266 L200 336Z" fill="url(#ctr)" />
      <g transform="matrix(.8 .32 0 .8 66 162)" color="#fff"><MarkShapes /></g>
      <g transform="matrix(.94 -.376 0 .94 222 238)" fill="#fff" fontFamily="Archivo Variable" fontWeight="650" fontSize="25" style={{ fontStretch: '115%' }}><text>Steel</text><text y="28">in Style</text></g>
    </svg>
  </div>
)
export const Cover = ({ kind = 'catalogue' }) => (
  <div className={`mk mk-cover mk-cover-${kind}`}>
    <div className="cv">
      {kind === 'catalogue' ? <><img src={img('kitchen-grey')} alt="" loading="lazy" /><Lockup /><h6>Product<br />catalogue</h6></>
        : <><img src={img('laser-panel')} alt="" loading="lazy" /><Lockup /><h6>Company<br />profile</h6></>}
    </div>
  </div>
)
export const Social = () => (
  <div className="mk mk-social">
    <div className="so so-photo"><img src={img('wardrobe-flora')} alt="" loading="lazy" /><Mark /></div>
    <div className="so so-blue"><p>Drawers that close softly.</p><Mark /></div>
    <div className="so so-pat"><Pattern id="so" /><Mark /></div>
    <div className="so so-photo"><img src={img('pantry')} alt="" loading="lazy" /></div>
  </div>
)
export const Slides = () => (
  <div className="mk mk-slides"><div className="sl"><div><Lockup /><h6>Kitchens for<br />every layout</h6></div><img src={img('kitchen-green')} alt="" loading="lazy" /></div></div>
)
export const LogoTile = () => <div className="mk mk-logo"><Lockup /></div>

/* ---------- Website concept ---------- */
const Nav = () => <div className="ws-nav"><Lockup /><span>Products</span><span>Manufacturing</span><span>Applications</span><span>Downloads</span><b>Enquire</b></div>
export const WebHome = () => (
  <div className="mk ws ws-home">
    <img className="ws-hero" src={img('kitchen-wide')} alt="" loading="lazy" />
    <Nav />
    <div className="ws-head"><h6>Steel, made for<br />the way you live.</h6><p>Kitchens, wardrobes and furniture, made to measure in Coimbatore.</p><b>Explore the range</b></div>
    <div className="ws-cats">{[['Kitchens', 'kitchen-grey'], ['Wardrobes', 'wardrobe-dark'], ['Office', 'office'], ['Hostel', 'bunk'], ['Cafeteria', 'cafe'], ['Laser cut', 'laser-panel']].map(([n, i]) => <div key={n}><img src={img(i)} alt="" loading="lazy" /><span>{n}</span></div>)}</div>
  </div>
)
export const WebCategory = () => (
  <div className="mk ws ws-category">
    <Nav />
    <div className="ws-cat-body">
      <aside><h6>Kitchens</h6><p>Layout</p>{['All', 'Straight', 'L-shape', 'U-shape', 'Island', 'Parallel'].map((x, i) => <span key={x} className={i ? '' : 'on'}>{x}</span>)}<p>Finish</p><div className="sw"><i /><i /><i /><i /></div></aside>
      <div className="ws-grid">{[['Straight kitchen', 'lay-straight'], ['L-shape kitchen', 'lay-l'], ['U-shape kitchen', 'lay-u'], ['Island kitchen', 'lay-island'], ['Parallel kitchen', 'lay-parallel'], ['Pull-out pantry', 'pantry']].map(([n, i]) => <div key={n}><img src={img(i)} alt="" loading="lazy" /><b>{n}</b><span>Made to measure</span></div>)}</div>
    </div>
  </div>
)
export const WebProduct = () => (
  <div className="mk ws ws-product">
    <Nav />
    <div className="ws-prod">
      <div className="ws-gal"><img src={img('lay-l')} alt="" loading="lazy" /><div>{['drawer', 'pantry', 'kitchen-grey'].map((i) => <img key={i} src={img(i)} alt="" loading="lazy" />)}</div></div>
      <div className="ws-info"><h6>L-shape kitchen</h6><p>Two connected runs that keep the hob, sink and storage within easy reach.</p>
        <dl><div><dt>Size</dt><dd>Made to measure</dd></div><div><dt>Drawers</dt><dd>Soft close</dd></div><div><dt>Storage</dt><dd>Pull-out racks</dd></div><div><dt>Lighting</dt><dd>LED</dd></div></dl>
        <b>Enquire about this kitchen</b><em>Download the specification</em></div>
    </div>
  </div>
)
export const Web = () => <div className="mk mk-web"><div className="bw"><i /><i /><i /></div><WebHome /></div>
export const Phone = () => (
  <div className="mk mk-phone"><div className="ph"><div className="ph-in">
    <div className="ph-nav"><Lockup /><i /></div><img src={img('kitchen-l')} alt="" loading="lazy" />
    <h6>Steel, made for the way you live.</h6><b>Explore the range</b>
    <div className="ph-row"><img src={img('wardrobe-dark')} alt="" loading="lazy" /><img src={img('office')} alt="" loading="lazy" /></div>
  </div></div></div>
)

export const Foundation = () => <div className="mk dl-strat">{['Purpose', 'Audience', 'Position', 'Personality', 'Message'].map((x) => <span key={x}>{x}</span>)}</div>

export const MOCKS = { logo: LogoTile, cards: Cards, letterhead: Letterhead, profile: () => <Cover kind="profile" />, catalogue: Cover, label: Label, carton: Carton, signage: Signage, web: Web, social: Social, slides: Slides }
