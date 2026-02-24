import { Link, useParams } from 'react-router-dom'
import { PAPERS } from './PapersPage'

const C = {
  cream: '#FFFDF8', warm: '#FFF9F0', sand: '#F5EDE3', clay: '#E8D5C0',
  terra: '#C2704E', rust: '#A0522D', forest: '#2D5F3E', deep: '#1B4965',
  sky: '#62B6CB', sage: '#7FA07A', ink: '#2C2418', muted: '#8A7E72',
  highlight: '#E8A87C', codeBg: '#2C2418', codeTxt: '#E8D5C0',
}

const CATEGORY_META: Record<string, { emoji: string; color: string }> = {
  'Environment & Climate': { emoji: '🌍', color: '#2D5F3E' },
  'Water Resources':       { emoji: '💧', color: '#1B4965' },
  'Health & Disease':      { emoji: '🏥', color: '#A0522D' },
  'Agriculture':           { emoji: '🌾', color: '#7FA07A' },
  'Urban & Infrastructure':{ emoji: '🏙️', color: '#62B6CB' },
  'Hazards & Risk':        { emoji: '⚠️', color: '#C2704E' },
  'Conservation':          { emoji: '🦋', color: '#2D5F3E' },
  'Other':                 { emoji: '🔬', color: '#8A7E72' },
}

