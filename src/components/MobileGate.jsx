import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'

export default function MobileGate() {
  const { saveProfile } = useAuth()
  const { lang } = useLang()
  const [digits, setDigits]   = useState('')
  const [agency, setAgency]   = useState('')
  const [errors, setErrors]   = useState({})
  const [mobileFocused, setMobileFocused] = useState(false)
  const [agencyFocused, setAgencyFocused] = useState(false)

  const isValidMobile = /^\d{10}$/.test(digits)
  const isValidAgency = agency.trim().length > 0
  const canSubmit = isValidMobile && isValidAgency

  const handleDigitsChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10)
    setDigits(val)
    if (errors.mobile) setErrors(p => ({ ...p, mobile: '' }))
  }

  const handleAgencyChange = (e) => {
    setAgency(e.target.value.slice(0, 48))
    if (errors.agency) setErrors(p => ({ ...p, agency: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!isValidMobile) newErrors.mobile = lang === 'hi' ? '10 अंकों का मोबाइल नंबर दर्ज करें' : 'Enter a valid 10-digit mobile number'
    if (!isValidAgency) newErrors.agency = lang === 'hi' ? 'एजेंसी का नाम दर्ज करें' : 'Enter your agency name'
    if (Object.keys(newErrors).length) { setErrors(newErrors); return }
    saveProfile('+91' + digits, agency.trim())
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: 'rgba(15,17,21,.72)',
      backdropFilter: 'blur(12px)',
      display: 'grid', placeItems: 'center',
      padding: '24px',
      animation: 'fadeIn .3s ease-out',
    }}>
      <div className="animate-slideUp" style={{
        width: '100%', maxWidth: 440,
        background: '#fff',
        borderRadius: 20,
        padding: '36px 32px 32px',
        boxShadow: '0 32px 80px -16px rgba(0,0,0,.45)',
        display: 'flex', flexDirection: 'column', gap: 22,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src="/asian-paints-logo.avif" alt="Asian Paints" style={{ height: 44, objectFit: 'contain' }} />
        </div>

        {/* Heading */}
        <div style={{ textAlign: 'center' }}>
          <h1 className="font-serif" style={{
            fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em',
            lineHeight: 1.2, fontFamily: 'Fraunces, serif', color: 'var(--ink)',
          }}>
            {lang === 'hi' ? 'लुकबुक में आपका स्वागत है' : 'Welcome to Lookbook'}
          </h1>
          <p style={{ marginTop: 8, fontSize: 14, color: 'var(--muted)', lineHeight: 1.5 }}>
            {lang === 'hi'
              ? 'शुरू करने के लिए नीचे जानकारी भरें'
              : 'Fill in your details to get started'}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>

          {/* ── Mobile number field ── */}
          <FieldLabel lang={lang} hi="मोबाइल नंबर" en="Mobile Number" />
          <div style={{
            borderBottom: `2px solid ${errors.mobile ? 'var(--danger)' : mobileFocused ? 'var(--yellow)' : 'rgba(15,17,21,.14)'}`,
            paddingBottom: 8, transition: 'border-color .15s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="font-mono" style={{
                fontSize: 20, fontWeight: 600, color: 'var(--muted)',
                letterSpacing: '.02em', flexShrink: 0, lineHeight: 1,
              }}>
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                value={digits}
                onChange={handleDigitsChange}
                onFocus={() => setMobileFocused(true)}
                onBlur={() => setMobileFocused(false)}
                placeholder="98765 43210"
                autoFocus
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  background: 'transparent', minWidth: 0,
                  fontSize: 22, fontWeight: 600,
                  color: 'var(--ink)', letterSpacing: '0.04em',
                  fontFamily: 'inherit', padding: 0,
                }}
              />
              <span className="font-mono" style={{
                fontSize: 11, flexShrink: 0, fontWeight: 500,
                color: digits.length === 10 ? 'var(--success)' : 'var(--muted)',
                transition: 'color .15s',
              }}>
                {digits.length}/10
              </span>
            </div>
          </div>
          <ErrorMsg msg={errors.mobile} />

          {/* ── Agency name field ── */}
          <div style={{ marginTop: 10 }}>
            <FieldLabel lang={lang} hi="एजेंसी का नाम" en="Agency / Studio Name" />
            <div style={{
              borderBottom: `2px solid ${errors.agency ? 'var(--danger)' : agencyFocused ? 'var(--yellow)' : 'rgba(15,17,21,.14)'}`,
              paddingBottom: 8, transition: 'border-color .15s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span className="font-serif" style={{
                fontStyle: 'italic', fontSize: 22, color: 'var(--muted)',
                fontWeight: 400, fontFamily: 'Fraunces, serif', flexShrink: 0, lineHeight: 1,
              }}>—</span>
              <input
                type="text"
                value={agency}
                onChange={handleAgencyChange}
                onFocus={() => setAgencyFocused(true)}
                onBlur={() => setAgencyFocused(false)}
                placeholder={lang === 'hi' ? 'मेरिडियन इंटीरियर्स' : 'Meridian Interiors'}
                className="font-serif"
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  background: 'transparent', minWidth: 0,
                  fontSize: 22, fontWeight: 600, letterSpacing: '-.01em',
                  color: 'var(--ink)', fontFamily: 'Fraunces, serif', padding: 0,
                }}
              />
              <span className="font-mono" style={{
                fontSize: 11, flexShrink: 0, fontWeight: 500,
                color: agency.trim() ? 'var(--success)' : 'var(--muted)',
                transition: 'color .15s',
              }}>
                {agency.length}/48
              </span>
            </div>
            <ErrorMsg msg={errors.agency} />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!canSubmit}
            className="cta-yellow"
            style={{
              width: '100%', height: 50, borderRadius: 999,
              fontSize: 15, fontFamily: 'inherit', marginTop: 16,
              cursor: canSubmit ? 'pointer' : 'not-allowed',
              animation: canSubmit ? 'pulseYellow 2.2s infinite' : 'none',
            }}
          >
            {lang === 'hi' ? 'आगे बढ़ें →' : 'Continue →'}
          </button>
        </form>

        <p style={{
          fontSize: 12, color: 'var(--muted)', textAlign: 'center',
          lineHeight: 1.5, marginTop: -10,
        }}>
          {lang === 'hi'
            ? 'आपका नंबर केवल सत्यापन के लिए उपयोग किया जाता है'
            : 'Your details are used only to identify your session'}
        </p>
      </div>
    </div>
  )
}

function FieldLabel({ lang, hi, en }) {
  return (
    <div className="font-mono" style={{
      fontSize: 10, letterSpacing: lang === 'hi' ? 0 : '.16em',
      color: 'var(--muted)', textTransform: lang === 'hi' ? 'none' : 'uppercase',
      fontWeight: 500, marginBottom: 8,
    }}>
      {lang === 'hi' ? hi : en}
    </div>
  )
}

function ErrorMsg({ msg }) {
  return (
    <div style={{
      minHeight: 18, fontSize: 12, color: 'var(--danger)',
      fontWeight: 500, opacity: msg ? 1 : 0, transition: 'opacity .15s',
      marginTop: 4,
    }}>
      {msg}
    </div>
  )
}
