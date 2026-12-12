(() => {
  // Original line symbols for a webhook, Java, a delivery board and languages.
  const glyphs = [
    '<circle cx="16" cy="7" r="4"/><circle cx="7" cy="23" r="4"/><circle cx="25" cy="23" r="4"/><path d="M14 11 9 19m2 4h10m2-4-5-8"/><circle cx="16" cy="16.5" r="1" fill="currentColor"/>',
    '<path d="M5 14h18v4a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8zm18 1h2a3.5 3.5 0 0 1 0 7h-3M4 29h21M12 11C6 6 18 7 15 2m3 9c-2-3 5-3 3-6"/>',
    '<rect x="3" y="5" width="26" height="22" rx="4"/><path d="M3 11h26M9 16v5m7-5v2m7-2v7"/>',
    '<path d="M3 6h16M11 3v3M6 10c1 4 5 8 9 10M16 6Q15 16 4 22m11 6 6-16h2l6 16m-12-5h10"/>'
  ]
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      target.classList.add('entered')
      observer.unobserve(target)
    }
  }, { threshold: .22 }) : null
  for (const list of document.querySelectorAll('.background ul')) {
    Array.from(list.children).forEach((item, index) => {
      if (!glyphs[index]) return
      item.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" class="skill-mark" viewBox="0 0 32 32" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + glyphs[index] + '</svg>')
      observer?.observe(item)
    })
  }

  const lines = [...document.querySelectorAll('.experience .timeline')]
  let frame
  function updateLines() {
    frame = null
    const cursor = window.innerHeight * .57
    for (const line of lines) {
      const box = line.getBoundingClientRect()
      if (!box.height) continue
      const axis = parseFloat(getComputedStyle(line, '::before').top) || 0
      const distance = Math.max(1, box.height - axis)
      const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (cursor - box.top - axis) / distance))
      const states = [...line.querySelectorAll('.role')].map(role => [
        role, reduced.matches || role.getBoundingClientRect().top + axis <= cursor
      ])
      line.style.setProperty('--progress', progress.toFixed(4))
      for (const [role, reached] of states) role.classList.toggle('reached', reached)
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(updateLines)
  }
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  document.addEventListener('toggle', schedule, true)
  document.addEventListener('change', schedule)
  reduced.addEventListener('change', schedule)
  if ('ResizeObserver' in window) {
    const resize = new ResizeObserver(schedule)
    for (const main of document.querySelectorAll('.lang main')) resize.observe(main)
  }
  schedule()
})()
