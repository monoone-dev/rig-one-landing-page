<script setup lang="ts">
import docs from '#docs'
import notes from '#release-notes'
import type { GuidePage } from '~~/i18n/content/types'
import catalog from '~/data/rig-billing.v1.json'
import { guideIdOf, guideOrder, guides } from '~/data/guides'
import { site } from '~/data/site'

// A docs page: one of the translated pages (`guides` in i18n/content, app/data/guides.ts), or one
// "##" section of the English docs/user-guide.md (modules/markdown.ts). The translated pages come
// first in the navigation and in previous / next.

const c = useContent()
const route = useRoute()
const { locale, localeProperties } = useI18n()
const { absolute, asset } = useSiteUrl()
const localePath = useLocalePath()
const router = useRouter()

const slug = String(route.params.slug)
const guideId = guideIdOf(slug)
const markdown = guideId ? undefined : docs.pages.find(p => p.id === slug)
if (!guideId && !markdown) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const href = (path: string) => router.resolve(localePath(path)).href
const tutorialPage = docs.pages.find(p => p.title.startsWith('Tutorial'))

// ── A translated page ────────────────────────────────────────────────────────────────────────

const guide = computed(() => guideId ? c.value.guides[guideId] as GuidePage<string> : undefined)
const guideSections = computed(() => guideId && guide.value
  ? (guides[guideId].sections as string[]).map(id => ({ id, ...guide.value!.sections[id]! }))
  : [])

// Prices and machine sizes come from the same catalog as the pricing page and the app.
const plan = (id: string) => catalog.plans.find(p => p.id === id)!
const values = computed<Record<string, string>>(() => {
  const language = localeProperties.value.language
  const number = new Intl.NumberFormat(language)
  const money = (minor: number) => new Intl.NumberFormat(language, {
    style: 'currency',
    currency: catalog.currency,
    minimumFractionDigits: minor % 100 ? 2 : 0,
    maximumFractionDigits: minor % 100 ? 2 : 0,
  }).format(minor / 100)
  const monthly = (id: string) => money(plan(id).prices.find(p => p.interval === 'month')!.amountMinor)
  const yearly = (id: string) => money(plan(id).prices.find(p => p.interval === 'year')!.monthlyEquivalentMinor)
  const specs = (id: string) => {
    const s = plan(id).entitlements.managedServerSpecs!
    return fill(c.value.pricing.specs, { cpu: number.format(s.vcpu), ram: number.format(s.ramGib), disk: number.format(s.diskGib) })
  }
  return {
    minMacOS: site.minMacOS,
    freeSeats: number.format(plan('free').maxSeats),
    priceTeam: monthly('team'),
    priceTeamYear: yearly('team'),
    priceStart: monthly('server_start'),
    priceBusiness: monthly('server_business'),
    pricePro: monthly('server_pro'),
    specsStart: specs('server_start'),
    specsBusiness: specs('server_business'),
    specsPro: specs('server_pro'),
    discount: new Intl.NumberFormat(language, { style: 'percent' }).format(catalog.annualDiscountPercent / 100),
    idle: number.format(plan('server_start').entitlements.managedServerSpecs!.idleSleepMinutes),
    planStart: c.value.pricing.plans.server_start,
    planBusiness: c.value.pricing.plans.server_business,
    planPro: c.value.pricing.plans.server_pro,
    openApp: c.value.pricing.openApp,
    download: href('/download'),
    pricing: href('/pricing'),
    plugins: href('/plugins'),
    eula: href('/eula'),
    terms: href('/terms'),
    privacy: href('/privacy'),
    dpa: href('/dpa'),
    chromePrivacy: href('/extension-privacy'),
    tutorial: href(`/docs/${tutorialPage?.id ?? ''}`),
    ...Object.fromEntries(guideOrder.map(id => [id, href(`/docs/${guides[id].slug}`)])),
  }
})
const html = (text: string) => fill(text, values.value)

/** Rounded up, at 220 words a minute; Chinese and Japanese characters count as half a word. */
const guideMinutes = computed(() => {
  const text = guideSections.value.flatMap(s => [s.title, ...s.blocks.flat()]).join(' ').replace(/<[^>]+>/g, ' ')
  const wide = text.match(/[\u3040-\u30ff\u3400-\u9fff]/g)?.length ?? 0
  const words = text.replace(/[\u3040-\u30ff\u3400-\u9fff]/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil((words + wide / 2) / 220))
})

// ── A page of the English guide ──────────────────────────────────────────────────────────────

