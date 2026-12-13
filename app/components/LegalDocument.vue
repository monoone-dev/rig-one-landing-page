<script setup lang="ts">
import type { LegalBlock, LegalDocumentId } from '~~/i18n/content/types'
import { legalDocuments } from '~/data/shared'
import { site } from '~/data/site'

const props = defineProps<{
  id: LegalDocumentId
  title: string
  lead: string
  sections: { id: string, title: string, blocks: LegalBlock[] }[]
  links?: Record<string, string>
}>()

const licensor = {
  name: 'Jakub Gawroński',
  firm: 'Jakub Gawroński',
  brand: 'MonoOne',
  street: 'ul. Lawendowa 9',
  postalCode: '77-300',
  city: 'Człuchów',
  nip: '8431621900',
  regon: '384951150',
} as const

const c = useContent()
const { locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

const doc = computed(() => legalDocuments.find(d => d.id === props.id)!)
const updated = computed(() => new Intl.DateTimeFormat(locale.value === 'zh' ? 'zh-CN' : locale.value, { dateStyle: 'long', timeZone: 'UTC' })
  .format(new Date(`${doc.value.updated}T00:00:00Z`)))

const nav = computed(() => [
  ...legalDocuments.map(d => ({ key: d.id, label: c.value.legal.documents[d.id].short, to: localePath(d.path), current: d.id === props.id, lang: undefined as string | undefined })),
  { key: 'extension-privacy', label: c.value.legal.extensionPrivacy, to: localePath('/extension-privacy'), current: false, lang: 'en' },
])

const href = (path: string) => router.resolve(localePath(path)).href
const values = computed(() => ({
  ...Object.fromEntries(legalDocuments.map(d => [d.id, href(d.path)])),
  issues: site.links.issues,
  ...props.links,
  polish: router.resolve(switchLocalePath('pl')).href,
}))
const html = (text: string) => fill(text, values.value)

const toc = computed(() => props.sections.map((s, i) => ({ id: s.id, no: i + 1, title: s.title })))
const outlineOpen = ref(false)
const docsOpen = ref(false)
const active = ref('')
let jumping = false

async function jump(id: string, event: Event) {
  event.preventDefault()
  outlineOpen.value = false
  await nextTick()
  const heading = document.getElementById(id)
  if (!heading) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  heading.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  heading.focus({ preventScroll: true })
  history.replaceState(history.state, '', `#${id}`)
  active.value = id
  jumping = true
  const done = () => (jumping = false)
  document.addEventListener('scrollend', done, { once: true, capture: true })
  setTimeout(done, 1000)
}

let observer: IntersectionObserver | null = null
onMounted(() => {
  active.value = toc.value[0]?.id ?? ''
  if (typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver((entries) => {
    const hit = entries.find(e => e.isIntersecting)
    if (hit && !jumping) active.value = hit.target.id
  }, { rootMargin: '-80px 0px -70% 0px' })
  for (const h of toc.value) {
    const el = document.getElementById(h.id)
    if (el) observer.observe(el)
  }
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <main id="main" class="legal" aria-labelledby="legal-title">
    <div class="wrap legal__layout">
      <header class="legal__head">
        <span class="eyebrow eyebrow--accent">{{ c.legal.eyebrow }}</span>
        <h1 id="legal-title">
          {{ title }}
        </h1>
        <p class="meta">
          <span class="meta__item">
            <UIcon name="i-lucide-calendar" class="size-3.5 shrink-0" />
            {{ c.legal.updated }} <time :datetime="doc.updated">{{ updated }}</time>
          </span>
          <span class="meta__item">
            <UIcon name="i-lucide-file-check" class="size-3.5 shrink-0" />
            {{ fill(c.legal.version, { version: doc.version }) }}
          </span>
        </p>
        <p class="meta meta--note">
          <UIcon name="i-lucide-languages" class="meta__icon size-3.5 shrink-0" />
          <span v-if="locale !== 'pl'" v-html="html(c.legal.bindingHtml)" />
          <span v-else>{{ c.legal.bindingSelf }}</span>
        </p>
        <p class="legal__lead">
          {{ lead }}
        </p>
      </header>

      <nav class="toc" aria-labelledby="legal-outline-title">
        <p id="legal-outline-title" class="toc__title">
          {{ c.legal.onThisPage }}
        </p>
        <button
          type="button"
          class="toc__toggle"
          aria-controls="legal-outline-list"
          :aria-expanded="outlineOpen"
          @click="outlineOpen = !outlineOpen"
        >
          {{ c.legal.onThisPage }}
          <UIcon name="i-lucide-chevron-right" class="toc__caret size-4" />
        </button>
        <ol id="legal-outline-list" class="toc__list" :data-open="outlineOpen ? '' : undefined">
          <li v-for="h in toc" :key="h.id">
            <a
              class="toc__link"
              :href="`#${h.id}`"
              :aria-current="active === h.id ? 'location' : undefined"
              @click="jump(h.id, $event)"
            ><span class="toc__no">{{ h.no }}.</span><span class="toc__text">{{ h.title }}</span></a>
          </li>
        </ol>
      </nav>

      <nav class="docs-list" :aria-label="c.legal.documentsLabel">
        <p class="docs-list__label">
          {{ c.legal.documentsLabel }}
        </p>
        <button
          type="button"
          class="docs-list__toggle"
          aria-controls="legal-documents-list"
          :aria-expanded="docsOpen"
          @click="docsOpen = !docsOpen"
        >
          {{ c.legal.documentsLabel }}
          <UIcon name="i-lucide-chevron-right" class="docs-list__caret size-4" />
        </button>
        <ul id="legal-documents-list" :data-open="docsOpen ? '' : undefined">
          <li v-for="item in nav" :key="item.key">
            <NuxtLink class="docs-list__link" :to="item.to" :lang="item.lang" :aria-current="item.current ? 'page' : undefined">
              <UIcon :name="item.key === 'extension-privacy' ? 'i-lucide-puzzle' : 'i-lucide-file-text'" class="size-4 shrink-0" />
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="md legal__body">
        <dl class="party" :aria-label="c.legal.controller.role[id]">
          <div class="party__row">
            <dt>{{ c.legal.controller.role[id] }}</dt>
            <dd>{{ fill(c.legal.controller.entity, { name: licensor.name, firm: licensor.firm, brand: licensor.brand }) }}</dd>
          </div>
          <div class="party__row">
            <dt>{{ c.legal.controller.address }}</dt>
            <dd>{{ licensor.street }}, {{ licensor.postalCode }} {{ licensor.city }}, {{ c.legal.controller.country }}</dd>
          </div>
          <div class="party__row">
            <dt>NIP</dt>
            <dd class="party__id">{{ licensor.nip }}</dd>
          </div>
          <div class="party__row">
            <dt>REGON</dt>
            <dd class="party__id">{{ licensor.regon }}</dd>
          </div>
        </dl>

        <section v-for="(s, i) in sections" :key="s.id" class="clause" :aria-labelledby="s.id">
          <h2 :id="s.id" tabindex="-1">
            <span class="clause__no">{{ i + 1 }}.</span> {{ s.title }}
          </h2>
          <template v-for="(block, b) in s.blocks" :key="b">
            <ul v-if="Array.isArray(block)">
              <li v-for="(item, n) in block" :key="n" v-html="html(item)" />
            </ul>
            <p v-else v-html="html(block)" />
          </template>
        </section>
      </div>
    </div>
  </main>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.legal {
  container-type: inline-size;
  padding: 48px 0 96px;

  @include below(xs) {
    padding: 24px 0 64px;
  }

  .wrap {
    max-width: 1280px;
  }

  &__layout {
    display: grid;
    grid-template-columns: 13rem minmax(0, 1fr) 14rem;
    grid-template-areas:
      'side head outline'
      'side body outline';
    align-items: start;
    gap: 0 48px;
  }

  &__head,
  &__body {
    min-width: 0;
    max-width: 46rem;
  }

  &__head {
    grid-area: head;
  }

  &__body {
    grid-area: body;
  }

  &__lead {
    margin: 28px 0 0;
    color: var(--text-primary);
    font-size: 17px;
    line-height: 1.7;
  }
}

h1 {
  margin: 12px 0 0;
  font-size: clamp(30px, 4vw, 40px);
  line-height: 1.1;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
  hyphens: auto;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
  margin: 10px 0 0;
  color: var(--text-muted);
  font-size: 14px;

  &__item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  :deep(a) {
    color: var(--accent-text);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &--note {
    flex-wrap: nowrap;
    align-items: flex-start;
    gap: 6px;
  }

  &__icon {
    margin-top: 0.2em;
  }
}

.party {
  display: grid;
  gap: 12px;
  margin: 24px 0 8px;
  padding: 18px 22px;
  border-radius: var(--round-lg);
  background: var(--surface-sunken);
  font-size: 14.5px;
  line-height: 1.5;

  &__row {
    display: grid;
    grid-template-columns: 9rem minmax(0, 1fr);
    gap: 4px 16px;

    @container (max-width: 560px) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  dt {
    color: var(--text-muted);
  }

  dd {
    margin: 0;
    color: var(--text-primary);
  }

  &__id {
    font-variant-numeric: tabular-nums;
  }
}

.clause {
  h2 {
    margin: 40px 0 12px;
    padding-top: 24px;
    font-size: 22px;
    outline: none;
  }

  &__no {
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }
}

.docs-list {
  grid-area: side;
  position: sticky;
  top: 88px;
  display: grid;
  gap: 8px;

  &__label {
    margin: 0;
    padding-inline: 12px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  ul {
    display: grid;
    gap: 1px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__toggle {
    display: none;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 10px 14px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--accent-ring);
      outline-offset: -2px;
      border-radius: var(--round-md);
    }
  }

  &__caret {
    transition: transform 0.15s;

    @include reduced-motion {
      transition: none;
    }
  }

  &__toggle[aria-expanded='true'] &__caret {
    transform: rotate(90deg);
  }

  &__link {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
    padding: 5px 12px;
    border-radius: var(--round-sm);
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.35;
    text-decoration: none;
    transition: background-color 0.15s, color 0.15s;

    &:hover {
      background: var(--surface-hover);
      color: var(--text-primary);
    }

    &[aria-current='page'] {
      background: var(--surface-active);
      color: var(--text-primary);
      font-weight: 600;
    }

    &:focus-visible {
      outline: 2px solid var(--accent-ring);
      outline-offset: 0;
    }

    @include reduced-motion {
      transition: none;
    }
  }
}

.toc {
  grid-area: outline;
  position: sticky;
  top: 88px;
  max-height: calc(100vh - 112px);
  overflow-y: auto;

  &__title {
    margin: 0 0 10px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
  }

  &__toggle {
    display: none;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 10px 14px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--accent-ring);
      outline-offset: -2px;
      border-radius: var(--round-md);
    }
  }

  &__caret {
    transition: transform 0.15s;

    @include reduced-motion {
      transition: none;
    }
  }

  &__toggle[aria-expanded='true'] &__caret {
    transform: rotate(90deg);
  }

  &__list {
    display: grid;
    gap: 2px;
    margin: 0;
    padding: 0;
    border-left: 1px solid var(--border-subtle);
    list-style: none;
  }

  &__link {
    display: grid;
    grid-template-columns: 2.2em minmax(0, 1fr);
    margin-left: -1px;
    padding: 5px 12px;
    border-left: 2px solid transparent;
    color: var(--text-secondary);
    font-size: 13.5px;
    line-height: 1.4;
    text-decoration: none;

    &:hover {
      color: var(--text-primary);
    }

    &[aria-current='location'] {
      border-left-color: var(--accent);
      color: var(--accent-text);
      font-weight: 500;

      .toc__no {
        color: inherit;
      }
    }

    &:focus-visible {
      outline: 2px solid var(--accent-ring);
      outline-offset: -2px;
    }
  }

  &__no {
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }

  &__text {
    min-width: 0;
    overflow-wrap: break-word;
  }
}

@container (max-width: 1180px) {
  .legal__layout {
    grid-template-columns: 13rem minmax(0, 1fr);
    grid-template-areas:
      'side head'
      'side outline'
      'side body';
    row-gap: 24px;
  }

  .party {
    margin-top: 8px;
  }

  .toc {
    position: static;
    max-width: 46rem;
    max-height: none;
    border-radius: var(--round-lg);
    background: var(--surface-raised);
    box-shadow: var(--shadow-card);

    &__title {
      display: none;
    }

    &__toggle {
      display: flex;
    }

    &__list {
      margin: 0 14px 12px;

      &:not([data-open]) {
        display: none;
      }
    }
  }
}

@container (max-width: 760px) {
  .legal__layout {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'head' 'outline' 'side' 'body';
    row-gap: 16px;
  }

  .legal__lead {
    margin-top: 20px;
    font-size: 16px;
  }

  .docs-list {
    position: static;
    gap: 0;
    border-radius: var(--round-lg);
    background: var(--surface-raised);
    box-shadow: var(--shadow-card);

    &__label {
      display: none;
    }

    &__toggle {
      display: flex;
    }

    ul {
      margin: 0 8px 10px;

      &:not([data-open]) {
        display: none;
      }
    }

    &__link {
      min-height: 40px;
      padding: 8px 10px;
    }
  }
}
</style>
