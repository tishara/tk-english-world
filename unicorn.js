// The unicorn follows the coaster car. It always flies just above the rails, at a fixed distance behind.
window.unicorn = (() => {
  const ride = document.querySelector('#ride'), rail = document.querySelector('#rail'), flyer = document.querySelector('#flyer')
  const canvas = document.querySelector('#magic'), c = canvas.getContext('2d')
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  let at = -1e4, size = 1, W = 0, H = 0, near = false, last = 0, frame = 0, sparks = [], owed = 0
  // A point above the rail, in pixels. Before the rail begins it carries on straight.
  function above(d, lift) {
    const span = 26, q = n => {
      const p = rail.getPointAtLength(Math.max(0, n))
      return [(p.x - Math.min(0, n)) * W / 1000, p.y * H / 860]
    }
    const a = q(d - span), b = q(d + span), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const up = [(b[1] - a[1]) / l, (a[0] - b[0]) / l], s = up[1] > 0 ? -1 : 1
    return {x: (a[0] + b[0]) / 2 + up[0] * s * lift, y: (a[1] + b[1]) / 2 + up[1] * s * lift,
      angle: Math.atan2(a[1] - b[1], a[0] - b[0]), nx: up[0] * s, ny: up[1] * s}
  }
  function place(d, scale) {
    W = ride.clientWidth; H = ride.clientHeight; size = scale
    // Close behind on the flat start, then further back so it never touches the car in the curve
    const u = Math.max(0, Math.min(1, (d - 450) / 560))
    at = d - 175 * scale - 95 - 130 * u * u * (3 - 2 * u)
    const p = above(at, W * .108)
    flyer.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%) rotate(${p.angle * .62}rad)`
    flyer.style.opacity = 1
  }
  function draw(now) {
    frame = requestAnimationFrame(draw)
    const dt = Math.min(.05, (now - last) / 1000), t = now / 1000; last = now
    if (!W) return
    const k = Math.min(1, 1300 / W)
    if (canvas.width !== Math.round(W * k) || canvas.height !== Math.round(H * k)) { canvas.width = Math.round(W * k); canvas.height = Math.round(H * k) }
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); c.setTransform(k, 0, 0, k, 0, 0)
    // Stars and sparkles drift down from the wings and tail
    owed += dt * 26
    while (owed > 1) {
      owed--
      const u = Math.random(), p = above(at + 40 - u * 260, W * (.05 + Math.random() * .11))
      sparks.push({x: p.x, y: p.y, vx: W * (.01 + Math.random() * .02), vy: W * (Math.random() * .022 - .006), age: 0, life: .7 + Math.random() * 1, r: W * (.0022 + Math.random() ** 2 * .0062), spin: Math.random() * 3, star: Math.random() < .3, tint: Math.random() < .45 ? '255,236,120' : Math.random() < .5 ? '255,255,255' : '255,196,236'})
    }
    sparks = sparks.filter(s => (s.age += dt) < s.life)
    for (const s of sparks) {
      s.x += s.vx * dt; s.y += s.vy * dt
      const u = s.age / s.life, a = Math.sin(Math.PI * u) * (.7 + .3 * Math.sin(t * 14 + s.spin * 9)), r = s.r * (1.15 - .5 * u)
      c.save(); c.translate(s.x, s.y); c.rotate(s.spin + t * (s.star ? .9 : 0)); c.globalAlpha = a
      const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 2.4); g.addColorStop(0, `rgba(${s.tint},.65)`); g.addColorStop(1, `rgba(${s.tint},0)`)
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 2.4, 0, 7); c.fill()
      c.fillStyle = s.star ? '#ffd93b' : '#fff'; c.beginPath()
      const m = s.star ? 10 : 8
      for (let i = 0; i < m; i++) { const q = i % 2 ? r * (s.star ? .5 : .2) : r * 1.35, h = i / m * Math.PI * 2 - Math.PI / 2; c.lineTo(Math.cos(h) * q, Math.sin(h) * q) }
      c.closePath(); c.fill(); c.restore()
    }
  }
  new IntersectionObserver(([e]) => {
    near = e.isIntersecting && !calm
    if (near && !frame) { last = performance.now(); frame = requestAnimationFrame(draw) }
    if (!near) { cancelAnimationFrame(frame); frame = 0 }
  }, {rootMargin: '10%'}).observe(ride)
  return {place}
})()