// Screenshots in the guide point at `__BASE__/screenshots/…` (modules/markdown.ts). A link such as
// `[Auto](#auto)` names a section of the whole guide, so it goes to the page that holds it.
const markdownHtml = computed(() => markdown
  ? markdown.html
      .replaceAll('__BASE__/', asset(''))
      .replace(/href="#([a-z0-9-]+)"/g, (link, id: string) => {
        const target = docs.pages.find(p => p.id === id)
          ?? (markdown.toc.some(h => h.id === id) ? markdown : docs.pages.find(p => p.toc.some(h => h.id === id)))
        if (!target || target === markdown) return link
        return `href="${href(`/docs/${target.id}`)}${target.id === id ? '' : `#${id}`}"`
      })
  : '')
// A screenshot in the guide is a button (modules/markdown.ts): it opens full size
const preview = useImagePreview()
function enlarge(event: MouseEvent) {
  const shot = (event.target as HTMLElement).closest<HTMLElement>('.md-shot')
  const img = shot?.querySelector('img')
  if (!shot?.dataset.shot || !img) return
  preview.open({
    dark: asset(`screenshots/${shot.dataset.shot}.webp`),
    light: asset(`screenshots/${shot.dataset.shot}-light.webp`),
    width: Number(img.getAttribute('width')),
    height: Number(img.getAttribute('height')),
    alt: img.alt,
  })
}
const isTutorial = !!markdown?.title.startsWith('Tutorial')

// ── Both ─────────────────────────────────────────────────────────────────────────────────────

/** Every page in reading order, for previous / next; `lang` is set on the English ones. */
const entries = computed(() => [
  ...guideOrder.map(id => ({ slug: guides[id].slug, title: c.value.guides[id].title, lang: undefined as string | undefined })),
  ...docs.pages.map(p => ({ slug: p.id, title: p.title, lang: 'en' as string | undefined })),
])
const index = computed(() => entries.value.findIndex(e => e.slug === slug))
const previous = computed(() => entries.value[index.value - 1])
const next = computed(() => entries.value[index.value + 1])

const title = computed(() => guide.value?.title ?? markdown!.title)
const group = computed(() => guide.value ? c.value.docs.guidesGroup : markdown!.group)
const minutes = computed(() => guide.value ? guideMinutes.value : markdown!.minutes)
const toc = computed(() => guide.value ? guideSections.value.map(s => ({ id: s.id, title: s.title })) : markdown!.toc)
/** The language of the page's text: the reader's, or English for the guide. */
const textLang = guide.value ? undefined : 'en'
const help = computed(() => fill(c.value.docs.helpHtml, { issues: site.links.newIssue }))

usePageSeo({
  path: `/docs/${slug}`,
  meta: () => guide.value
    ? { title: fill(c.value.docs.metaTitle, { title: guide.value.title }), description: guide.value.summary, breadcrumb: guide.value.title }
    : { title: `${markdown!.title} — RigOne docs`, description: markdown!.description, breadcrumb: markdown!.title },
  image: 'og/docs.png',
  schema: () => [{
    '@type': 'TechArticle',
    'headline': title.value,
    'description': guide.value?.summary ?? markdown!.description,
    'inLanguage': guide.value ? localeProperties.value.language : 'en',
    'url': absolute(localePath(`/docs/${slug}`)),
    'isPartOf': { '@type': 'TechArticle', 'headline': c.value.docs.title, 'url': absolute(localePath('/docs')) },
    'about': { '@id': absolute('#app') },
    'publisher': { '@id': absolute('#organization') },
    'timeRequired': `PT${minutes.value}M`,
    'image': markdown?.images.length ? markdown.images.map(file => absolute(file)) : absolute('og/docs.png'),
    ...(notes[0] ? { dateModified: notes[0].date } : {}),
  }, ...(markdown && isTutorial ? [{
    '@type': 'HowTo',
    'name': markdown.title,
    'description': markdown.description,
    'inLanguage': 'en',
    'url': absolute(localePath(`/docs/${markdown.id}`)),
    'totalTime': 'PT15M',
    'tool': [{ '@type': 'HowToTool', 'name': site.name }, { '@type': 'HowToTool', 'name': 'Claude Code or Codex' }],
    'step': markdown.toc.filter(step => step.title.startsWith('Step')).map((step, index) => ({
      '@type': 'HowToStep',
      'position': index + 1,
      'name': step.title.replace(/^Step \d+:\s*(.)/, (_, first: string) => first.toUpperCase()),
      'url': `${absolute(localePath(`/docs/${markdown.id}`))}#${step.id}`,
      'text': step.summary ?? step.title,
      ...(step.image ? { image: absolute(step.image) } : {}),
    })),
  }] : [])],
})
</script>

