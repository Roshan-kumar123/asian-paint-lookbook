import { useState, useEffect } from 'react'
import { useLang } from '../context/LangContext'
import CompareOverlay from './CompareOverlay'

export default function PreviewOverlay({ images, agency, pdfUrl, onClose, onStartNew }) {
  const { lang, t } = useLang()
  const filled = images.filter(i => i && i.status === 'ready')
  const [selected, setSelected]   = useState(0)
  const [showOriginal, setShowOrig] = useState(false)
  const [compareOpen, setCompare]  = useState(false)

  const today = new Date()
    .toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')     { compareOpen ? setCompare(false) : onClose(); return }
      if (e.key === 'ArrowRight') setSelected(s => Math.min(filled.length - 1, s + 1))
      if (e.key === 'ArrowLeft')  setSelected(s => Math.max(0, s - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [compareOpen, filled.length, onClose])

  const cur = filled[selected]
  if (!cur) return null

  const capTitles = t.cap || [
    'Hero room','Morning light','Textile study','Ceramic detail','Warm corner',
    'Stone + wood','Evening glow','Atrium view','Material edit','Still life',
  ]
  const capDescs = t.desc_ || [
    'Opening spread — sets palette and scale.',
    'Soft light across a reading nook.',
    'Close crop on linen, wool, and jute.',
    'Handthrown ceramics against limewash.',
    'Terracotta accent against ivory plaster.',
    'Natural stone counter with oak joinery.',
    'Lamp-lit dining at dusk, sculptural.',
    'Double-height volume, dressed for scale.',
    'Flat-lay of swatches and finishes.',
    'Tabletop still — the final breath.',
  ]

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 40,
      background: 'var(--bg)',
      animation: 'fadeIn .3s ease-out',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* ── Top bar ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px',
        borderBottom: '1px solid var(--line-soft)',
        background: '#fff',
        flex: '0 0 auto', height: 64,
      }}>
        {/* Left: close + brand mark + agency */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onClose} style={{
            width: 36, height: 36, borderRadius: 10,
            background: '#F3F4F6', border: 'none', cursor: 'pointer',
            display: 'grid', placeItems: 'center',
          }}>
            <XIcon style={{ width: 14, height: 14 }} />
          </button>
          <BrandMark size={36} />
          <div>
            <div className="font-mono" style={{
              fontSize: 10, letterSpacing: lang === 'hi' ? 0 : '.16em',
              color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
              fontWeight: 500,
            }}>
              {lang === 'hi' ? 'लुकबुक प्रीव्यू' : 'Lookbook Preview'} · Vol. 01
            </div>
            <div className="font-serif" style={{
              fontSize: 22, fontWeight: 600, marginTop: 1,
              letterSpacing: '-0.01em', fontFamily: 'Fraunces, serif',
            }}>
              {agency}
            </div>
          </div>
        </div>

        {/* Center: frame counter pill */}
        <div className="font-mono" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 18px', background: '#F7F8FA', borderRadius: 999,
          fontSize: 12, fontWeight: 500,
        }}>
          <span style={{ color: 'var(--muted)' }}>{lang === 'hi' ? 'फ़्रेम' : 'Frame'}</span>
          <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{String(selected + 1).padStart(2, '0')}</span>
          <span style={{ color: 'var(--muted)' }}>{lang === 'hi' ? 'में से' : 'of'}</span>
          <span style={{ color: 'var(--muted)' }}>{String(filled.length).padStart(2, '0')}</span>
        </div>

        {/* Right: export + start new */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => pdfUrl && window.open(pdfUrl, '_blank')}
            disabled={!pdfUrl}
            title={!pdfUrl ? 'PDF unavailable' : undefined}
            style={{
              padding: '9px 16px', borderRadius: 999,
              background: '#fff',
              border: `1px solid ${pdfUrl ? 'var(--line)' : 'var(--line-soft)'}`,
              fontSize: 12.5, cursor: pdfUrl ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: 'inherit', fontWeight: 500,
              color: pdfUrl ? 'var(--ink)' : 'var(--muted)',
              opacity: pdfUrl ? 1 : 0.6,
              transition: 'all .15s',
            }}
          >
            <DownloadIcon style={{ width: 13, height: 13 }} />
            {lang === 'hi' ? 'PDF डाउनलोड' : 'Export PDF'}
          </button>
          <button onClick={onStartNew} className="cta-yellow" style={{
            padding: '9px 16px', borderRadius: 999,
            fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit',
          }}>
            {lang === 'hi' ? 'नया बनाएँ' : 'Start new'}
          </button>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, padding: '16px 28px 12px' }}>
        <div style={{
          flex: 1, minHeight: 0,
          display: 'grid', gridTemplateColumns: '1fr', gridTemplateRows: '1fr auto',
          gap: 12,
        }}>
          {/* ── Image area ── */}
          <div style={{
            position: 'relative', borderRadius: 14, overflow: 'hidden',
            background: '#0E0B08',
            boxShadow: '0 20px 40px -16px rgba(0,0,0,.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img
              key={selected + '-' + (showOriginal ? 'o' : 'e')}
              className="animate-fadeIn"
              src={showOriginal ? cur.original : cur.enhanced}
              style={{ maxWidth: '100%', maxHeight: '100%', width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />

            {/* Nav arrows */}
            <NavBtn side="left"  disabled={selected === 0}                onClick={() => setSelected(s => Math.max(0, s - 1))} />
            <NavBtn side="right" disabled={selected === filled.length - 1} onClick={() => setSelected(s => Math.min(filled.length - 1, s + 1))} />

            {/* Original PiP — click opens compare */}
            <button onClick={() => setCompare(true)} className="animate-pop" style={{
              position: 'absolute', top: 14, left: 14,
              width: 76, height: 76, borderRadius: 10, overflow: 'hidden',
              border: '2px solid var(--yellow)',
              boxShadow: '0 6px 18px rgba(0,0,0,.45)',
              background: 'var(--ink)', cursor: 'pointer', padding: 0,
            }}>
              <img src={cur.original} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div className="font-mono" style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, padding: '3px',
                background: 'linear-gradient(to top, rgba(0,0,0,.9), transparent)',
                fontSize: 8, letterSpacing: lang === 'hi' ? 0 : '.16em',
                color: '#fff', textTransform: lang === 'hi' ? 'none' : 'uppercase',
                textAlign: 'center', fontWeight: 600,
              }}>
                {lang === 'hi' ? 'ओरिजिनल' : 'Original'}
              </div>
            </button>

            {/* Top-right controls */}
            <div style={{ position: 'absolute', top: 14, right: 14, display: 'flex', gap: 8 }}>
              {/* Enhanced / Original toggle */}
              <div style={{
                display: 'flex', background: 'rgba(0,0,0,.6)',
                backdropFilter: 'blur(10px)', borderRadius: 999, padding: 3,
              }}>
                {[['e', lang === 'hi' ? 'एन्हांस्ड' : 'Enhanced'], ['o', lang === 'hi' ? 'ओरिजिनल' : 'Original']].map(([k, lbl]) => (
                  <button key={k} onClick={() => setShowOrig(k === 'o')} style={{
                    padding: '6px 12px', borderRadius: 999, border: 'none', cursor: 'pointer',
                    fontFamily: lang === 'hi' ? "'Noto Sans Devanagari'" : 'JetBrains Mono',
                    fontSize: 10.5, letterSpacing: lang === 'hi' ? 0 : '.12em',
                    textTransform: lang === 'hi' ? 'none' : 'uppercase',
                    background: (k === 'o') === showOriginal ? 'var(--yellow)' : 'transparent',
                    color: (k === 'o') === showOriginal ? 'var(--ink)' : '#fff',
                    fontWeight: 700, transition: 'all .15s',
                  }}>{lbl}</button>
                ))}
              </div>

              {/* Compare button */}
              <button onClick={() => setCompare(true)} className="font-mono" style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 999,
                background: '#fff', color: 'var(--ink)', border: 'none',
                fontSize: 10.5, letterSpacing: lang === 'hi' ? 0 : '.12em',
                textTransform: lang === 'hi' ? 'none' : 'uppercase',
                fontWeight: 700, cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,.2)',
              }}>
                <CompareIcon style={{ width: 11, height: 11 }} />
                {lang === 'hi' ? 'कंपेयर' : 'Compare'}
              </button>
            </div>

            {/* Caption + copyright cards — bottom */}
            <div className="animate-fadeIn" style={{
              position: 'absolute', bottom: 16, left: 16, right: 16,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16,
            }}>
              <div style={{
                background: 'rgba(0,0,0,.62)', backdropFilter: 'blur(14px)',
                padding: '12px 16px', borderRadius: 12, color: '#fff', maxWidth: '65%',
              }}>
                <div className="font-mono" style={{
                  fontSize: 9, letterSpacing: lang === 'hi' ? 0 : '.2em', opacity: .75,
                  textTransform: lang === 'hi' ? 'none' : 'uppercase', marginBottom: 3,
                  fontWeight: 600, color: 'var(--yellow)',
                }}>
                  {String(selected + 1).padStart(2, '0')} · {lang === 'hi' ? 'फ़्रेम' : 'Frame'}
                </div>
                <div className="font-serif" style={{
                  fontSize: 21, fontWeight: 600, letterSpacing: '-.01em', lineHeight: 1.15,
                  fontFamily: 'Fraunces, serif',
                }}>
                  {capTitles[selected] || `Frame ${selected + 1}`}
                </div>
                <div style={{ fontSize: 12, marginTop: 3, opacity: .85, lineHeight: 1.4 }}>
                  {capDescs[selected] || ''}
                </div>
              </div>

              <div className="font-mono" style={{
                background: 'rgba(0,0,0,.62)', backdropFilter: 'blur(14px)',
                padding: '8px 12px', borderRadius: 10, color: '#fff',
                fontSize: 10, letterSpacing: lang === 'hi' ? 0 : '.14em',
                textTransform: lang === 'hi' ? 'none' : 'uppercase',
                textAlign: 'right', lineHeight: 1.6, fontWeight: 500,
              }}>
                <div>© {agency}</div>
                <div style={{ opacity: .7 }}>{today}</div>
              </div>
            </div>
          </div>

          {/* ── Thumbnail strip ── */}
          <div style={{ display: 'flex', gap: 7, overflowX: 'auto', padding: '3px 2px' }}>
            {filled.map((img, i) => (
              <button key={i} onClick={() => setSelected(i)} style={{
                flex: '0 0 auto', width: 88, height: 68,
                borderRadius: 8, overflow: 'hidden',
                border: selected === i ? '2.5px solid var(--yellow)' : '2.5px solid transparent',
                background: 'var(--ink)', cursor: 'pointer', padding: 0, position: 'relative',
                boxShadow: selected === i ? '0 4px 14px rgba(255,197,40,.45)' : '0 1px 3px rgba(0,0,0,.08)',
                transition: 'all .15s',
              }}>
                <img src={img.enhanced || img.original} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: selected === i ? 1 : .7 }} />
                <div className="font-mono" style={{
                  position: 'absolute', bottom: 3, left: 4,
                  fontSize: 8, letterSpacing: '.16em', color: '#fff',
                  textShadow: '0 1px 2px rgba(0,0,0,.8)', fontWeight: 700,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {compareOpen && cur && (
        <CompareOverlay img={cur} idx={selected} onClose={() => setCompare(false)} />
      )}
    </div>
  )
}

function NavBtn({ side, disabled, onClick }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      position: 'absolute', [side]: 16, top: '50%', transform: 'translateY(-50%)',
      width: 44, height: 44, borderRadius: '50%',
      background: disabled ? 'rgba(255,255,255,.6)' : 'var(--yellow)',
      color: 'var(--ink)', border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'grid', placeItems: 'center',
      opacity: disabled ? .5 : 1,
      boxShadow: disabled ? 'none' : '0 4px 14px rgba(0,0,0,.3)',
      transition: 'all .15s',
    }}>
      {side === 'left'
        ? <svg viewBox="0 0 24 24" style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        : <svg viewBox="0 0 24 24" style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
      }
    </button>
  )
}

function BrandMark({ size = 40 }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: '0 0 auto' }}>
      <svg viewBox="0 0 44 44" width={size} height={size} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="lbGradPrev" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD34D" />
            <stop offset="100%" stopColor="#FFB100" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="44" height="44" rx="11" fill="url(#lbGradPrev)" />
        <path d="M13 13 L13 31 L21 31" stroke="#1A1A1A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M25 13 L25 31 M25 13 Q32 13 32 18 Q32 22 26 22 Q33 22 33 27 Q33 31 25 31" stroke="#1A1A1A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>
  )
}

function XIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={style}><path d="M6 6l12 12M18 6L6 18" /></svg>
}
function DownloadIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 4v12M6 10l6 6 6-6M4 20h16" /></svg>
}
function CompareIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 3v18M5 8l-3 3 3 3M19 8l3 3-3 3" /></svg>
}
