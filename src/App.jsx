import { useState, useCallback, useRef, useEffect } from 'react'
import { LangProvider } from './context/LangContext'
import { useAuth } from './context/AuthContext'
import { uploadImage, transformImage, addPortfolioEntry, generateLookbook } from './lib/api'
import { APP_CONFIG } from './lib/config'
import TopBar from './components/TopBar'
import GuideBanner from './components/GuideBanner'
import Workspace from './components/Workspace'
import PreviewOverlay from './components/PreviewOverlay'
import MobileGate from './components/MobileGate'

const MAX_SLOTS = 10
const MAX_FILE_BYTES = APP_CONFIG.maxFileSizeMB * 1024 * 1024
const emptySlots = () => Array(MAX_SLOTS).fill(null)

function AppInner() {
  const { mobile, agencyName, saveProfile } = useAuth()
  const [images, setImages]           = useState(emptySlots)
  const [agency, setAgencyState]      = useState(agencyName || '')

  // Sync agency input when agencyName becomes available (after gate closes)
  useEffect(() => {
    if (agencyName) setAgencyState(prev => prev || agencyName)
  }, [agencyName])

  // Keep AuthContext + localStorage in sync when user edits agency in-app
  const setAgency = useCallback((val) => {
    setAgencyState(val)
    saveProfile(mobile, val)
  }, [mobile, saveProfile])
  const [generating, setGenerating]   = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [isDragging, setIsDragging]   = useState(false)
  const [pdfUrl, setPdfUrl]           = useState(null)
  const [generateError, setGenerateError] = useState(null)
  const fileInputRef = useRef(null)

  const filled = images.filter(Boolean)
  const stats = {
    ready:      filled.filter(i => i.status === 'ready').length,
    processing: filled.filter(i => i.status === 'processing').length,
    failed:     filled.filter(i => i.status === 'failed').length,
  }
  const canGenerate = stats.ready >= 1 && agency.trim().length > 0

  const imagesRef = useRef(images)
  useEffect(() => { imagesRef.current = images }, [images])

  // Process a single slot: upload → transform → save metadata
  const processSlot = useCallback(async (slotIdx, file, originalUrl) => {
    if (!mobile) return
    try {
      const s3Url = await uploadImage(file, mobile)

      setImages(curr => {
        const c = [...curr]
        if (c[slotIdx]?.original === originalUrl) {
          c[slotIdx] = { ...c[slotIdx], s3Url }
        }
        return c
      })

      const enhancedUrl = await transformImage(s3Url)

      // Save metadata entry — best-effort, don't fail the slot if this errors
      addPortfolioEntry({
        phoneNumber: mobile,
        imageUrl: enhancedUrl,
        originalUrl: s3Url,
        room: '', finish: '', product: '',
      }).catch(() => {/* non-blocking */})

      setImages(curr => {
        const c = [...curr]
        if (c[slotIdx]?.original === originalUrl) {
          c[slotIdx] = { ...c[slotIdx], enhanced: enhancedUrl, status: 'ready', room: '', finish: '', product: '' }
        }
        return c
      })
    } catch {
      setImages(curr => {
        const c = [...curr]
        if (c[slotIdx]?.original === originalUrl) {
          c[slotIdx] = { ...c[slotIdx], status: 'failed' }
        }
        return c
      })
    }
  }, [mobile])

  const handleAddFiles = useCallback((fileList) => {
    const files = Array.from(fileList).filter(f => {
      if (!f.type.match(/^image\//)) return false
      if (f.size > MAX_FILE_BYTES) {
        setGenerateError(`"${f.name}" exceeds the ${APP_CONFIG.maxFileSizeMB} MB limit and was skipped.`)
        return false
      }
      return true
    })
    if (!files.length) return

    // Compute assignments from current snapshot (outside updater = no StrictMode double-fire)
    const current = imagesRef.current
    const emptyIndices = []
    for (let i = 0; i < MAX_SLOTS; i++) {
      if (!current[i]) emptyIndices.push(i)
    }
    if (!emptyIndices.length) return

    const toProcess = files.slice(0, emptyIndices.length)
    const assignments = toProcess.map((file, n) => ({
      slotIdx: emptyIndices[n],
      file,
      originalUrl: URL.createObjectURL(file),
      delay: n * 300,
    }))

    setImages(prev => {
      const next = [...prev]
      assignments.forEach(({ slotIdx, file, originalUrl }) => {
        next[slotIdx] = {
          original: originalUrl,
          enhanced: null,
          s3Url: null,
          status: 'processing',
          name: file.name,
          file,
        }
      })
      return next
    })

    assignments.forEach(({ slotIdx, file, originalUrl, delay }) => {
      setTimeout(() => processSlot(slotIdx, file, originalUrl), delay)
    })
  }, [processSlot])

  const handleRetry = useCallback((idx) => {
    const img = imagesRef.current[idx]
    if (!img) return

    setImages(prev => {
      const next = [...prev]
      if (next[idx]) next[idx] = { ...next[idx], status: 'processing', enhanced: null }
      return next
    })

    if (img.s3Url) {
      transformImage(img.s3Url)
        .then(enhancedUrl => {
          setImages(curr => {
            const c = [...curr]
            if (c[idx]?.original === img.original) {
              c[idx] = { ...c[idx], enhanced: enhancedUrl, status: 'ready' }
            }
            return c
          })
        })
        .catch(() => {
          setImages(curr => {
            const c = [...curr]
            if (c[idx]?.original === img.original) {
              c[idx] = { ...c[idx], status: 'failed' }
            }
            return c
          })
        })
    } else if (img.file) {
      processSlot(idx, img.file, img.original)
    }
  }, [processSlot])

  // Update room/finish/product for a slot and re-sync with backend
  const handleUpdateSlotMeta = useCallback((idx, meta) => {
    setImages(prev => {
      const next = [...prev]
      if (next[idx]) next[idx] = { ...next[idx], ...meta }
      return next
    })
    // Re-save to backend with updated metadata (best-effort)
    const img = imagesRef.current[idx]
    if (img?.enhanced && img?.s3Url) {
      addPortfolioEntry({
        phoneNumber: mobile,
        imageUrl: img.enhanced,
        originalUrl: img.s3Url,
        room:    meta.room    ?? img.room    ?? '',
        finish:  meta.finish  ?? img.finish  ?? '',
        product: meta.product ?? img.product ?? '',
      }).catch(() => {/* non-blocking */})
    }
  }, [mobile])

  const handleRemove = useCallback((idx) => {
    setImages(prev => {
      const next = [...prev]
      const removed = next[idx]
      if (removed?.original?.startsWith('blob:')) URL.revokeObjectURL(removed.original)
      next[idx] = null
      return next
    })
  }, [])

  const handleGenerate = useCallback(async () => {
    if (!canGenerate) return
    setGenerating(true)
    setGenerateError(null)
    const readyImages = images.filter(i => i && i.status === 'ready')
    try {
      const { pdfUrl: url } = await generateLookbook(readyImages, agency.trim(), mobile)
      setPdfUrl(url)
      setShowPreview(true)
    } catch (err) {
      setGenerateError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setGenerating(false)
    }
  }, [canGenerate, images, agency, mobile])

  const handleReset = useCallback(() => {
    setImages(prev => {
      prev.forEach(im => {
        if (!im) return
        if (im.original?.startsWith('blob:')) URL.revokeObjectURL(im.original)
      })
      return emptySlots()
    })
    setAgency(agencyName || '')
    setGenerating(false)
    setShowPreview(false)
    setPdfUrl(null)
    setGenerateError(null)
  }, [agencyName, setAgency])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    handleAddFiles(e.dataTransfer.files)
  }, [handleAddFiles])

  return (
    <div
      style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={e => {
          handleAddFiles(e.target.files)
          e.target.value = ''
        }}
      />

      <TopBar stats={stats} agency={agency} onReset={handleReset} />

      <GuideBanner
        hasImages={stats.ready > 0}
        hasAgency={agency.trim().length > 0}
      />

      {generateError && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 24px',
          background: '#FFF3F2',
          borderBottom: '1px solid rgba(209,58,43,.2)',
          flex: '0 0 auto',
          animation: 'slideDown .3s ease-out',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            background: 'var(--danger)', color: '#fff',
            display: 'grid', placeItems: 'center', flexShrink: 0,
          }}>
            <ErrorIcon style={{ width: 12, height: 12 }} />
          </div>
          <span style={{ fontSize: 13.5, color: 'var(--danger)', fontWeight: 500 }}>
            {generateError}
          </span>
          <button
            onClick={() => setGenerateError(null)}
            style={{
              marginLeft: 'auto', background: 'none', border: 'none',
              cursor: 'pointer', color: 'var(--danger)', padding: 4,
            }}
          >
            <DismissIcon style={{ width: 12, height: 12 }} />
          </button>
        </div>
      )}

      <Workspace
        images={images}
        agency={agency}
        setAgency={setAgency}
        stats={stats}
        canGenerate={canGenerate}
        generating={generating}
        isDragging={isDragging}
        onAddFiles={handleAddFiles}
        onRetry={handleRetry}
        onRemove={handleRemove}
        onGenerate={handleGenerate}
        onUpdateSlotMeta={handleUpdateSlotMeta}
        onOpenPicker={() => {
          if (fileInputRef.current) {
            fileInputRef.current.value = ''
            fileInputRef.current.click()
          }
        }}
      />

      {showPreview && (
        <PreviewOverlay
          images={images}
          agency={agency}
          pdfUrl={pdfUrl}
          onClose={() => setShowPreview(false)}
          onStartNew={handleReset}
        />
      )}

      {/* Mobile gate — blocks app if no mobile number */}
      {!mobile && <MobileGate />}
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <AppInner />
    </LangProvider>
  )
}

function ErrorIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M18 6L6 18M6 6l12 12" /></svg>
}
function DismissIcon({ style }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={style}><path d="M18 6L6 18M6 6l12 12" /></svg>
}
