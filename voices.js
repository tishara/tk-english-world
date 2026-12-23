// Parents' video carousel: arrows, swipe, arrow keys and one set of controls.
(() => {
  const root = document.querySelector('.voices-player'), $ = s => root.querySelector(s)
  const slides = [...root.querySelectorAll('.voice')], phone = $('.phone'), track = $('.voices-track')
  const seek = $('.seek'), time = $('.time'), soon = $('.coming-note')
  let now = 0, from = 0, timer
  const video = () => slides[now].querySelector('video')
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')

  function paint() {
    const v = video(), long = v && isFinite(v.duration) ? v.duration : 0, done = long ? v.currentTime / long : 0
    phone.classList.toggle('playing', !!v && !v.paused)
    phone.classList.toggle('loud', !!v && !v.muted && v.volume > 0)
    seek.value = done * 1000
    seek.style.setProperty('--done', done * 100 + '%')
    time.textContent = long ? clock(v.currentTime) + ' / ' + clock(long) : '0:00'
    $('.toggle').setAttribute('aria-label', v && !v.paused ? 'Pause' : 'Play')
    $('.mute').setAttribute('aria-label', v && !v.muted ? 'Turn sound off' : 'Turn sound on')
  }
  function say(text) {
    soon.textContent = text
    soon.classList.add('seen')
    clearTimeout(timer)
    timer = setTimeout(() => soon.classList.remove('seen'), 2600)
  }
  // Each slide sits left, centre or right of the frame. A slide that wraps round jumps unseen.
  function place() {
    const n = slides.length
    slides.forEach((slide, i) => {
      let at = (i - now + n) % n
      if (at > n / 2) at -= n
      slide.classList.toggle('jump', Math.abs(at - (slide.at ?? at)) > 1)
      slide.at = at
      slide.style.setProperty('--at', at)
      slide.classList.toggle('here', at === 0)
      slide.inert = at !== 0
    })
    paint()
  }
  function go(step) {
    video()?.pause()
    soon.classList.remove('seen')
    now = (now + step + slides.length) % slides.length
    place()
  }
  async function play() {
    const slide = slides[now], src = slide.dataset.video
    if (!src) return say('වීඩියෝව ළඟදීම!')
    let v = video()
    if (!v) {
      v = document.createElement('video')
      Object.assign(v, {src, playsInline: true, muted: true, preload: 'metadata'})
      for (const e of ['play', 'pause', 'timeupdate', 'loadedmetadata', 'volumechange']) v.addEventListener(e, paint)
      v.addEventListener('playing', () => from = scrollY)
      v.addEventListener('ended', () => { v.currentTime = 0; slide.classList.remove('running') })
      slide.querySelector('img').after(v)
    }
    slide.classList.add('running')
    from = scrollY
    try { await v.play() }
    catch (err) {
      if (err.name === 'AbortError') return
      v.remove(); slide.classList.remove('running'); paint()
      say('වීඩියෝව වාදනය කළ නොහැක.')
    }
  }
  const toggle = () => video() && !video().paused ? video().pause() : play()

  $('.prev').onclick = () => go(-1)
  $('.next').onclick = () => go(1)
  $('.toggle').onclick = toggle
  slides.forEach(s => s.querySelector('.voice-go').onclick = play)
  $('.mute').onclick = () => { const v = video(); if (v) v.muted = !v.muted; else play() }
  $('.full').onclick = () => {
    const v = video()
    if (!v) return play()
    if (v.requestFullscreen) v.requestFullscreen(); else v.webkitEnterFullscreen?.()
  }
  seek.oninput = () => { const v = video(); if (v && isFinite(v.duration)) v.currentTime = seek.value / 1000 * v.duration; paint() }
  root.addEventListener('keydown', e => {
    if (e.target === seek) return
    if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else return
    e.preventDefault()
  })
  // Swipe or drag with the mouse
  let start = null, moved = 0, dragged = false
  track.addEventListener('pointerdown', e => { if (e.button) return; start = e.clientX; moved = 0; dragged = false })
  addEventListener('pointermove', e => {
    if (start === null) return
    moved = e.clientX - start
    if (!dragged && Math.abs(moved) < 8) return
    dragged = true
    track.classList.add('held')
    track.style.setProperty('--drag', moved + 'px')
  })
  function drop(cancelled) {
    if (start === null) return
    start = null
    track.classList.remove('held')
    track.offsetWidth
    track.style.setProperty('--drag', '0px')
    if (dragged && !cancelled && Math.abs(moved) > track.offsetWidth * .16) go(moved < 0 ? 1 : -1)
  }
  addEventListener('pointerup', () => drop(false))
  addEventListener('pointercancel', () => drop(true))
  track.addEventListener('click', e => {
    if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false }
    else if (e.target.tagName === 'VIDEO') toggle()
  }, true)
  // Scrolling the page pauses the video, like the Little Stars videos.
  addEventListener('scroll', () => {
    const v = video()
    if (v && !v.paused && !document.fullscreenElement && Math.abs(scrollY - from) > 40) v.pause()
  }, {passive: true})
  place()
})()
