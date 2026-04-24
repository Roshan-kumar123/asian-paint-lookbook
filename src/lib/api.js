const BASE   = import.meta.env.VITE_API_BASE || 'https://konne.whilter.ai'
const ORG_ID = import.meta.env.VITE_ORG_ID  || 'org123'

export async function uploadImage(file, phoneNumber) {
  const base64 = await fileToBase64(file)
  const res = await fetch(`${BASE}/api/tools-service/portfolio/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phoneNumber,
      orgId: ORG_ID,
      images: [{ base64, filename: file.name }],
    }),
  })
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`)
  const data = await res.json()
  if (!data.success || !data.uploaded?.[0]?.url) throw new Error('Upload response missing URL')
  return data.uploaded[0].url
}

export async function transformImage(s3Url) {
  const res = await fetch(`${BASE}/api/image-gen/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_prompt: SYSTEM_PROMPT,
      image_url: s3Url,
    }),
  })
  if (!res.ok) throw new Error(`Transform failed: ${res.status}`)
  const data = await res.json()
  if (!data.success || !data.image_url) throw new Error('Transform response missing image_url')
  return data.image_url
}

// API #3: Save per-image metadata after transform — links image to room/finish/product
// Called automatically after transform; user can call again when they edit the fields
export async function addPortfolioEntry({ phoneNumber, imageUrl, originalUrl, room, finish, product }) {
  const res = await fetch(`${BASE}/api/tools-service/portfolio/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phoneNumber,
      orgId: ORG_ID,
      image_url: imageUrl,
      original_url: originalUrl,
      room_type: room || '',
      headline: finish || '',
      body: product || '',
    }),
  })
  if (!res.ok) {
    if (import.meta.env.DEV) console.warn(`[addPortfolioEntry] ${res.status}`)
    throw new Error(`Portfolio add failed: ${res.status}`)
  }
  const data = await res.json()
  if (!data.success) throw new Error('Portfolio add returned success=false')
  return data
}

export async function generateLookbook(readyImages, agencyName, contactNo) {
  const images = readyImages.map(img => ({
    image_url: img.enhanced,
  }))
  const res = await fetch(`${BASE}/api/tools-service/generate/direct`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      images,
      title: 'PORTFOLIO',
      subtitle: `by ${agencyName}`,
      customer_name: agencyName,
      site_name: 'Villa No. 17',
      contact_no: contactNo || '',
      tagline: '',
      intro_heading: '',
      intro_body: '',
    }),
  })
  if (!res.ok) throw new Error(`Generate failed: ${res.status}`)
  const data = await res.json()
  if (!data.success || !data.pdf_url) throw new Error('Generate response missing pdf_url')
  return { pdfUrl: data.pdf_url, pageCount: data.page_count }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}


const SYSTEM_PROMPT = `Use the provided photo as the base reference image. Do not change the wall structure, dimensions, layout, or camera angle. The painted wall must remain exactly as in the original photo because it is the hero feature of the image.

CRITICAL CLEANUP INSTRUCTIONS — APPLY BEFORE STYLING:
- Remove ALL visible wiring, electrical cables, conduits, wire runs, junction boxes, exposed pipes, switch boxes, or any raw construction elements from the walls, ceiling, and floor.
- Digitally inpaint these removed areas to match the surrounding painted wall surface seamlessly.
- The final image must show zero visible wiring or utility infrastructure anywhere in the scene.

Transform the image into a high-end interior design lookbook photograph. Enhance the scene with professional architectural photography lighting, soft natural daylight from one side, balanced shadows, and realistic interior ambience.

Add tasteful minimal interior props that complement the painted wall without covering it, such as:
- a modern lounge chair or bench
- a small designer side table
- a neutral textured rug
- a ceramic vase with dried pampas or minimal greenery
- a floor lamp with warm ambient light

The wall must remain fully visible and be the centerpiece of the composition. Apply interior styling similar to premium design magazines like Architectural Digest style photography.

Improve camera quality, sharpness, dynamic range, color balance, and perspective correction to look like it was shot using a professional DSLR with a wide-angle architectural lens. Use neutral, elegant tones so the painted wall becomes the focal point.

Output as ultra-realistic, high resolution, editorial interior photography, professional lookbook style, soft shadows, cinematic lighting, clean modern staging.

STRICT RULES — DO NOT:
- Change the wall design, painting pattern, room structure, camera angle, perspective, or wall dimensions.
- Crop or move the wall.
- Cover the painted wall with furniture or objects.
- Include unrealistic decorations, clutter, or excessive props.
- Leave any wiring, cables, conduits, or raw construction elements visible anywhere in the final image.`
