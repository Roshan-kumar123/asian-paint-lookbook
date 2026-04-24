import { useCallback } from 'react'

export function useEnhanceImage() {
  const enhance = useCallback((url) => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        try {
          const MAX = 1200
          let { width: w, height: h } = img
          if (w > MAX) { h = Math.round(h * MAX / w); w = MAX }
          const canvas = document.createElement('canvas')
          canvas.width  = w
          canvas.height = h
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, w, h)
          const id = ctx.getImageData(0, 0, w, h)
          const d  = id.data
          for (let i = 0; i < d.length; i += 4) {
            d[i]   = Math.min(255, Math.round((d[i]   - 128) * 1.08 + 128) * 1.18)
            d[i+1] = Math.min(255, Math.round((d[i+1] - 128) * 1.08 + 128) * 1.10)
            d[i+2] = Math.min(255, Math.round((d[i+2] - 128) * 1.08 + 128) * 1.05)
          }
          ctx.putImageData(id, 0, 0)
          canvas.toBlob((blob) => {
            if (blob) resolve(URL.createObjectURL(blob))
            else resolve(url)
          }, 'image/jpeg', 0.92)
        } catch {
          resolve(url)
        }
      }
      img.onerror = () => resolve(url)
      img.src = url
    })
  }, [])

  return enhance
}