<template>
  <DocsLayout :current="slug" :toc="toc" :toc-lang="textLang">
    <article class="article" aria-labelledby="docs-title">
      <p class="crumbs">
        <NuxtLink :to="localePath('/docs')">
          {{ c.docs.eyebrow }}
        </NuxtLink>
        <UIcon name="i-lucide-chevron-right" class="size-3.5 shrink-0" />
        <span :lang="textLang">{{ group }}</span>
      </p>
      <h1 id="docs-title" :lang="textLang">
        {{ title }}
      </h1>
      <p v-if="guide" class="lead">
        {{ guide.summary }}
      </p>
      <p class="meta">
        <UIcon name="i-lucide-clock" class="size-3.5 shrink-0" />
        {{ fill(c.docs.readTime, { minutes }) }}
      </p>
      <p v-if="markdown && locale !== 'en'" class="meta">
        <UIcon name="i-lucide-languages" class="size-3.5 shrink-0" />
        {{ c.common.englishOnly }}
      </p>

      <div v-if="guide" class="md article__body">
        <section v-for="s in guideSections" :key="s.id" :aria-labelledby="s.id">
          <h2 :id="s.id" tabindex="-1">
            {{ s.title }}
          </h2>
          <template v-for="(block, b) in s.blocks" :key="b">
            <ul v-if="Array.isArray(block)">
              <!-- eslint-disable-next-line vue/no-v-html -- our own copy, see i18n/content -->
              <li v-for="(item, n) in block" :key="n" v-html="html(item)" />
            </ul>
            <!-- eslint-disable-next-line vue/no-v-html -- our own copy, see i18n/content -->
            <p v-else v-html="html(block)" />
          </template>
        </section>
      </div>
      <!-- eslint-disable-next-line vue/no-v-html -- built from this repository's docs/user-guide.md -->
      <div v-else class="md article__body" lang="en" @click="enlarge" v-html="markdownHtml" />

      <!-- eslint-disable-next-line vue/no-v-html -- our own copy, see i18n/content -->
      <p class="help" v-html="help" />

      <nav v-if="previous || next" class="pager" :aria-label="c.docs.pager">
        <NuxtLink v-if="previous" class="pager__link" :to="localePath(`/docs/${previous.slug}`)">
          <span class="pager__hint">
            <UIcon name="i-lucide-arrow-left" class="size-3.5" /> {{ c.docs.previous }}
          </span>
          <span class="pager__title" :lang="previous.lang">{{ previous.title }}</span>
        </NuxtLink>
        <NuxtLink v-if="next" class="pager__link pager__link--next" :to="localePath(`/docs/${next.slug}`)">
          <span class="pager__hint">
            {{ c.docs.next }} <UIcon name="i-lucide-arrow-right" class="size-3.5" />
          </span>
          <span class="pager__title" :lang="next.lang">{{ next.title }}</span>
        </NuxtLink>
      </nav>
    </article>
  </DocsLayout>
</template>

<style lang="scss" scoped>
.crumbs {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 8px;
  color: var(--text-muted);
  font-size: 14px;

  a {
    color: var(--text-secondary);
    text-decoration: none;

    &:hover {
      color: var(--text-primary);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}

h1 {
  margin: 0;
  overflow-wrap: anywhere;
  font-family: var(--font-mono);
  font-size: clamp(28px, 3.6vw, 40px);
  font-weight: 450;
  line-height: 1.12;
  letter-spacing: -0.04em;
}

.lead {
  max-width: 40em;
  margin: 12px 0 0;
  color: var(--text-secondary);
  font-size: clamp(16px, 1.7vw, 17.5px);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 10px 0 0;
  color: var(--text-muted);
  font-size: 14px;
}

// The guide's "###" headings arrive as <h2>: sections of one page, not chapters of a long one.
.article__body {
  margin-top: 28px;

  :deep(h2) {
    margin: 40px 0 12px;
    padding-top: 0;
    border-top: 0;
    font-size: 22px;
  }

  :deep(h3) {
    font-size: 17px;
  }
}

.help {
  margin-top: 48px;
  padding: 18px 22px;
  border-radius: var(--round-lg);
  background: var(--surface-sunken);
  color: var(--text-secondary);
  font-size: 14.5px;

  :deep(a) {
    color: var(--accent-text);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}

.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 24px;

  @container (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }

  &__link {
    display: grid;
    gap: 4px;
    padding: 18px 20px;
    border-radius: var(--round-xl);
    background: var(--surface-raised);
    box-shadow: var(--shadow-card);
    color: var(--text-primary);
    text-decoration: none;
    transition: box-shadow 0.15s, transform 0.15s;

    &:hover {
      box-shadow: var(--shadow-lg);
      transform: translateY(-1px);
    }

    &:focus-visible {
      outline: 2px solid var(--accent-ring);
      outline-offset: 2px;
    }

    &--next {
      grid-column: 2;
      text-align: right;

      @container (max-width: 560px) {
        grid-column: auto;
      }
    }
  }

  &__hint {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--text-secondary);
    font-size: 14px;
  }

  &__link--next &__hint {
    justify-content: flex-end;
  }

  &__title {
    font-weight: 600;
  }
}
</style>
