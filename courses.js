// Course cards slide sideways: arrows, swipe, mouse drag and keyboard.
(() => {
  const row = document.querySelector('.courses'), back = document.querySelector('.course-nav.earlier'), more = document.querySelector('.course-nav.later')
  const step = () => row.children[1].offsetLeft - row.children[0].offsetLeft
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const slide = way => row.scrollBy({left: way * step() * Math.max(1, Math.floor(row.clientWidth / step()) - 1), behavior: calm ? 'auto' : 'smooth'})
  function edges() { back.disabled = row.scrollLeft < 8; more.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8 }
  back.onclick = () => slide(-1); more.onclick = () => slide(1)
  row.addEventListener('scroll', edges, {passive: true}); addEventListener('resize', edges); edges()
  // Dragging with a mouse; touch screens already swipe by themselves
  let from = null, origin = 0, moved = false
  row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; from = e.clientX; origin = row.scrollLeft; moved = false })
  addEventListener('pointermove', e => {
    if (from === null) return
    const d = e.clientX - from
    if (!moved && Math.abs(d) < 6) return
    moved = true; row.classList.add('held'); row.scrollLeft = origin - d
  })
  addEventListener('pointerup', () => {
    if (from === null) return
    from = null
    if (!moved) return
    const to = Math.round(row.scrollLeft / step()) * step()
    row.scrollTo({left: to, behavior: calm ? 'auto' : 'smooth'}); setTimeout(() => row.classList.remove('held'), calm ? 0 : 380)
  })
  row.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }, true)
  row.addEventListener('dragstart', e => e.preventDefault())
})()
