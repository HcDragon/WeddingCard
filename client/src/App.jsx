import { useEffect, useRef, useState } from 'react'
import { buildInvitation, stopWatching, warmUp } from './animations.js'
import Countdown from './components/Countdown.jsx'
import Events from './components/Events.jsx'
import Gate from './components/Gate.jsx'
import Mandala from './components/Mandala.jsx'
import Page from './components/Page.jsx'
import Petals from './components/Petals.jsx'
import { bride, children, groom, hosts, invitation, phones, relatives, shlok, venueNote, whatsapp } from './content.js'
import { gsap, MOTION_OK, useGSAP } from './gsap.js'

const Lines = ({ of }) => of.map((line, i) => <span className="line" key={i}>{line}</span>)

const Family = ({ title, names }) => (
  <>
    <h2 data-reveal>{title}</h2>
    <ul data-list>{names.map(name => <li key={name}>{name}</li>)}</ul>
  </>
)

const Families = ({ of }) => of.map((group, i) => (
  <div key={group.title}>
    {i > 0 && <hr />}
    <Family {...group} />
  </div>
))

export default function App() {
  const [opened, setOpened] = useState(false)
  const main = useRef(null)
  const hero = useRef(null)
  const stopWarmUp = useRef(null)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    document.documentElement.classList.toggle('locked', !opened)
  }, [opened])

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      hero.current = buildInvitation()
      stopWarmUp.current = warmUp()
      return () => {
        stopWarmUp.current()
        hero.current = null
        stopWatching()
      }
    })
  }, { scope: main })

  function open() {
    stopWarmUp.current?.()
    setOpened(true)
    hero.current?.play()
  }

  return (
    <>
      <Gate onOpen={open} />
      <Petals />

      <main ref={main} inert={!opened}>
        <Page art="temple">
          <h2 className="ganesh">श्री गणेशाय नमः</h2>
          <div className="ganesha">
            <div className="rays" />
            <img src="/assets/ganesha.webp" alt="श्री गणेश" width="700" height="698" />
          </div>
          <p className="shlok"><Lines of={shlok} /></p>
          <div className="cue" aria-hidden="true"><i /></div>
        </Page>

        <Page art="hands">
          <Mandala />
          <p data-reveal>॥ शुभविवाह ॥</p>
          <h1 className="bride">{bride.name}</h1>
          <p className="soft small" data-reveal><Lines of={bride.family} /></p>
          <div className="knot">
            <img className="left" src="/assets/knot.webp" alt="" width="700" height="548" />
            <img className="right" src="/assets/knot.webp" alt="" width="700" height="548" />
          </div>
          <h1 className="groom">{groom.name}</h1>
          <p className="soft small" data-reveal><Lines of={groom.family} /></p>
          <div className="date">
            <span className="m">जनवरी</span>
            <span className="side">रविवार</span><b>24</b><span className="side">2027</span>
          </div>
          <p className="soft" data-words>दो परिवारों के स्नेहिल मिलन और इस मंगल परिणय में आपका हार्दिक स्वागत है।</p>
        </Page>

        <Page art="garland">
          <h2 data-reveal>मांगलिक कार्यक्रम</h2>
          <hr />
          <Events />
          <p className="soft" data-words>{venueNote}</p>
        </Page>

        <Page art="together">
          <Mandala />
          <Families of={hosts} />
        </Page>

        <Page art="feet">
          <p data-words>{invitation}</p>
          <hr />
          <Families of={relatives} />
        </Page>

        <Page art="hands">
          <h2 data-reveal>शुभ घड़ी की प्रतीक्षा</h2>
          <Countdown />
          <hr />
          <Family {...children} />
          <hr />
          <h2 data-reveal>संपर्क सूत्र</h2>
          <p data-reveal>{phones.map(p => <a className="btn" key={p.href} href={p.href}>{p.label}</a>)}</p>
          <p data-reveal><a className="btn" href={whatsapp} target="_blank" rel="noopener">WhatsApp पर उपस्थिति बताएं</a></p>
        </Page>
      </main>
    </>
  )
}
