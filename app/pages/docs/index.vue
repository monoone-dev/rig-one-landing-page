<script setup lang="ts">
import docs from '#docs'
import notes from '#release-notes'
import { guideOrder, guides } from '~/data/guides'

const c = useContent()
const { locale, localeProperties } = useI18n()
const { absolute } = useSiteUrl()
const localePath = useLocalePath()
const router = useRouter()

const byId = new Map(docs.pages.map(p => [p.id, p]))
const tutorial = docs.pages.find(p => p.title.startsWith('Tutorial'))
const groups = docs.groups.map(g => ({ title: g.title, pages: g.pages.map(id => byId.get(id)!) }))
// The translated pages, in the reader's language, before the English guide
const translated = computed(() => guideOrder.map(id => ({ id: guides[id].slug, title: c.value.guides[id].title, summary: c.value.guides[id].summary })))

// The guide used to be one page: an old link such as /docs/#safety-model opens its page now.
// A full load, so the browser itself jumps to a heading further down that page.
onMounted(() => {
  const hash = decodeURIComponent(location.hash.slice(1))
  const target = hash && docs.pages.find(p => p.id === hash || p.toc.some(h => h.id === hash))
  if (target) location.replace(router.resolve(localePath(`/docs/${target.id}`)).href + (hash === target.id ? '' : `#${hash}`))
})

usePageSeo({
  path: '/docs',
  meta: () => c.value.meta.docs,
  image: 'og/docs.png',
  schema: () => [{
    '@type': 'TechArticle',
    'headline': c.value.docs.title,
    'description': c.value.meta.docs.description,
    'inLanguage': localeProperties.value.language,
    'url': absolute(localePath('/docs')),
    'about': { '@id': absolute('#app') },
    'publisher': { '@id': absolute('#organization') },
    'articleSection': [...translated.value.map(p => p.title), ...docs.pages.map(p => p.title)],
    'image': absolute('og/docs.png'),
    ...(notes[0] ? { dateModified: notes[0].date } : {}),
  }],
})
</script>

<template>
  <DocsLayout>
    <header class="intro">
      <h1>{{ c.docs.title }}</h1>
      <p class="intro__lead">
        {{ c.docs.lead }}
      </p>
      <UButton
        v-if="tutorial"
        :to="localePath(`/docs/${tutorial.id}`)"
        :label="c.docs.tutorial"
        trailing-icon="i-lucide-arrow-right"
        size="lg"
        class="intro__start"
      />
    </header>

    <section class="group" :aria-label="c.docs.guidesGroup">
      <h2 class="group__title">
        {{ c.docs.guidesGroup }}
      </h2>
      <ul class="group__pages">
        <li v-for="p in translated" :key="p.id">
          <NuxtLink class="entry" :to="localePath(`/docs/${p.id}`)">
            <span class="entry__title">{{ p.title }}</span>
            <span class="entry__summary">{{ p.summary }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <p v-if="locale !== 'en'" class="intro__note english">
      <UIcon name="i-lucide-languages" class="size-4 shrink-0" />
      {{ c.docs.englishNote }}
    </p>

    <section v-for="g in groups" :key="g.title" class="group" lang="en" :aria-label="g.title">
      <h2 class="group__title">
        {{ g.title }}
      </h2>
      <ul class="group__pages">
        <li v-for="p in g.pages" :key="p.id">
          <NuxtLink class="entry" :to="localePath(`/docs/${p.id}`)">
            <span class="entry__title">{{ p.title }}</span>
            <span class="entry__summary">{{ p.summary }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </DocsLayout>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.intro {
  overflow-wrap: anywhere;
  display: grid;
  justify-items: start;
  gap: 12px;
  margin-bottom: 40px;

  h1 {
    margin: 0;
    font-family: var(--font-mono);
    font-size: clamp(30px, 3.9vw, 46px);
    font-weight: 450;
    line-height: 1.1;
    letter-spacing: -0.045em;
  }

  &__lead {
    max-width: 38em;
    color: var(--text-secondary);
    font-size: clamp(16px, 1.8vw, 18px);
  }

  &__start {
    max-width: 100%;
    margin-top: 10px;

    :deep(.truncate) {
      white-space: normal;
    }
  }

  &__note {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-muted);
    font-size: 14px;
  }
}

.english {
  margin: 32px 0 12px;
}

.group {
  overflow-wrap: anywhere;
  display: grid;
  grid-template-columns: minmax(0, 11rem) minmax(0, 1fr);
  gap: 8px 32px;
  padding: 24px 0;
  border-top: 1px solid var(--border);

  @include below(md) {
    grid-template-columns: minmax(0, 1fr);
  }

  &__title {
    margin: 0;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 450;
    letter-spacing: 0;
    line-height: 1.5;
  }

  &__pages {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
    gap: 4px 28px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.entry {
  display: grid;
  min-width: 0;
  overflow-wrap: anywhere;
  gap: 2px;
  padding: 8px 0 10px;
  text-decoration: none;

  &__title {
    color: var(--text-primary);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-underline-offset: 4px;
    transition: text-decoration-color 0.15s;
  }

  &:hover &__title {
    text-decoration-color: currentColor;
  }

  &__summary {
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.5;
  }
}
</style>
