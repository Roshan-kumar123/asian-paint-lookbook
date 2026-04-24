import { useLang } from '../context/LangContext'
import { APP_CONFIG } from '../lib/config'

export default function Sidebar({
  agency, setAgency, stats, filled, canGenerate, generating,
  onOpenPicker, onAddFiles, onGenerate
}) {
  const { lang, t } = useLang()

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onAddFiles(e.dataTransfer.files)
  }

  return (
    <aside style={{
      borderLeft: '1px solid var(--line-soft)',
      background: '#FAFAFB',
      padding: '22px 26px',
      display: 'flex', flexDirection: 'column', gap: 16,
      minHeight: 0, overflow: 'hidden',
    }}>

      {/* ── Section label + heading ── */}
      <div>
        <div className="font-mono" style={{
          fontSize: 10, letterSpacing: lang === 'hi' ? 0 : '.18em',
          color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
          fontWeight: 500,
        }}>
          {t.intakeLabel}
        </div>
        <h2 className="font-serif" style={{
          fontSize: 24, fontWeight: 600, marginTop: 3,
          lineHeight: 1.1, letterSpacing: '-0.01em',
          fontFamily: 'Fraunces, serif',
        }}>
          {t.uploadImagery}
        </h2>
      </div>

      {/* ── Drop zone — matches original exactly ── */}
      <div
        onDragOver={e => { e.preventDefault(); e.stopPropagation() }}
        onDrop={handleDrop}
        onClick={onOpenPicker}
        style={{
          border: '1.5px dashed rgba(15,17,21,.18)',
          borderRadius: 14, padding: '18px 16px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7,
          cursor: 'pointer',
          background: '#fff',
          textAlign: 'center', transition: 'all .15s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--yellow-hov)'
          e.currentTarget.style.background = 'rgba(255,197,40,.08)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(15,17,21,.18)'
          e.currentTarget.style.background = '#fff'
        }}
      >
        {/* Upload icon — black circle with yellow icon, matches original */}
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'var(--ink)', color: 'var(--yellow)',
          display: 'grid', placeItems: 'center',
        }}>
          <UploadIcon style={{ width: 17, height: 17 }} />
        </div>
        <div className="font-serif" style={{
          fontSize: 19, fontWeight: 600, letterSpacing: '-.01em',
          fontFamily: 'Fraunces, serif',
        }}>
          {t.dropFiles}
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.4 }}>
          {t.orBrowse}
        </div>
        <div className="font-mono" style={{
          fontSize: 9.5, letterSpacing: '.1em', color: 'var(--muted)', fontWeight: 500,
        }}>
          {t.formats}
        </div>
      </div>

      {/* ── Progress — each filled slot = 10% ── */}
      <div>
        <div className="font-mono" style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 10.5, letterSpacing: lang === 'hi' ? 0 : '.12em',
          color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
          marginBottom: 6, fontWeight: 500,
        }}>
          <span>{t.progress}</span>
          <span>{filled * 10}%</span>
        </div>
        <div style={{ height: 5, background: '#F0F1F4', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{
            width: `${filled * 10}%`, height: '100%',
            background: 'var(--yellow)',
            transition: 'width .5s cubic-bezier(.2,.8,.2,1)',
            borderRadius: 99,
          }} />
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ height: 1, background: 'var(--line-soft)' }} />

      {/* ── Agency name ── */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
          <label className="font-mono" style={{
            fontSize: 10.5, letterSpacing: lang === 'hi' ? 0 : '.16em',
            color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
            fontWeight: 500,
          }}>
            {t.agencyName}
          </label>
          {agency.trim() && (
            <span className="font-mono animate-pop" style={{
              display: 'flex', alignItems: 'center', gap: 4,
              fontSize: 10, color: 'var(--success)',
              letterSpacing: lang === 'hi' ? 0 : '.1em',
              textTransform: lang === 'hi' ? 'none' : 'uppercase',
              fontWeight: 600,
            }}>
              <CheckIcon style={{ width: 11, height: 11 }} />
              {t.saved}
            </span>
          )}
        </div>

        {/* Input row — border-bottom only, no browser outline */}
        <div style={{
          display: 'flex', alignItems: 'baseline',
          borderBottom: `2px solid ${agency.trim() ? 'var(--yellow)' : 'rgba(15,17,21,.14)'}`,
          paddingBottom: 7, transition: 'border-color .15s',
        }}>
          <span className="font-serif" style={{
            fontStyle: 'italic', fontSize: 26,
            color: 'var(--muted)', marginRight: 8, fontWeight: 400,
            fontFamily: 'Fraunces, serif',
          }}>
            —
          </span>
          <input
            value={agency}
            onChange={e => setAgency(e.target.value.slice(0, APP_CONFIG.agencyMaxLen))}
            placeholder={t.agencyPlaceholder.replace('— ', '')}
            disabled={generating}
            className="font-serif"
            style={{
              flex: 1, border: 'none', outline: 'none',
              background: 'transparent',
              fontSize: 26, letterSpacing: '-.01em',
              color: generating ? 'var(--muted)' : 'var(--ink)', padding: '0 0 2px 0',
              fontWeight: 600, fontFamily: 'Fraunces, serif',
              cursor: generating ? 'not-allowed' : 'text',
            }}
          />
        </div>

        <div className="font-mono" style={{
          display: 'flex', justifyContent: 'space-between',
          marginTop: 6, fontSize: 10, color: 'var(--muted)',
          letterSpacing: lang === 'hi' ? 0 : '.06em', fontWeight: 500,
        }}>
          <span>{t.appearsOn}</span>
          <span>{agency.length}/{APP_CONFIG.agencyMaxLen}</span>
        </div>
      </div>

      {/* ── Spacer ── */}
      <div style={{ flex: 1 }} />

      {/* ── Generate CTA — matches original exactly ── */}
      <button
        disabled={!canGenerate || generating}
        onClick={onGenerate}
        className="cta-yellow"
        style={{
          width: '100%',
          padding: '15px 20px', borderRadius: 999,
          fontSize: 14.5, fontFamily: 'inherit',
          cursor: (canGenerate && !generating) ? 'pointer' : 'not-allowed',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          animation: (canGenerate && !generating) ? 'pulseYellow 2.2s infinite' : 'none',
        }}
      >
        {generating ? (
          <>
            <Spinner />
            {t.generating}
          </>
        ) : (
          <>
            <SparkleIcon style={{ width: 15, height: 15 }} />
            {t.generateLabel || 'Generate Lookbook'}
            {stats.ready > 0 && canGenerate && (
              <span style={{ fontWeight: 500, opacity: .75 }}>· {stats.ready}</span>
            )}
            <span style={{
              width: 22, height: 22, borderRadius: '50%',
              background: canGenerate ? 'var(--ink)' : 'transparent',
              color: 'var(--yellow)',
              display: 'grid', placeItems: 'center',
              marginLeft: 4, transition: 'all .15s',
              opacity: canGenerate ? 1 : 0,
            }}>
              <ArrowRightIcon style={{ width: 12, height: 12 }} />
            </span>
          </>
        )}
      </button>
    </aside>
  )
}

function Spinner() {
  return (
    <span style={{
      width: 14, height: 14, borderRadius: '50%',
      border: '2px solid rgba(15,17,21,.25)',
      borderTopColor: 'var(--ink)',
      animation: 'spin .7s linear infinite',
      display: 'inline-block',
    }} />
  )
}

function UploadIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 16V4M6 10l6-6 6 6M4 20h16" /></svg>
}
function CheckIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M4 12l6 6L20 6" /></svg>
}
function SparkleIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 3l1.8 4.8L18.6 9.6 13.8 11.4 12 16.2 10.2 11.4 5.4 9.6 10.2 7.8 12 3z" /></svg>
}
function ArrowRightIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M9 18l6-6-6-6" /></svg>
}
