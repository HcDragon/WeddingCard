import { useRef, useState } from 'react'
import { burst } from '../animations.js'
import { gsap, MOTION_OK, useGSAP } from '../gsap.js'

export default function Gate({ onOpen }) {
  const gate = useRef(null)
  const music = useRef(null)
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const [sealGone, setSealGone] = useState(false)
  const [playing, setPlaying] = useState(null) // null: there is no music file

  const { contextSafe } = useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('.seal > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.14, ease: 'power3.out', delay: 0.2 })
      gsap.to('.seal button', { scale: 1.05, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1.6 })
    })
  }, { scope: gate })

  const start = contextSafe(() => {
    setOpen(true)
    onOpen()
    music.current.volume = 0.4
    music.current.play().then(() => setPlaying(true)).catch(() => {})

    if (!matchMedia(MOTION_OK).matches) {
      gsap.set(gate.current, { '--open': 1 })
      setDone(true)
      return setSealGone(true)
    }
    burst(gate.current.querySelector('button'))
    gsap.timeline({ onComplete: () => setDone(true) })
      .to('.seal', { opacity: 0, scale: 0.86, y: -30, duration: 0.6, ease: 'power2.in' })
      .call(() => setSealGone(true))
      .to(gate.current, { '--open': 1, duration: 2.2, ease: 'power3.inOut' }, 0.25)
      // The cloth sways inside the sliding curtain, its hem trailing behind.
      .to('.curtain.l i', { skewX: 4, duration: 0.8, ease: 'sine.inOut', repeat: 1, yoyo: true }, 0.8)
      .to('.curtain.r i', { skewX: -4, duration: 0.8, ease: 'sine.inOut', repeat: 1, yoyo: true }, 0.8)
  })

  const toggleMusic = () => {
    if (playing) music.current.pause()
    else music.current.play()
    setPlaying(!playing)
  }

  return (
    <>
      <div id="gate" ref={gate} className={`${open ? 'open' : ''} ${done ? 'done' : ''}`}>
        <div className="curtain l"><i /></div><div className="curtain r"><i /></div>
        {!sealGone && (
          <div className="seal">
            <img src="/assets/ganesha.webp" alt="श्री गणेश" width="700" height="698" />
            <p>॥ शुभ विवाह ॥</p>
            <h2>दीक्षा संग वैभव</h2>
            <button className="btn" onClick={start} disabled={open}>निमंत्रण खोलें</button>
          </div>
        )}
      </div>
      <audio ref={music} src="/assets/music.mp3" loop preload="none" />
      {playing !== null && (
        <button id="mute" className="btn" aria-label="संगीत" aria-pressed={playing} onClick={toggleMusic}>♪</button>
      )}
    </>
  )
}
