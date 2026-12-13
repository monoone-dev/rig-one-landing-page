<script setup lang="ts">
import notes from '#release-notes'
import { site } from '~/data/site'

const c = useContent()
const to = useLocalLink()
const { locale } = useI18n()
const app = useSoftwareApplicationSchema()
const latest = notes[0]
const pkg = latest?.package
const file = pkg?.file ?? 'RigOne_<version>_aarch64.dmg'
const commands = [
  `shasum -a 256 ${file}`,
  `spctl --assess --type open --context context:primary-signature -v ${file}`,
]

const released = computed(() => {
  if (!latest) return ''
  const date = new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${latest.date}T00:00:00Z`))
  return fill(c.value.download.released, { version: latest.version, date })
})

usePageSeo({
  path: '/download',
  meta: () => c.value.meta.download,
  image: 'og/download.png',
  schema: () => [app({ description: c.value.meta.download.description })],
})
</script>

<template>
  <main id="main" class="download">
    <div class="wrap">
      <PageHead id="download-title" :title="c.download.title" :lead="c.download.lead">
        <div class="download__actions">
          <UButton
            :to="site.links.download"
            external
            target="_blank"
            size="xl"
            icon="i-simple-icons-apple"
            :label="c.home.download"
          />
          <NuxtLink v-if="latest" :to="to(`/changelog#${latest.tag}`)" class="download__released">
            {{ released }}
          </NuxtLink>
        </div>
      </PageHead>
    </div>

    <section class="block" aria-labelledby="install-title">
      <div class="wrap block__grid">
        <div class="block__text">
          <h2 id="requirements-title">{{ c.download.requirements.title }}</h2>
          <ul class="list" aria-labelledby="requirements-title">
            <li v-for="item in c.download.requirements.items" :key="item">{{ item }}</li>
          </ul>
          <h2 id="install-title">{{ c.home.install.title }}</h2>
          <ol class="steps">
            <li v-for="text in c.home.install.steps" :key="text">{{ text }}</li>
          </ol>
        </div>
        <div class="block__side">
          <ReleaseFile />
          <div class="verify">
            <h3 id="verify-title">{{ c.download.verify.title }}</h3>
            <p>{{ c.download.verify.lead }}</p>
            <pre class="verify__code" aria-labelledby="verify-title"><code>{{ commands.join('\n') }}</code></pre>
            <p>{{ c.download.verify.after }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="more" :aria-label="c.download.updates.title">
      <div class="wrap more__grid">
        <div class="more__item">
          <h2>{{ c.download.updates.title }}</h2>
          <p>{{ c.download.updates.body }}</p>
          <p class="more__note">
            {{ c.download.license.body }}
            <NuxtLink :to="to('/eula')">{{ c.download.license.link }}</NuxtLink>
          </p>
        </div>
        <div class="more__item">
          <h2>{{ c.download.chrome.title }}</h2>
          <p>{{ c.download.chrome.body }}</p>
          <p class="more__links">
            <NuxtLink :to="to('/features#chrome')">{{ c.features.items.chrome.title }}</NuxtLink>
            <NuxtLink :to="to('/extension-privacy')">{{ c.download.chrome.privacy }}</NuxtLink>
          </p>
        </div>
        <div class="more__item">
          <h2>{{ c.download.older.title }}</h2>
          <p>{{ c.download.older.body }}</p>
          <p class="more__links">
            <NuxtLink :to="to('/changelog')">{{ c.download.older.changelog }}</NuxtLink>
            <a :href="site.links.releases" target="_blank" rel="noopener">{{ c.download.older.github }}</a>
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.download {
  overflow-wrap: anywhere;

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 28px;
  }

  &__released {
    color: var(--accent-text);
    font-family: var(--font-mono);
    font-size: 13px;
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 4px;

    &:hover {
      text-decoration-color: currentColor;
    }
  }
}

h2 {
  margin-bottom: 14px;
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 450;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.block {
  padding: 48px 0 72px;
  border-top: 1px solid var(--border);

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 40px 64px;
    align-items: start;

    @include below(lg) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__text h2 + * {
    margin-bottom: 36px;
  }

  &__side {
    display: grid;
    gap: 32px;
    min-width: 0;
  }
}

.list,
.steps {
  display: grid;
  gap: 10px;
  margin: 0;
  padding-left: 1.4em;
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.6;
}

.list {
  list-style: '–  ';

  li::marker {
    color: var(--text-muted);
  }
}

.steps {
  list-style: decimal;

  li::marker {
    color: var(--accent-text);
    font-family: var(--font-mono);
    font-size: 13px;
  }
}

.verify {
  h3 {
    margin-bottom: 8px;
    font-family: var(--font-mono);
    font-size: 15px;
    font-weight: 450;
    letter-spacing: 0;
  }

  p {
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.6;
  }

  &__code {
    margin: 12px 0;
    padding: 14px 16px;
    border: 1px solid var(--border);
    border-radius: var(--round-md);
    background: var(--surface-sunken);
    color: var(--text-soft);
    font-size: 12.5px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
}

.more {
  padding: 56px 0 96px;
  border-top: 1px solid var(--border);

  @include below(sm) {
    padding: 40px 0 72px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px 48px;

    @include below(lg) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__item {
    p {
      color: var(--text-secondary);
      font-size: 15px;
      line-height: 1.6;
    }
  }

  &__note {
    margin-top: 12px;
    font-size: 14px !important;

    a {
      color: var(--accent-text);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 20px;
    margin-top: 14px;
    font-family: var(--font-mono);
    font-size: 13.5px !important;

    a {
      color: var(--accent-text);
      text-decoration: underline;
      text-decoration-color: transparent;
      text-underline-offset: 4px;
      transition: text-decoration-color 0.15s;

      &:hover {
        text-decoration-color: currentColor;
      }
    }
  }
}
</style>
