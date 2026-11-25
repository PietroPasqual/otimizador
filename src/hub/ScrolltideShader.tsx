import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './motion'

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform float u_scroll;
uniform vec2 u_mouse;
uniform vec2 u_res;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0) * 0.18;
  float t = u_time * 0.14 + u_scroll * 1.4;

  vec2 q = vec2(
    fbm(p * 1.35 + vec2(t * 0.6, -t * 0.35) + m),
    fbm(p * 1.35 + vec2(-t * 0.4, t * 0.5) - m)
  );
  float f = fbm(p * 1.65 + q * 1.45 + vec2(0.0, t * 0.25));

  // Paleta cósmica inspirada em Scrolltide (obsidiana, índigo profundo, âmbar e ciano sutil)
  vec3 base = vec3(0.035, 0.042, 0.072);
  vec3 indigo = vec3(0.11, 0.16, 0.36);
  vec3 teal = vec3(0.06, 0.28, 0.34);
  vec3 gold = vec3(0.84, 0.72, 0.38);

  vec3 col = mix(base, indigo, smoothstep(0.15, 0.78, f));
  col = mix(col, teal, smoothstep(0.45, 0.92, q.x) * 0.55);

  float ribbon = smoothstep(0.56, 0.86, f * 0.7 + q.y * 0.45);
  col += gold * ribbon * 0.14;

  // Vinheta suave nas bordas + grão fino para evitar banding
  float vig = smoothstep(1.25, 0.2, length(p));
  col *= mix(0.45, 1.0, vig);
  col += (hash(uv * u_res + fract(u_time)) - 0.5) * 0.015;

  gl_FragColor = vec4(col, 0.78);
}
`

/**
 * Shader WebGL leve (estilo Silk Mesh / Borealis) para o fundo da página inicial.
 * Reage suavemente à rolagem e ao cursor, com fallback silencioso se WebGL não estiver disponível
 * ou se o usuário preferir movimento reduzido.
 */
export function ScrolltideShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion()) return

    let gl: WebGLRenderingContext | null = null
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      gl = null
    }
    if (!gl) return

    const compile = (type: number, src: string) => {
      const sh = gl!.createShader(type)
      if (!sh) return null
      gl!.shaderSource(sh, src)
      gl!.compileShader(sh)
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(sh)
        return null
      }
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    if (!prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uScroll = gl.getUniformLocation(prog, 'u_scroll')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')
    const uRes = gl.getUniformLocation(prog, 'u_res')

    let mouseX = 0.5
    let mouseY = 0.5
    let targetX = 0.5
    let targetY = 0.5

    const onPointer = (e: PointerEvent) => {
      targetX = e.clientX / Math.max(window.innerWidth, 1)
      targetY = 1 - e.clientY / Math.max(window.innerHeight, 1)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.floor(window.innerWidth * dpr * 0.65)
      const h = Math.floor(window.innerHeight * dpr * 0.65)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })

    let raf = 0
    const start = performance.now()
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      mouseX += (targetX - mouseX) * 0.05
      mouseY += (targetY - mouseY) * 0.05

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      const scrollP = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)

      gl!.viewport(0, 0, canvas.width, canvas.height)
      gl!.useProgram(prog)
      gl!.uniform1f(uTime, (now - start) / 1000)
      gl!.uniform1f(uScroll, scrollP)
      gl!.uniform2f(uMouse, mouseX, mouseY)
      gl!.uniform2f(uRes, canvas.width, canvas.height)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      gl!.deleteProgram(prog)
      gl!.deleteShader(vs)
      gl!.deleteShader(fs)
      gl!.deleteBuffer(buf)
    }
  }, [])

  return <canvas ref={canvasRef} className="scrolltide-shader" aria-hidden />
}
