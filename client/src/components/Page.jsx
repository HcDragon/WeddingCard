import { useEffect, useRef, useState } from 'react'
import { burst } from '../animations.js'

// Where the light and water sit on each painting, in % of the painting's height and width.
const effects = {
  temple: [
    ['flame', 63, 74, 26], ['flame', 42, 55, 9], ['flame', 54, 51, 9], ['flame', 41, 87, 8], ['flame', 55, 92, 8],
  ],
  hands: [['halo', 54, 66, 60]],
  garland: [['halo', 52, 42, 70], ...sparks(8)],
  together: sparks(12),
  feet: [['ripple', 39, 84, 34], ['ripple', 61, 86, 38], ['ripple', 50, 70, 26]],
}

const flyers = { temple: ['bird', 'bird', 'bird'], hands: ['butterfly', 'butterfly'], garland: ['butterfly'], feet: ['butterfly', 'butterfly'] }

const Flyer = ({ kind }) => (
  <svg className={`flyer ${kind}`} viewBox="0 0 24 24">
    {kind === 'bird'
      ? <path d="M2 7q6-1 10 5 4-6 10-5" />
      : <><path d="M12 12C9 3 1 2 2 8c1 4 5 5 10 4-6 1-8 4-6 7s6 0 6-7z" /><path d="M12 12c3-9 11-10 10-4-1 4-5 5-10 4 6 1 8 4 6 7s-6 0-6-7z" /></>}
  </svg>
)

function sparks(count) {
  return Array.from({ length: count }, (_, i) => ['spark', 8 + (84 * i) / (count - 1), 45 + ((i * 37) % 45), 1.6])
}

const phone = matchMedia('(max-width: 600px)').matches

export default function Page({ art, children }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)

  // Load each painting shortly before it is needed, to spare mobile data.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const painting = new Image()
      painting.src = `/assets/${art}${phone ? '-phone' : ''}.webp`
      painting.decode().catch(() => {}).then(() => setNear(true)) // decode first, so scrolling does not wait for it
    }, { rootMargin: '250% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [art])

  return (
    <section ref={ref} className={`page ${art} ${near ? 'near' : ''}`}>
      <div className="fx" aria-hidden="true" onClick={e => burst(e, 18, 0.7)}>
        {effects[art].map(([kind, x, y, size], i) => (
          <i key={i} className={kind} style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` }} />
        ))}
        {flyers[art]?.map((kind, i) => <Flyer key={i} kind={kind} />)}
      </div>
      <div className="in">{children}</div>
    </section>
  )
}
