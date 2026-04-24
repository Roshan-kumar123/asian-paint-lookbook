import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { APP_CONFIG } from '../lib/config'

export default function TopBar({ stats, agency, onReset }) {
  const { lang, setLang, t } = useLang()
  const { mobile, agencyName, logout } = useAuth()

  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 24px',
      borderBottom: '1px solid var(--line-soft)',
      background: 'var(--panel)',
      flex: '0 0 auto', height: 64,
    }}>
      {/* Left: Logo + Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img
          src="/asian-paints-logo.avif"
          alt="Asian Paints"
          style={{ height: 38, width: 'auto', objectFit: 'contain', display: 'block' }}
        />
        <div style={{ lineHeight: 1.1 }}>
          <div className="font-serif" style={{
            fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em',
            fontFamily: 'Fraunces, serif',
          }}>
            {t.brand}
          </div>
          <div className="font-mono" style={{
            fontSize: 10,
            letterSpacing: lang === 'hi' ? 0 : '.16em',
            color: 'var(--muted)',
            textTransform: lang === 'hi' ? 'none' : 'uppercase',
            marginTop: 1, fontWeight: 500,
          }}>
            {t.brandSub}
          </div>
        </div>
      </div>

      {/* Center: Status pills — exact match to original */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '7px 16px', borderRadius: 999,
        background: '#F7F8FA', border: '1px solid var(--line-soft)',
        fontSize: 12,
      }}>
        <StatusDot active={stats.ready > 0} />
        <span style={{ color: 'var(--ink-2)' }}>
          <strong style={{ fontWeight: 600, color: 'var(--ink)' }}>{stats.ready}</strong>
          {' '}{lang === 'hi' ? 'फ़्रेम तैयार' : (stats.ready === 1 ? 'frame ready' : 'frames ready')}
        </span>

        {stats.processing > 0 && (
          <>
            <span style={{ color: 'rgba(15,17,21,0.2)' }}>·</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
              <span style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'var(--accent)',
                animation: 'pulseOpacity 1.2s infinite',
              }} />
              {stats.processing} {lang === 'hi' ? 'एन्हांस हो रहा' : 'enhancing'}
            </span>
          </>
        )}

        <span style={{ color: 'rgba(15,17,21,0.2)' }}>·</span>
        <StatusDot active={!!agency.trim()} color={agency.trim() ? 'var(--success)' : 'var(--muted)'} />
        <span style={{ color: agency.trim() ? 'var(--ink-2)' : 'var(--muted)' }}>
          {agency.trim() ? t.agencySet : t.agencyPending}
        </span>
      </div>

      {/* Right: Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Language toggle */}
        <div style={{
          display: 'flex', background: '#F7F8FA',
          borderRadius: 999, padding: 3,
          border: '1px solid var(--line-soft)',
        }}>
          {['en', 'hi'].map(l => (
            <button key={l} onClick={() => setLang(l)} style={{
              padding: '6px 13px', borderRadius: 999,
              border: 'none', cursor: 'pointer',
              fontFamily: l === 'hi' ? "'Noto Sans Devanagari'" : 'Inter',
              fontSize: 11.5,
              letterSpacing: l === 'hi' ? 0 : '.08em',
              textTransform: l === 'hi' ? 'none' : 'uppercase',
              background: lang === l ? 'var(--ink)' : 'transparent',
              color: lang === l ? '#fff' : 'var(--ink-2)',
              transition: 'all .15s', fontWeight: 600,
            }}>
              {l === 'en' ? 'EN' : 'हिंदी'}
            </button>
          ))}
        </div>

        {/* Reset */}
        <button onClick={onReset} style={{
          background: 'transparent',
          border: '1px solid var(--line)',
          padding: '8px 14px', borderRadius: 999,
          fontSize: 12, fontFamily: 'inherit',
          color: 'var(--ink)', cursor: 'pointer', fontWeight: 500,
        }}>
          {t.reset}
        </button>

        <div style={{ width: 1, height: 20, background: 'var(--line)' }} />

        {/* User avatar + mobile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'var(--yellow)', color: 'var(--ink)',
            display: 'grid', placeItems: 'center',
            fontSize: 11, fontWeight: 700,
          }}>
            {APP_CONFIG.userInitials}
          </div>
          <div style={{ fontSize: 12, lineHeight: 1.2 }}>
            <div style={{ fontWeight: 600 }}>{agencyName || APP_CONFIG.userName}</div>
            <div className="font-mono" style={{
              color: 'var(--muted)', fontSize: 10,
              letterSpacing: lang === 'hi' ? 0 : '.1em',
            }}>
              {mobile || APP_CONFIG.userStudio}
            </div>
          </div>
        </div>

        {/* Logout */}
        {mobile && (
          <>
            <div style={{ width: 1, height: 20, background: 'var(--line)' }} />
            <button onClick={logout} title="Logout" style={{
              background: 'transparent',
              border: '1px solid var(--line)',
              padding: '7px 12px', borderRadius: 999,
              fontSize: 12, fontFamily: 'inherit',
              color: 'var(--muted)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 5,
              fontWeight: 500,
              transition: 'all .15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.borderColor = 'rgba(209,58,43,.3)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--line)' }}
            >
              <LogoutIcon style={{ width: 12, height: 12 }} />
              {lang === 'hi' ? 'लॉगआउट' : 'Logout'}
            </button>
          </>
        )}
      </div>
    </header>
  )
}

function LogoutIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
}

function StatusDot({ active, color }) {
  return (
    <span style={{
      width: 6, height: 6, borderRadius: '50%',
      background: color || (active ? 'var(--success)' : 'var(--muted)'),
      opacity: active ? 1 : .4,
    }} />
  )
}
