import { useRef } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../gsap.js'

const count = matchMedia('(min-width: 700px)').matches ? 24 : 14

export default function Petals() {
  const box = useRef(null)

  useGSAP(() => {
    const { random } = gsap.utils
    gsap.matchMedia().add(MOTION_OK, () => {
      const falls = gsap.timeline()
      for (const petal of box.current.children) {
        gsap.set(petal, { left: `${random(0, 100)}%`, scale: random(0.7, 1.3) })
        falls.to(petal, { y: () => innerHeight + 60, duration: random(8, 16), ease: 'none', repeat: -1, repeatRefresh: true }, random(0, 9))
        gsap.to(petal, { x: random(30, 90), duration: random(2, 4), ease: 'sine.inOut', repeat: -1, yoyo: true })
        gsap.to(petal, { rotation: 360, rotationX: 360, duration: random(4, 9), ease: 'none', repeat: -1 })
      }
      // Scrolling stirs the air: petals rush, then settle back to a drift.
      const settle = gsap.to(falls, { timeScale: 1, duration: 1.4, paused: true })
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: self => {
          const speed = 1 + Math.min(4, Math.abs(self.getVelocity()) / 600)
          if (speed <= falls.timeScale()) return
          falls.timeScale(speed)
          settle.invalidate().restart()
        },
      })
    })
  })

  return <div className="petals" ref={box} aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} />)}</div>
}
