import { Link } from 'react-router-dom'
import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from 'recharts'

/* ═══════════════════════════════════════════════════════════════════════════
   DESIGN SYSTEM
   ═══════════════════════════════════════════════════════════════════════════ */
const C = {
  cream: '#FFFDF8', warm: '#FFF9F0', sand: '#F5EDE3', clay: '#E8D5C0',
  terra: '#C2704E', rust: '#A0522D', forest: '#2D5F3E', deep: '#1B4965',
  sky: '#62B6CB', sage: '#7FA07A', ink: '#2C2418', muted: '#8A7E72',
  codeBg: '#2C2418', codeTxt: '#E8D5C0', highlight: '#E8A87C',
}

const SECTIONS = [
  { id: 'hero', label: 'Start' }, { id: 'pixels', label: 'Pixels to Patterns' },
  { id: 'landscape', label: 'ML Landscape' }, { id: 'evolution', label: 'Evolution' },
  { id: 'cnns', label: 'CNNs' }, { id: 'unet', label: 'U-Net' },
  { id: 'beyond', label: 'Beyond CNNs' }, { id: 'foundation', label: 'Foundation Models' },
  { id: 'howdone', label: 'How It\'s Done' }, { id: 'pipeline', label: 'Pipeline' },
  { id: 'casestudy', label: 'Case Studies' }, { id: 'evaluation', label: 'Evaluation' },
  { id: 'deploy', label: 'Deployment' },
]

/* ═══════════════════════════════════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════════════════════════════════ */

function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const total = ref.current.scrollHeight - window.innerHeight
      const p = Math.max(0, Math.min(1, -rect.top / Math.max(total, 1)))
      setProgress(p)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ref])
  return progress
}

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver((entries) => { if (entries[0]?.isIntersecting) setVis(true) }, { threshold })
    obs.observe(el); return () => obs.disconnect()
  }, [threshold])
  return { ref, vis }
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, vis } = useReveal()
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}>{children}</div>
  )
}

