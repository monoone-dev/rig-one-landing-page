<script setup lang="ts">
import notes from '#release-notes'
import { site } from '~/data/site'
import logo from '~~/public/rig/rig.svg?inline'
import { board, boardData } from '~/rig/board.js'
import { city } from '~/rig/city.js'
import '~/rig/home.scss'

const root = ref<HTMLElement>()
const reel = ref<HTMLElement>()
const slide = ref(0)
const person = ref(1)
const step = ref(-1)
const switched = ref(0)
const menu = ref(false)
const t = useContent().value.tour
const c = useContent()
const { asset } = useSiteUrl()
const avatar = (name: string) => asset('rig/' + name.toLowerCase() + '.webp')
const { taskNames, owners, lanes, initial } = boardData(t)
const screen = (name: string) => asset('screenshots/' + name + '.webp')
const poster = asset('rig/agents-rest.webp')
useHead({ link: [{ rel: 'preload', as: 'image', href: poster, fetchpriority: 'high' }] })
const to = useLocalLink()
const preview = useImagePreview()
const download = ref(site.links.download as string)
const latest = notes[0]
const nav = [t.product, 'Auto', t.teams, 'Workflows', t.price, 'FAQ']
const ids = ['produkt', 'auto', 'team', 'flow', 'cennik', 'faq']
const tasks = [t.plan, t.build, t.check]
const details = [t.step1, t.step2, t.step3]
const agents = [
  { name: 'Orion', tool: 'Claude Code', model: 'Sonnet', image: 'agents' },
  { name: 'Mika', tool: 'Claude Code', model: 'Sonnet', image: 'agent-edit' },
  { name: 'Iris', tool: 'Codex', model: 'GPT-5.5', image: 'review' },
]
const profile = computed(() => agents[person.value]!)
const features = [
  { name: 'Auto', title: t.autoTitle, copy: t.autoBody, link: '#auto', action: t.tryBoard, image: 'run' },
  { name: t.teams, title: t.teamTitle, copy: t.teamBody, link: '#team', action: t.meet, image: 'agents' },
  {
    name: 'Workflows',
    title: t.flowTitle,
    copy: t.flowBody,
    link: '#flow',
    action: t.replay,
    image: 'canvas',
  },
  { name: t.limits, title: t.limitTitle, copy: t.limitBody },
]
const flow = [t.bug, t.fix, t.tests, t.review]
const faq = [
  [t.q1, t.a1],
  [t.q2, t.a2],
  [t.q3, t.a3],
  [t.q4, t.a4],
]
const ctrl = new AbortController()
let timer: ReturnType<typeof setTimeout>
function play() {
  clearTimeout(timer)
  step.value = 0
  function tick() {
    step.value++
    if (step.value < 3) timer = setTimeout(tick, 1350)
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) step.value = 3
  else timer = setTimeout(tick, 1300)
}
function show(image: string, alt: string) {
  preview.open({
    dark: screen(image),
    light: screen(image + '-light'),
    width: 3024,
    height: 1900,
    alt,
  })
}
function stride() {
  const cards = reel.value!.querySelectorAll('article')
  return cards[1]!.offsetLeft - cards[0]!.offsetLeft
}
function go(n: number, keyboard = false) {
  if (keyboard) reel.value?.focus({ preventScroll: true })
  reel.value?.scrollTo({
    left: stride() * n,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
function track() {
  slide.value = Math.max(0, Math.min(3, Math.round(reel.value!.scrollLeft / stride())))
}
onMounted(() => {
  const el = root.value!
  const { signal } = ctrl
  if (latest?.package) {
    const { file, windowsFile } = latest.package
    const base = `${site.links.releases}/download/${latest.tag}/`
    if (/^Win/.test(navigator.platform) && windowsFile) {
      download.value = base + windowsFile
    } else if (
      /^Mac/.test(navigator.platform) &&
      navigator.maxTouchPoints < 2 &&
      file === `RigOne_${latest.version}_aarch64.dmg`
    ) {
      download.value = base + file
      // Chromium reports MacIntel even on Apple Silicon. Only exclude a confirmed Intel Mac.
      const ua = (
        navigator as Navigator & {
          userAgentData?: { getHighEntropyValues(keys: string[]): Promise<{ architecture?: string }> }
        }
      ).userAgentData
      ua?.getHighEntropyValues?.(['architecture'])
        .then(({ architecture }) => {
          if (architecture === 'x86') download.value = site.links.download
        })
        .catch(() => {})
    }
  }
  const size = new ResizeObserver(track)
  size.observe(reel.value!)
  signal.addEventListener('abort', () => size.disconnect())
  board(el, signal, t, avatar)
  document.addEventListener(
    'click',
    (e) => {
      if (!(e.target as Element).closest('.mast')) menu.value = false
    },
    { signal },
  )
  import('~/rig/scene.js')
    .then(({ scene }) => {
      if (!signal.aborted) scene(el, signal)
    })
    .catch(() => el.querySelector('.picture')?.classList.add('flat'))
  city(el, signal)
})
onBeforeUnmount(() => {
  ctrl.abort()
  clearTimeout(timer)
})
</script>
<template>
  <div id="top" ref="root" class="rigHome" data-n="1" @keydown.esc="menu = false">
    <div class="mast">
      <header class="wrap">
        <a class="brand" href="#top"><img :src="logo" alt="" />RigOne</a>
        <nav id="nav" :class="{ open: menu }" :aria-label="c.common.primaryNav">
          <a v-for="(label, i) in nav" :key="label" :href="'#' + ids[i]" @click="menu = false">{{ label }}</a>
        </nav>
        <RigLamp />
        <div class="locale"><LanguageSelect /></div>
        <a class="download" :href="download">{{ t.download }} <span>↓</span></a>
        <button
          class="menu"
          aria-controls="nav"
          :aria-label="t.menu"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          ☰
        </button>
      </header>
    </div>
    <main id="main">
      <div class="opening">
        <div class="firstCity" aria-hidden="true" />
        <div class="hero wrap">
          <div class="copy">
            <h1>{{ t.title }}</h1>
            <p>{{ t.sub }}</p>
          </div>
          <div class="picture" role="group" aria-label="RigOne Auto">
            <svg class="art" viewBox="0 0 1200 515" aria-hidden="true">
              <defs>
                <linearGradient id="steel" x2="0" y2="1">
                  <stop stop-color="#f8f6ea" />
                  <stop offset=".09" stop-color="#afaeb4" />
                  <stop offset=".43" stop-color="#f9faf3" />
                  <stop offset="1" stop-color="#88858b" />
                </linearGradient>
                <linearGradient id="case" x2=".2" y2="1">
                  <stop stop-color="#636467" />
                  <stop offset=".09" stop-color="#353535" />
                  <stop offset="1" stop-color="#202124" />
                </linearGradient>
                <radialGradient id="ball" cx=".28" cy=".2" r=".85">
                  <stop stop-color="#fff5c3" />
                  <stop offset=".28" stop-color="#ffbf3d" />
                  <stop offset=".78" stop-color="#ef701b" />
                  <stop offset="1" stop-color="#832d09" />
                </radialGradient>
                <filter id="shadow" x="-35%" y="-35%" width="180%" height="190%">
                  <feDropShadow dx="0" dy="13" stdDeviation="11" flood-color="#141327" flood-opacity=".27" />
                </filter>
                <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path d="M36 0H0V36" fill="none" stroke="#fff" opacity=".22" />
                </pattern>
              </defs>
              <g id="rail">
                <rect
                  x="130"
                  y="168"
                  width="940"
                  height="650"
                  rx="23"
                  fill="#10121b"
                  stroke="#000"
                  filter="url(#shadow)"
                />
                <rect x="130" y="157" width="940" height="640" rx="23" fill="url(#case)" stroke="#aaa" />
                <text
                  x="600"
                  y="186"
                  fill="#fffae9"
                  font-size="17"
                  font-weight="730"
                  text-anchor="middle"
                ></text>
              </g>
            </svg>
            <button class="window" :aria-label="c.common.enlarge" @click="show('run-panel', 'RigOne Auto')">
              <ThemeImage
                :dark="screen('run-panel')"
                :light="screen('run-panel-light')"
                :width="3024"
                :height="1900"
                alt="RigOne Auto"
                priority
              />
            </button>
            <img class="agentPoster" :src="poster" fetchpriority="high" alt="" />
            <canvas aria-hidden="true" />
            <button
              v-for="(agent, index) in agents"
              :key="agent.name"
              type="button"
              class="operator"
              :aria-label="agent.name + ' · ' + tasks[index]"
            />
          </div>
        </div>
        <div class="caption">
          <a href="#auto">{{ t.boardTitle }} ↓</a
          ><button @click="show('run-panel', 'RigOne Auto')">{{ c.common.enlarge }} ↗</button>
        </div>
      </div>
      <section id="produkt" class="chapter highlights">
        <div class="inner row">
          <h2>{{ t.how }}</h2>
          <div class="arrows">
            <button :aria-label="t.back" :disabled="!slide" @click="go(slide - 1)">←</button
            ><button :aria-label="t.next" :disabled="slide === 3" @click="go(slide + 1)">→</button>
          </div>
        </div>
        <div class="inner features" role="group" :aria-label="t.product">
          <button v-for="(f, i) in features" :key="f.name" :aria-pressed="slide === i" @click="go(i)">
            {{ f.name }}
          </button>
        </div>
        <div
          ref="reel"
          class="reel"
          tabindex="0"
          role="region"
          :aria-label="t.product"
          @scroll.passive="track"
          @keydown.left.prevent="go(slide - 1, true)"
          @keydown.right.prevent="go(slide + 1, true)"
        >
          <article v-for="(f, i) in features" :key="f.name">
            <div>
              <h3>{{ f.title }}</h3>
              <p>{{ f.copy }}</p>
              <a v-if="f.link" :href="f.link" :tabindex="i === slide ? 0 : -1">{{ f.action }} ↓</a>
              <button
                v-else
                class="link"
                aria-controls="modelPreview"
                :tabindex="i === slide ? 0 : -1"
                @click="switched = switched === 1 ? 2 : 1"
              >
                {{ switched === 1 ? t.reset : t.switchModel }} →
              </button>
            </div>
            <section v-if="f.image" class="sample" :aria-label="f.name">
              <div class="modelTop">
                <img :src="logo" alt="" /><b>{{ f.name }}</b
                ><span>{{ t.example }}</span>
              </div>
              <template v-if="i === 0">
                <div class="request">{{ t.request }}</div>
                <ol class="miniPlan">
                  <li v-for="(a, j) in agents" :key="a.name">
                    {{ a.name }} · {{ tasks[j] }}<small>{{ [t.done, t.running, t.wait][j] }}</small>
                  </li>
                </ol>
              </template>
              <div v-if="i === 1" class="roster">
                <div v-for="(a, j) in agents" :key="a.name">
                  <img :src="avatar(a.name)" alt="" />
                  <div>
                    <b>{{ a.name }}</b
                    >{{ tasks[j] }}
                  </div>
                  <small>{{ a.tool }}<br />{{ a.model }}</small>
                </div>
              </div>
              <div v-if="i === 2" class="miniFlow">
                <b>{{ t.bug }}</b
                ><b>{{ t.fix }}</b>
                <div>
                  <b>{{ t.tests }}</b
                  ><b>{{ t.review }}</b>
                </div>
              </div>
              <button class="enlarge" :tabindex="i === slide ? 0 : -1" @click="show(f.image, f.name)">
                {{ c.common.enlarge }} ↗
              </button>
            </section>
            <section v-else id="modelPreview" :data-state="switched" aria-live="polite">
              <div class="modelTop">
                <img :src="logo" alt="" /><b>RigOne</b><span>{{ t.example }}</span>
              </div>
              <div class="modelTask">
                <img :src="avatar('Mika')" alt="" />
                <div>
                  <small>Mika</small><strong>{{ t.build }}</strong>
                </div>
              </div>
              <div class="modelPath">
                <div>
                  <i />
                  <div>
                    <b>Claude Code</b><small>Sonnet · {{ t.primary }}</small>
                  </div>
                  <span>{{ switched === 1 ? t.out : t.active }}</span>
                </div>
                <div>
                  <i />
                  <div>
                    <b>Codex</b><small>GPT-5.5 · {{ t.backup }}</small>
                  </div>
                  <span>{{ switched === 1 ? t.active : t.ready }}</span>
                </div>
              </div>
              <div class="modelNote">
                {{
                  switched === 1 ? 'Claude Code → Codex' : switched === 2 ? 'Codex → Claude Code' : t.request
                }}
              </div>
            </section>
          </article>
        </div>
      </section>
      <section id="auto" class="walk">
        <div class="stage inner">
          <div class="heading">
            <h2>{{ t.boardTitle }}</h2>
            <p>“{{ t.request }}”</p>
          </div>
          <div class="demo">
            <div class="steps">
              <div v-for="(a, i) in agents" :key="a.name">
                <button :aria-pressed="i === 0">
                  <img :src="avatar(a.name)" alt="" />{{ a.name }} · {{ tasks[i] }}
                </button>
                <div class="detail" :hidden="i !== 0">
                  <p>{{ details[i] }}</p>
                </div>
              </div>
            </div>
            <div class="demoView">
              <div class="workDemo">
                <header>
                  <img :src="logo" alt="" /><b>RigOne</b><span>Auto</span><small>{{ t.example }}</small>
                </header>
                <div class="workBody">
                  <div class="workTop">
                    <strong>{{ t.product }}</strong>
                    <div class="views">
                      <button aria-pressed="true">{{ t.list }}</button
                      ><button aria-pressed="false">{{ t.board }}</button>
                    </div>
                  </div>
                  <!-- Prerender the list. The board takes over these nodes on mount. -->
                  <div v-once class="workItems" data-layout="list">
                    <button
                      v-for="(task, i) in taskNames"
                      :key="i"
                      class="workCard"
                      disabled
                      :data-col="initial[i]"
                    >
                      <small>#0{{ i + 1 }}</small
                      ><b>{{ task }}</b>
                      <span><i />{{ lanes[initial[i]!] }}</span>
                      <img alt="" :src="avatar(owners[i]!)" />
                    </button>
                  </div>
                  <div class="movePanel" hidden>
                    <b />
                    <div />
                  </div>
                </div>
                <div class="workFoot">
                  <img alt="" :src="avatar('Orion')" /><span role="status">{{ t.plan }}</span
                  ><button>{{ t.board }} →</button>
                </div>
              </div>
            </div>
          </div>
          <div class="progress"><div /></div>
        </div>
      </section>
      <section class="chapter crew inner" id="team">
        <div class="heading">
          <h2>{{ t.teams }}</h2>
          <p>{{ t.teamBody }}</p>
        </div>
        <div class="teamGrid" :data-member="person">
          <div class="desk">
            <div class="members" role="group" :aria-label="t.teams">
              <button v-for="(a, i) in agents" :key="a.name" :aria-pressed="i === person" @click="person = i">
                <img alt="" :src="avatar(a.name)" />{{ a.name }}
              </button>
            </div>
            <div class="profile" aria-live="polite">
              <h3>{{ profile.name }} · {{ tasks[person] }}</h3>
              <p>{{ [t.role1, t.role2, t.role3][person] }}</p>
              <strong>{{ profile.tool }} · {{ profile.model }}</strong>
            </div>
          </div>
          <button class="shot" :aria-label="c.common.enlarge" @click="show(profile.image, profile.name)">
            <ThemeImage
              :key="profile.image"
              :dark="screen(profile.image)" :light="screen(profile.image + '-light')"
              :width="3024" :height="1900" :alt="profile.name"
            />
          </button>
        </div>
        <div class="compat">
          <strong v-for="name in ['Claude Code', 'Codex', 'Gemini CLI', 'OpenCode']" :key="name">{{
            name
          }}</strong>
        </div>
      </section>
      <section id="flow" class="night chapter">
        <div class="inner">
          <div class="heading">
            <h2>Workflows</h2>
            <p>{{ t.flowBody }}</p>
          </div>
          <div class="flowGrid">
            <div class="graph" :class="{ playing: step >= 0 && step < 3 }" :data-step="step">
              <svg viewBox="0 0 600 406" preserveAspectRatio="none" aria-hidden="true">
                <path d="M300 75V190M300 211V260H145V349M300 260H455V349" />
                <path class="trace first" d="M300 75V190" />
                <path class="trace fork" d="M300 211V260H145V349 M300 260H455V349" />
              </svg>
              <div
                v-for="(name, i) in flow"
                :key="name"
                class="node"
                :class="{ on: step === Math.min(i, 2), done: step > Math.min(i, 2) }"
              >
                <span v-if="i === 2">&gt;_</span
                ><img v-else :src="avatar(['Orion', 'Mika', '', 'Iris'][i]!)" alt="" />
                <div>
                  {{ name }}<small>{{ ['Orion', 'Mika', 'npm test', 'Iris'][i] }}</small>
                </div>
              </div>
            </div>
            <div class="explain">
              <h3>{{ t.example }}</h3>
              <p>{{ t.works }}</p>
              <button id="simulate" @click="play">{{ t.replay }} →</button>
              <div role="status" id="status">
                {{ [t.bug, t.fix, t.tests + ' + ' + t.review, t.done][step] }}
              </div>
              <button class="link" @click="show('canvas', 'Workflows')">{{ c.common.enlarge }} ↗</button>
            </div>
          </div>
        </div>
      </section>
      <div class="priceBand">
        <section id="cennik" class="pageBlock">
          <div class="leadText">
            <h2>{{ t.price }}</h2>
            <p>{{ t.free }}</p>
          </div>
          <a class="download" :href="download">{{ t.download }} ↓</a>
        </section>
      </div>
      <section id="faq" class="pageBlock faq">
        <h2>FAQ</h2>
        <div>
          <details v-for="(pair, index) in faq" :key="pair[0]">
            <summary>{{ pair[0] }}</summary>
            <p>
              {{ pair[1] }}
              <template v-if="index === faq.length - 1">
                {{ ' ' }}<NuxtLink :to="to('/privacy')">{{ c.legal.documents.privacy.short }}</NuxtLink>
              </template>
            </p>
          </details>
        </div>
      </section>
      <section class="close">
        <div>
          <h2>{{ t.cta }}</h2>
          <p v-if="latest">
            <NuxtLink :to="to('/changelog#' + latest.tag)">RigOne {{ latest.version }} ↗</NuxtLink>
          </p>
          <a class="download" :href="download">{{ t.download }} ↓</a>
        </div>
      </section>
    </main>
    <div class="descent" hidden aria-hidden="true">
      <svg>
        <path stroke="#faf7ff" stroke-width="5" />
        <path stroke="#65558e" stroke-width="3" />
        <path stroke="#cebaf5" stroke-width="1.5" stroke-dasharray="3 5" />
        <circle fill="#a898d7" stroke="#534979" stroke-width="1.5" /></svg
      ><canvas></canvas>
    </div>
  </div>
</template>
