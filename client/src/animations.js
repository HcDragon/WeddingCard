import { Flip, gsap, MOTION_OK, ScrollTrigger, SplitText } from './gsap.js'

/* Keeping this at 60 fps:
   - animate only transforms and opacity on anything large, so the GPU does the work
   - use the browser's IntersectionObserver for "play when seen"; ScrollTrigger is only for
     effects tied to the scroll position, because it re-measures the page after each change
   - pause endless motion while it is off screen */

const each = (selector, fn) => gsap.utils.toArray(selector).forEach(fn)
let observers = []
let warming = false

// The first time a browser draws something new it can freeze for a moment. So while the closed
// curtains hide the page, scroll through it once to get that over with. Returns a stop function.
export function warmUp() {
  const root = document.documentElement
  const stop = () => {
    clearTimeout(timer)
    if (!warming) return
    warming = false
    root.classList.remove('warming')
    scrollTo(0, 0)
  }
  const step = () => {
    scrollBy(0, innerHeight * 0.6)
    if (scrollY + innerHeight >= root.scrollHeight - 2) timer = setTimeout(stop, 150)
    else timer = setTimeout(step, 50)
  }
  // Wait until the seal has finished appearing.
  let timer = setTimeout(() => {
    warming = true
    root.classList.add('warming')
    step()
  }, 1300)
  return stop
}

function watch(el, margin, fn) {
  const io = new IntersectionObserver(entries => fn(entries.at(-1).isIntersecting, io), { rootMargin: margin })
  io.observe(el)
  observers.push(io)
}

// Plays an animation once, when the element is a little way into the screen.
function whenSeen(el, animation) {
  animation.pause(0)
  watch(el, '0px 0px -12% 0px', (seen, io) => {
    if (!seen || warming) return
    io.disconnect()
    animation.play()
  })
}

// Endless motion that only runs while its element is on screen.
function loop(el, build) {
  const tl = gsap.timeline({ paused: true })
  build(tl)
  watch(el, '0px', seen => tl.paused(!seen))
}

// Builds everything while the curtains are still closed, so that opening them is smooth.
// Selectors are scoped to <main>. Returns the opening animation, waiting to be played.
export function buildInvitation() {
  observers = []
  names()
  cards()
  mandalas()

  each('[data-reveal]', el => whenSeen(el, gsap.from(el, { opacity: 0, y: 28, duration: 0.9, ease: 'power3.out' })))

  // Split by word, never by letter: Devanagari letters join up and break apart if split.
  each('[data-words]', el => {
    const { words } = SplitText.create(el, { type: 'words', aria: 'none' })
    whenSeen(el, gsap.from(words, { opacity: 0, y: 14, duration: 0.7, stagger: 0.05, ease: 'power2.out' }))
  })

  each('[data-list]', el =>
    whenSeen(el, gsap.from(el.children, { opacity: 0, y: 18, duration: 0.7, stagger: 0.09, ease: 'power2.out' })))

  each('hr', el => whenSeen(el, gsap.from(el, { scaleX: 0, duration: 1.1, ease: 'power3.inOut' })))

  paintings()
  return hero()
}

export const stopWatching = () => observers.forEach(io => io.disconnect())