// @ts-ignore unused but kept for future use
function AnimCount({ to, duration = 1500, suffix = '' }: { to: number; duration?: number; suffix?: string }) {
  const { ref, vis } = useReveal()
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!vis) return
    let start = 0; const step = (ts: number) => {
      if (!start) start = ts; const p = Math.min((ts - start) / duration, 1)
      setVal(Math.round(to * p)); if (p < 1) requestAnimationFrame(step)
    }; requestAnimationFrame(step)
  }, [vis, to, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION PROGRESS BAR — thin indicator for sticky scroll sections
   ═══════════════════════════════════════════════════════════════════════════ */

function SectionProgressBar({ progress, color = C.terra, label }: { progress: number; color?: string; label?: string }) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
      {label && (
        <span className="text-[10px] tracking-widest uppercase" style={{ color: C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
          {progress < 0.95 ? 'Keep scrolling ↓' : 'Section complete ✓'}
        </span>
      )}
      <div className="w-48 h-1 rounded-full overflow-hidden" style={{ backgroundColor: C.sand }}>
        <div className="h-full rounded-full transition-all duration-150 ease-out" style={{ width: `${progress * 100}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════════════════ */

export default function MLGuidePage() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    if (!document.getElementById('ml-fonts')) {
      const l = document.createElement('link'); l.id = 'ml-fonts'; l.rel = 'stylesheet'
      l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'
      document.head.appendChild(l)
    }
  }, [])

  useEffect(() => {
    const h = () => {
      const el = document.documentElement
      setScrollPct(el.scrollHeight - el.clientHeight > 0 ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 : 0)
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sec = SECTIONS[i]
        if (!sec) continue
        const s = document.getElementById(sec.id)
        if (s && s.getBoundingClientRect().top <= 140) { setActiveSection(sec.id); break }
      }
    }
    window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h)
  }, [])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="min-h-screen" style={{ backgroundColor: C.cream, color: C.ink, fontFamily: "'Inter', sans-serif" }}>
      {/* Progress */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px]" style={{ backgroundColor: C.sand }}>
        <div className="h-full transition-all duration-100" style={{ width: `${scrollPct}%`, background: `linear-gradient(90deg, ${C.terra}, ${C.deep}, ${C.sage})` }} />
      </div>
      {/* Nav */}
      <nav className="fixed top-[3px] left-0 right-0 z-40 backdrop-blur-md border-b" style={{ backgroundColor: C.cream + 'ee', borderColor: C.clay + '50' }}>
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-11">
          <Link to="/" className="text-[11px] tracking-widest uppercase" style={{ color: C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>← Home</Link>
          <div className="hidden lg:flex items-center gap-0.5">
            {SECTIONS.map(s => (
              <button key={s.id} onClick={() => scrollTo(s.id)} className="text-[11px] px-2 py-1 rounded-full transition-all whitespace-nowrap"
                style={{ backgroundColor: activeSection === s.id ? C.terra : 'transparent', color: activeSection === s.id ? '#fff' : C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
                {s.label}
              </button>
            ))}
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.clay, fontFamily: "'Space Grotesk', sans-serif" }}>ML for RS</span>
        </div>
      </nav>

      <div className="pt-14">
        <HeroSection onStart={() => scrollTo('pixels')} />
        <StickyPixelsSection />
        <LandscapeSection />
        <EvolutionSection />
        <StickyCNNSection />
        <StickyUNetSection />
        <BeyondSection />
        <FoundationSection />
        <HowItsDoneSection />
        <PipelineSection />
        <CaseStudySection />
        <EvaluationSection />
        <DeploySection />
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-[720px] mx-auto px-6 ${className}`}>{children}</div>
}
function Wide({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-[1000px] mx-auto px-6 ${className}`}>{children}</div>
}
function ChapterLabel({ n, label }: { n: number; label: string }) {
  return (
    <Reveal>
      <div className="text-center mb-2">
        <span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>Chapter {String(n).padStart(2, '0')}</span>
      </div>
      <h2 className="text-center text-3xl sm:text-4xl md:text-[2.8rem] leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{label}</h2>
    </Reveal>
  )
}
function Subtitle({ children }: { children: React.ReactNode }) {
  return <Reveal><p className="text-center text-base sm:text-lg mb-10 max-w-xl mx-auto" style={{ color: C.muted }}>{children}</p></Reveal>
}

function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Reveal>
      <div className="my-6 rounded-xl overflow-hidden shadow-sm" style={{ border: `1px solid ${C.clay}50` }}>
        {title && (
          <div className="flex items-center justify-between px-4 py-2" style={{ backgroundColor: C.ink }}>
            <span className="text-xs" style={{ color: C.highlight, fontFamily: "'JetBrains Mono', monospace" }}>{title}</span>
            <button onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
              className="text-xs" style={{ color: C.muted }}>{copied ? '✓ Copied' : 'Copy'}</button>
          </div>
        )}
        <pre className="p-5 overflow-x-auto text-[13px] leading-relaxed" style={{ backgroundColor: C.codeBg, fontFamily: "'JetBrains Mono', monospace" }}>
          <code style={{ color: C.codeTxt }}>{code}</code>
        </pre>
      </div>
    </Reveal>
  )
}

function Divider() {
  return <div className="flex items-center justify-center py-16"><div className="flex gap-2">{[C.terra, C.deep, C.sage].map((c, i) => <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c }} />)}</div></div>
}

/* ═══════════════════════════════════════════════════════════════════════════
   SATELLITE IMAGERY CSS ILLUSTRATIONS
   ═══════════════════════════════════════════════════════════════════════════ */

function SatelliteFalseColor({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-xl overflow-hidden ${className}`} style={{
      background: `
        radial-gradient(ellipse at 30% 20%, #8B2252 0%, transparent 45%),
        radial-gradient(ellipse at 70% 40%, #D4442A 0%, transparent 35%),
        radial-gradient(ellipse at 20% 70%, #FF6B35 0%, transparent 40%),
        radial-gradient(ellipse at 55% 85%, #2D5F3E 0%, transparent 50%),
        radial-gradient(ellipse at 85% 15%, #1B4965 0%, transparent 30%),
        linear-gradient(160deg, #3A1C3E 0%, #5C2D3F 30%, #8B4513 60%, #2D5F3E 100%)
      `, ...style,
    }} />
  )
}

function SatelliteNDVI({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-xl overflow-hidden ${className}`} style={{
      background: `
        radial-gradient(ellipse at 25% 30%, #1a5c1a 0%, transparent 40%),
        radial-gradient(ellipse at 60% 20%, #4CAF50 0%, transparent 35%),
        radial-gradient(ellipse at 40% 60%, #2E7D32 0%, transparent 45%),
        radial-gradient(ellipse at 80% 70%, #8BC34A 0%, transparent 30%),
        radial-gradient(ellipse at 15% 80%, #C8E6C9 0%, transparent 25%),
        radial-gradient(circle at 70% 45%, #FFF9C4 0%, transparent 20%),
        linear-gradient(145deg, #1B5E20 0%, #388E3C 40%, #81C784 70%, #F0F4C3 100%)
      `, ...style,
    }} />
  )
}

function SatelliteUrbanHeat({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-xl overflow-hidden ${className}`} style={{
      background: `
        radial-gradient(ellipse at 50% 50%, #FF1744 0%, transparent 35%),
        radial-gradient(ellipse at 30% 30%, #FF6D00 0%, transparent 40%),
        radial-gradient(ellipse at 70% 60%, #FF9100 0%, transparent 30%),
        radial-gradient(ellipse at 20% 70%, #FFD600 0%, transparent 35%),
        radial-gradient(ellipse at 85% 25%, #FFA726 0%, transparent 25%),
        radial-gradient(circle at 50% 50%, #B71C1C 0%, transparent 20%),
        linear-gradient(135deg, #1565C0 0%, #42A5F5 20%, #FFA726 50%, #FF5722 75%, #B71C1C 100%)
      `, ...style,
    }} />
  )
}

function SatelliteWaterBody({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-xl overflow-hidden ${className}`} style={{
      background: `
        radial-gradient(ellipse at 40% 50%, #0D47A1 0%, transparent 50%),
        radial-gradient(ellipse at 55% 40%, #1565C0 0%, transparent 40%),
        radial-gradient(ellipse at 35% 65%, #1976D2 0%, transparent 35%),
        radial-gradient(circle at 60% 30%, #42A5F5 0%, transparent 20%),
        radial-gradient(ellipse at 20% 30%, #A0522D 0%, transparent 30%),
        radial-gradient(ellipse at 80% 70%, #795548 0%, transparent 35%),
        linear-gradient(150deg, #5D4037 0%, #8D6E63 25%, #1565C0 50%, #0D47A1 75%, #4E342E 100%)
      `, ...style,
    }} />
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO — Cleaner, more intentional
   ═══════════════════════════════════════════════════════════════════════════ */

function HeroSection({ onStart }: { onStart: () => void }) {
  const [band, setBand] = useState(0)
  const bands = ['False Color', 'NDVI', 'Thermal', 'Water', 'SAR']
  const bColors = [C.rust, C.sage, C.terra, C.deep, C.muted]

  useEffect(() => { const t = setInterval(() => setBand(i => (i + 1) % 5), 3200); return () => clearInterval(t) }, [])

  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const onMove = useCallback((e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect()
    setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }, [])

  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden" onMouseMove={onMove}>
      {/* Background: grid of satellite-style tiles */}
      <div className="absolute inset-0 grid grid-cols-4 sm:grid-cols-6 grid-rows-4 gap-1 p-6 sm:p-10"
        style={{ transform: `translate(${mouse.x * -6}px, ${mouse.y * -6}px)`, transition: 'transform 0.4s ease-out' }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const idx = (i + band) % 5
          const props = { className: "transition-all duration-[3000ms]",
            style: { opacity: 0.08 + (((i + band) % 4) === 0 ? 0.08 : 0), minHeight: 60 } }
          return <div key={i}>{idx === 0 ? <SatelliteFalseColor {...props} /> : idx === 1 ? <SatelliteNDVI {...props} /> : idx === 2 ? <SatelliteUrbanHeat {...props} /> : idx === 3 ? <SatelliteWaterBody {...props} /> : <SatelliteFalseColor {...props} />}</div>
        })}
      </div>

      {/* Large central satellite illustration */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] sm:w-[600px] sm:h-[600px] rounded-full opacity-[0.06] transition-all duration-[3000ms]"
          style={{
            background: `
              radial-gradient(ellipse at 40% 40%, ${bColors[band]} 0%, transparent 50%),
              radial-gradient(ellipse at 60% 60%, ${bColors[(band + 2) % 5]} 0%, transparent 60%),
              radial-gradient(circle at 50% 50%, ${bColors[(band + 1) % 5]} 0%, transparent 70%)
            `,
            transform: `translate(${mouse.x * 15}px, ${mouse.y * 15}px)`,
          }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ backgroundColor: C.sand + '80', border: `1px solid ${C.clay}40` }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.terra }} />
            <span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>Interactive Guide · 13 Chapters</span>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="text-[2.8rem] sm:text-[3.8rem] md:text-[4.8rem] leading-[1.02] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Machine Learning<br />
            <span style={{ color: C.deep }}>for Remote Sensing</span>
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="text-lg sm:text-xl mb-3 max-w-xl mx-auto leading-relaxed" style={{ color: C.muted }}>
            The complete guide to applying ML to satellite imagery — from spectral indices to foundation models.
          </p>
          <p className="text-sm mb-10 max-w-md mx-auto" style={{ color: C.clay }}>
            Land cover · Change detection · Object detection · Crop mapping · Foundation models
          </p>
        </Reveal>
        <Reveal delay={350}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button onClick={onStart} className="group px-8 py-3.5 rounded-full text-white text-sm tracking-wide transition-all hover:shadow-xl hover:scale-105"
              style={{ backgroundColor: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>
              Begin Reading <span className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
            </button>
            <button onClick={() => document.getElementById('howdone')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full text-sm tracking-wide border-2 transition-all hover:scale-105"
              style={{ borderColor: C.deep, color: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
              How It's Actually Done
            </button>
          </div>
        </Reveal>

        {/* Band switcher */}
        <Reveal delay={450}>
          <div className="flex items-center justify-center gap-2 mb-10">
            {bands.map((b, i) => (
              <span key={b} className="px-3 py-1.5 rounded-full text-[11px] transition-all duration-700 cursor-pointer"
                onClick={() => setBand(i)}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  backgroundColor: i === band ? bColors[i] : C.sand, color: i === band ? '#fff' : C.muted,
                  transform: i === band ? 'scale(1.1)' : 'scale(1)', boxShadow: i === band ? `0 4px 20px ${bColors[i]}40` : 'none',
                }}>{b}</span>
            ))}
          </div>
        </Reveal>

        {/* Satellite imagery type previews */}
        <Reveal delay={520}>
          <div className="flex items-center justify-center gap-3">
            {[
              { Comp: SatelliteFalseColor, label: 'False Color' },
              { Comp: SatelliteNDVI, label: 'NDVI' },
              { Comp: SatelliteUrbanHeat, label: 'Thermal' },
              { Comp: SatelliteWaterBody, label: 'Water' },
            ].map((s, i) => (
              <div key={s.label} className="text-center group cursor-pointer" onClick={() => setBand(i)}>
                <s.Comp className="w-16 h-16 sm:w-20 sm:h-20 transition-all duration-500 group-hover:scale-110"
                  style={{ opacity: band === i ? 1 : 0.4, boxShadow: band === i ? `0 4px 20px ${bColors[i]}30` : 'none' }} />
                <span className="text-[9px] mt-1 block transition-all" style={{ color: band === i ? bColors[i] : C.clay, fontFamily: "'Space Grotesk', sans-serif" }}>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2" style={{ borderColor: C.clay }}>
          <div className="w-1 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.terra }} />
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 1 — STICKY SCROLL: Pixels to Patterns (FIXED)
   ═══════════════════════════════════════════════════════════════════════════ */

function StickyPixelsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>)

  const stage = progress < 0.2 ? 0 : progress < 0.4 ? 1 : progress < 0.65 ? 2 : 3
  const stageLabels = ['Satellite Imagery', 'Pixels Are Numbers', 'Spectral Indices', 'ML Prediction']

  const grid = useMemo(() => {
    const d: number[][] = []
    for (let r = 0; r < 8; r++) {
      const row: number[] = []
      for (let c = 0; c < 8; c++) {
        const isDam = r >= 3 && r <= 4 && c >= 2 && c <= 5
        const isWater = r <= 2 && c >= 1 && c <= 6
        row.push(isDam ? 0.85 : isWater ? 0.15 + (r * c % 5) * 0.02 : 0.4 + (r * c % 7) * 0.02)
      }
      d.push(row)
    }
    return d
  }, [])

  const cellColor = (v: number) => {
    if (stage === 0) {
      const r = Math.round(60 + v * 120), g = Math.round(80 + v * 100), b = Math.round(50 + (1 - v) * 150)
      return `rgb(${r},${g},${b})`
    }
    if (stage === 1) return `rgba(44, 36, 24, ${0.1 + v * 0.8})`
    if (stage === 2) {
      return v < 0.3 ? `rgba(27,73,101,${0.3 + (1-v)*0.7})` : v > 0.7 ? `rgba(194,112,78,${v*0.8})` : `rgba(127,160,122,${0.3+v*0.5})`
    }
    if (v > 0.7) return `rgba(194,112,78,${0.5 + v * 0.5})`
    if (v < 0.25) return `rgba(27,73,101,${0.3 + (1 - v) * 0.5})`
    return `rgba(127,160,122,${0.3 + v * 0.4})`
  }

  // Narrative content for each stage
  const narratives = [
    {
      title: null,
      chapter: true,
      content: (
        <>
          <ChapterLabel n={1} label="The Big Picture" />
          <p className="text-[17px] leading-[1.85]">
            Every satellite image is just a <em>matrix of numbers</em>. What your eye sees as landscape, a model sees as numerical signatures across spectral bands — from coastal blue to shortwave infrared.
          </p>
        </>
      ),
    },
    {
      title: 'Pixels Are Numbers',
      content: (
        <>
          <p className="text-[15px] leading-[1.8]" style={{ color: C.ink }}>
            A single Sentinel-2 pixel contains <strong>13 values</strong> — one per band. A 256×256 chip has 851,968 numbers. ML finds patterns in this numerical space that no human could manually encode.
          </p>
          <div className="mt-4 p-3 rounded-xl text-xs" style={{ backgroundColor: C.deep + '08' }}>
            🗺️ <strong>GIS Analogy:</strong> You already do feature extraction → pattern matching → classification when interpreting imagery. ML automates this.
          </div>
        </>
      ),
    },
    {
      title: 'Spectral Indices',
      content: (
        <>
          <p className="text-[15px] leading-[1.8]">
            Traditional GIS: <em>you</em> define the rules — <code className="px-1 rounded text-xs" style={{ backgroundColor: C.sand }}>IF NDWI {'>'} 0.3 THEN water</code>. This works well but is limited to patterns you can imagine and express.
          </p>
        </>
      ),
    },
    {
      title: 'ML Predictions',
      content: (
        <>
          <p className="text-[15px] leading-[1.8]">
            Given labeled examples, the model discovers its <em>own</em> rules — finding patterns across all bands simultaneously. It might discover a Band 7 / Band 11 ratio combined with texture entropy is the best predictor — something no human would manually code.
          </p>
          <div className="mt-4 p-3 rounded-xl text-xs" style={{ backgroundColor: C.terra + '10' }}>
            🌍 <strong>Examples:</strong> Crop stress, informal settlements, beaver dams, coral reefs, burn severity — all patterns too complex for manual rules.
          </div>
        </>
      ),
    },
  ]

  return (
    <section id="pixels" ref={containerRef} className="relative scroll-mt-14" style={{ height: '300vh' }}>
      <div className="sticky top-14 h-[calc(100vh-3.5rem)] flex items-center overflow-hidden">
        <Wide>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left: Morphing visualization */}
            <div className="relative">
              <div className="absolute -inset-8 rounded-3xl blur-3xl transition-all duration-1000"
                style={{ backgroundColor: [C.sky, C.ink, C.deep, C.terra][stage], opacity: 0.08 }} />

              <div className="relative rounded-2xl overflow-hidden shadow-xl transition-all duration-700 p-1"
                style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}50` }}>
                <div className="px-4 py-2 flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.2em] uppercase font-semibold transition-all duration-500"
                    style={{ color: [C.sky, C.ink, C.deep, C.terra][stage], fontFamily: "'Space Grotesk', sans-serif" }}>
                    {stageLabels[stage]}
                  </span>
                  <div className="flex gap-1">
                    {[0, 1, 2, 3].map(i => (
                      <div key={i} className="w-2 h-2 rounded-full transition-all duration-500"
                        style={{ backgroundColor: stage >= i ? [C.sky, C.ink, C.deep, C.terra][i] : C.sand, transform: stage === i ? 'scale(1.3)' : 'scale(1)' }} />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-8 gap-[2px] p-3 transition-all duration-700">
                  {grid.flatMap((row, r) =>
                    row.map((v, c) => (
                      <div key={`${r}-${c}`}
                        className="aspect-square rounded-sm flex items-center justify-center transition-all duration-700 relative overflow-hidden"
                        style={{ backgroundColor: cellColor(v) }}>
                        {stage === 1 && (
                          <span className="text-[8px] sm:text-[9px] font-mono"
                            style={{ color: v > 0.5 ? '#fff' : C.ink }}>
                            {v.toFixed(2)}
                          </span>
                        )}
                        {stage === 3 && v > 0.7 && (
                          <span className="text-[7px] font-mono text-white">{(v * 100).toFixed(0)}%</span>
                        )}
                      </div>
                    ))
                  )}
                </div>

                <div className="px-4 py-2 flex items-center gap-4 text-[10px]" style={{ color: C.muted }}>
                  {stage === 0 && <><span>🛰️ Natural color composite</span><span>|</span><span>Water, vegetation, structures</span></>}
                  {stage === 1 && <><span>Each pixel = vector of band values</span><span>|</span><span>13 bands in Sentinel-2</span></>}
                  {stage === 2 && <><span style={{ color: C.deep }}>■</span><span>Water</span><span style={{ color: C.terra }}>■</span><span>Structure</span><span style={{ color: C.sage }}>■</span><span>Vegetation</span></>}
                  {stage === 3 && <><span style={{ color: C.terra }}>■</span><span>Detected feature</span><span style={{ color: C.deep }}>■</span><span>Background</span></>}
                </div>
              </div>
            </div>

            {/* Right: FIXED — Only show active stage, fully hide others */}
            <div className="relative min-h-[280px]">
              {narratives.map((n, i) => (
                <div key={i}
                  className="transition-all duration-700 ease-in-out"
                  style={{
                    opacity: stage === i ? 1 : 0,
                    visibility: stage === i ? 'visible' : 'hidden',
                    position: stage === i ? 'relative' : 'absolute',
                    top: stage === i ? 0 : 0,
                    left: 0, right: 0,
                    transform: stage === i ? 'translateY(0)' : (i < stage ? 'translateY(-30px)' : 'translateY(30px)'),
                    pointerEvents: stage === i ? 'auto' : 'none',
                  }}>
                  {n.title && !n.chapter && <h3 className="text-2xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{n.title}</h3>}
                  {n.content}
                </div>
              ))}
            </div>
          </div>
        </Wide>

        <SectionProgressBar progress={progress} color={C.deep} label="scroll" />
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 2 — ML LANDSCAPE
   ═══════════════════════════════════════════════════════════════════════════ */

function LandscapeSection() {
  const [pick, setPick] = useState<string | null>(null)
  const recs: Record<string, { rec: string; d: string }> = {
    few: { rec: 'Random Forest + features OR Foundation Model (few-shot)', d: 'RF trains in seconds. Or fine-tune Prithvi/Clay with ~50 examples.' },
    mid: { rec: 'Transfer Learning from pretrained CNN', d: 'Far outperforms training from scratch. ImageNet for RGB, RS-specific for multispectral.' },
    lots: { rec: 'U-Net / ResNet with transfer learning', d: 'Sweet spot for deep learning. Enough data to fine-tune effectively.' },
    tons: { rec: 'Full DL — YOLOv8, U-Net++, ensembles', d: 'Any approach viable. Consider object detection + segmentation + ensemble.' },
  }

  return (
    <section id="landscape" className="py-24 scroll-mt-14" style={{ backgroundColor: C.warm }}>
      <ChapterLabel n={2} label="The ML Landscape" />
      <Subtitle>Choosing the right approach for your data and goals</Subtitle>

      <Wide>
        <Reveal>
          <div className="rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <div className="px-6 pt-6 pb-3">
              <h3 className="text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>Which approach fits your project?</h3>
            </div>
            <div className="px-6 pb-6">
              {!pick ? (
                <div>
                  <p className="text-sm mb-4" style={{ color: C.muted }}>How much labeled data do you have?</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { k: 'few', l: '< 100', icon: '🌱' }, { k: 'mid', l: '100–1K', icon: '🌿' },
                      { k: 'lots', l: '1K–10K', icon: '🌳' }, { k: 'tons', l: '10K+', icon: '🏔️' },
                    ].map(o => (
                      <button key={o.k} onClick={() => setPick(o.k)}
                        className="group p-5 rounded-xl text-center transition-all hover:shadow-lg hover:scale-[1.03]"
                        style={{ backgroundColor: C.sand + '60', border: `1px solid ${C.clay}30` }}>
                        <span className="text-2xl block mb-2 transition-transform group-hover:scale-110">{o.icon}</span>
                        <span className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{o.l}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <button onClick={() => setPick(null)} className="text-xs underline mb-3 block" style={{ color: C.muted }}>← Try again</button>
                  <div className="p-5 rounded-xl transition-all" style={{ backgroundColor: C.terra + '08', borderLeft: `4px solid ${C.terra}` }}>
                    <p className="font-semibold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{pick && recs[pick]?.rec}</p>
                    <p className="text-sm" style={{ color: C.muted }}>{pick && recs[pick]?.d}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h3 className="text-2xl mt-16 mb-8 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>Speed vs. Accuracy</h3>
          <div className="space-y-4">
            {[
              { name: 'Random Forest', acc: 78, speed: 98, color: C.sage },
              { name: 'Pretrained CNN', acc: 86, speed: 60, color: C.deep },
              { name: 'U-Net Segmentation', acc: 89, speed: 45, color: C.sky },
              { name: 'Foundation Model', acc: 92, speed: 65, color: C.terra },
              { name: 'YOLOv8 Detection', acc: 85, speed: 50, color: C.rust },
            ].map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <div className="flex items-center gap-4 p-4 rounded-xl" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}20` }}>
                  <div className="w-36 shrink-0">
                    <div className="font-semibold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{m.name}</div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] w-16 shrink-0" style={{ color: C.muted }}>Accuracy</span>
                      <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sand }}>
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${m.acc}%`, backgroundColor: m.color }} />
                      </div>
                      <span className="text-xs font-bold w-10 text-right" style={{ color: m.color }}>{m.acc}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] w-16 shrink-0" style={{ color: C.muted }}>Speed</span>
                      <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sand }}>
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${m.speed}%`, backgroundColor: m.color, opacity: 0.5 }} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 3 — EVOLUTION OF INTELLIGENCE (NEW)
   ═══════════════════════════════════════════════════════════════════════════ */

/* ── Simulated satellite scene data (shared across demos) ──────────── */
const SCENE_SIZE = 10
function makeScene(): number[][] {
  const g: number[][] = []
  for (let r = 0; r < SCENE_SIZE; r++) {
    const row: number[] = []
    for (let c = 0; c < SCENE_SIZE; c++) {
      // Water top-left, vegetation center-right, urban bottom-left, bare soil bottom-right
      const isWater = r < 3 && c < 5
      const isVeg = r >= 2 && r <= 6 && c >= 4
      const isUrban = r >= 6 && c < 5
      const isBare = r >= 7 && c >= 5
      if (isWater) row.push(0.12 + Math.sin(r * c + 1) * 0.04)
      else if (isVeg) row.push(0.65 + Math.sin(r + c) * 0.12)
      else if (isUrban) row.push(0.35 + Math.cos(r * 2 + c) * 0.06)
      else if (isBare) row.push(0.28 + Math.sin(r * c) * 0.05)
      else row.push(0.42 + Math.sin(r + c * 0.7) * 0.1) // mixed
    }
    g.push(row)
  }
  return g
}

function sceneColor(v: number): string {
  // Natural-ish satellite look
  if (v < 0.2) return `rgb(${30 + v * 200}, ${60 + v * 300}, ${100 + v * 400})` // water
  if (v > 0.55) return `rgb(${40 + (1 - v) * 100}, ${80 + v * 120}, ${30 + (1 - v) * 60})` // vegetation
  if (v > 0.3 && v < 0.42) return `rgb(${140 + v * 100}, ${110 + v * 80}, ${90 + v * 60})` // urban
  return `rgb(${120 + v * 100}, ${100 + v * 80}, ${70 + v * 60})` // mixed/bare
}

function classColor(cls: string): string {
  switch (cls) {
    case 'water': return C.deep
    case 'vegetation': return C.sage
    case 'urban': return C.terra
    case 'bare': return C.clay
    default: return C.muted
  }
}

function classifyPixel(v: number): string {
  if (v < 0.2) return 'water'
  if (v > 0.55) return 'vegetation'
  if (v >= 0.3 && v < 0.42) return 'urban'
  if (v < 0.33) return 'bare'
  return 'mixed'
}

/* ── Demo 1: Spectral Threshold ──────────────────────────────────── */
function ThresholdDemo() {
  const [threshold, setThreshold] = useState(0.3)
  const [showNDVI, setShowNDVI] = useState(false)
  const scene = useMemo(makeScene, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-xs font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.clay }}>INPUT → RULE → OUTPUT</span>
      </div>

      <div className="flex items-start gap-3 justify-center flex-wrap">
        {/* Input scene */}
        <div className="text-center">
          <div className="text-[10px] mb-1 font-bold uppercase tracking-wider" style={{ color: C.muted }}>Satellite Scene</div>
          <div className="grid gap-[1px] rounded-lg overflow-hidden" style={{ gridTemplateColumns: `repeat(${SCENE_SIZE}, 1fr)` }}>
            {scene.flat().map((v, i) => (
              <div key={i} className="w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300" style={{ backgroundColor: sceneColor(v) }} />
            ))}
          </div>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center justify-center self-center pt-6">
          <div className="px-2 py-1 rounded text-[8px] font-mono mb-1" style={{ backgroundColor: C.codeBg, color: C.codeTxt }}>
            NDVI {'>'} {threshold.toFixed(2)}
          </div>
          <span className="text-xl" style={{ color: C.clay }}>→</span>
        </div>

        {/* Output: threshold result */}
        <div className="text-center">
          <div className="text-[10px] mb-1 font-bold uppercase tracking-wider" style={{ color: C.muted }}>
            {showNDVI ? 'NDVI Values' : 'Classification'}
          </div>
          <div className="grid gap-[1px] rounded-lg overflow-hidden" style={{ gridTemplateColumns: `repeat(${SCENE_SIZE}, 1fr)` }}>
            {scene.flat().map((v, i) => {
              const isVeg = v > threshold
              return (
                <div key={i} className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center transition-all duration-500"
                  style={{
                    backgroundColor: showNDVI
                      ? `rgb(${Math.round(255 * (1 - v))}, ${Math.round(200 * v)}, ${30})`
                      : isVeg ? '#4CAF50' : C.sand,
                    color: '#fff',
                  }}>
                  {showNDVI && <span className="text-[6px] font-mono">{v.toFixed(1)}</span>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 justify-center mt-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px]" style={{ color: C.muted }}>Threshold:</span>
          <input type="range" min={0.1} max={0.8} step={0.05} value={threshold}
            onChange={e => setThreshold(+e.target.value)}
            className="w-32" style={{ accentColor: C.clay }} />
          <span className="text-xs font-mono font-bold" style={{ color: C.clay }}>{threshold.toFixed(2)}</span>
        </div>
        <button onClick={() => setShowNDVI(!showNDVI)} className="text-[10px] px-3 py-1 rounded-full transition-all"
          style={{ backgroundColor: showNDVI ? C.sage : C.sand, color: showNDVI ? '#fff' : C.muted }}>
          {showNDVI ? 'Show Classes' : 'Show NDVI'}
        </button>
      </div>

      <div className="flex items-center justify-center gap-4 text-[10px]" style={{ color: C.muted }}>
        <span><span className="inline-block w-3 h-3 rounded-sm mr-1" style={{ backgroundColor: '#4CAF50', verticalAlign: 'middle' }} />Vegetation</span>
        <span><span className="inline-block w-3 h-3 rounded-sm mr-1" style={{ backgroundColor: C.sand, verticalAlign: 'middle' }} />Not vegetation</span>
      </div>
    </div>
  )
}

/* ── Demo 2: Random Forest ───────────────────────────────────────── */
function RandomForestDemo() {
  const [voting, setVoting] = useState(false)
  const [treeVotes, setTreeVotes] = useState<string[][]>(Array.from({ length: 5 }, () => []))
  const [finalVote, setFinalVote] = useState<string | null>(null)
  const [selectedPixel, setSelectedPixel] = useState<{ r: number; c: number; v: number } | null>(null)
  const scene = useMemo(makeScene, [])

  const runVoting = useCallback((v: number) => {
    setVoting(true)
    setFinalVote(null)
    const classes = ['water', 'vegetation', 'urban', 'bare']
    const trueClass = classifyPixel(v)

    // Simulate 5 trees voting with some noise
    const newVotes: string[][] = []
    for (let t = 0; t < 5; t++) {
      newVotes.push([])
    }
    setTreeVotes([...newVotes])

    // Animate trees voting one by one
    const timers: ReturnType<typeof setTimeout>[] = []
    for (let t = 0; t < 5; t++) {
      timers.push(setTimeout(() => {
        setTreeVotes(prev => {
          const next = prev.map(a => [...a])
          // Each tree has 80% chance of correct, 20% random
          const correct = Math.random() < 0.8
          next[t] = [correct ? trueClass : classes[Math.floor(Math.random() * 4)]!]
          return next
        })
      }, 300 + t * 400))
    }

    // Final majority vote
    timers.push(setTimeout(() => {
      setFinalVote(trueClass)
      setVoting(false)
    }, 300 + 5 * 400 + 300))

    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="space-y-4">
      <div className="text-xs font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.sage }}>
        INPUT → FEATURES → TREE VOTES → MAJORITY → OUTPUT
      </div>

      <div className="flex items-start gap-4 justify-center flex-wrap">
        {/* Clickable scene */}
        <div className="text-center">
          <div className="text-[10px] mb-1 font-bold uppercase tracking-wider" style={{ color: C.muted }}>Click a pixel</div>
          <div className="grid gap-[1px] rounded-lg overflow-hidden cursor-pointer" style={{ gridTemplateColumns: `repeat(${SCENE_SIZE}, 1fr)` }}>
            {scene.flatMap((row, r) => row.map((v, c) => (
              <div key={`${r}-${c}`}
                className="w-5 h-5 sm:w-6 sm:h-6 transition-all duration-200 hover:scale-125 hover:z-10 relative"
                onClick={() => { setSelectedPixel({ r, c, v }); runVoting(v) }}
                style={{
                  backgroundColor: sceneColor(v),
                  outline: selectedPixel?.r === r && selectedPixel?.c === c ? `2px solid ${C.terra}` : 'none',
                  zIndex: selectedPixel?.r === r && selectedPixel?.c === c ? 10 : 1,
                }} />
            )))}
          </div>
        </div>

        {/* Voting visualization */}
        <div className="flex flex-col items-center self-center min-w-[200px]">
          {selectedPixel ? (
            <>
              {/* Feature vector */}
              <div className="mb-3 p-2 rounded-lg text-center" style={{ backgroundColor: C.codeBg }}>
                <div className="text-[8px] mb-1" style={{ color: C.highlight }}>Feature Vector</div>
                <div className="flex gap-1">
                  {['NDVI', 'NDWI', 'BSI', 'Tex'].map((f, i) => (
                    <div key={f} className="px-1 py-0.5 rounded text-[7px]" style={{ backgroundColor: C.ink, color: C.codeTxt, fontFamily: "'JetBrains Mono', monospace" }}>
                      {f}:{(selectedPixel.v * (1 + i * 0.3) % 1).toFixed(2)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trees */}
              <div className="flex gap-2 mb-3">
                {[0, 1, 2, 3, 4].map(t => {
                  const vote = treeVotes[t]?.[0]
                  return (
                    <div key={t} className="flex flex-col items-center gap-1">
                      <span className="text-lg">🌲</span>
                      <div className="w-8 h-4 rounded transition-all duration-300 flex items-center justify-center"
                        style={{
                          backgroundColor: vote ? classColor(vote) : C.sand,
                          transform: vote ? 'scale(1.1)' : 'scale(0.9)',
                        }}>
                        {vote && <span className="text-[6px] text-white font-bold">{vote.slice(0, 3)}</span>}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Arrow down */}
              <span className="text-sm mb-1" style={{ color: C.sage }}>↓ majority</span>

              {/* Final result */}
              <div className="px-4 py-2 rounded-lg text-center transition-all duration-500"
                style={{
                  backgroundColor: finalVote ? classColor(finalVote) : C.sand,
                  transform: finalVote ? 'scale(1.1)' : 'scale(1)',
                  boxShadow: finalVote ? `0 4px 15px ${classColor(finalVote || 'mixed')}40` : 'none',
                }}>
                <span className="text-xs font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {finalVote ? finalVote.toUpperCase() : voting ? 'Voting…' : '?'}
                </span>
              </div>
            </>
          ) : (
            <div className="text-sm italic text-center py-8" style={{ color: C.muted }}>
              ← Click any pixel to see<br />Random Forest classify it
            </div>
          )}
        </div>

        {/* Output classified scene */}
        <div className="text-center">
          <div className="text-[10px] mb-1 font-bold uppercase tracking-wider" style={{ color: C.muted }}>Classified</div>
          <div className="grid gap-[1px] rounded-lg overflow-hidden" style={{ gridTemplateColumns: `repeat(${SCENE_SIZE}, 1fr)` }}>
            {scene.flat().map((v, i) => (
              <div key={i} className="w-5 h-5 sm:w-6 sm:h-6 transition-all duration-500"
                style={{ backgroundColor: classColor(classifyPixel(v)), opacity: 0.75 }} />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2 text-[9px]" style={{ color: C.muted }}>
            {['water', 'vegetation', 'urban', 'bare'].map(cls => (
              <span key={cls}><span className="inline-block w-2.5 h-2.5 rounded-sm mr-0.5" style={{ backgroundColor: classColor(cls), verticalAlign: 'middle' }} />{cls}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Demo 3: CNN / U-Net ─────────────────────────────────────────── */
function CNNDemo() {
  const [animStep, setAnimStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const scene = useMemo(makeScene, [])

  const runAnimation = useCallback(() => {
    setIsAnimating(true)
    setAnimStep(0)
    let step = 0
    const iv = setInterval(() => {
      step++
      setAnimStep(step)
      if (step >= 6) { clearInterval(iv); setIsAnimating(false) }
    }, 800)
    return () => clearInterval(iv)
  }, [])

  // Feature maps at different stages
  const featureMap = (stage: number): { color: string; opacity: number }[][] => {
    return scene.map((row, r) => row.map((v, c) => {
      if (stage === 0) return { color: sceneColor(v), opacity: 1 }
      if (stage === 1) { // Edge detection
        const edge = r > 0 && c > 0 ? Math.abs(v - scene[r - 1]![c]!) + Math.abs(v - scene[r]![c - 1]!) : 0
        return { color: `rgb(${Math.min(255, edge * 800)}, ${Math.min(255, edge * 600)}, ${Math.min(255, edge * 400)})`, opacity: 1 }
      }
      if (stage === 2) { // Texture features
        const local = r > 0 && r < 9 && c > 0 && c < 9 ? (scene[r-1]![c]! + scene[r+1]![c]! + scene[r]![c-1]! + scene[r]![c+1]!) / 4 : v
        const tex = Math.abs(v - local)
        return { color: `rgb(${80 + tex * 1000}, ${40 + tex * 500}, ${120 + tex * 300})`, opacity: 1 }
      }
      if (stage === 3) { // Downsampled (encoder)
        const br = Math.floor(r / 2), bc = Math.floor(c / 2)
        const avg = scene[br * 2]?.[bc * 2] ?? v
        return { color: `hsl(${avg * 360}, 60%, ${30 + avg * 40}%)`, opacity: r % 2 === 0 && c % 2 === 0 ? 1 : 0.2 }
      }
      if (stage === 4) { // Bottleneck (abstract)
        const br = Math.floor(r / 3), bc = Math.floor(c / 3)
        const hue = (br * 3 + bc) * 40
        return { color: `hsl(${hue}, 50%, 45%)`, opacity: r % 3 === 0 && c % 3 === 0 ? 1 : 0.15 }
      }
      if (stage === 5) { // Decoder output
        return { color: classColor(classifyPixel(v)), opacity: 0.85 }
      }
      // Final segmentation
      return { color: classColor(classifyPixel(v)), opacity: 1 }
    }))
  }

  const stageLabels = ['Input Image', 'Edge Features', 'Texture Features', 'Encoder (↓ resolution)', 'Bottleneck (abstract)', 'Decoder (↑ resolution)', 'Segmentation Map']
  const stageIcons = ['🛰️', '📐', '🔲', '🔽', '💎', '🔼', '🗺️']

  return (
    <div className="space-y-4">
      <div className="text-xs font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.deep }}>
        IMAGE → ENCODE → ABSTRACT → DECODE → PER-PIXEL MAP
      </div>

      {/* Stage progress */}
      <div className="flex items-center gap-1 justify-center">
        {stageLabels.map((label, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all duration-500"
                style={{
                  backgroundColor: animStep >= i ? C.deep : C.sand,
                  transform: animStep === i ? 'scale(1.2)' : 'scale(1)',
                  boxShadow: animStep === i ? `0 2px 10px ${C.deep}40` : 'none',
                }}>
                {stageIcons[i]}
              </div>
              <span className="text-[7px] mt-0.5 max-w-[50px] text-center leading-tight hidden sm:block"
                style={{ color: animStep >= i ? C.deep : C.muted }}>{label}</span>
            </div>
            {i < 6 && <span className="text-[8px] self-start mt-2" style={{ color: animStep > i ? C.deep : C.sand }}>→</span>}
          </div>
        ))}
      </div>

      {/* Animated feature map */}
      <div className="flex items-center justify-center gap-4">
        <div className="text-center">
          <div className="grid gap-[1px] rounded-lg overflow-hidden transition-all duration-500" style={{ gridTemplateColumns: `repeat(${SCENE_SIZE}, 1fr)` }}>
            {featureMap(animStep).flat().map((cell, i) => (
              <div key={i} className="w-5 h-5 sm:w-7 sm:h-7 transition-all duration-500"
                style={{ backgroundColor: cell.color, opacity: cell.opacity }} />
            ))}
          </div>
          <div className="mt-2 text-xs font-bold transition-all" style={{ color: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
            {stageLabels[Math.min(animStep, 6)]}
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button onClick={runAnimation} disabled={isAnimating}
          className="px-5 py-2 rounded-full text-sm text-white transition-all hover:scale-105 disabled:opacity-50"
          style={{ backgroundColor: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
          {isAnimating ? `Processing... (${stageLabels[Math.min(animStep, 6)]})` : '▶ Run U-Net Forward Pass'}
        </button>
      </div>

      {animStep >= 6 && (
        <div className="text-center text-[11px]" style={{ color: C.muted }}>
          Every pixel gets a class label — not just "vegetation yes/no" but <strong>water, vegetation, urban, bare soil</strong> simultaneously.
          The network learned what matters from <em>spatial context</em>, not hand-crafted rules.
        </div>
      )}
    </div>
  )
}

/* ── Demo 4: Foundation Models ───────────────────────────────────── */
function FoundationModelDemo() {
  const [phase, setPhase] = useState<'pretrain' | 'finetune' | null>(null)
  const [pretrainStep, setPretrainStep] = useState(0)
  const [finetuneTask, setFinetuneTask] = useState<string | null>(null)
  const [finetuneProgress, setFinetuneProgress] = useState(0)

  const pretrain = useCallback(() => {
    setPhase('pretrain')
    setPretrainStep(0)
    let step = 0
    const iv = setInterval(() => {
      step++
      setPretrainStep(step)
      if (step >= 8) { clearInterval(iv); setPhase(null) }
    }, 500)
  }, [])

  const finetune = useCallback((task: string) => {
    setFinetuneTask(task)
    setPhase('finetune')
    setFinetuneProgress(0)
    let p = 0
    const iv = setInterval(() => {
      p += 12
      setFinetuneProgress(Math.min(p, 100))
      if (p >= 100) { clearInterval(iv); setTimeout(() => setPhase(null), 800) }
    }, 200)
  }, [])

  const tasks = [
    { id: 'crop', label: 'Crop Mapping', icon: '🌾', examples: '50 labels', acc: '91%' },
    { id: 'flood', label: 'Flood Detection', icon: '🌊', examples: '30 labels', acc: '94%' },
    { id: 'urban', label: 'Urban Growth', icon: '🏙️', examples: '80 labels', acc: '88%' },
    { id: 'forest', label: 'Deforestation', icon: '🌲', examples: '45 labels', acc: '92%' },
  ]

  return (
    <div className="space-y-4">
      <div className="text-xs font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.terra }}>
        MILLIONS OF IMAGES → PRE-TRAIN ONCE → FINE-TUNE MANY
      </div>

      {/* Pre-training visualization */}
      <div className="rounded-xl p-4" style={{ backgroundColor: C.codeBg }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.highlight }}>Phase 1: Self-Supervised Pre-Training</span>
          <button onClick={pretrain} className="text-[10px] px-3 py-1 rounded-full"
            style={{ backgroundColor: C.terra, color: '#fff' }}>
            {phase === 'pretrain' ? 'Training…' : '▶ Simulate'}
          </button>
        </div>

        {/* Streaming satellite tiles */}
        <div className="flex items-center gap-2 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="shrink-0 w-10 h-10 rounded transition-all duration-500"
              style={{
                background: `radial-gradient(circle at ${30 + i * 10}% ${40 + i * 5}%, hsl(${i * 45 + pretrainStep * 30}, 40%, 40%) 0%, hsl(${i * 30 + 100}, 30%, 25%) 100%)`,
                opacity: phase === 'pretrain' && pretrainStep >= i ? 1 : 0.3,
                transform: phase === 'pretrain' && pretrainStep === i ? 'scale(1.15)' : 'scale(1)',
                boxShadow: phase === 'pretrain' && pretrainStep === i ? '0 0 12px rgba(232,168,124,0.5)' : 'none',
              }} />
          ))}
          <span className="text-[10px] shrink-0" style={{ color: C.muted }}>× millions</span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.ink }}>
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${phase === 'pretrain' ? (pretrainStep / 8) * 100 : 0}%`, backgroundColor: C.highlight }} />
          </div>
          <span className="text-[9px] font-mono" style={{ color: C.codeTxt }}>
            {phase === 'pretrain' ? `${Math.round((pretrainStep / 8) * 100)}%` : 'Ready'}
          </span>
        </div>

        <p className="text-[10px] mt-2" style={{ color: C.muted }}>
          The model learns to <em>reconstruct masked patches</em> — understanding what Earth's surface looks like without any labels.
        </p>
      </div>

      {/* Fine-tuning: branching into tasks */}
      <div className="rounded-xl p-4" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
        <div className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: C.terra }}>
          Phase 2: Fine-Tune for Your Task (pick one)
        </div>

        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: C.terra, boxShadow: `0 4px 20px ${C.terra}30` }}>
            🏛️
          </div>
        </div>

        {/* Branching lines to tasks */}
        <div className="grid grid-cols-4 gap-3">
          {tasks.map((task) => (
            <button key={task.id} onClick={() => finetune(task.id)}
              className="p-3 rounded-xl text-center transition-all hover:scale-105 group"
              style={{
                backgroundColor: finetuneTask === task.id && phase === 'finetune' ? C.terra + '15' : C.sand + '40',
                border: `1px solid ${finetuneTask === task.id ? C.terra : C.clay + '30'}`,
              }}>
              {/* Connection line */}
              <div className="w-px h-3 mx-auto mb-1 transition-all" style={{ backgroundColor: finetuneTask === task.id ? C.terra : C.clay + '40' }} />

              <span className="text-xl block">{task.icon}</span>
              <span className="text-[10px] font-bold block mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{task.label}</span>
              <span className="text-[8px] block" style={{ color: C.muted }}>{task.examples}</span>

              {/* Progress / result */}
              {finetuneTask === task.id && (
                <div className="mt-2">
                  {phase === 'finetune' ? (
                    <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: C.sand }}>
                      <div className="h-full rounded-full transition-all duration-200" style={{ width: `${finetuneProgress}%`, backgroundColor: C.terra }} />
                    </div>
                  ) : (
                    <span className="text-xs font-bold" style={{ color: C.sage }}>✓ {task.acc}</span>
                  )}
                </div>
              )}
            </button>
          ))}
        </div>

        <p className="text-[10px] mt-3 text-center" style={{ color: C.muted }}>
          Same base model → 4 different tasks. Only <strong>50 labeled examples</strong> needed per task.
        </p>
      </div>
    </div>
  )
}

/* ── Demo 5: LLMs + Vision ───────────────────────────────────────── */
function LLMVisionDemo() {
  const [typing, setTyping] = useState(false)
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [charIdx, setCharIdx] = useState(0)

  const prompts = useMemo(() => [
    { q: '"What land cover types are in this image?"', r: '🔍 I can identify 4 distinct land cover classes:\n\n• **Water body** (top-left) — likely a reservoir or lake, ~25% of scene\n• **Dense vegetation** (center-right) — appears to be forest canopy with high NDVI\n• **Urban/built-up** (bottom-left) — regular patterns suggest residential area\n• **Bare soil** (bottom-right) — possibly agricultural fallow land\n\nConfidence: 87% overall. The water-vegetation boundary is sharp, suggesting recent imagery.' },
    { q: '"How has this area changed since 2020?"', r: '📊 Temporal Analysis (2020→2026):\n\n• Urban area expanded **+12%** southward\n• Vegetation corridor along water body **thinned by ~30m**\n• New bare soil patch appeared (SE corner) — possible construction site\n• Water body level appears **stable**\n\n⚠️ Recommendation: Monitor the vegetation corridor — it may indicate riparian buffer loss.' },
    { q: '"Find areas at risk of flooding"', r: '🌊 Flood Risk Assessment:\n\n• **High risk**: Low-lying areas adjacent to water body (rows 3-4, marked red)\n• **Medium risk**: Urban areas with impervious surfaces (bottom-left)\n• **Low risk**: Elevated vegetation zones\n\n💡 The bare soil area has poor drainage — combined with its proximity to the urban zone, this is the highest priority for flood mitigation.' },
  ], [])

  const [activePrompt, setActivePrompt] = useState(0)

  const runPrompt = useCallback((idx: number) => {
    const p = prompts[idx]!
    setActivePrompt(idx)
    setQuery(p.q)
    setResponse('')
    setTyping(true)
    setCharIdx(0)
  }, [prompts])

  useEffect(() => {
    if (!typing) return
    const fullResponse = prompts[activePrompt]!.r
    if (charIdx >= fullResponse.length) { setTyping(false); return }
    const timer = setTimeout(() => {
      setResponse(fullResponse.slice(0, charIdx + 2))
      setCharIdx(c => c + 2)
    }, 15)
    return () => clearTimeout(timer)
  }, [typing, charIdx, activePrompt, prompts])

  return (
    <div className="space-y-4">
      <div className="text-xs font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.rust }}>
        IMAGE + NATURAL LANGUAGE → SPATIAL UNDERSTANDING
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Left: "satellite image" + prompt buttons */}
        <div>
          <div className="rounded-xl overflow-hidden mb-3" style={{
            background: `
              radial-gradient(ellipse at 25% 25%, ${C.deep} 0%, transparent 45%),
              radial-gradient(ellipse at 65% 45%, ${C.sage} 0%, transparent 40%),
              radial-gradient(ellipse at 30% 75%, ${C.terra}90 0%, transparent 35%),
              radial-gradient(ellipse at 80% 80%, ${C.clay} 0%, transparent 30%),
              linear-gradient(135deg, ${C.deep}80 0%, ${C.sage}60 40%, ${C.terra}50 70%, ${C.clay} 100%)
            `, height: 160,
          }} />

          <div className="space-y-2">
            {prompts.map((p, i) => (
              <button key={i} onClick={() => runPrompt(i)}
                className="w-full text-left px-3 py-2 rounded-lg text-[11px] transition-all hover:scale-[1.02]"
                style={{
                  backgroundColor: activePrompt === i && query ? C.rust + '10' : C.sand + '60',
                  border: `1px solid ${activePrompt === i && query ? C.rust + '40' : C.clay + '20'}`,
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                {p.q}
              </button>
            ))}
          </div>
        </div>

        {/* Right: AI response */}
        <div className="rounded-xl p-4 min-h-[280px] flex flex-col" style={{ backgroundColor: C.codeBg }}>
          {query ? (
            <>
              <div className="text-[10px] mb-2 pb-2" style={{ color: C.highlight, borderBottom: `1px solid ${C.ink}` }}>
                <span className="opacity-60">Query: </span>{query}
              </div>
              <div className="flex-1 text-[11px] leading-relaxed whitespace-pre-wrap" style={{ color: C.codeTxt }}>
                {response}
                {typing && <span className="animate-pulse">▊</span>}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm italic" style={{ color: C.muted }}>
              ← Click a prompt to see<br />the AI analyze the scene
            </div>
          )}
        </div>
      </div>

      <div className="p-3 rounded-xl text-center" style={{ backgroundColor: C.rust + '08', border: `1px dashed ${C.rust}30` }}>
        <p className="text-[11px] italic" style={{ color: C.muted }}>
          🔮 <strong>The frontier.</strong> Not yet production-ready, but the pieces are converging — foundation models providing spatial understanding + LLMs providing reasoning and natural language interaction.
        </p>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   EVOLUTION OF INTELLIGENCE — Full Section with Animated Demos
   ═══════════════════════════════════════════════════════════════════════════ */
function EvolutionSection() {
  const [activeLevel, setActiveLevel] = useState(0)

  const levels = [
    {
      level: 1, era: '1970s–1990s', label: 'Spectral Thresholds', icon: '📐', color: C.clay,
      desc: 'The first approach: define explicit rules based on spectral properties. If NDVI > 0.3, it\'s vegetation. Simple, interpretable, and limited to patterns you can manually express.',
      useCase: 'Vegetation mapping with NDVI thresholds — still used today as a baseline',
      accuracy: '~65-75%', compute: 'Milliseconds (CPU)', data: 'None (rule-based)', improvement: 'First automated analysis of satellite imagery',
    },
    {
      level: 2, era: '2000s', label: 'Classical ML', icon: '🌲', color: C.sage,
      desc: 'Feed hand-crafted features (NDVI, texture, slope) into Random Forest or SVM. Each pixel classified independently. Multiple trees vote — majority wins.',
      useCase: 'Land cover classification using Random Forest with spectral + terrain features',
      accuracy: '~75-85%', compute: 'Seconds (CPU)', data: '100-1K labels', improvement: 'Automatic feature weighting, handles noisy data, fast training',
    },
    {
      level: 3, era: '2015+', label: 'Deep Learning', icon: '🧠', color: C.deep,
      desc: 'CNNs and U-Nets process entire image patches, learning spatial patterns automatically. No more hand-crafted features — the network discovers what matters.',
      useCase: 'Semantic segmentation — every pixel gets a class label preserving spatial boundaries',
      accuracy: '~85-93%', compute: 'Hours (GPU)', data: '1K-10K labels', improvement: 'Spatial context, automatic feature learning, transfer learning',
    },
    {
      level: 4, era: '2023+', label: 'Foundation Models', icon: '🏛️', color: C.terra,
      desc: 'Pre-trained on millions of unlabeled satellite images via self-supervision. Fine-tune for any task with just 50 examples. One model, many applications.',
      useCase: 'Fine-tune for crop mapping, flood detection, urban growth — all from the same base model',
      accuracy: '~88-95%', compute: 'Minutes (fine-tune)', data: '30-100 labels', improvement: 'Few-shot learning, cross-task transfer, sensor-agnostic',
    },
    {
      level: 5, era: 'Emerging', label: 'LLMs + Vision', icon: '✨', color: C.rust,
      desc: 'The frontier: multimodal AI that sees satellite imagery and reasons about it in natural language. Ask questions, get analysis. Not yet production-ready, but transformative.',
      useCase: '"Describe what changed in this area" → full written analysis with confidence levels',
      accuracy: 'TBD (emerging)', compute: 'Seconds (API)', data: 'Zero-shot possible', improvement: 'Natural language interface, reasoning, accessible to non-experts',
    },
  ]

  const al = levels[activeLevel]!

  return (
    <section id="evolution" className="py-24 scroll-mt-14" style={{ backgroundColor: C.cream }}>
      <ChapterLabel n={3} label="Evolution of Intelligence" />
      <Subtitle>From hand-drawn thresholds to AI that can describe what it sees</Subtitle>

      <Wide>
        {/* Timeline navigation */}
        <Reveal>
          <div className="relative mb-10">
            {/* Progress bar */}
            <div className="hidden sm:block absolute top-[28px] left-[5%] right-[5%] h-[3px] rounded-full" style={{ backgroundColor: C.sand }}>
              <div className="h-full rounded-full transition-all duration-700 ease-out" style={{
                width: `${(activeLevel / 4) * 100}%`,
                background: `linear-gradient(90deg, ${C.clay}, ${C.sage}, ${C.deep}, ${C.terra}, ${C.rust})`,
              }} />
            </div>

            {/* Nodes */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-between gap-3 sm:gap-0">
              {levels.map((l, i) => (
                <button key={i} onClick={() => setActiveLevel(i)}
                  className="flex sm:flex-col items-center gap-3 sm:gap-2 group transition-all duration-500 sm:w-[18%] text-left sm:text-center"
                  style={{ opacity: activeLevel === i ? 1 : 0.45 }}>
                  <div className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all duration-500 shrink-0"
                    style={{
                      backgroundColor: activeLevel === i ? l.color : C.sand,
                      boxShadow: activeLevel === i ? `0 4px 24px ${l.color}50` : 'none',
                      transform: activeLevel === i ? 'scale(1.2)' : 'scale(1)',
                    }}>
                    {l.icon}
                  </div>
                  <div>
                    <span className="text-[10px] tracking-wider uppercase block font-bold" style={{ color: l.color, fontFamily: "'Space Grotesk', sans-serif" }}>{l.era}</span>
                    <span className="text-xs font-bold block" style={{ fontFamily: "'Space Grotesk', sans-serif", color: activeLevel === i ? C.ink : C.muted }}>{l.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Main content card */}
        <div className="rounded-2xl overflow-hidden shadow-xl transition-all duration-500" style={{ backgroundColor: '#fff', border: `2px solid ${al.color}20` }}>
          {/* Header */}
          <div className="p-1.5" style={{ background: `linear-gradient(135deg, ${al.color}, ${al.color}cc)` }}>
            <div className="flex items-center justify-between px-5 py-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{al.icon}</span>
                <div>
                  <span className="text-white text-lg font-bold block" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Level {al.level}: {al.label}
                  </span>
                  <span className="text-white/70 text-xs">{al.era}</span>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                {activeLevel > 0 && (
                  <button onClick={() => setActiveLevel(activeLevel - 1)} className="text-white/60 hover:text-white text-xs transition-all">← Previous</button>
                )}
                {activeLevel < 4 && (
                  <button onClick={() => setActiveLevel(activeLevel + 1)} className="text-white/80 hover:text-white text-xs font-bold transition-all">Next →</button>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="px-6 pt-5 pb-3">
            <p className="text-[15px] leading-relaxed" style={{ color: C.ink }}>{al.desc}</p>
          </div>

          {/* Interactive Demo */}
          <div className="px-6 py-4">
            <div className="rounded-xl p-5 transition-all duration-500" style={{ backgroundColor: al.color + '06', border: `1px solid ${al.color}15` }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: al.color }} />
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: al.color, fontFamily: "'Space Grotesk', sans-serif" }}>
                  Interactive Demo
                </span>
              </div>

              {activeLevel === 0 && <ThresholdDemo />}
              {activeLevel === 1 && <RandomForestDemo />}
              {activeLevel === 2 && <CNNDemo />}
              {activeLevel === 3 && <FoundationModelDemo />}
              {activeLevel === 4 && <LLMVisionDemo />}
            </div>
          </div>

          {/* Stats footer */}
          <div className="px-6 pb-5">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="p-3 rounded-xl text-center" style={{ backgroundColor: C.sand + '40' }}>
                <span className="text-[9px] uppercase tracking-wider block mb-1 font-bold" style={{ color: C.muted }}>Accuracy</span>
                <span className="text-sm font-bold" style={{ color: al.color, fontFamily: "'Space Grotesk', sans-serif" }}>{al.accuracy}</span>
              </div>
              <div className="p-3 rounded-xl text-center" style={{ backgroundColor: C.sand + '40' }}>
                <span className="text-[9px] uppercase tracking-wider block mb-1 font-bold" style={{ color: C.muted }}>Compute</span>
                <span className="text-sm font-bold" style={{ color: al.color, fontFamily: "'Space Grotesk', sans-serif" }}>{al.compute}</span>
              </div>
              <div className="p-3 rounded-xl text-center" style={{ backgroundColor: C.sand + '40' }}>
                <span className="text-[9px] uppercase tracking-wider block mb-1 font-bold" style={{ color: C.muted }}>Data Needed</span>
                <span className="text-sm font-bold" style={{ color: al.color, fontFamily: "'Space Grotesk', sans-serif" }}>{al.data}</span>
              </div>
              <div className="p-3 rounded-xl text-center sm:col-span-2" style={{ backgroundColor: al.color + '08' }}>
                <span className="text-[9px] uppercase tracking-wider block mb-1 font-bold" style={{ color: al.color }}>Key Improvement</span>
                <span className="text-[11px]" style={{ color: C.ink }}>{al.improvement}</span>
              </div>
            </div>

            {/* Use case */}
            <div className="mt-3 p-3 rounded-xl flex items-start gap-2" style={{ backgroundColor: C.sand + '30', borderLeft: `3px solid ${al.color}` }}>
              <span className="text-sm">📋</span>
              <div>
                <span className="text-[9px] uppercase tracking-wider font-bold" style={{ color: al.color }}>Example Use Case</span>
                <p className="text-xs mt-0.5" style={{ color: C.muted }}>{al.useCase}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sophistication bar */}
        <Reveal>
          <div className="mt-8 p-5 rounded-2xl" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
            <div className="flex items-center gap-1">
              {levels.map((l, i) => (
                <div key={i} className="flex-1 transition-all duration-500 cursor-pointer" onClick={() => setActiveLevel(i)}>
                  <div className="h-10 rounded-lg transition-all duration-500 flex items-center justify-center gap-1 hover:scale-105"
                    style={{
                      backgroundColor: i <= activeLevel ? l.color : C.sand,
                      opacity: i <= activeLevel ? (i === activeLevel ? 1 : 0.7) : 0.25,
                      boxShadow: i === activeLevel ? `0 2px 12px ${l.color}40` : 'none',
                    }}>
                    <span className="text-sm">{l.icon}</span>
                    <span className="text-[8px] font-bold text-white hidden lg:block">{l.label}</span>
                  </div>
                  <div className="text-[8px] text-center mt-1 font-bold" style={{ color: i === activeLevel ? l.color : C.muted }}>{l.era}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px]" style={{ color: C.clay }}>
              <span>Manual rules</span>
              <span>Autonomous understanding →</span>
            </div>
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 4 — STICKY CNN
   ═══════════════════════════════════════════════════════════════════════════ */

function StickyCNNSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>)

  const kernelPos = Math.floor(progress * 35)
  const kRow = Math.floor(kernelPos / 6)
  const kCol = kernelPos % 6

  const inputGrid = useMemo(() => [
    [40,42,45,120,125,130,50,48],[38,44,48,118,128,135,52,46],[42,46,50,115,122,128,48,44],
    [100,105,110,200,210,205,108,102],[98,102,108,195,205,200,105,100],[45,48,52,115,120,125,50,46],
    [40,44,48,110,118,122,48,42],[38,40,45,108,115,120,45,40],
  ], [])

  const kernel = [[-1,-1,-1],[0,0,0],[1,1,1]]

  const outputs = useMemo(() => {
    const o: number[][] = []
    for (let r = 0; r <= 5; r++) { const row: number[] = []; for (let c = 0; c <= 5; c++) {
      let s = 0; for (let kr = 0; kr < 3; kr++) for (let kc = 0; kc < 3; kc++) s += inputGrid[r+kr]![c+kc]!*kernel[kr]![kc]!; row.push(s)
    }; o.push(row) }; return o
  }, [inputGrid])
  const maxAbs = Math.max(...outputs.flat().map(Math.abs), 1)

  const phase = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2

  return (
    <section id="cnns" ref={containerRef} className="relative scroll-mt-14" style={{ height: '350vh', backgroundColor: C.cream }}>
      <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden">
        <div className="h-full flex items-center">
          <Wide>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>Chapter 04</span>
                  <div className="flex-1 h-px" style={{ backgroundColor: C.clay }} />
                </div>
                <h2 className="text-3xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>How CNNs Work</h2>

                <div className="rounded-2xl p-4 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
                  <div className="text-[11px] font-semibold tracking-wider uppercase mb-3" style={{ color: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {phase === 0 ? 'The Convolution Operation' : phase === 1 ? 'Kernel Sliding Across Image…' : 'Output Feature Map'}
                  </div>

                  <div className="flex items-start gap-4 justify-center">
                    <div className="relative">
                      <div className="grid grid-cols-8 gap-[1px]">
                        {inputGrid.flat().map((v, i) => {
                          const r = Math.floor(i / 8), c = i % 8
                          const inKernel = phase >= 1 && r >= kRow && r < kRow + 3 && c >= kCol && c < kCol + 3
                          return (
                            <div key={i} className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[7px] rounded-sm transition-all duration-200"
                              style={{
                                backgroundColor: `rgb(${v},${Math.round(v*0.85)},${Math.round(v*0.65)})`,
                                color: v > 128 ? C.ink : '#fff', fontFamily: "'JetBrains Mono', monospace",
                                outline: inKernel ? `2px solid ${C.terra}` : 'none',
                                transform: inKernel ? 'scale(1.1)' : 'scale(1)',
                                zIndex: inKernel ? 10 : 1,
                              }}>{v}</div>
                          )
                        })}
                      </div>
                      <div className="text-[10px] text-center mt-1" style={{ color: C.muted }}>Input 8×8</div>
                    </div>

                    <div className="flex flex-col items-center justify-center self-center">
                      <span className="text-xl" style={{ color: C.terra }}>→</span>
                    </div>

                    <div>
                      <div className="grid grid-cols-6 gap-[1px]">
                        {outputs.flat().map((v, i) => {
                          const r = Math.floor(i / 6), c = i % 6
                          const filled = phase >= 1 && (r < kRow || (r === kRow && c <= kCol))
                          const current = phase >= 1 && r === kRow && c === kCol
                          const n = v / maxAbs
                          return (
                            <div key={i} className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[6px] rounded-sm transition-all duration-300"
                              style={{
                                backgroundColor: filled || phase === 2 ? (n > 0 ? `rgba(98,182,203,${Math.abs(n)})` : `rgba(194,112,78,${Math.abs(n)})`) : C.sand + '60',
                                fontFamily: "'JetBrains Mono', monospace",
                                color: (filled || phase === 2) && Math.abs(n) > 0.4 ? '#fff' : C.muted,
                                outline: current ? `2px solid ${C.terra}` : 'none',
                                transform: current ? 'scale(1.15)' : 'scale(1)',
                              }}>{filled || phase === 2 ? Math.round(v) : ''}</div>
                          )
                        })}
                      </div>
                      <div className="text-[10px] text-center mt-1" style={{ color: C.muted }}>Output 6×6</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Narrative — FIXED visibility */}
              <div className="relative min-h-[200px]">
                {[
                  {
                    content: (
                      <div className="p-4 rounded-xl text-sm" style={{ backgroundColor: C.deep + '08', borderLeft: `3px solid ${C.deep}` }}>
                        <strong>🗺️ GIS Analogy:</strong> If you've used <em>Focal Statistics</em> — sliding a window across a raster — you've done a convolution. In a CNN, the model <em>learns</em> optimal kernel weights.
                      </div>
                    ),
                  },
                  {
                    content: (
                      <>
                        <h4 className="font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Watch the Kernel Slide</h4>
                        <p className="text-sm" style={{ color: C.muted }}>
                          A 3×3 edge-detection kernel slides across the input. At each position it multiplies overlapping values, sums them, and writes the result to the output. Scroll to watch it scan.
                        </p>
                      </>
                    ),
                  },
                  {
                    content: (
                      <>
                        <h4 className="font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>The Feature Map</h4>
                        <p className="text-sm" style={{ color: C.muted }}>
                          The output highlights edges and transitions. <span style={{ color: C.sky }}>Blue</span> = strong positive edge. <span style={{ color: C.terra }}>Orange</span> = strong negative. In a CNN, this happens with <em>hundreds</em> of learned kernels simultaneously — each detecting different features.
                        </p>
                      </>
                    ),
                  },
                ].map((item, i) => (
                  <div key={i} className="transition-all duration-700 ease-in-out"
                    style={{
                      opacity: phase === i ? 1 : 0,
                      visibility: phase === i ? 'visible' : 'hidden',
                      position: phase === i ? 'relative' : 'absolute',
                      top: 0, left: 0, right: 0,
                      transform: phase === i ? 'translateY(0)' : (i < phase ? 'translateY(-20px)' : 'translateY(20px)'),
                      pointerEvents: phase === i ? 'auto' : 'none',
                    }}>
                    {item.content}
                  </div>
                ))}
              </div>
            </div>
          </Wide>
        </div>

        <SectionProgressBar progress={progress} color={C.sky} label="scroll" />
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 5 — STICKY U-NET
   ═══════════════════════════════════════════════════════════════════════════ */

function StickyUNetSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>)
  const step = Math.floor(progress * 10)

  const blocks = [
    { l: 'Input', d: '256²×4', w: 100, c: C.sky },
    { l: 'Enc1', d: '256²×64', w: 90, c: C.deep },
    { l: 'Enc2', d: '128²×128', w: 75, c: C.deep },
    { l: 'Enc3', d: '64²×256', w: 60, c: C.deep },
    { l: 'Enc4', d: '32²×512', w: 45, c: C.deep },
    { l: 'Bottleneck', d: '16²×1024', w: 30, c: C.rust },
    { l: 'Dec4', d: '32²×512', w: 45, c: C.terra },
    { l: 'Dec3', d: '64²×256', w: 60, c: C.terra },
    { l: 'Dec2', d: '128²×128', w: 75, c: C.terra },
    { l: 'Dec1', d: '256²×64', w: 90, c: C.terra },
    { l: 'Output', d: '256²×N', w: 100, c: C.sage },
  ]

  const descs = [
    'Raw multi-band imagery enters the network.',
    '64 filters detect edges and basic textures at full resolution.',
    'MaxPool halves resolution. 128 filters combine edges into shapes.',
    '256 filters detect complex patterns — buildings, crop rows, dam structures.',
    '512 filters capture high-level abstractions. Knows "what" but losing "where."',
    'Maximum compression. The bottleneck — most abstract representation.',
    'UpConv + skip from Enc4. Starts recovering spatial detail.',
    'Refining boundaries with skip from Enc3.',
    'Fine-grained recovery. Skip from Enc2 restores detail.',
    'Full resolution restored. Enc1 skip provides edge precision.',
    'Segmentation map: one class per pixel — land cover, dam extent, crop type.',
  ]

  return (
    <section id="unet" ref={containerRef} className="relative scroll-mt-14" style={{ height: '400vh', backgroundColor: C.warm }}>
      <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden">
        <div className="h-full flex items-center">
          <Wide>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-3">
                <div className="mb-4">
                  <span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>Chapter 05</span>
                  <h2 className="text-3xl mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>U-Net Deep Dive</h2>
                </div>

                <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
                  <svg viewBox="0 0 500 280" className="w-full" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {blocks.map((b, i) => {
                      const isEnc = i <= 4, isDec = i >= 6
                      let x: number, y: number
                      if (isEnc) { x = 30 + i * 45; y = 30 + i * 42 }
                      else if (i === 5) { x = 250; y = 240 }
                      else { x = 250 + (i - 5) * 45; y = 240 - (i - 5) * 42 }
                      const w = b.w * 0.35
                      const h = 28
                      const active = step >= i
                      const current = step === i

                      return (
                        <g key={i}>
                          {isDec && i <= 10 && (
                            <line x1={30 + (10 - i) * 45 + w} y1={30 + (10 - i) * 42 + h / 2}
                              x2={x} y2={y + h / 2}
                              stroke={C.sky} strokeWidth={current ? 2 : 1} strokeDasharray="4 3"
                              opacity={active ? 0.5 : 0.1} className="transition-all duration-500" />
                          )}
                          <rect x={x} y={y} width={w + 20} height={h} rx={6}
                            fill={active ? b.c : C.sand}
                            opacity={active ? (current ? 1 : 0.7) : 0.2}
                            stroke={current ? C.terra : 'none'} strokeWidth={current ? 2.5 : 0}
                            className="transition-all duration-500" />
                          <text x={x + (w + 20) / 2} y={y + h / 2 + 1} textAnchor="middle" dominantBaseline="middle"
                            fill={active ? '#fff' : C.muted} fontSize={9} fontWeight={600}
                            className="transition-all duration-500">
                            {b.l}
                          </text>
                          <text x={x + (w + 20) / 2} y={y + h + 12} textAnchor="middle" fill={C.muted} fontSize={7}>
                            {b.d}
                          </text>
                        </g>
                      )
                    })}
                    <text x={100} y={18} fill={C.deep} fontSize={9} fontWeight={600}>ENCODER ↓</text>
                    <text x={380} y={18} fill={C.terra} fontSize={9} fontWeight={600}>DECODER ↑</text>
                    <text x={250} y={275} textAnchor="middle" fill={C.muted} fontSize={8}>━━━ skip connections ━━━</text>
                  </svg>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="p-5 rounded-2xl transition-all duration-500" style={{ backgroundColor: C.sand + '60' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full transition-all duration-500" style={{ backgroundColor: blocks[Math.min(step, 10)]!.c }} />
                    <span className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {blocks[Math.min(step, 10)]!.l}
                    </span>
                    <span className="text-xs" style={{ color: C.muted }}>{blocks[Math.min(step, 10)]!.d}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: C.ink }}>
                    {descs[Math.min(step, 10)]}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  {['Pixel-level output for mapping', 'Works with hundreds of samples', 'Skip connections preserve boundaries', 'Easy to adapt for any band count'].map((t, i) => (
                    <div key={t} className="flex items-center gap-2 text-sm transition-all duration-500"
                      style={{ opacity: step > 5 ? 1 : 0.3, transitionDelay: `${i * 100}ms` }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: C.sage }} />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Wide>
        </div>

        <SectionProgressBar progress={progress} color={C.terra} label="scroll" />
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 6 — BEYOND CNNs
   ═══════════════════════════════════════════════════════════════════════════ */

function BeyondSection() {
  const [tab, setTab] = useState<'rf'|'vit'|'yolo'>('rf')
  const rfData = [
    { f: 'MNDWI', v: 0.28 }, { f: 'NDWI', v: 0.22 }, { f: 'Texture', v: 0.18 },
    { f: 'Dist. Stream', v: 0.12 }, { f: 'NDVI', v: 0.09 }, { f: 'Slope', v: 0.06 },
  ]

  return (
    <section id="beyond" className="py-24 scroll-mt-14" style={{ backgroundColor: C.cream }}>
      <ChapterLabel n={6} label="Beyond CNNs" />
      <Subtitle>Random Forest, Vision Transformers, YOLO — and when to use each</Subtitle>

      <Wide>
        <Reveal>
          <div className="flex gap-2 justify-center mb-8">
            {[{ id: 'rf' as const, l: '🌲 Random Forest', c: C.sage }, { id: 'vit' as const, l: '🔮 Transformers', c: C.deep }, { id: 'yolo' as const, l: '⚡ YOLO', c: C.terra }].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className="px-5 py-2.5 rounded-full text-sm transition-all hover:scale-105"
                style={{ backgroundColor: tab === t.id ? t.c : C.sand, color: tab === t.id ? '#fff' : C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
                {t.l}
              </button>
            ))}
          </div>
        </Reveal>

        {tab === 'rf' && (
          <Reveal>
            <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
              <h3 className="text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Feature Importance</h3>
              <div className="space-y-3">
                {rfData.map((d, i) => (
                  <div key={d.f} className="flex items-center gap-3">
                    <span className="text-xs w-20 text-right" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.muted }}>{d.f}</span>
                    <div className="flex-1 h-6 rounded-full overflow-hidden" style={{ backgroundColor: C.sand }}>
                      <div className="h-full rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
                        style={{ width: `${d.v * 100 * 3}%`, backgroundColor: i < 2 ? C.deep : i < 4 ? C.sky : C.clay }}>
                        <span className="text-[10px] font-bold text-white">{(d.v * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs mt-4" style={{ color: C.muted }}>Water indices dominate — makes sense for detecting water-related features. Training takes seconds.</p>
            </div>
          </Reveal>
        )}

        {tab === 'vit' && (
          <Reveal>
            <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
              <h3 className="text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Attention Across Patches</h3>
              <div className="grid grid-cols-4 gap-2 max-w-[240px] mx-auto my-6">
                {Array.from({ length: 16 }).map((_, i) => {
                  const key = i === 5 || i === 6, pond = i === 1 || i === 2
                  return (
                    <div key={i} className="aspect-square rounded-lg flex items-center justify-center text-xs transition-all"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        backgroundColor: key ? C.terra : pond ? C.deep : C.sand,
                        color: key || pond ? '#fff' : C.muted,
                        boxShadow: key || pond ? `0 0 12px ${key ? C.terra : C.deep}40` : 'none',
                      }}>P{i+1}</div>
                  )
                })}
              </div>
              <p className="text-sm text-center" style={{ color: C.muted }}>
                Transformers see <em>relationships</em>: P6 attends to P2 — understanding spatial context that CNNs miss.
              </p>
            </div>
          </Reveal>
        )}

        {tab === 'yolo' && (
          <Reveal>
            <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
              <h3 className="text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Real-Time Object Detection</h3>
              <div className="grid grid-cols-6 gap-px max-w-[300px] mx-auto my-6 rounded-lg overflow-hidden">
                {Array.from({ length: 36 }).map((_, i) => {
                  const det = i === 14 || i === 15 || i === 20
                  return (
                    <div key={i} className="aspect-square relative transition-all" style={{ backgroundColor: det ? C.terra + '15' : C.sand + '60' }}>
                      {det && <div className="absolute inset-1 border-2 rounded flex items-center justify-center" style={{ borderColor: C.terra }}>
                        <span className="text-[8px] font-bold" style={{ color: C.terra }}>🎯</span>
                      </div>}
                    </div>
                  )
                })}
              </div>
              <p className="text-sm text-center" style={{ color: C.muted }}>YOLO processes hundreds of tiles in seconds — bounding boxes with confidence scores.</p>
            </div>
          </Reveal>
        )}
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 7 — FOUNDATION MODELS
   ═══════════════════════════════════════════════════════════════════════════ */

function FoundationSection() {
  const tlData = useMemo(() => Array.from({ length: 50 }, (_, i) => ({
    e: i,
    scratch: Math.max(0.15, 0.95 - 0.85*(1-Math.exp(-i*0.03)) + Math.random()*0.04),
    transfer: Math.max(0.05, 0.55 - 0.52*(1-Math.exp(-i*0.15)) + Math.random()*0.03),
  })), [])

  return (
    <section id="foundation" className="py-24 scroll-mt-14" style={{ backgroundColor: C.warm }}>
      <ChapterLabel n={7} label="Foundation Models" />
      <Subtitle>Maximum results with minimal labeled data — the cutting edge</Subtitle>

      <Wide>
        <Reveal>
          <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <h3 className="text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Transfer Learning Effect</h3>
            <p className="text-sm mb-4" style={{ color: C.muted }}>Same 500 images. Green converges faster and achieves lower loss.</p>
            <div className="h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tlData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.clay + '30'} />
                  <XAxis dataKey="e" tick={{ fontSize: 11, fill: C.muted }} label={{ value: 'Epoch', position: 'bottom', fill: C.muted, fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11, fill: C.muted }} />
                  <Tooltip contentStyle={{ backgroundColor: C.cream, border: `1px solid ${C.clay}`, borderRadius: 10 }} />
                  <Legend wrapperStyle={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12 }} />
                  <Line type="monotone" dataKey="scratch" stroke={C.rust} strokeWidth={2.5} dot={false} name="From Scratch" />
                  <Line type="monotone" dataKey="transfer" stroke={C.sage} strokeWidth={2.5} dot={false} name="Transfer Learning" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 space-y-4">
          {[
            { name: 'Prithvi', org: 'NASA / IBM', icon: '🛰️', desc: 'Built on HLS data. 6 bands. Temporal awareness. Fine-tune with ~50 examples.', c: C.deep },
            { name: 'Clay', org: 'Clay Foundation', icon: '🏺', desc: 'Open-source. Multi-sensor. Similarity search — "find locations that look like X."', c: C.sage },
            { name: 'SAM', org: 'Meta', icon: '✂️', desc: 'Universal segmentation. Not RS-specific, but incredible for semi-automatic labeling.', c: C.terra },
          ].map((m, i) => (
            <Reveal key={m.name} delay={i * 100}>
              <div className="flex items-start gap-5 p-5 rounded-2xl transition-all hover:shadow-md"
                style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30`, borderLeft: `4px solid ${m.c}` }}>
                <span className="text-3xl shrink-0 mt-1">{m.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{m.name}</span>
                    <span className="text-xs" style={{ color: C.muted }}>{m.org}</span>
                  </div>
                  <p className="text-sm mt-1" style={{ color: C.muted }}>{m.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 text-center">
            <a href="https://qtyree1328.github.io/foundational-models/" target="_blank" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
              🔬 Explore the LEOM Explorer →
            </a>
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 8 — HOW IT'S ACTUALLY DONE (NEW)
   ═══════════════════════════════════════════════════════════════════════════ */

function HowItsDoneSection() {
  const [activePlatform, setActivePlatform] = useState(0)

  const platforms = [
    {
      name: 'Google Earth Engine', icon: '🌍', color: C.sage,
      cost: 'Free', power: 5, ease: 4,
      desc: 'Cloud-based geospatial analysis at planetary scale. Petabytes of imagery, no downloads needed. JavaScript or Python API.',
      env: 'GEE Code Editor (browser)',
      gpu: 'N/A (distributed compute)',
      best: 'Large-area analysis, time-series, index calculations',
    },
    {
      name: 'Google Colab', icon: '📓', color: C.sky,
      cost: 'Free / $10/mo Pro', power: 3, ease: 5,
      desc: 'Free Jupyter notebooks with GPU access. T4 GPU on free tier, A100 on Pro+. The easiest way to start training models.',
      env: 'Jupyter Notebook (browser)',
      gpu: 'T4 (free) / A100 (Pro+)',
      best: 'Prototyping, small-medium training, learning',
    },
    {
      name: 'AWS SageMaker', icon: '☁️', color: C.deep,
      cost: '$1-5/hr GPU', power: 5, ease: 2,
      desc: 'Enterprise-grade ML platform. Spot instances for cost savings. Full control over infrastructure.',
      env: 'JupyterLab / VS Code SSH',
      gpu: 'V100, A100, any instance type',
      best: 'Production training, large datasets, deployment',
    },
    {
      name: 'Planetary Computer', icon: '🪐', color: C.terra,
      cost: 'Free (approved access)', power: 4, ease: 3,
      desc: 'Microsoft\'s geospatial platform. Massive STAC catalog. JupyterHub with Dask for distributed compute.',
      env: 'JupyterHub (browser)',
      gpu: 'Available on request',
      best: 'STAC-based workflows, large-scale analysis',
    },
    {
      name: 'Local Workstation', icon: '🖥️', color: C.rust,
      cost: '$1-3K GPU (one-time)', power: 4, ease: 3,
      desc: 'Your own machine with an NVIDIA GPU. No recurring costs, full control, works offline.',
      env: 'VS Code / PyCharm / Jupyter',
      gpu: 'RTX 3090/4090, depends on budget',
      best: 'Frequent training, data privacy, offline work',
    },
  ]

  const workflow = [
    { step: 'Download Tiles', icon: '📡', desc: 'Sentinel-2, Landsat, NAIP from STAC/GEE', time: '1-2 hours' },
    { step: 'Preprocess', icon: '🔧', desc: 'Cloud mask, normalize, chip to 256×256', time: '30 min' },
    { step: 'Train on GPU', icon: '🏋️', desc: 'U-Net/ResNet, transfer learning', time: '2-8 hrs (Colab) / 15 min (A100)' },
    { step: 'Predict', icon: '🔮', desc: 'Sliding window inference on new tiles', time: '30 min' },
    { step: 'Export GeoTIFF', icon: '📦', desc: 'Georeferenced predictions', time: '5 min' },
    { step: 'Visualize', icon: '🗺️', desc: 'QGIS, web map, or report', time: '∞ (the fun part)' },
  ]

  const libraries = [
    { name: 'TorchGeo', desc: 'Geospatial datasets + models for PyTorch', cat: 'ML' },
    { name: 'rasterio', desc: 'Read/write geospatial rasters', cat: 'IO' },
    { name: 'GDAL', desc: 'The bedrock — everything depends on it', cat: 'IO' },
    { name: 'PyTorch', desc: 'Deep learning framework of choice', cat: 'ML' },
    { name: 'scikit-learn', desc: 'Classical ML (RF, SVM, clustering)', cat: 'ML' },
    { name: 'geopandas', desc: 'Vector data analysis', cat: 'GIS' },
    { name: 'xarray', desc: 'N-dimensional arrays (raster stacks)', cat: 'IO' },
    { name: 'stackstac', desc: 'STAC → xarray, cloud-optimized', cat: 'IO' },
  ]

  return (
    <section id="howdone" className="py-24 scroll-mt-14" style={{ backgroundColor: C.cream }}>
      <ChapterLabel n={8} label="How It's Actually Done" />
      <Subtitle>The platforms, compute, and tools behind every ML for RS paper</Subtitle>

      <Wide>
        {/* Platform comparison */}
        <Reveal>
          <div className="rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <div className="px-6 pt-6">
              <h3 className="text-xl mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Where People Train Models</h3>
              <p className="text-sm mb-4" style={{ color: C.muted }}>Click to compare platforms</p>
            </div>

            {/* Platform tabs */}
            <div className="px-6 flex flex-wrap gap-2 mb-4">
              {platforms.map((p, i) => (
                <button key={p.name} onClick={() => setActivePlatform(i)}
                  className="px-3 py-2 rounded-lg text-xs transition-all hover:scale-105 flex items-center gap-1.5"
                  style={{
                    backgroundColor: activePlatform === i ? p.color : C.sand + '60',
                    color: activePlatform === i ? '#fff' : C.muted,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: activePlatform === i ? 600 : 400,
                  }}>
                  <span>{p.icon}</span> {p.name}
                </button>
              ))}
            </div>

            {/* Active platform detail */}
            <div className="px-6 pb-6">
              <div className="p-5 rounded-xl transition-all duration-300" style={{ backgroundColor: platforms[activePlatform]!.color + '08', borderLeft: `4px solid ${platforms[activePlatform]!.color}` }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {platforms[activePlatform]!.icon} {platforms[activePlatform]!.name}
                    </h4>
                    <p className="text-sm mt-1" style={{ color: C.muted }}>{platforms[activePlatform]!.desc}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold shrink-0"
                    style={{ backgroundColor: platforms[activePlatform]!.color + '15', color: platforms[activePlatform]!.color }}>
                    {platforms[activePlatform]!.cost}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#fff' }}>
                    <span className="text-[10px] uppercase tracking-wider font-bold block mb-1" style={{ color: C.muted }}>Environment</span>
                    <span className="text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{platforms[activePlatform]!.env}</span>
                  </div>
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#fff' }}>
                    <span className="text-[10px] uppercase tracking-wider font-bold block mb-1" style={{ color: C.muted }}>GPU</span>
                    <span className="text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{platforms[activePlatform]!.gpu}</span>
                  </div>
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#fff' }}>
                    <span className="text-[10px] uppercase tracking-wider font-bold block mb-1" style={{ color: C.muted }}>Best For</span>
                    <span className="text-xs">{platforms[activePlatform]!.best}</span>
                  </div>
                </div>

                {/* Power / Ease ratings */}
                <div className="mt-4 flex gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider" style={{ color: C.muted }}>Power</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(n => (
                        <div key={n} className="w-4 h-2 rounded-sm transition-all" style={{ backgroundColor: n <= platforms[activePlatform]!.power ? platforms[activePlatform]!.color : C.sand }} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider" style={{ color: C.muted }}>Ease</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(n => (
                        <div key={n} className="w-4 h-2 rounded-sm transition-all" style={{ backgroundColor: n <= platforms[activePlatform]!.ease ? C.sage : C.sand }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Typical workflow */}
        <Reveal>
          <h3 className="text-2xl mt-16 mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>The Typical Workflow</h3>
          <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <div className="flex flex-col sm:flex-row items-stretch gap-1">
              {workflow.map((w, i) => (
                <div key={w.step} className="flex-1 flex sm:flex-col items-center gap-2 sm:gap-1 p-3 rounded-xl text-center relative"
                  style={{ backgroundColor: C.sand + '30' }}>
                  <span className="text-2xl">{w.icon}</span>
                  <div>
                    <span className="text-xs font-bold block" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{w.step}</span>
                    <span className="text-[10px] block" style={{ color: C.muted }}>{w.desc}</span>
                    <span className="text-[9px] font-mono block mt-1" style={{ color: C.terra }}>{w.time}</span>
                  </div>
                  {i < workflow.length - 1 && (
                    <span className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 text-xs z-10" style={{ color: C.clay }}>→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Compute requirements callout */}
        <Reveal>
          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl text-center" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
              <span className="text-3xl block mb-2">⚡</span>
              <h4 className="font-bold text-sm mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>GPU Time</h4>
              <p className="text-xs" style={{ color: C.muted }}>U-Net on Sentinel-2 tiles:</p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: C.muted }}>Colab (T4)</span>
                  <span className="font-bold" style={{ color: C.terra }}>2-4 hours</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: C.muted }}>A100</span>
                  <span className="font-bold" style={{ color: C.sage }}>15-30 min</span>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-xl text-center" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
              <span className="text-3xl block mb-2">💾</span>
              <h4 className="font-bold text-sm mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Storage</h4>
              <p className="text-xs" style={{ color: C.muted }}>Typical project needs:</p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: C.muted }}>Raw imagery</span>
                  <span className="font-bold">10-50 GB</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: C.muted }}>Chips + labels</span>
                  <span className="font-bold">2-10 GB</span>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-xl text-center" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
              <span className="text-3xl block mb-2">💰</span>
              <h4 className="font-bold text-sm mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Cost</h4>
              <p className="text-xs" style={{ color: C.muted }}>Monthly budget range:</p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: C.muted }}>Student</span>
                  <span className="font-bold" style={{ color: C.sage }}>$0-10/mo</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: C.muted }}>Professional</span>
                  <span className="font-bold" style={{ color: C.terra }}>$50-200/mo</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Python libraries */}
        <Reveal>
          <h3 className="text-2xl mt-16 mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>The Python Stack</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {libraries.map((lib, i) => (
              <Reveal key={lib.name} delay={i * 60}>
                <div className="p-4 rounded-xl transition-all hover:shadow-md" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: lib.cat === 'ML' ? C.terra + '15' : lib.cat === 'IO' ? C.deep + '15' : C.sage + '15',
                        color: lib.cat === 'ML' ? C.terra : lib.cat === 'IO' ? C.deep : C.sage,
                      }}>{lib.cat}</span>
                  </div>
                  <h4 className="font-bold text-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{lib.name}</h4>
                  <p className="text-[11px] mt-1" style={{ color: C.muted }}>{lib.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 9 — PIPELINE
   ═══════════════════════════════════════════════════════════════════════════ */

function PipelineSection() {
  const [stage, setStage] = useState(0)
  const stages = [
    { icon: '📡', name: 'Collect', t: '1–2d', d: 'Imagery + DEM + NHD + NLCD. Multi-source fusion improves results.' },
    { icon: '✂️', name: 'Chip & Label', t: '2–5d', d: '256×256 chips with overlap. Balanced sampling. SAM for labeling.' },
    { icon: '🔧', name: 'Prepare', t: '1–2d', d: 'Normalize. Augment (rotate, flip). SPATIAL splits by region.' },
    { icon: '🏋️', name: 'Train', t: '2–8h', d: 'Transfer learning. Differential LR. Monitor val loss. Early stopping.' },
    { icon: '📊', name: 'Evaluate', t: '1d', d: 'Precision, recall, F1, IoU. Spatial error analysis. Grad-CAM.' },
    { icon: '🚀', name: 'Deploy', t: '1–2d', d: 'Sliding window + overlap averaging. Post-process → vectorize.' },
  ]

  return (
    <section id="pipeline" className="py-24 scroll-mt-14" style={{ backgroundColor: C.warm }}>
      <ChapterLabel n={9} label="The Pipeline" />
      <Subtitle>End-to-end ML workflow for remote sensing</Subtitle>

      <Wide>
        <Reveal>
          <div className="rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <div className="px-6 pt-6 pb-2">
              <div className="flex items-center justify-between relative">
                <div className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2" style={{ backgroundColor: C.sand }} />
                <div className="absolute top-1/2 left-0 h-[2px] -translate-y-1/2 transition-all duration-500" style={{ backgroundColor: C.terra, width: `${(stage / 5) * 100}%` }} />
                {stages.map((s, i) => (
                  <button key={i} onClick={() => setStage(i)} className="relative z-10 flex flex-col items-center gap-1 transition-all hover:scale-110"
                    style={{ opacity: i <= stage ? 1 : 0.4 }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all shadow-sm"
                      style={{ backgroundColor: i <= stage ? (i === stage ? C.terra : C.deep) : C.sand, color: i <= stage ? '#fff' : C.muted }}>
                      {s.icon}
                    </div>
                    <span className="text-[9px] font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: i === stage ? C.terra : C.muted }}>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="px-6 pb-6 pt-4">
              <div className="p-5 rounded-xl transition-all duration-300" style={{ backgroundColor: C.sand + '40' }}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stages[stage]!.icon} {stages[stage]!.name}</h4>
                  <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: C.clay + '30', color: C.muted }}>⏱ {stages[stage]!.t}</span>
                </div>
                <p className="text-sm" style={{ color: C.muted }}>{stages[stage]!.d}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 10 — CASE STUDIES
   ═══════════════════════════════════════════════════════════════════════════ */

function CaseStudySection() {
  const compData = [
    { model: 'Random Forest', f1: 75, color: C.sage },
    { model: 'ResNet', f1: 86, color: C.deep },
    { model: 'U-Net', f1: 89, color: C.sky },
    { model: 'Prithvi', f1: 92, color: C.terra },
    { model: 'YOLOv8', f1: 84, color: C.rust },
  ]

  return (
    <section id="casestudy" className="scroll-mt-14" style={{ backgroundColor: C.warm }}>
      <div className="py-16 text-center" style={{ background: `linear-gradient(135deg, ${C.terra}06, ${C.deep}06)` }}>
        <Reveal><span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>Chapter 10</span></Reveal>
        <Reveal delay={80}><h2 className="text-3xl sm:text-4xl mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>Putting It All Together</h2></Reveal>
        <Reveal delay={150}><p className="mt-2" style={{ color: C.muted }}>Case studies with complete code walkthroughs</p></Reveal>
      </div>

      <Wide className="py-12">
        <Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              { icon: '🦫', t: 'Beaver Dam Detection', d: 'Classification + segmentation + change detection', c: C.terra, active: true },
              { icon: '🏙️', t: 'Urban Land Cover', d: 'Multi-class Sentinel-2 segmentation', c: C.deep },
              { icon: '🌾', t: 'Crop Type Mapping', d: 'Time-series multitemporal classification', c: C.sage },
              { icon: '🔥', t: 'Burn Scar Mapping', d: 'Pre/post-fire change detection', c: C.rust },
            ].map((cs, i) => (
              <Reveal key={cs.t} delay={i * 80}>
                <div className="p-5 rounded-xl transition-all hover:shadow-md" style={{
                  backgroundColor: '#fff', border: `1px solid ${cs.active ? cs.c : C.clay + '30'}`,
                  borderTop: `3px solid ${cs.c}`, opacity: cs.active ? 1 : 0.65,
                }}>
                  <span className="text-3xl">{cs.icon}</span>
                  <h4 className="font-bold text-sm mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{cs.t}</h4>
                  <p className="text-[11px] mt-1" style={{ color: C.muted }}>{cs.d}</p>
                  {cs.active && <span className="text-[10px] font-bold block mt-2" style={{ color: C.terra }}>▼ Detailed below</span>}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Prose>
          <Reveal>
            <h3 className="text-2xl mb-2" style={{ fontFamily: "'Playfair Display', serif", color: C.terra }}>🦫 Beaver Dam Detection Walkthrough</h3>
            <p className="text-sm mb-8" style={{ color: C.muted }}>Every step applies to any RS classification task. Swap "beaver dam" for "building" or "crop field" — same code.</p>
          </Reveal>

          <CodeBlock title="01_extract_chips.py" code={`import rasterio
from rasterio.windows import Window
import numpy as np, geopandas as gpd

def extract_chip(raster_path, cx, cy, size=256):
    with rasterio.open(raster_path) as src:
        row, col = src.index(cx, cy)
        h = size // 2
        chip = src.read(window=Window(col-h, row-h, size, size))
        if chip.shape[1] != size or chip.shape[2] != size: return None
        return np.transpose(chip, (1, 2, 0))

labels = gpd.read_file("labeled.gpkg")
chips = [extract_chip("imagery.tif", r.geometry.x, r.geometry.y)
         for _, r in labels.iterrows()]`} />

          <CodeBlock title="02_model.py" code={`import torchvision.models as models, torch.nn as nn

class RSClassifier(nn.Module):
    def __init__(self, bands=4, classes=2):
        super().__init__()
        self.net = models.resnet18(weights='IMAGENET1K_V1')
        if bands != 3:
            old = self.net.conv1
            self.net.conv1 = nn.Conv2d(bands, 64, 7, 2, 3, bias=False)
            with torch.no_grad():
                self.net.conv1.weight[:,:3] = old.weight
                for i in range(3, bands):
                    self.net.conv1.weight[:,i] = old.weight.mean(1)
        for n,p in self.net.named_parameters():
            if 'layer4' not in n and 'fc' not in n: p.requires_grad = False
        nf = self.net.fc.in_features
        self.net.fc = nn.Sequential(
            nn.Dropout(0.3), nn.Linear(nf, 256), nn.ReLU(),
            nn.Dropout(0.2), nn.Linear(256, classes))`} />
        </Prose>

        <Reveal>
          <div className="rounded-2xl p-6 shadow-lg mt-10" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <h3 className="text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Model Comparison</h3>
            <div className="space-y-3 mb-6">
              {compData.map((d, i) => (
                <Reveal key={d.model} delay={i * 60}>
                  <div className="flex items-center gap-4">
                    <span className="text-xs w-28 text-right font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{d.model}</span>
                    <div className="flex-1 h-8 rounded-full overflow-hidden" style={{ backgroundColor: C.sand }}>
                      <div className="h-full rounded-full flex items-center justify-end pr-3 transition-all duration-1000"
                        style={{ width: `${d.f1}%`, backgroundColor: d.color }}>
                        <span className="text-xs font-bold text-white">{d.f1}%</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-[11px]" style={{ color: C.clay }}>⚠️ Simulated results. Performance depends on imagery/label quality.</p>
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 11 — EVALUATION
   ═══════════════════════════════════════════════════════════════════════════ */

function EvaluationSection() {
  const [threshold, setThreshold] = useState(0.5)
  const preds = useMemo(() => {
    const p: { t: number; prob: number }[] = []
    for (let i = 0; i < 50; i++) p.push({ t: 1, prob: 0.3 + Math.random() * 0.65 })
    for (let i = 0; i < 50; i++) p.push({ t: 0, prob: Math.random() * 0.6 })
    return p
  }, [])

  const { tp, fp, fn, tn } = useMemo(() => {
    let tp=0,fp=0,fn=0,tn=0
    preds.forEach(p => { const d = p.prob >= threshold ? 1 : 0; if(d&&p.t) tp++; else if(d) fp++; else if(p.t) fn++; else tn++ })
    return { tp, fp, fn, tn }
  }, [preds, threshold])

  const prec = tp+fp>0?tp/(tp+fp):0, rec = tp+fn>0?tp/(tp+fn):0, f1 = prec+rec>0?2*prec*rec/(prec+rec):0

  return (
    <section id="evaluation" className="py-24 scroll-mt-14" style={{ backgroundColor: C.cream }}>
      <ChapterLabel n={11} label="Evaluation" />
      <Subtitle>The metrics that matter — and how threshold affects them</Subtitle>

      <Wide>
        <Reveal>
          <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <h3 className="text-xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Confusion Matrix Explorer</h3>

            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <div className="text-center mb-4">
                  <span className="text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Threshold: </span>
                  <span className="text-lg font-bold" style={{ color: C.terra }}>{threshold.toFixed(2)}</span>
                </div>
                <input type="range" min={0} max={1} step={0.01} value={threshold} onChange={e => setThreshold(+e.target.value)}
                  className="w-full mb-6" style={{ accentColor: C.terra }} />

                <div className="grid grid-cols-2 gap-2 max-w-[260px] mx-auto">
                  {[
                    { l: 'True Pos', v: tp, c: C.sage }, { l: 'False Pos', v: fp, c: C.rust },
                    { l: 'False Neg', v: fn, c: C.terra }, { l: 'True Neg', v: tn, c: C.sage },
                  ].map(m => (
                    <div key={m.l} className="p-3 rounded-xl text-center transition-all" style={{ backgroundColor: m.c + '12', border: `1px solid ${m.c}25` }}>
                      <div className="text-[10px] tracking-wider uppercase font-semibold" style={{ color: m.c }}>{m.l}</div>
                      <div className="text-3xl font-bold mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                {[
                  { l: 'Precision', v: prec, c: C.deep, d: '"Of detections, how many real?"' },
                  { l: 'Recall', v: rec, c: C.terra, d: '"Of real features, how many found?"' },
                  { l: 'F1 Score', v: f1, c: C.sage, d: 'Balanced harmonic mean' },
                ].map(m => (
                  <div key={m.l}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{m.l}</span>
                      <span className="font-bold" style={{ color: m.c }}>{(m.v*100).toFixed(1)}%</span>
                    </div>
                    <div className="h-3 rounded-full" style={{ backgroundColor: C.sand }}>
                      <div className="h-full rounded-full transition-all duration-300" style={{ width: `${m.v*100}%`, backgroundColor: m.c }} />
                    </div>
                    <div className="text-[10px] mt-0.5" style={{ color: C.muted }}>{m.d}</div>
                  </div>
                ))}

                <div className="p-3 rounded-xl text-xs" style={{ backgroundColor: C.sand + '50' }}>
                  {threshold < 0.3 ? '🔍 Low threshold: catches most features but many false alarms. Good for conservation.'
                    : threshold > 0.6 ? '🎯 High threshold: few false alarms but misses some. Good for automated surveys.'
                    : '⚖️ Balanced: optimal F1 tradeoff between precision and recall.'}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Wide>
      <Divider />
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 12 — DEPLOYMENT
   ═══════════════════════════════════════════════════════════════════════════ */

function DeploySection() {
  const [wp, setWp] = useState(0)
  const [sliding, setSliding] = useState(false)
  useEffect(() => {
    if (!sliding) return
    const iv = setInterval(() => setWp(p => { if (p >= 80) { setSliding(false); return 0 }; return p+2 }), 80)
    return () => clearInterval(iv)
  }, [sliding])

  return (
    <section id="deploy" className="py-24 scroll-mt-14" style={{ backgroundColor: C.warm }}>
      <ChapterLabel n={12} label="Deployment & Portfolio" />
      <Subtitle>From trained model to real-world impact</Subtitle>

      <Wide>
        <Reveal>
          <div className="rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}40` }}>
            <div className="px-6 pt-5"><h3 className="text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>Sliding Window Inference</h3></div>
            <div className="px-6 pb-6 pt-3">
              <div className="relative h-40 rounded-xl overflow-hidden mb-4" style={{ backgroundColor: C.sand + '40' }}>
                <div className="absolute inset-0 grid grid-cols-16 grid-rows-4 gap-px p-2 opacity-20">
                  {Array.from({ length: 64 }).map((_, i) => <div key={i} className="rounded-sm" style={{ backgroundColor: C.clay }} />)}
                </div>
                <div className="absolute top-0 left-0 h-full transition-all" style={{ width: `${Math.min(100, wp * 1.2)}%`, backgroundColor: C.sage + '10' }} />
                <div className="absolute rounded border-2 transition-all duration-75"
                  style={{ width: 28, height: 36, borderColor: C.terra, backgroundColor: C.terra + '25',
                    left: `${(wp % 16) * 6}%`, top: `${Math.floor(wp / 16) * 25}%` }} />
              </div>
              <button onClick={() => { setWp(0); setSliding(true) }} className="px-5 py-2.5 rounded-full text-white text-sm"
                style={{ backgroundColor: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>
                {sliding ? 'Processing…' : '▶ Run Inference'}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h3 className="text-2xl mt-16 mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>Portfolio Impact</h3>
        </Reveal>
        {[
          { t: 'Good', c: C.sky, items: ['Transfer learning classification', 'Proper methodology', '2+ approaches compared', 'Results map'] },
          { t: 'Strong', c: C.terra, items: ['+ Foundation model fine-tuning', '+ Pixel-level segmentation', '+ Grad-CAM visualizations', '+ Spatial error analysis'] },
          { t: 'Outstanding', c: C.sage, items: ['+ Multi-temporal change detection', '+ Impact quantification', '+ Cross-region generalization', '+ Open-source repository'] },
        ].map((tier, i) => (
          <Reveal key={tier.t} delay={i * 100}>
            <div className="p-5 rounded-xl mb-3" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30`, borderLeft: `4px solid ${tier.c}` }}>
              <h4 className="font-bold mb-2" style={{ color: tier.c, fontFamily: "'Space Grotesk', sans-serif" }}>{tier.t}</h4>
              <div className="grid sm:grid-cols-2 gap-1">
                {tier.items.map(item => <div key={item} className="flex items-center gap-2 text-sm"><span style={{ color: tier.c }}>✓</span>{item}</div>)}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <h3 className="text-2xl mt-16 mb-6 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>Essential Resources</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { cat: 'Models', links: ['Prithvi — HuggingFace', 'Clay — GitHub', 'SAM — Meta', 'torchgeo — Microsoft'] },
              { cat: 'Data', links: ['NAIP — USGS', 'Sentinel-2 — Copernicus/GEE', 'NHD Flowlines', 'National Wetlands Inventory'] },
              { cat: 'Learning', links: ['torchgeo docs', 'GeoAI Cookbook (Esri)', 'Full Stack Deep Learning', 'DL for RS (textbook)'] },
              { cat: 'Tools', links: ['Label Studio', 'Roboflow', 'Weights & Biases', 'Google Colab (free GPU)'] },
            ].map(c => (
              <div key={c.cat} className="p-4 rounded-xl" style={{ backgroundColor: '#fff', border: `1px solid ${C.clay}30` }}>
                <h4 className="font-semibold text-sm mb-2" style={{ color: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>{c.cat}</h4>
                <ul className="space-y-1">{c.links.map(l => <li key={l} className="text-xs" style={{ color: C.muted }}>• {l}</li>)}</ul>
              </div>
            ))}
          </div>
        </Reveal>
      </Wide>

      <Reveal>
        <div className="mt-24 mb-8 text-center py-16">
          <p className="text-4xl mb-4">🛰️</p>
          <h3 className="text-2xl mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Ready to Build?</h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: C.muted }}>
            From pixels to predictions — you now have the complete toolkit for ML-powered remote sensing.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
            <a href="https://qtyree1328.github.io/foundational-models/" target="_blank" className="px-6 py-2.5 rounded-full text-white text-sm transition-all hover:scale-105"
              style={{ backgroundColor: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
              Explore Foundation Models →
            </a>
            <a href="#/papers" className="px-6 py-2.5 rounded-full text-white text-sm transition-all hover:scale-105"
              style={{ backgroundColor: C.forest, fontFamily: "'Space Grotesk', sans-serif" }}>
              📄 Research Papers (23) →
            </a>
          </div>
          <p className="text-xs mt-8" style={{ color: C.clay }}>Built for Tyree Spatial · 2026</p>
        </div>
      </Reveal>
    </section>
  )
}
