(() => {
  const stage = document.querySelector('#results')
  const players = [...stage.querySelectorAll('video')]
  const notice = stage.querySelector('.screen-notice')
  let current = null
  function stop(video) {
    video.pause()
    if (video.readyState) video.currentTime = 0
    video.parentElement.classList.remove('on')
    if (current === video) current = null
  }
  function activate(video) {
    if (video === current) return
    for (const other of players) if (other !== video) stop(other)
    current = video
    video.parentElement.classList.add('on')
    notice.textContent = ''
  }
  function close() {
    if (!current) return
    const button = current.nextElementSibling
    stop(current)
    button.focus({preventScroll:true})
  }
  players.forEach(video => {
    const button = video.nextElementSibling
    button.addEventListener('click', async () => {
      activate(video)
      video.focus({preventScroll:true})
      try { await video.play() }
      catch (err) {
        if (current !== video || err.name === 'AbortError') return
        close()
        notice.textContent = 'Could not play this video. Please try again.'
      }
    })
    // Cover native controls and media keys too. Ignore stale events after rapid switches.
    video.addEventListener('play', () => { if (!video.paused) activate(video) })
    video.addEventListener('ended', () => stop(video))
  })
  stage.querySelector('.end-show').addEventListener('click', close)
  stage.addEventListener('keydown', e => { if (e.key === 'Escape') close() })
})()
