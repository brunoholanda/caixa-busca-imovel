import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'

interface PropertyImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
}

function ImageFallback({ className }: { className: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-brand-soft via-mist to-accent-soft text-ink-soft ${className}`}
    >
      <div className="flex flex-col items-center gap-1.5 px-3 text-center">
        <ImageOff size={22} />
        <span className="text-xs">Sem foto disponível</span>
      </div>
    </div>
  )
}

export function PropertyImage({
  src,
  alt,
  className = '',
  imgClassName = '',
}: PropertyImageProps) {
  const [failed, setFailed] = useState(!src)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setFailed(!src)
    setLoaded(false)
  }, [src])

  if (failed) {
    return <ImageFallback className={className} />
  }

  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-mist via-white to-brand-soft" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  )
}

interface PropertyGalleryProps {
  photos: string[]
  alt: string
}

export function PropertyGallery({ photos, alt }: PropertyGalleryProps) {
  const [available, setAvailable] = useState<string[]>(
    photos.length > 0 ? [photos[0]] : [],
  )
  const [active, setActive] = useState(0)

  useEffect(() => {
    setAvailable(photos.length > 0 ? [photos[0]] : [])
    setActive(0)

    const extras = photos.slice(1)
    if (extras.length === 0) return

    let cancelled = false
    const loaders = extras.map(
      (src) =>
        new Promise<string | null>((resolve) => {
          const img = new Image()
          img.onload = () => resolve(src)
          img.onerror = () => resolve(null)
          img.referrerPolicy = 'no-referrer'
          img.src = src
        }),
    )

    void Promise.all(loaders).then((results) => {
      if (cancelled) return
      const found = results.filter((item): item is string => item !== null)
      if (found.length > 0) {
        setAvailable((prev) => [...prev, ...found])
      }
    })

    return () => {
      cancelled = true
    }
  }, [photos])

  if (available.length === 0) {
    return <ImageFallback className="aspect-[16/10] w-full rounded-2xl" />
  }

  const current = available[Math.min(active, available.length - 1)]

  return (
    <div className="space-y-2">
      <PropertyImage
        src={current}
        alt={`${alt} — foto ${active + 1}`}
        className="aspect-[16/10] w-full rounded-2xl"
      />

      {available.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {available.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                index === active
                  ? 'border-brand'
                  : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt={`${alt} miniatura ${index + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
