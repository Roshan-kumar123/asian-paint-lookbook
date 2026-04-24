import { useLang } from '../context/LangContext'

export default function GuideBanner({ hasImages, hasAgency }) {
  const { lang, t } = useLang()

  let msg = null
  if (!hasImages && !hasAgency) msg = t.guideBoth
  else if (!hasImages)          msg = t.guideImage
  else if (!hasAgency)          msg = t.guideAgency
  if (!msg) return null

  return (
    <div className="animate-slideDown" style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '11px 24px',
      background: 'linear-gradient(90deg, var(--bg-3), var(--bg-2))',
      borderBottom: '1px solid rgba(255,180,0,.3)',
      flex: '0 0 auto',
    }}>
      <div style={{
        width: 26, height: 26, borderRadius: '50%',
        background: 'var(--ink)', color: 'var(--yellow)',
        display: 'grid', placeItems: 'center', flexShrink: 0,
      }}>
        <InfoIcon style={{ width: 14, height: 14 }} />
      </div>
      <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 600, letterSpacing: '-.003em' }}>
        {msg}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <StepChip n="1" done={hasImages}  label={t.stepImage} />
        <div style={{ width: 14, height: 1, background: 'rgba(15,17,21,.2)' }} />
        <StepChip n="2" done={hasAgency} label={t.stepAgency} />
        <div style={{ width: 14, height: 1, background: 'rgba(15,17,21,.2)' }} />
        <StepChip n="3" done={false}     label={t.stepGenerate} />
      </div>
    </div>
  )
}

function StepChip({ n, done, label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      padding: '3px 11px 3px 3px', borderRadius: 999,
      background: done ? 'var(--ink)' : 'rgba(255,255,255,.85)',
      border: done ? 'none' : '1px solid rgba(15,17,21,.12)',
      color: done ? '#fff' : 'var(--ink-2)',
      fontSize: 11, fontWeight: 500,
    }}>
      <div style={{
        width: 19, height: 19, borderRadius: '50%',
        background: done ? 'var(--success)' : '#fff',
        color: done ? '#fff' : 'var(--ink-2)',
        display: 'grid', placeItems: 'center',
        fontSize: 10, fontWeight: 700,
      }}>
        {done ? <CheckIcon style={{ width: 10, height: 10 }} /> : n}
      </div>
      <span style={{ fontWeight: 600 }}>{label}</span>
    </div>
  )
}

function InfoIcon({ style }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8h.01M11 12h1v5h1" />
    </svg>
  )
}
function CheckIcon({ style }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="M4 12l6 6L20 6" />
    </svg>
  )
}
