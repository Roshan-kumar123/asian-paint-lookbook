import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          height: '100vh', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '24px', background: '#FAFAFB', fontFamily: 'Inter, sans-serif',
        }}>
          <img src="/asian-paints-logo.avif" alt="Asian Paints" style={{ height: 40, marginBottom: 24 }} />
          <div style={{
            maxWidth: 440, background: '#fff', borderRadius: 16,
            padding: '32px', textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,.08)',
            border: '1px solid rgba(209,58,43,.15)',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: '#FFF3F2', margin: '0 auto 16px',
              display: 'grid', placeItems: 'center',
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--danger,#D13A2B)" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <h2 style={{
              fontSize: 20, fontWeight: 600, color: '#0F1115',
              marginBottom: 8, letterSpacing: '-.01em',
            }}>
              Something went wrong
            </h2>
            <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.5, marginBottom: 20 }}>
              An unexpected error occurred. Please refresh the page to continue.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: '#FFC528', color: '#0F1115',
                border: 'none', borderRadius: 999,
                padding: '12px 28px', fontSize: 14,
                fontFamily: 'inherit', fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Refresh page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
