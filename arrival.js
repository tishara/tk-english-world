// Contact section: the unicorn and the girl fly in from the far sky as the page scrolls, growing as they come closer.
(() => {
  const section = document.querySelector('#contact'), hero = document.querySelector('#arrival')
  const canvas = document.querySelector('#stardust'), c = canvas.getContext('2d')
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const clamp = x => Math.max(0, Math.min(1, x))
  let now = calm ? 1 : 0, frame = 0, last = 0, sparks = [], owed = 0, burst = false, W = 0, H = 0
  // Where the scroll position says they should be: 0 far away, 1 arrived
  function goal() {
    const top = section.getBoundingClientRect().top, v = innerHeight
    const left = Math.max(0, document.documentElement.scrollHeight - v - scrollY)
    const end = Math.max(v * .16, top - left + v * .02), start = Math.max(end + v * .22, v * .8)
    return clamp((start - top) / (start - end))
  }
  const mix = (a, b, d, t) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * d
  // Section units: 100 is the full width. A swoop from the clouds at the top right.
  function spot(t) { const e = t * t * (3 - 2 * t); return {x: mix(93, 50, 73.2, e), y: mix(4, 13, 27, e), s: .09 + .91 * Math.pow(e, 1.7), turn: -16 * Math.sin(Math.PI * e)} }
  function place() {
    const p = spot(now)
    hero.style.transform = `translate3d(${p.x * W / 100}px,${p.y * W / 100}px,0) translate(-50%,-50%) rotate(${p.turn}deg) scale(${p.s})`
    hero.style.opacity = clamp(now * 14)
    return p
  }
  function spark(x, y, size, push) {
    const a = Math.random() * 6.28, r = Math.random() * push
    sparks.push({x, y, vx: Math.cos(a) * r, vy: Math.sin(a) * r + W * .006, age: 0, life: .7 + Math.random() * 1.1, r: size * (.5 + Math.random() * .8), spin: Math.random() * 3, star: Math.random() < .38, tint: ['255,236,120', '255,255,255', '255,190,236', '190,230,255'][Math.random() * 4 | 0]})
  }
  function draw(time) {
    frame = requestAnimationFrame(draw)
    const dt = Math.min(.05, (time - last) / 1000), t = time / 1000; last = time
    W = section.clientWidth; H = section.clientHeight
    const to = goal(), before = now
    now += (to - now) * (1 - Math.exp(-dt * 5.5))
    if (Math.abs(to - now) < .0008) now = to
    const p = place(), k = Math.min(1, 1500 / W), u = W / 100
    if (canvas.width !== Math.round(W * k) || canvas.height !== Math.round(H * k)) { canvas.width = Math.round(W * k); canvas.height = Math.round(H * k) }
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); c.setTransform(k, 0, 0, k, 0, 0)
    // More stardust while flying, a gentle twinkle after landing, one bright burst on arrival
    const speed = Math.min(1, Math.abs(now - before) / Math.max(dt, .001) * 1.6)
    if (now > .02) owed += dt * (14 + 95 * speed)
    while (owed > 1) {
      owed--
      const q = spot(clamp(now - Math.random() * .16 * speed)), a = Math.random() * 6.28, d = (.35 + .65 * Math.sqrt(Math.random())) * q.s
      spark((q.x + Math.cos(a) * 24 * d) * u, (q.y + Math.sin(a) * 18 * d) * u, u * (.16 + .3 * q.s), u * 3)
    }
    if (now > .965 && !burst) { burst = true; for (let i = 0; i < 70; i++) { const a = i / 70 * 6.28; spark((p.x + Math.cos(a) * 19) * u, (p.y + Math.sin(a) * 14) * u, u * .5, 0); const s = sparks[sparks.length - 1]; s.vx = Math.cos(a) * u * (5 + Math.random() * 10); s.vy = Math.sin(a) * u * (4 + Math.random() * 8) } }
    if (now < .6) burst = false
    sparks = sparks.filter(s => (s.age += dt) < s.life)
    for (const s of sparks) {
      s.x += s.vx * dt; s.y += s.vy * dt
      const q = s.age / s.life, r = s.r * (1.1 - .5 * q)
      c.save(); c.translate(s.x, s.y); c.rotate(s.spin + (s.star ? t * .9 : 0)); c.globalAlpha = Math.sin(Math.PI * q) * (.7 + .3 * Math.sin(t * 13 + s.spin * 9))
      const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 2.6); g.addColorStop(0, `rgba(${s.tint},.7)`); g.addColorStop(1, `rgba(${s.tint},0)`)
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 2.6, 0, 7); c.fill()
      c.fillStyle = s.star ? '#ffd93b' : '#fff'; c.beginPath()
      const m = s.star ? 10 : 8
      for (let i = 0; i < m; i++) { const z = i % 2 ? r * (s.star ? .5 : .2) : r * 1.35, h = i / m * 6.2832 - 1.5708; c.lineTo(Math.cos(h) * z, Math.sin(h) * z) }
      c.closePath(); c.fill(); c.restore()
    }
  }
  W = section.clientWidth; place()
  addEventListener('resize', () => { W = section.clientWidth; place() })
  if (calm) return
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !frame) { last = performance.now(); frame = requestAnimationFrame(draw) }
    if (!e.isIntersecting) { cancelAnimationFrame(frame); frame = 0; sparks = [] }
  }, {rootMargin: '5%'}).observe(section)
})()
