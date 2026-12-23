import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { burst, flipCards, tilt } from '../animations.js'
import { events } from '../content.js'

// Line drawings, 48 x 48. Each path is drawn on screen as its card arrives.
const icons = {
  kalash: [
    'M15 23h18M16 23c-7 4-7 15 2 19h12c9-4 9-15 2-19', 'M12 31c8 4 16 4 24 0', 'M24 6c-5 4-6 9-3 13h6c3-4 2-9-3-13z',
    'M20 21C15 20 11 16 11 11c5 1 8 4 9 10zM28 21c5-1 9-5 9-10-5 1-8 4-9 10z',
  ],
  mandap: [
    'M10 42V19M38 42V19M6 42h36', 'M7 19C15 17 21 13 24 6c3 7 9 11 17 13z',
    'M10 21c3 6 6 6 9 0 3 6 7 6 10 0 3 6 6 6 9 0', 'M19 42v-6h10v6',
  ],
  fire: [
    'M24 5c1 7 10 11 10 19a10 10 0 0 1-20 0c0-5 4-7 5-12 3 2 4 4 4 7 2-4 2-9 1-14z',
    'M24 21c3 3 4 5 4 7a4 4 0 0 1-8 0c0-2 2-4 4-7z', 'M8 37h32l-4 6H12z', 'M12 37l5-3M36 37l-5-3',
  ],
  feast: [
    'M7 25h34M10 25c0 9 5 15 14 15s14-6 14-15', 'M17 40l-2 3h18l-2-3', 'M12 25c2-6 7-8 12-8s10 2 12 8',
    'M17 12c-2-3 2-4 0-7M24 12c-2-3 2-4 0-7M31 12c-2-3 2-4 0-7',
  ],
}

function daysLeft(date) {
  const days = Math.ceil((Date.parse(`${date}T00:00:00+05:30`) - Date.now()) / 86400000)
  return days > 0 ? `${days} दिन शेष` : days === 0 ? 'आज' : ''
}

export default function Events() {
  const [open, setOpen] = useState(null)
  const grid = useRef(null)

  function toggle(i, li) {
    const next = open === i ? null : i
    flipCards(grid.current, () => flushSync(() => setOpen(next)), next !== null && li)
    // next frame, so the tap itself stays instant
    if (next !== null) requestAnimationFrame(() => burst(li.querySelector('svg'), 14, 0.55))
  }

  return (
    <>
      <p className="soft small" data-reveal>विवरण देखने के लिए कार्ड छुएं</p>
      <ol className="events" ref={grid}>
        {events.map((e, i) => (
          <li key={e.title} className={open === i ? 'open' : ''}>
            <div className="tile" onPointerMove={tilt} onPointerLeave={tilt}>
              <button aria-expanded={open === i} aria-controls={`event-${i}`} onClick={ev => toggle(i, ev.currentTarget.closest('li'))}>
                <svg viewBox="0 0 48 48" aria-hidden="true">{icons[e.icon].map(d => <path key={d} d={d} />)}</svg>
                <span className="title">{e.title}</span>
                <span className="day">{e.day}</span>
                <span className="plus" aria-hidden="true" />
              </button>
              <div className="details" id={`event-${i}`} hidden={open !== i}>
                {e.lines.map(line => <p key={line}>{line}</p>)}
                {e.venue && <p><strong>{e.venueLabel}:</strong> {e.venue}</p>}
                {daysLeft(e.date) && <p className="left-days">{daysLeft(e.date)}</p>}
                {e.map && <a className="btn" target="_blank" rel="noopener" href={e.map}>रास्ता देखें</a>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
