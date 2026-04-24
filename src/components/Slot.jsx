import { useState, useEffect } from 'react'
import { useLang } from '../context/LangContext'

const ROOM_CHIPS = ['Living Room', 'Bedroom', 'Kitchen']

export default function Slot({ index, image, onOpenPicker, onRetry, onRemove, onPreview, onMetaChange }) {
  const { lang, t } = useLang()
  const [hover, setHover] = useState(false)
  const label = `${t.slotLabel ? '' : 'Slot '}${String(index + 1).padStart(2, '0')}`
  const slotLabel = t.slotLabel ? t.slotLabel(index) : label

  /* ── Empty slot ── */
  if (!image) {
    return (
      <button
        onClick={onOpenPicker}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          position: 'relative', borderRadius: 12, width: '100%', height: '100%', overflow: 'hidden',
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

  /* ── Processing slot ── */
  if (image.status === 'processing') {
    return (
      <div className="animate-fadeIn" style={{
        position: 'relative', borderRadius: 12, width: '100%', height: '100%', overflow: 'hidden',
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

  /* ── Failed slot ── */
  if (image.status === 'failed') {
    return (
      <div className="animate-fadeIn" style={{
        position: 'relative', borderRadius: 12, width: '100%', height: '100%', overflow: 'hidden',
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

  /* ── READY — split card layout ── */
  return (
    <div
      className="animate-fadeIn"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', borderRadius: 12, width: '100%', height: '100%',
        border: `1.5px solid ${hover ? 'var(--yellow)' : 'rgba(15,17,21,.08)'}`,
        display: 'flex', flexDirection: 'column',
        transition: 'border-color .15s, box-shadow .15s',
        background: '#fff',
        boxShadow: hover
          ? '0 4px 20px rgba(255,197,40,.2), 0 1px 4px rgba(0,0,0,.06)'
          : '0 1px 3px rgba(0,0,0,.05)',
      }}
    >
      {/* ── Top half: image ── */}
      <div
        onClick={onPreview}
        style={{
          flex: 1, position: 'relative', overflow: 'hidden',
          borderRadius: '12px 12px 0 0',
          cursor: 'pointer',
          background: 'var(--ink)',
          minHeight: 0,
        }}
      >
        <img
          src={image.enhanced || image.original}
          alt={image.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />

        {/* Original PiP */}
        <div className="animate-pop" style={{
          position: 'absolute', top: 6, left: 6,
          width: 44, height: 44, borderRadius: 6, overflow: 'hidden',
          border: '2px solid rgba(255,255,255,.9)',
          boxShadow: '0 2px 8px rgba(0,0,0,.4)',
          background: 'var(--ink)',
        }}>
          <img src={image.original} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div className="font-mono" style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            padding: '2px 3px',
            background: 'linear-gradient(to top, rgba(0,0,0,.85), transparent)',
            fontSize: 6, letterSpacing: lang === 'hi' ? 0 : '.14em',
            color: '#fff', textTransform: lang === 'hi' ? 'none' : 'uppercase',
            textAlign: 'center', fontWeight: 600,
          }}>
            {t.original}
          </div>
        </div>

        {/* Enhanced badge */}
        <div style={{
          position: 'absolute', bottom: 6, left: 6,
          display: 'flex', alignItems: 'center', gap: 4,
          padding: '3px 7px',
          background: 'var(--yellow)', borderRadius: 999, color: 'var(--ink)',
        }}>
          <SparkleIcon style={{ width: 9, height: 9 }} />
          <span className="font-mono" style={{
            fontSize: 7.5, letterSpacing: lang === 'hi' ? 0 : '.12em',
            textTransform: lang === 'hi' ? 'none' : 'uppercase',
            fontWeight: 700,
          }}>
            {t.enhanced}
          </span>
        </div>

        {/* Index pill */}
        <div className="font-mono" style={{
          position: 'absolute', bottom: 6, right: 6,
          fontSize: 8, letterSpacing: '.14em', color: '#fff',
          padding: '2px 7px', borderRadius: 999,
          background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(6px)',
          fontWeight: 600,
        }}>
          {String(index + 1).padStart(2, '0')} / 10
        </div>

        {/* Hover overlay — view hint */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(15,17,21,.38)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5,
          opacity: hover ? 1 : 0,
          transition: 'opacity .18s',
          pointerEvents: 'none',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: '#fff', color: 'var(--ink)',
            display: 'grid', placeItems: 'center',
          }}>
            <EyeIcon style={{ width: 13, height: 13 }} />
          </div>
          <div className="font-mono" style={{
            fontSize: 8, letterSpacing: '.14em', color: '#fff',
            textTransform: 'uppercase', fontWeight: 700,
          }}>
            {lang === 'hi' ? 'देखें' : 'VIEW'}
          </div>
        </div>

        {/* Remove button */}
        <button
          onClick={(e) => { e.stopPropagation(); onRemove() }}
          style={{
            position: 'absolute', top: 6, right: 6,
            width: 22, height: 22, borderRadius: '50%',
            background: 'rgba(0,0,0,.7)', color: '#fff',
            border: 'none', display: 'grid', placeItems: 'center',
            cursor: 'pointer',
            opacity: hover ? 1 : 0, transition: 'opacity .15s',
          }}
        >
          <XIcon style={{ width: 11, height: 11 }} />
        </button>
      </div>

      {/* ── Bottom half: inline details ── */}
      <InlineDetails image={image} onMetaChange={onMetaChange} lang={lang} />
    </div>
  )
}

/* ── Inline details panel ── */
function InlineDetails({ image, onMetaChange, lang }) {
  const [finish,  setFinish]  = useState(image.finish  || '')
  const [product, setProduct] = useState(image.product || '')
  const [finishFocused,  setFinishFocused]  = useState(false)
  const [productFocused, setProductFocused] = useState(false)

  // Sync from parent when slot metadata changes externally (e.g. retry, reset)
  useEffect(() => {
    if (!finishFocused)  setFinish(image.finish   || '')
  }, [image.finish,  finishFocused])

  useEffect(() => {
    if (!productFocused) setProduct(image.product || '')
  }, [image.product, productFocused])

  const rooms = [
    { value: 'Living Room', en: 'Living', hi: 'लिविंग', icon: '🛋' },
    { value: 'Bedroom',     en: 'Bedroom', hi: 'बेडरूम', icon: '🛏' },
    { value: 'Kitchen',     en: 'Kitchen', hi: 'किचन',   icon: '🍳' },
  ]

  return (
    <div style={{
      flex: 1, minHeight: 0,
      background: '#fff',
      borderRadius: '0 0 12px 12px',
      borderTop: '1px solid var(--line-soft)',
      padding: '8px 10px 9px',
      display: 'flex', flexDirection: 'column', gap: 7,
      overflow: 'hidden',
    }}>

      {/* ── Room chips ── */}
      <div>
        <div className="font-mono" style={{
          fontSize: 7.5, letterSpacing: '.18em', color: 'var(--muted)',
          textTransform: 'uppercase', fontWeight: 700, marginBottom: 5,
        }}>
          {lang === 'hi' ? 'रूम' : 'ROOM'}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {rooms.map(r => {
            const selected = image.room === r.value
            return (
              <button
                key={r.value}
                onClick={() => onMetaChange({ room: selected ? '' : r.value })}
                style={{
                  flex: 1,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                  padding: '5px 4px',
                  borderRadius: 8,
                  border: selected
                    ? '1.5px solid var(--yellow)'
                    : '1.5px solid rgba(15,17,21,.08)',
                  background: selected ? 'rgba(255,197,40,.12)' : 'rgba(15,17,21,.025)',
                  cursor: 'pointer',
                  transition: 'all .14s',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: 13, lineHeight: 1 }}>{r.icon}</span>
                <span className="font-mono" style={{
                  fontSize: 7.5, fontWeight: selected ? 700 : 600,
                  color: selected ? 'var(--ink)' : 'var(--muted)',
                  letterSpacing: '.06em', lineHeight: 1,
                  textTransform: 'uppercase',
                  transition: 'color .14s',
                }}>
                  {lang === 'hi' ? r.hi : r.en}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Finish + Product inputs ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <InlineInput
          label={lang === 'hi' ? 'फ़िनिश' : 'Finish'}
          placeholder={lang === 'hi' ? 'जैसे: मैट' : 'e.g. Matte'}
          value={finish}
          onChange={setFinish}
          onFocus={() => setFinishFocused(true)}
          onBlur={val => { setFinishFocused(false); onMetaChange({ finish: val }) }}
        />
        <InlineInput
          label={lang === 'hi' ? 'प्रोडक्ट' : 'Product'}
          placeholder={lang === 'hi' ? 'जैसे: रॉयल एस्पायरा' : 'e.g. Royale Aspira'}
          value={product}
          onChange={setProduct}
          onFocus={() => setProductFocused(true)}
          onBlur={val => { setProductFocused(false); onMetaChange({ product: val }) }}
        />
      </div>
    </div>
  )
}

function InlineInput({ label, placeholder, value, onChange, onFocus, onBlur }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      background: focused ? '#fff' : 'rgba(15,17,21,.028)',
      border: `1.5px solid ${focused ? 'var(--yellow)' : value ? 'rgba(15,17,21,.14)' : 'rgba(15,17,21,.07)'}`,
      borderRadius: 7,
      padding: '0 8px',
      gap: 6,
      transition: 'all .14s',
      boxShadow: focused ? '0 0 0 3px rgba(255,197,40,.18)' : 'none',
    }}>
      <span className="font-mono" style={{
        fontSize: 8, letterSpacing: '.1em',
        color: focused ? 'var(--yellow-hov)' : 'var(--muted)',
        textTransform: 'uppercase', fontWeight: 700,
        flexShrink: 0, lineHeight: 1,
        transition: 'color .14s',
        paddingTop: 1,
      }}>
        {label}
      </span>
      <div style={{ width: 1, height: 12, background: 'rgba(15,17,21,.08)', flexShrink: 0 }} />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => { setFocused(true); onFocus?.() }}
        onBlur={() => { setFocused(false); onBlur(value.trim()) }}
        placeholder={placeholder}
        style={{
          flex: 1, border: 'none', outline: 'none',
          background: 'transparent',
          fontSize: 10.5, fontFamily: 'inherit',
          color: 'var(--ink)', padding: '5px 0',
          fontWeight: 500,
          minWidth: 0,
        }}
      />
      {value && (
        <div style={{
          width: 5, height: 5, borderRadius: '50%',
          background: 'var(--success)', flexShrink: 0,
        }} />
      )}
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
function EyeIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
}
