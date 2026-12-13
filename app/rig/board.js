export function boardData(t) {
  return {
    taskNames: [t.search, t.mobile, t.login, t.theme, t.menu],
    owners: ['mika', 'iris', 'orion', 'mika', 'iris'],
    lanes: [t.todo, t.running, t.done],
    initial: [0, 0, 1, 1, 2],
  }
}

export function board(root, signal, t, avatar) {
  const $ = (q) => root.querySelector(q),
    $$ = (q) => Array.from(root.querySelectorAll(q))
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  function press(list, i) {
    list.forEach((b, j) => b.setAttribute('aria-pressed', j === i))
  }
  const walk = $('.walk'),
    steps = $$('.steps>div>button')
  const { taskNames, owners, lanes, initial } = boardData(t)
  const states = [...initial]
  const area = $('.workItems'),
    views = $$('.views button'),
    panel = $('.movePanel'),
    foot = $('.workFoot'),
    nextStep = $('.workFoot button')
  let layout = 'list',
    selected = -1,
    drag = null,
    lastMove = -1
  let reviewed = false
  function message() {
    const prompt = [t.plan, t.move, t.check]
    foot.querySelector('span').textContent =
      lastMove < 0 || phase === 0 ? prompt[phase] : taskNames[lastMove] + ' → ' + lanes[states[lastMove]]
    foot.querySelector('img').src = steps[phase].querySelector('img').src
    nextStep.textContent = [t.board + ' →', t.check + ' →', t.back + ' ↺'][phase]
  }
  function closePicker(focus) {
    panel.hidden = true
    const card = area.querySelector('[data-id="' + selected + '"]')
    if (card) {
      card.setAttribute('aria-expanded', 'false')
      if (focus) card.focus({ preventScroll: true })
    }
    selected = -1
  }
  function move(id, col) {
    if (states[id] !== col) {
      states[id] = col
      lastMove = id
    }
    renderWork(layout)
    area.querySelector('[data-id="' + id + '"]').focus({ preventScroll: true })
  }
  function choose(card, id) {
    if (selected === id) return closePicker(true)
    closePicker(false)
    selected = id
    card.setAttribute('aria-expanded', 'true')
    panel.hidden = false
    panel.querySelector('b').textContent = taskNames[id] + ' · ' + t.move
    const opts = panel.querySelector('div')
    opts.replaceChildren()
    lanes.forEach((lane, i) => {
      if (states[id] === i) return
      const b = document.createElement('button')
      b.textContent = lane
      b.onclick = () => move(id, i)
      opts.append(b)
    })
    opts.firstElementChild.focus({ preventScroll: true })
  }
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && selected >= 0) closePicker(true)
    },
    { signal },
  )
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (selected >= 0 && !panel.contains(e.target) && !e.target.closest('.workCard')) closePicker(false)
    },
    { signal },
  )
  panel.addEventListener(
    'focusout',
    (e) => {
      if (e.relatedTarget && !panel.contains(e.relatedTarget) && !area.contains(e.relatedTarget))
        closePicker(false)
    },
    { signal },
  )
  function clearDrag() {
    if (!drag) return
    drag.ghost?.remove()
    drag.el.classList.remove('moving')
    drag = null
    area.querySelectorAll('.drop').forEach((el) => el.classList.remove('drop'))
  }
  function enableMove(card, id) {
    let moved = false
    card.onclick = (e) => {
      if (!moved || !e.detail) choose(card, id)
    }
    card.onpointerdown = (e) => {
      if (e.button !== 0 || !e.isPrimary) return
      moved = false
      if (layout !== 'board') return
      clearDrag()
      closePicker(false)
      const r = card.getBoundingClientRect()
      drag = { id, el: card, x: e.clientX, y: e.clientY, r, pointer: e.pointerId }
      card.setPointerCapture(e.pointerId)
    }
    card.onpointermove = (e) => {
      if (!drag || drag.pointer !== e.pointerId || drag.el !== card) return
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y
      if (!moved && Math.hypot(dx, dy) < 6) return
      if (!moved) {
        moved = true
        const ghost = (drag.ghost = card.cloneNode(true))
        ghost.setAttribute('aria-hidden', 'true')
        ghost.tabIndex = -1
        ghost.classList.add('floatingTask')
        const r = drag.r
        Object.assign(ghost.style, {
          width: r.width + 'px',
          height: r.height + 'px',
          top: r.top + 'px',
          left: r.left + 'px',
        })
        root.append(ghost)
        card.classList.add('moving')
      }
      drag.ghost.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(3deg)'
      const lane = document.elementFromPoint(e.clientX, e.clientY)?.closest('.workLane')
      area.querySelectorAll('.workLane').forEach((el) => el.classList.toggle('drop', el === lane))
    }
    card.onpointerup = (e) => {
      if (drag?.pointer !== e.pointerId) return
      const lane = document.elementFromPoint(e.clientX, e.clientY)?.closest('.workLane')
      clearDrag()
      if (moved && lane) move(id, Number(lane.dataset.col))
    }
    card.onlostpointercapture = card.onpointercancel = () => {
      if (drag?.el === card) clearDrag()
    }
  }
  function renderWork(mode) {
    const old = new Map(
      [...area.querySelectorAll('.workCard')].map((b) => [b.dataset.id, b.getBoundingClientRect()]),
    )
    clearDrag()
    closePicker(false)
    layout = mode
    area.dataset.layout = layout
    area.replaceChildren()
    press(views, layout === 'list' ? 0 : 1)
    const columns = lanes.map((name, i) => {
      const el = document.createElement('div')
      el.dataset.col = i
      el.className = 'workLane'
      if (mode === 'board') {
        el.innerHTML =
          '<div class="laneName"><i></i>' +
          name +
          ' <b>' +
          states.filter((x) => x === i).length +
          '</b></div>'
        area.append(el)
      }
      return el
    })
    taskNames.forEach((name, id) => {
      const card = document.createElement('button'),
        col = states[id]
      card.className = 'workCard'
      card.dataset.id = id
      card.dataset.col = col
      if (id === lastMove && phase > 0) card.classList.add('changedTask')
      card.disabled = phase === 0
      card.setAttribute('aria-label', name + ', ' + lanes[col] + (phase === 0 ? '' : '. ' + t.move))
      if (phase !== 0) card.setAttribute('aria-expanded', 'false')
      card.innerHTML =
        '<small>#0' +
        (id + 1) +
        '</small><b>' +
        name +
        '</b><span><i></i>' +
        lanes[col] +
        '</span><img draggable="false" alt="" src="' +
        avatar(owners[id]) +
        '">'
      if (phase !== 0) enableMove(card, id)
      ;(mode === 'board' ? columns[col] : area).append(card)
    })
    if (!still() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      area.querySelectorAll('.workCard').forEach((el) => {
        const from = old.get(el.dataset.id),
          to = el.getBoundingClientRect()
        if (!from || !to.width) return
        el.animate(
          [
            { transform: 'translate(' + (from.x - to.x) + 'px,' + (from.y - to.y) + 'px)', opacity: 0.55 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 340, easing: 'cubic-bezier(.17,.8,.25,1)' },
        )
      })
    }
    message()
  }
  views.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (phase === 0 && i === 1) {
          steps[1].click()
          return
        }
        renderWork(i ? 'board' : 'list')
      }),
  )
  nextStep.onclick = () => {
    if (phase === 2) {
      states.splice(0, states.length, ...initial)
      lastMove = -1
      reviewed = false
    }
    steps[(phase + 1) % 3].click()
  }
  let phase = -1
  function showStep(i) {
    if (phase === i) return
    phase = i
    press(steps, i)
    $$('.detail').forEach((el, j) => (el.hidden = j !== i))
    $('.demoView').dataset.phase = i
    if (i === 2 && !reviewed) {
      if (lastMove < 0) {
        lastMove = 2
        states[2] = 2
      }
      reviewed = true
    }
    renderWork(i === 1 ? 'board' : 'list')
    $('.progress div').style.width = ((i + 1) * 100) / 3 + '%'
  }
  const cinema = matchMedia(
    '(min-width:1000px) and (min-height:710px) and (prefers-reduced-motion:no-preference)',
  )
  const anchored = () => cinema.matches && getComputedStyle($('.stage')).position === 'sticky'
  const navHeight = () => $('.mast').offsetHeight
  const span = () => walk.offsetHeight - $('.stage').offsetHeight
  steps.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        if (anchored())
          window.scrollTo({
            top: window.scrollY + walk.getBoundingClientRect().top - navHeight() + (span() * i) / 2,
            behavior: 'instant',
          })
        showStep(i)
      }),
  )
  showStep(0)

  function sync() {
    if (!anchored()) return
    const fraction = (navHeight() - walk.getBoundingClientRect().top) / span()
    showStep(fraction < 0.25 ? 0 : fraction < 0.75 ? 1 : 2)
  }
  window.addEventListener('scroll', sync, { signal, passive: true })
  window.addEventListener('resize', sync, { signal })
  signal.addEventListener('abort', clearDrag)
  sync()
}
