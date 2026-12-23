import { useEffect, useRef } from 'react'
import { reduced } from '../lib/motion.js'

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 r;uniform vec2 l;uniform float pw;uniform sampler2D tx;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 uv=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 q=vec2(uv.x*a,uv.y);
  float b=n(vec2(q.x*2.2,q.y*620.))*.55+n(vec2(q.x*7.,q.y*1400.))*.3+n(vec2(q.x*.8,q.y*90.))*.15;
  vec2 L=vec2(l.x*a,l.y);vec2 d=q-L;
  // brushed metal stretches a highlight across the grain, so the light falls as a tall band
  float band=exp(-d.x*d.x*5.5)*exp(-d.y*d.y*.55);
  float core=exp(-d.x*d.x*60.)*exp(-d.y*d.y*1.6);
  vec2 e=vec2(1.4)/r;
  float g=texture2D(tx,uv).r;
  float gx=texture2D(tx,uv+vec2(e.x,0.)).r-texture2D(tx,uv-vec2(e.x,0.)).r;
  float gy=texture2D(tx,uv+vec2(0.,e.y)).r-texture2D(tx,uv-vec2(0.,e.y)).r;
  vec2 dir=normalize(d+vec2(.0001));
  float edge=max(0.,dot(vec2(gx,gy),-dir));
  vec3 c=mix(vec3(.042,.055,.078),vec3(.085,.105,.14),b);
  c+=vec3(.02,.05,.13)*(1.-uv.y)*.7;
  c+=vec3(.03,.2,.98)*band*(.22+.85*b)*pw;
  c+=vec3(.42,.66,1.)*core*(.1+.62*b*b)*pw;
  float near=exp(-dot(d,d)*1.5);
  c*=1.-g*.4;
  c+=vec3(.45,.68,1.)*edge*(.1+1.7*near*pw);
  c+=vec3(.08,.3,1.)*g*near*.75*pw;
  c*=.82+.18*smoothstep(1.3,.2,length(uv-.5));
  gl_FragColor=vec4(c,1.);
}`

/* Engraves nested house frames into the surface: Dura's line work, Steel in Style's shape. */
function engrave(w, h, center) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, w, h)
  x.strokeStyle = '#fff'; x.lineJoin = 'miter'
  const small = w < h
  const cx = w * (center ? 0.5 : small ? 0.5 : 0.76), base = h * (center ? 1.02 : small ? 0.53 : 0.94)
  const unit = Math.min(h * 0.115, w * (small ? 0.12 : 0.066))
  for (let i = 1; i <= 7; i++) {
    const hw = unit * i * 0.86, top = base - unit * (i * 1.05 + 0.9), eave = top + hw * 0.78
    x.lineWidth = i === 3 ? Math.max(5, w / 190) : Math.max(1.2, w / 1100)
    x.beginPath(); x.moveTo(cx - hw, base); x.lineTo(cx - hw, eave); x.lineTo(cx, top); x.lineTo(cx + hw, eave); x.lineTo(cx + hw, base); x.closePath(); x.stroke()
  }
  x.lineWidth = Math.max(1, w / 1500); x.globalAlpha = 0.5
  x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, base - unit * 2.2); x.moveTo(0, base); x.lineTo(w, base); x.stroke()
  return c
}

export default function Steel({ center = false, power = 1, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const gl = cv.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
    if (!gl) return // CSS gradient behind the canvas remains
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o }
    const pr = gl.createProgram()
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0)
    const u = (k) => gl.getUniformLocation(pr, k), ur = u('r'), ul = u('l'), up = u('pw')
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    const still = reduced(), rest = center ? 0.5 : window.innerWidth < window.innerHeight ? 0.55 : 0.72
    let raf = 0, on = false, t0 = 0, pointer = null
    const light = { x: still ? rest : -0.25, y: 0.55 }

    const draw = (pw) => { gl.uniform2f(ur, cv.width, cv.height); gl.uniform2f(ul, light.x, light.y); gl.uniform1f(up, pw * power); gl.drawArrays(gl.TRIANGLES, 0, 3) }
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d)
      if (!w || !h || (w === cv.width && h === cv.height)) return
      cv.width = w; cv.height = h; gl.viewport(0, 0, w, h)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, engrave(w, h, center))
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
      draw(1)
    }
    const loop = (t) => {
      if (!on) return
      t0 ||= t
      const s = (t - t0) / 1000
      const tx = pointer ? pointer.x : rest + Math.sin(s * 0.35) * 0.09
      const ty = pointer ? pointer.y : 0.55 + Math.cos(s * 0.27) * 0.08
      const k = s < 4 ? 0.016 : 0.035
      light.x += (tx - light.x) * k; light.y += (ty - light.y) * k
      draw(1); raf = requestAnimationFrame(loop)
    }
    const move = (e) => { const b = cv.getBoundingClientRect(); if (e.pointerType === 'mouse') pointer = { x: (e.clientX - b.left) / b.width, y: 1 - (e.clientY - b.top) / b.height } }
    const ro = new ResizeObserver(size); ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !still; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop) })
    io.observe(cv)
    if (!still) window.addEventListener('pointermove', move, { passive: true })
    return () => { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move) }
  }, [center, power])
  return <canvas ref={ref} aria-hidden="true" className={`steel-canvas ${className}`} />
}
