import { useEffect } from 'react'
import { useLang } from '../context/LangContext'

export default function SlotPreviewModal({ image, index, onClose }) {
  const { lang } = useLang()

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        background: 'rgba(15,17,21,.8)', backdropFilter: 'blur(10px)',
        display: 'grid', placeItems: 'center',
        padding: '24px',
        animation: 'fadeIn .2s ease-out',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="animate-slideUp"
        style={{
          width: '100%', maxWidth: 960,
          background: '#fff', borderRadius: 16,
          padding: 20,
          display: 'flex', flexDirection: 'column', gap: 14,
          boxShadow: '0 32px 80px -16px rgba(0,0,0,.55)',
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
              {lang === 'hi' ? 'स्लॉट' : 'Slot'} {String(index + 1).padStart(2, '0')}
            </div>
            <div className="font-serif" style={{
              fontSize: 22, marginTop: 2, fontWeight: 600,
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

        {/* Side-by-side images */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {/* Original */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-mono" style={{
              fontSize: 9.5, letterSpacing: lang === 'hi' ? 0 : '.16em',
              color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
              fontWeight: 600, padding: '4px 10px',
              background: '#F3F4F6', borderRadius: 999,
              display: 'inline-flex', alignSelf: 'flex-start',
            }}>
              {lang === 'hi' ? 'ओरिजिनल' : 'Original'}
            </div>
            <div style={{
              borderRadius: 10, overflow: 'hidden',
              background: 'var(--ink)',
              aspectRatio: '4/3',
            }}>
              <img
                src={image.original}
                alt="Original"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

          {/* Enhanced */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-mono" style={{
              fontSize: 9.5, letterSpacing: lang === 'hi' ? 0 : '.16em',
              color: 'var(--ink)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
              fontWeight: 700, padding: '4px 10px',
              background: 'var(--yellow)', borderRadius: 999,
              display: 'inline-flex', alignSelf: 'flex-start', gap: 4, alignItems: 'center',
            }}>
              <SparkleIcon style={{ width: 9, height: 9 }} />
              {lang === 'hi' ? 'एन्हांस्ड' : 'Enhanced'}
            </div>
            <div style={{
              borderRadius: 10, overflow: 'hidden',
              background: 'var(--ink)',
              aspectRatio: '4/3',
            }}>
              <img
                src={image.enhanced || image.original}
                alt="Enhanced"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>
        </div>

        {/* Footer hint */}
        <div className="font-mono" style={{
          textAlign: 'center', fontSize: 10,
          letterSpacing: lang === 'hi' ? 0 : '.12em',
          color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
          fontWeight: 500,
        }}>
          {lang === 'hi' ? 'बंद करने के लिए Esc दबाएं' : 'Press Esc or click outside to close'}
        </div>
      </div>
    </div>
  )
}

function XIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={style}><path d="M6 6l12 12M18 6L6 18" /></svg>
}
function SparkleIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 3l1.8 4.8L18.6 9.6 13.8 11.4 12 16.2 10.2 11.4 5.4 9.6 10.2 7.8 12 3z" /></svg>
}