export default function PaperDetailPage() {
  const { paperId } = useParams<{ paperId: string }>()
  const paper = PAPERS.find(p => p.id === paperId)

  if (!paper) {
    return (
      <div style={{ background: C.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="text-center">
          <p className="text-6xl mb-4">📄</p>
          <h1 className="text-2xl font-bold mb-2" style={{ color: C.ink }}>Paper not found</h1>
          <Link to="/papers" className="text-sm underline" style={{ color: C.terra }}>← Back to all papers</Link>
        </div>
      </div>
    )
  }

  const catMeta = CATEGORY_META[paper.category] || CATEGORY_META['Other']
  const paperIndex = PAPERS.findIndex(p => p.id === paperId)
  const prevPaper = paperIndex > 0 ? PAPERS[paperIndex - 1] : null
  const nextPaper = paperIndex < PAPERS.length - 1 ? PAPERS[paperIndex + 1] : null

  return (
    <div style={{ background: C.cream, minHeight: '100vh', fontFamily: "'Source Serif 4', 'Georgia', serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Top bar */}
      <div className="border-b" style={{ background: C.warm, borderColor: C.sand }}>
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/papers" className="text-sm hover:underline" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>
            ← All Papers
          </Link>
          <span className="text-xs px-3 py-1 rounded-full" style={{ background: `${catMeta.color}15`, color: catMeta.color, fontFamily: "'Space Grotesk', sans-serif" }}>
            {catMeta.emoji} {paper.category}
          </span>
        </div>
      </div>

      {/* Hero */}
      <header className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${catMeta.color} 0%, ${catMeta.color}dd 100%)` }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute text-[200px] -right-10 -bottom-10 select-none">{paper.emoji}</div>
        </div>
        <div className="max-w-4xl mx-auto px-6 py-16 relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4" style={{ color: C.cream }}>
            {paper.title}
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: `${C.cream}cc` }}>
            {paper.summary}
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="text-sm px-3 py-1 rounded-full" style={{ background: `${C.cream}20`, color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}>
              📍 {paper.studyArea}
            </span>
            <span className="text-sm px-3 py-1 rounded-full" style={{ background: `${C.cream}20`, color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}>
              📅 {paper.year}
            </span>
            <span className="text-sm px-3 py-1 rounded-full" style={{ background: `${C.cream}20`, color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}>
              {paper.authors}
            </span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Abstract */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: C.ink }}>
                <span style={{ color: catMeta.color }}>|</span> Abstract
              </h2>
              <p className="text-base leading-relaxed" style={{ color: C.ink, lineHeight: 1.8 }}>
                {paper.abstract}
              </p>
            </section>

            {/* Methodology */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: C.ink }}>
                <span style={{ color: catMeta.color }}>|</span> Methodology
              </h2>
              <div className="p-5 rounded-xl" style={{ background: C.warm, border: `1px solid ${C.sand}` }}>
                <p className="text-base leading-relaxed" style={{ color: C.ink, lineHeight: 1.8 }}>
                  {paper.methodology}
                </p>
              </div>
            </section>

            {/* Key Findings */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: C.ink }}>
                <span style={{ color: catMeta.color }}>|</span> Key Findings
              </h2>
              <div className="space-y-3">
                {paper.keyFindings.map((finding, i) => (
                  <div key={i} className="flex gap-3 items-start p-4 rounded-lg" style={{ background: i % 2 === 0 ? C.warm : 'transparent' }}>
                    <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: catMeta.color, fontFamily: "'Space Grotesk', sans-serif" }}>
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed" style={{ color: C.ink }}>{finding}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* GIS Relevance */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: C.ink }}>
                <span style={{ color: catMeta.color }}>|</span> Why This Matters for GIS
              </h2>
              <div className="p-6 rounded-xl" style={{ background: `${catMeta.color}08`, border: `2px solid ${catMeta.color}30` }}>
                <p className="text-base leading-relaxed italic" style={{ color: C.ink, lineHeight: 1.8 }}>
                  {paper.gisRelevance}
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* ML Methods */}
            <div className="p-5 rounded-xl" style={{ background: C.warm, border: `1px solid ${C.sand}` }}>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
                ML Methods Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {paper.mlMethods.map(m => (
                  <span key={m} className="text-sm px-3 py-1.5 rounded-lg font-medium"
                    style={{ background: `${C.deep}12`, color: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Datasets */}
            <div className="p-5 rounded-xl" style={{ background: C.warm, border: `1px solid ${C.sand}` }}>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
                Datasets & Data Sources
              </h3>
              <ul className="space-y-2">
                {paper.datasets.map((d, i) => (
                  <li key={i} className="text-sm flex items-start gap-2" style={{ color: C.ink }}>
                    <span style={{ color: catMeta.color }}>•</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            {/* Original Paper Link */}
            <a
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-xl text-center transition-all hover:shadow-lg hover:-translate-y-0.5"
              style={{ background: catMeta.color, color: C.cream }}
            >
              <p className="text-sm font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Read Original Paper</p>
              <p className="text-xs opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Nature / Springer →</p>
            </a>

            {/* Study Area */}
            <div className="p-5 rounded-xl" style={{ background: C.warm, border: `1px solid ${C.sand}` }}>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
                Study Area
              </h3>
              <p className="text-base font-medium" style={{ color: C.ink }}>📍 {paper.studyArea}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t" style={{ borderColor: C.sand }}>
          {prevPaper ? (
            <Link to={`/papers/${prevPaper.id}`} className="group flex items-center gap-2 hover:underline" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>
              <span>←</span>
              <span className="text-sm">{prevPaper.title.length > 40 ? prevPaper.title.slice(0, 40) + '...' : prevPaper.title}</span>
            </Link>
          ) : <div />}
          {nextPaper ? (
            <Link to={`/papers/${nextPaper.id}`} className="group flex items-center gap-2 hover:underline text-right" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>
              <span className="text-sm">{nextPaper.title.length > 40 ? nextPaper.title.slice(0, 40) + '...' : nextPaper.title}</span>
              <span>→</span>
            </Link>
          ) : <div />}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center" style={{ borderTop: `1px solid ${C.sand}` }}>
        <Link to="/papers" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all hover:scale-105"
          style={{ background: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
          ← All Research Papers
        </Link>
        <p className="text-xs mt-6" style={{ color: C.clay }}>Curated for Tyree Spatial · 2026</p>
      </footer>
    </div>
  )
}