function hero() {
  const { words } = SplitText.create('.shlok', { type: 'words', aria: 'none' })

  // Ganesha recedes gently as the page scrolls away.
  gsap.to('.ganesha', {
    scale: 0.86, ease: 'none',
    scrollTrigger: { trigger: '.temple', start: 'top top', end: 'bottom top', scrub: true },
  })

  each('.temple', el => loop(el, tl => tl
    .to('.rays', { rotation: 360, duration: 60, ease: 'none', repeat: -1 }, 0)
    .to('.cue i', { y: 9, duration: 0.9, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)))

  return gsap.timeline({ paused: true, delay: 0.8 })
    .from('.ganesh', { opacity: 0, y: -24, duration: 1, ease: 'power3.out' })
    .from('.ganesha img', { opacity: 0, scale: 0.7, y: 40, duration: 1.4, ease: 'back.out(1.5)' }, '<0.25')
    .from('.rays', { opacity: 0.01, duration: 1.6, ease: 'power2.out' }, '<0.2')
    .from(words, { opacity: 0, y: 16, duration: 0.8, stagger: 0.12, ease: 'power2.out' }, '<0.5')
    .from('.cue', { opacity: 0, duration: 0.8 }, '>-0.2')
}

// Bride from the left, groom from the right; then the two halves of the knot meet.
function names() {
  each('.bride, .groom', (el, i) => {
    whenSeen(el, gsap.from(el, { opacity: 0, x: i ? 90 : -90, duration: 1.3, ease: 'power3.out' }))
    // A gleam of gold passes over the name.
    loop(el, tl => tl.fromTo(el, { backgroundPosition: '100% 0' }, {
      backgroundPosition: '0% 0', duration: 2.2, ease: 'power1.inOut', repeat: -1, repeatDelay: 2.4,
    }, 1))
  })

  gsap.timeline({ scrollTrigger: { trigger: '.knot', start: 'top 92%', end: 'top 55%', scrub: 0.4 } })
    .from('.knot .left', { xPercent: -110, opacity: 0, rotation: -14, ease: 'power2.out' }, 0)
    .from('.knot .right', { xPercent: 110, opacity: 0, rotation: 14, ease: 'power2.out' }, 0)

  each('.date', el => whenSeen(el, gsap.timeline()
    .from('.date .m', { opacity: 0, y: 16, duration: 0.6 })
    .from('.date b', { opacity: 0, scale: 0.4, duration: 0.9, ease: 'back.out(2)' }, '<0.15')
    .from('.date .side', { scaleX: 0, opacity: 0, duration: 0.8, ease: 'power3.out' }, '<0.2')))
}

// Cards are dealt onto the page, then each icon draws itself.
function cards() {
  each('.events .tile', (tile, i) => whenSeen(tile, gsap.timeline()
    .from(tile, { opacity: 0, y: 70, scale: 0.8, rotation: i % 2 ? 9 : -9, duration: 0.9, ease: 'back.out(1.5)' }, (i % 2) * 0.15)
    .from(tile.querySelectorAll('path'), { drawSVG: '50% 50%', duration: 1.2, stagger: 0.12, ease: 'power2.inOut' }, 0.4)))
}

// Three rings bloom open and turn against each other as you scroll.
function mandalas() {
  each('.mandala', el => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.4 } })
    ;[...el.children].forEach((ring, i) => {
      tl.fromTo(ring, { rotation: 0 }, { rotation: i % 2 ? -80 : 80, duration: 1, ease: 'none' }, 0)
        .fromTo(ring, { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.08 + i * 0.06)
    })
  })
}

// Light and water on top of the paintings.
function paintings() {
  gsap.set('.fx i', { xPercent: -50, yPercent: -50 })
  each('.fx', fx => {
    const find = gsap.utils.selector(fx)
    loop(fx, tl => {
      find('.flame').forEach(el => tl.fromTo(el, { opacity: 0.45, scale: 0.85 }, {
        opacity: () => gsap.utils.random(0.7, 1), scale: () => gsap.utils.random(1, 1.25),
        duration: gsap.utils.random(0.25, 0.6), ease: 'sine.inOut', repeat: -1, yoyo: true, repeatRefresh: true,
      }, 0))
      find('.halo').forEach(el => tl.fromTo(el, { opacity: 0.3, scale: 0.92 }, {
        opacity: 0.85, scale: 1.08, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true,
      }, 0))
      find('.ripple').forEach((el, i) => tl.fromTo(el, { opacity: 0.9, scale: 0.15 }, {
        opacity: 0, scale: 1, duration: 3.6, ease: 'power1.out', repeat: -1,
      }, i * 0.9))
      find('.spark').forEach(el => tl.fromTo(el, { opacity: 0, y: 0 }, {
        keyframes: { opacity: [0, 1, 0], y: [0, -gsap.utils.random(40, 110)] },
        x: gsap.utils.random(-24, 24), duration: gsap.utils.random(3, 6), ease: 'sine.inOut', repeat: -1,
      }, gsap.utils.random(0, 4)))
      find('.flyer').forEach((el, i) => fly(tl, el, i, fx))
    })
  })
}

