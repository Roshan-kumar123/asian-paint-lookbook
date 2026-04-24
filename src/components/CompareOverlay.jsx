import { useState, useRef, useEffect, useCallback } from 'react'
import { useLang } from '../context/LangContext'

export default function CompareOverlay({ img, idx, onClose }) {
  const { lang } = useLang()
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  const dragging = useRef(false)

  const calcPos = useCallback((clientX) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }, [])

  useEffect(() => {
    const onMove = (e) => { if (dragging.current) calcPos(e.clientX) }
    const onUp   = () => { dragging.current = false }
    const onKey  = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup',   onUp)
    window.addEventListener('keydown',   onKey)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup',   onUp)
      window.removeEventListener('keydown',   onKey)
    }
  }, [calcPos, onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(15,17,21,.75)', backdropFilter: 'blur(8px)',
        display: 'grid', placeItems: 'center',
        zIndex: 60, animation: 'fadeIn .2s ease-out',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="animate-slideUp"
        style={{
          width: 'min(900px, 85vw)', maxHeight: '85vh',
          background: '#fff', borderRadius: 16, padding: 22,
          display: 'flex', flexDirection: 'column', gap: 14,
          boxShadow: '0 24px 64px -16px rgba(0,0,0,.5)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="font-mono" style={{
              fontSize: 10, letterSpacing: lang === 'hi' ? 0 : '.16em',
              color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
              fontWeight: 500,
            }}>
              {lang === 'hi' ? 'कंपेयर' : 'Compare'} · {lang === 'hi' ? 'फ़्रेम' : 'Frame'} {String(idx + 1).padStart(2, '0')}
            </div>
            <div className="font-serif" style={{
              fontSize: 26, marginTop: 2, fontWeight: 600,
              letterSpacing: '-.01em', fontFamily: 'Fraunces, serif',
            }}>
              {lang === 'hi' ? 'ओरिजिनल vs एन्हांस्ड' : 'Original vs Enhanced'}
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 34, height: 34, borderRadius: '50%',
            background: '#F3F4F6', border: 'none', cursor: 'pointer',
            display: 'grid', placeItems: 'center',
          }}>
            <XIcon style={{ width: 14, height: 14 }} />
          </button>
        </div>

        {/* Image compare area */}
        <div
          ref={ref}
          onMouseDown={e => { dragging.current = true; calcPos(e.clientX) }}
          onTouchMove={e => calcPos(e.touches[0].clientX)}
          onTouchStart={e => calcPos(e.touches[0].clientX)}
          style={{
            position: 'relative', width: '100%', height: '55vh',
            borderRadius: 10, overflow: 'hidden',
            background: 'var(--ink)', cursor: 'ew-resize', userSelect: 'none',
          }}
        >
          {/* Enhanced — base layer, full width */}
          <img
            src={img.enhanced}
            draggable={false}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />

          {/* Original — clipped container, image stretched back to full visual width */}
          <div style={{ position: 'absolute', inset: 0, width: `${pos}%`, overflow: 'hidden' }}>
            <img
              src={img.original}
              draggable={false}
              style={{
                position: 'absolute', left: 0, top: 0,
                width: `${pos > 0 ? 100 / (pos / 100) : 100}%`,
                height: '100%', objectFit: 'cover',
              }}
            />
          </div>

          {/* Divider line + handle */}
          <div style={{
            position: 'absolute', left: `${pos}%`, top: 0, bottom: 0,
            width: 2, background: 'var(--yellow)', boxShadow: '0 0 20px rgba(0,0,0,.5)',
            pointerEvents: 'none',
          }}>
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 40, height: 40, borderRadius: '50%',
              background: 'var(--yellow)', display: 'grid', placeItems: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,.3)',
            }}>
              <CompareIcon style={{ width: 18, height: 18, color: 'var(--ink)' }} />
            </div>
          </div>

          {/* Labels */}
          <div className="font-mono" style={{
            position: 'absolute', top: 12, left: 12,
            padding: '5px 10px', borderRadius: 999,
            background: 'rgba(0,0,0,.7)', color: '#fff',
            fontSize: 9.5, letterSpacing: lang === 'hi' ? 0 : '.14em',
            textTransform: lang === 'hi' ? 'none' : 'uppercase', fontWeight: 600,
            pointerEvents: 'none',
          }}>
            {lang === 'hi' ? 'ओरिजिनल' : 'Original'}
          </div>
          <div className="font-mono" style={{
            position: 'absolute', top: 12, right: 12,
            padding: '5px 10px', borderRadius: 999,
            background: 'var(--yellow)', color: 'var(--ink)',
            fontSize: 9.5, letterSpacing: lang === 'hi' ? 0 : '.14em',
            textTransform: lang === 'hi' ? 'none' : 'uppercase', fontWeight: 700,
            pointerEvents: 'none',
          }}>
            {lang === 'hi' ? 'एन्हांस्ड' : 'Enhanced'}
          </div>
        </div>

        {/* Hint text */}
        <div className="font-mono" style={{
          display: 'flex', justifyContent: 'center', gap: 6,
          fontSize: 10, letterSpacing: lang === 'hi' ? 0 : '.14em',
          color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
          fontWeight: 500,
        }}>
          {lang === 'hi'
            ? 'कंपेयर करने के लिए हैंडल स्लाइड करें · बंद करने के लिए Esc'
            : 'Drag the handle to compare · Esc to close'}
        </div>
      </div>
    </div>
  )
}

function XIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={style}><path d="M6 6l12 12M18 6L6 18" /></svg>
}
function CompareIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 3v18M5 8l-3 3 3 3M19 8l3 3-3 3" /></svg>
}
