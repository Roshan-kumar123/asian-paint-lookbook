import { useState, useCallback } from 'react'
import { useLang } from '../context/LangContext'
import Slot from './Slot'
import Sidebar from './Sidebar'
import SlotPreviewModal from './SlotPreviewModal'

export default function Workspace({
  images, agency, setAgency, stats, canGenerate, generating,
  isDragging, onAddFiles, onRetry, onRemove, onGenerate, onUpdateSlotMeta, onOpenPicker
}) {
  const { lang, t } = useLang()
  const filled = images.filter(Boolean).length
  const [previewSlot, setPreviewSlot] = useState(null)
  const handlePreviewClose = useCallback(() => setPreviewSlot(null), [])

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        minHeight: 0,
        background: isDragging ? 'var(--bg-2)' : 'var(--bg)',
        transition: 'background .15s',
      }}
    >
      {/* ── Left: workspace section ── */}
      <section style={{
        padding: '22px 30px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        minHeight: 0,
        overflow: 'auto',
      }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexShrink: 0 }}>
          <div>
            <div className="font-mono" style={{
              fontSize: 11,
              letterSpacing: lang === 'hi' ? 0 : '.16em',
              color: 'var(--muted)',
              textTransform: lang === 'hi' ? 'none' : 'uppercase',
              marginBottom: 6, fontWeight: 500,
            }}>
              {t.workspaceLabel}
            </div>
            <h1 className="font-serif" style={{
              fontWeight: 600, fontSize: 44, lineHeight: 1.02,
              letterSpacing: '-0.02em', fontFamily: 'Fraunces, serif',
            }}>
              {t.composeTen}{' '}
              <span style={{ fontStyle: lang === 'hi' ? 'normal' : 'italic', color: 'var(--accent)' }}>
                {t.ten}
              </span>
              {' '}{t.moments}
            </h1>
            <p style={{ marginTop: 8, color: 'var(--ink-2)', fontSize: 14, maxWidth: 560, lineHeight: 1.5 }}>
              {t.tagline}
            </p>
          </div>

          {/* Frame counter */}
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div className="font-serif" style={{
              fontSize: 54, lineHeight: .9, letterSpacing: '-0.03em',
              fontWeight: 600, fontFamily: 'Fraunces, serif',
            }}>
              {String(filled).padStart(2, '0')}
              <span style={{ color: 'var(--muted)', fontWeight: 400 }}>/10</span>
            </div>
            <div className="font-mono" style={{
              fontSize: 10,
              letterSpacing: lang === 'hi' ? 0 : '.14em',
              color: 'var(--muted)',
              textTransform: lang === 'hi' ? 'none' : 'uppercase',
              marginTop: 2, fontWeight: 500,
            }}>
              {t.framesPlaced}
            </div>
          </div>
        </div>

        {/* Slot grid */}
        <div style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
          gap: 11,
          minHeight: 0,
        }}>
          {images.map((img, i) => (
            <Slot
              key={i}
              index={i}
              image={img}
              onOpenPicker={onOpenPicker}
              onRetry={() => onRetry(i)}
              onRemove={() => onRemove(i)}
              onPreview={img?.status === 'ready' ? () => setPreviewSlot({ image: img, index: i }) : undefined}
              onMetaChange={img?.status === 'ready' ? (meta) => onUpdateSlotMeta(i, meta) : undefined}
            />
          ))}
        </div>
      </section>

      {/* ── Right: sidebar ── */}
      <Sidebar
        agency={agency}
        setAgency={setAgency}
        stats={stats}
        filled={filled}
        canGenerate={canGenerate}
        generating={generating}
        onOpenPicker={onOpenPicker}
        onAddFiles={onAddFiles}
        onGenerate={onGenerate}
      />

      {/* Slot preview modal */}
      {previewSlot && (
        <SlotPreviewModal
          image={previewSlot.image}
          index={previewSlot.index}
          onClose={handlePreviewClose}
        />
      )}
    </div>
  )
}
