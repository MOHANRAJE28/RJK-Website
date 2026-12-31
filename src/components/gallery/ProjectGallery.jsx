import { useEffect, useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'

export default function ProjectGallery({ images }) {
  const [index, setIndex] = useState(-1)
  useEffect(() => {
    if (index < 0) return undefined
    window.__rjkLenis?.stop()
    return () => window.__rjkLenis?.start()
  }, [index])
  if (!images?.length) return null
  const slides = images.map(({ src, alt, caption }) => ({ src, alt, description: caption || alt }))
  return <div className="gallery-grid">{images.map((image, photoIndex) => <button type="button" className="gallery-item" key={image.src} onClick={() => setIndex(photoIndex)} aria-label={`Open photo ${photoIndex + 1}: ${image.alt}`}><img src={image.src} alt={image.alt} loading="lazy"/></button>)}
    <Lightbox open={index >= 0} close={() => setIndex(-1)} index={index} slides={slides} plugins={[Zoom]} on={{ view: ({ index: nextIndex }) => setIndex(nextIndex) }} />
  </div>
}
