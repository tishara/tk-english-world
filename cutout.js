// Plays a video with a see-through background. The top half of each file is the colour, the bottom half its transparency.
document.querySelectorAll('canvas[data-cutout]').forEach(canvas => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const gl = canvas.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false})
  if (!gl) return
  const video = document.createElement('video')
  Object.assign(video, {muted: true, loop: true, playsInline: true, preload: 'auto'})
  const shader = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s }
  const p = gl.createProgram()
  gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}'))
  gl.attachShader(p, shader(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){float y=clamp(v.y,.002,.998)*.5;float a=smoothstep(.03,.97,texture2D(t,vec2(v.x,y+.5)).r);gl_FragColor=vec4(texture2D(t,vec2(v.x,y)).rgb*a,a);}'))
  gl.linkProgram(p); gl.useProgram(p)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
  let on = false, frame = 0, lost = false
  function draw() {
    frame = on && !lost ? requestAnimationFrame(draw) : 0
    if (video.readyState < 2 || lost) return
    if (canvas.width !== video.videoWidth) { canvas.width = video.videoWidth; canvas.height = video.videoHeight / 2; gl.viewport(0, 0, canvas.width, canvas.height) }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    // The still picture steps aside only once the moving one is on screen
    if (!video.paused) canvas.parentNode.classList.add('alive')
  }
  canvas.addEventListener('webglcontextlost', () => { lost = true; canvas.parentNode.classList.remove('alive') })
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting
    if (on) { if (!video.src) video.src = canvas.dataset.cutout; video.play().catch(() => {}); if (!frame) draw() }
    else video.pause()
  }, {rootMargin: '40%'}).observe(canvas.closest('section, #ride') || canvas)
})
