import { useState } from 'react'
import { useLang } from '../context/LangContext'

export default function Slot({ index, image, onOpenPicker, onRetry, onRemove, onPreview }) {
  const { lang, t } = useLang()
  const [hover, setHover] = useState(false)
  const label = `${t.slotLabel ? '' : 'Slot '}${String(index + 1).padStart(2, '0')}`
  const slotLabel = t.slotLabel ? t.slotLabel(index) : label

  /* ── Shared container style: fills 100% of grid cell ── */
  const base = {
    position: 'relative',
    borderRadius: 12,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  }

  if (!image) {
    return (
      <button
        onClick={onOpenPicker}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          ...base,
          border: `1.5px dashed ${hover ? 'var(--yellow-hov)' : 'rgba(15,17,21,.14)'}`,
          background: hover ? 'rgba(255,197,40,.08)' : '#FAFAFB',
          cursor: 'pointer', transition: 'all .15s',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 6,
          color: hover ? 'var(--ink)' : 'var(--muted)',
          fontFamily: 'inherit',
        }}
      >
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: hover ? 'var(--yellow)' : '#fff',
          border: hover ? 'none' : '1px solid rgba(15,17,21,.1)',
          display: 'grid', placeItems: 'center',
          color: hover ? 'var(--ink)' : 'var(--muted)',
          transition: 'all .15s',
        }}>
          <PlusIcon style={{ width: 14, height: 14 }} />
        </div>
        <div className="font-mono" style={{
          fontSize: 9.5,
          letterSpacing: lang === 'hi' ? 0 : '.14em',
          textTransform: lang === 'hi' ? 'none' : 'uppercase',
          fontWeight: 600,
        }}>
          {slotLabel}
        </div>
      </button>
    )
  }

  if (image.status === 'processing') {
    return (
      <div className="animate-fadeIn" style={{
        ...base,
        background: 'var(--ink)',
        border: '1px solid var(--line-soft)',
      }}>
        <img
          src={image.original} alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px) brightness(.55)', transform: 'scale(1.05)' }}
        />
        <div className="shimmer-bg" style={{ position: 'absolute', inset: 0, opacity: .2, mixBlendMode: 'overlay' }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
          color: '#fff',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            border: '2px solid rgba(255,255,255,.25)',
            borderTopColor: 'var(--yellow)',
            animation: 'spin .8s linear infinite',
          }} />
          <div className="font-mono" style={{
            fontSize: 9.5, letterSpacing: lang === 'hi' ? 0 : '.18em',
            textTransform: lang === 'hi' ? 'none' : 'uppercase',
            opacity: .9, fontWeight: 600,
          }}>
            {t.processing}
          </div>
        </div>
        <div className="font-mono" style={{
          position: 'absolute', top: 8, left: 8,
          fontSize: 9, color: '#fff',
          background: 'rgba(0,0,0,.6)', padding: '3px 8px',
          borderRadius: 4, letterSpacing: '.16em', fontWeight: 600,
        }}>
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>
    )
  }

  if (image.status === 'failed') {
    return (
      <div className="animate-fadeIn" style={{
        ...base,
        background: '#FFF3F2',
        border: '1px solid rgba(209,58,43,.2)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 8,
        padding: 10,
      }}>
        <div className="font-mono" style={{
          fontSize: 9.5, letterSpacing: lang === 'hi' ? 0 : '.16em',
          color: 'var(--danger)',
          textTransform: lang === 'hi' ? 'none' : 'uppercase',
          fontWeight: 600, textAlign: 'center',
        }}>
          {t.failed}
        </div>
        <button onClick={onRetry} style={{
          padding: '6px 12px', borderRadius: 999,
          border: '1px solid rgba(15,17,21,.15)',
          background: '#fff', fontSize: 11,
          fontFamily: 'inherit', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500,
        }}>
          <RetryIcon style={{ width: 11, height: 11 }} />
          {t.retry}
        </button>
        <button onClick={onRemove} style={{
          position: 'absolute', top: 6, right: 6,
          width: 22, height: 22, borderRadius: '50%',
          background: 'rgba(0,0,0,.7)', color: '#fff',
          border: 'none', display: 'grid', placeItems: 'center', cursor: 'pointer',
        }}>
          <XIcon style={{ width: 11, height: 11 }} />
        </button>
      </div>
    )
  }

  // ── READY ──
  return (
    <div
      className="animate-fadeIn"
      onClick={onPreview}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...base,
        background: 'var(--ink)',
        border: `1px solid ${hover ? 'var(--yellow)' : 'var(--line-soft)'}`,
        cursor: 'pointer',
        transition: 'border-color .15s',
      }}
    >
      <img
        src={image.enhanced || image.original}
        alt={image.name}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      {/* Original PiP */}
      <div className="animate-pop" style={{
        position: 'absolute', top: 8, left: 8,
        width: 54, height: 54, borderRadius: 8, overflow: 'hidden',
        border: '2px solid rgba(255,255,255,.9)',
        boxShadow: '0 4px 12px rgba(0,0,0,.4)',
        background: 'var(--ink)',
      }}>
        <img src={image.original} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div className="font-mono" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '2px 4px',
          background: 'linear-gradient(to top, rgba(0,0,0,.85), transparent)',
          fontSize: 7, letterSpacing: lang === 'hi' ? 0 : '.16em',
          color: '#fff', textTransform: lang === 'hi' ? 'none' : 'uppercase',
          textAlign: 'center', fontWeight: 600,
        }}>
          {t.original}
        </div>
      </div>

      {/* Enhanced badge */}
      <div style={{
        position: 'absolute', bottom: 8, left: 8,
        display: 'flex', alignItems: 'center', gap: 5,
        padding: '4px 9px',
        background: 'var(--yellow)', borderRadius: 999, color: 'var(--ink)',
      }}>
        <SparkleIcon style={{ width: 10, height: 10 }} />
        <span className="font-mono" style={{
          fontSize: 8.5, letterSpacing: lang === 'hi' ? 0 : '.14em',
          textTransform: lang === 'hi' ? 'none' : 'uppercase',
          fontWeight: 700,
        }}>
          {t.enhanced}
        </span>
      </div>

      {/* Index */}
      <div className="font-mono" style={{
        position: 'absolute', bottom: 8, right: 8,
        fontSize: 9, letterSpacing: '.16em', color: '#fff',
        padding: '3px 8px', borderRadius: 999,
        background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(6px)',
        fontWeight: 600,
      }}>
        {String(index + 1).padStart(2, '0')} / 10
      </div>

      {/* Remove on hover */}
      <button
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); onRemove() }}
        style={{
          position: 'absolute', top: 8, right: 8,
          width: 24, height: 24, borderRadius: '50%',
          background: 'rgba(0,0,0,.7)', color: '#fff',
          border: 'none', display: 'grid', placeItems: 'center',
          cursor: 'pointer',
          opacity: hover ? 1 : 0, transition: 'opacity .15s',
        }}
      >
        <XIcon style={{ width: 12, height: 12 }} />
      </button>
    </div>
  )
}

function PlusIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" style={style}><path d="M12 5v14M5 12h14" /></svg>
}
function XIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={style}><path d="M6 6l12 12M18 6L6 18" /></svg>
}
function RetryIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5" /></svg>
}
function SparkleIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 3l1.8 4.8L18.6 9.6 13.8 11.4 12 16.2 10.2 11.4 5.4 9.6 10.2 7.8 12 3z" /></svg>
}