// Birds cross the sky; butterflies wander between the flowers.
function fly(tl, el, i, fx) {
  const { random } = gsap.utils
  const bird = el.classList.contains('bird')
  const at = (x, y) => ({ x: x * fx.offsetWidth, y: y * fx.offsetHeight })
  const path = bird
    ? [at(-0.1, 0.2 + i * 0.05), at(0.35, 0.02 + i * 0.06), at(0.7, 0.12 + i * 0.04), at(1.1, -0.1)]
    : [at(i ? 1.1 : -0.1, 0.5), at(i ? 0.75 : 0.2, 0.12), at(0.5, 0.3), at(i ? 0.2 : 0.8, 0.05), at(i ? -0.1 : 1.1, 0.4)]
  tl.fromTo(el, { opacity: 1 }, {
    opacity: 1, motionPath: { path, curviness: 1.4 },
    duration: bird ? 15 + i * 2 : 17, ease: 'none', repeat: -1, repeatDelay: random(2, 5),
  }, i * (bird ? 0.8 : 5))
  tl.to(el, {
    ...(bird ? { scaleY: 0.35 } : { scaleX: 0.25 }),
    duration: bird ? 0.32 : 0.2, ease: 'sine.inOut', repeat: -1, yoyo: true,
  }, 0)
}

// Opens or closes a card: everything glides from its old place to its new one.
let flip
export function flipCards(grid, update, opened) {
  if (!matchMedia(MOTION_OK).matches) return update()
  flip?.progress(1) // finish a card that is still moving
  const items = [...grid.children]
  const state = Flip.getState(items)
  const height = grid.offsetHeight
  update()
  const options = { duration: 0.6, ease: 'power3.inOut' }
  flip = gsap.timeline({ onComplete: refresh })
    .fromTo(grid, { height }, { height: grid.offsetHeight, ...options, clearProps: 'height' }, 0)
    .add(Flip.from(state, { absolute: true, ...options }), 0)
  if (opened) {
    flip.from(opened.querySelectorAll('.details > *'), { opacity: 0, y: 16, duration: 0.5, stagger: 0.07, ease: 'power2.out' }, 0.3)
      .fromTo(opened.querySelectorAll('path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9, stagger: 0.08 }, 0.1)
  }
}

// Cards lean towards the mouse. Touch screens skip this.
export function tilt(event) {
  if (event.pointerType !== 'mouse' || !matchMedia(MOTION_OK).matches) return
  const el = event.currentTarget
  const { left, top, width, height } = el.getBoundingClientRect()
  const inside = event.type === 'pointermove'
  gsap.to(el, {
    rotationY: inside ? ((event.clientX - left) / width - 0.5) * 16 : 0,
    rotationX: inside ? ((event.clientY - top) / height - 0.5) * -16 : 0,
    transformPerspective: 600, duration: 0.4, ease: 'power2.out', overwrite: 'auto',
  })
}

// Throws petals from the middle of an element, or from a tap.
export function burst(from, count = 36, power = 1) {
  if (!from || !matchMedia(MOTION_OK).matches) return
  const { left, top, width, height } = from.getBoundingClientRect?.() ?? { left: from.clientX, top: from.clientY, width: 0, height: 0 }
  const box = document.createElement('div')
  box.className = 'petals'
  for (let i = 0; i < count; i++) box.append(document.createElement('i'))
  document.body.append(box)
  gsap.set(box.children, { x: left + width / 2, y: top + height / 2 + 24, scale: () => gsap.utils.random(0.7, 1.5) })
  const { random } = gsap.utils
  // One tween per petal: physics2D does not pick random values per target by itself.
  for (const petal of box.children) {
    gsap.to(petal, {
      duration: 2.6,
      physics2D: { velocity: random(220, 620) * power, angle: random(200, 340), gravity: 520 },
      rotation: random(-720, 720),
      rotationX: random(-540, 540),
    })
  }
  gsap.to(box.children, { opacity: 0, duration: 0.8, delay: 1.8, onComplete: () => box.remove() })
}

export const refresh = () => ScrollTrigger.refresh()
