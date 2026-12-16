<script setup lang="ts">
const { asset } = useSiteUrl()
const orion = asset('rig/orion.webp')

const c = useContent()
const mode = useColorMode()
const pulling = ref(false)
const bulb = ref<SVGCircleElement>()
const ready = ref(false)
const target = computed(() => mode.value === 'dark' ? 'light' : 'dark')
const label = computed(() => ready.value ? `${c.value.theme.label} · ${c.value.theme[target.value]}` : c.value.theme.label)
let pullTimer: ReturnType<typeof setTimeout>
let releaseTimer: ReturnType<typeof setTimeout>
let transition: ViewTransition | undefined

function switchLight(next: 'light' | 'dark') {
  const change = async () => {
    mode.preference = next
    await nextTick()
  }
  if (!bulb.value || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    void change()
    return
  }
  const rect = bulb.value.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const root = document.documentElement
  root.style.setProperty('--lamp-origin', `${x}px ${y}px`)
  root.style.setProperty('--lamp-radius', `${radius}px`)
  root.classList.add('rig-switching')
  transition = document.startViewTransition(change)
  transition.finished.then(cleanup, cleanup)
}

function cleanup() {
  const root = document.documentElement
  root.classList.remove('rig-switching')
  root.style.removeProperty('--lamp-origin')
  root.style.removeProperty('--lamp-radius')
  transition = undefined
}
function pull() {
  if (pulling.value || transition) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    switchLight(target.value)
    return
  }
  pulling.value = true
  pullTimer = setTimeout(() => switchLight(target.value), 205)
  releaseTimer = setTimeout(() => { pulling.value = false }, 700)
}
onMounted(() => { ready.value = true })
onBeforeUnmount(() => {
  clearTimeout(pullTimer)
  clearTimeout(releaseTimer)
  transition?.skipTransition()
})
</script>

<template>
  <button
    type="button" class="rig-lamp" :class="{ pulling }" :disabled="!ready"
    :aria-label="label" :title="label" @click="pull"
  >
    <svg viewBox="0 0 64 54" aria-hidden="true">
      <g class="pendant">
        <path d="M47 -2V9" stroke="currentColor" stroke-width="1.8" />
        <g class="cord">
          <path d="M36 17V28" stroke="currentColor" stroke-width="1.6" />
          <circle cx="36" cy="28" r="2.4" fill="currentColor" />
        </g>
        <circle ref="bulb" class="bulb" cx="47" cy="20" r="6.8" stroke="currentColor" stroke-width="1.5" />
        <path class="rays" d="M47 31v4m9-7 3 3m0-9 4 1" stroke="#dc8821" stroke-width="2" stroke-linecap="round" />
        <path d="M43 7h8v4c6 2 9 6 9 10H34c0-4 3-8 9-10Z" fill="currentColor" />
        <path d="M39 18q1-3 5-4" fill="none" stroke="var(--on)" stroke-width="1.6" stroke-linecap="round" opacity=".72" />
      </g>
      <image class="keeper" x="0" y="8" width="43" height="43" :href="orion" />
    </svg>
  </button>
</template>

<style lang="scss">
.rigHome .mast .rig-lamp {
  display: grid;
  place-items: center;
  width: 64px;
  height: 54px;
  flex: none;
  border-radius: 10px;
  touch-action: manipulation;
  svg { width: 100%; overflow: visible; }
  .keeper { transform-origin: 20px 50px; }
  .pendant { transform-origin: 47px 0; }
  .cord { transform-origin: 36px 20px; }
  @media (scripting: none) { display: none; }
  .bulb { fill: #ffcc53; }
  @media (max-width: 740px) { width: 49px; height: 46px; }
  @media (prefers-reduced-motion: no-preference) {
    .keeper { transition: transform 180ms ease-out; }
    &:is(:hover, :focus-visible) .keeper { transform: translateY(-2px) rotate(4deg); }
    &.pulling {
      .keeper { animation: rig-pull 680ms ease-in-out; }
      .cord { animation: rig-cord 680ms ease-in-out; }
      .pendant { animation: rig-swing 460ms 218ms ease-in-out; }
    }
  }
}
.dark .rigHome .mast .rig-lamp {
  .bulb { fill: #353343; }
  .rays { opacity: 0; }
}
@keyframes rig-pull {
  0%, 100% { transform: none; }
  14% { transform: translateY(-3px) rotate(6deg); }
  31% { transform: translateY(3px) rotate(9deg) scaleY(.88); }
  55% { transform: translateY(-2px) rotate(-5deg); }
  75% { transform: rotate(2deg); }
}
@keyframes rig-cord {
  0%, 100% { transform: none; }
  14% { transform: scaleY(.87); }
  31% { transform: scaleY(2); }
  53% { transform: scaleY(.86) rotate(9deg); }
  70% { transform: rotate(-6deg); }
}
@keyframes rig-swing {
  28% { transform: rotate(-10deg); }
  59% { transform: rotate(6deg); }
  82% { transform: rotate(-2deg); }
}
html.rig-switching {
  &::view-transition-old(root), &::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }
  &::view-transition-new(root) {
    animation: rig-light 520ms cubic-bezier(.27,.58,.22,1) both;
  }
}
@keyframes rig-light {
  from { clip-path: circle(0 at var(--lamp-origin)); }
  to { clip-path: circle(var(--lamp-radius) at var(--lamp-origin)); }
}
</style>
