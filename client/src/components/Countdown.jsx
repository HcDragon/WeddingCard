import { useEffect, useRef, useState } from 'react'
import { weddingDay } from '../content.js'
import { gsap, MOTION_OK, useGSAP } from '../gsap.js'

const target = Date.parse(weddingDay)
const secondsLeft = () => Math.floor((target - Date.now()) / 1000)

function Unit({ value, label }) {
  const digits = useRef(null)
  useGSAP(() => {
    if (matchMedia(MOTION_OK).matches)
      gsap.from(digits.current, { rotationX: -90, opacity: 0, duration: 0.45, ease: 'back.out(1.6)', transformPerspective: 300 })
  }, [value])
  return <div><b ref={digits}>{value}</b>{label}</div>
}

export default function Countdown() {
  const [left, setLeft] = useState(secondsLeft)
  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (left <= -86400) return <p className="today">शुभ विवाह सम्पन्न</p>
  if (left <= 0) return <p className="today">आज शुभ विवाह है</p>

  const two = n => String(n).padStart(2, '0')
  return (
    <div id="count" role="timer" data-reveal>
      <Unit value={Math.floor(left / 86400)} label="दिन" />
      <Unit value={two(Math.floor(left / 3600) % 24)} label="घंटे" />
      <Unit value={two(Math.floor(left / 60) % 60)} label="मिनट" />
      <Unit value={two(left % 60)} label="सेकंड" />
    </div>
  )
}
