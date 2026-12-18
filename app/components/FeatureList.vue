<script setup lang="ts">
import notes from '#release-notes'
import { featureGroups, features } from '~/data/shared'

const c = useContent()
const to = useLocalLink()
const latest = notes[0]
const shotOf = Object.fromEntries(features.map(f => [f.id, f.shot]))
const plannedTitle = computed(() => latest ? fill(c.value.home.planned.title, { version: latest.version }) : c.value.home.planned.label)
</script>

<template>
  <div class="features">
    <div class="wrap">
      <PageHead id="features-title" :title="c.features.title" :lead="c.features.lead">
        <nav class="index" :aria-label="c.features.groupsLabel">
          <ul>
            <li v-for="g in featureGroups" :key="g.id">
              <a :href="`#${g.id}`">{{ c.features.groups[g.id].title }}</a>
            </li>
          </ul>
        </nav>
      </PageHead>
    </div>

    <section
      v-for="g in featureGroups"
      :id="g.id"
      :key="g.id"
      class="group"
      :aria-labelledby="`${g.id}-title`"
    >
      <div class="wrap">
        <header class="group__head">
          <h2 :id="`${g.id}-title`">{{ c.features.groups[g.id].title }}</h2>
          <p>{{ c.features.groups[g.id].lead }}</p>
        </header>

        <article
          v-for="id in g.features"
          :id="id"
          :key="id"
          class="feature"
          :class="{ 'feature--shot': shotOf[id] }"
          :aria-labelledby="`${id}-title`"
        >
          <div class="feature__text">
            <h3 :id="`${id}-title`" class="feature__title">{{ c.features.items[id].title }}</h3>
            <p class="feature__body">{{ c.features.items[id].body }}</p>
            <ul class="feature__points">
              <li v-for="point in c.features.items[id].points" :key="point">{{ point }}</li>
            </ul>
            <p v-if="id === 'chrome'" class="feature__more">
              <NuxtLink :to="to('/extension-privacy')">{{ c.features.chromePrivacy }}</NuxtLink>
            </p>
            <p v-if="id === 'store'" class="feature__more">
              <NuxtLink :to="to('/plugins')">{{ c.features.storeLink }}</NuxtLink>
            </p>
          </div>
          <ScreenShot v-if="shotOf[id]" :id="shotOf[id]!" class="feature__shot" />
        </article>

        <aside v-if="c.features.groups[g.id].planned.length" class="planned" :aria-labelledby="`${g.id}-planned`">
          <h3 :id="`${g.id}-planned`" class="planned__title">{{ plannedTitle }}</h3>
          <ul class="planned__list">
            <li v-for="item in c.features.groups[g.id].planned" :key="item.title">
              <p class="planned__name">
                <UIcon name="i-lucide-circle-dashed" class="planned__icon" />
                {{ item.title }}
              </p>
              <p class="planned__body">{{ item.body }}</p>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.features {
  overflow-wrap: anywhere;
}

.index ul {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.index a {
  display: inline-block;
  padding: 4px 0;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 14px;
  text-decoration: underline;
  text-decoration-color: var(--border-strong);
  text-underline-offset: 5px;
  transition: text-decoration-color 0.15s;

  &:hover {
    text-decoration-color: currentColor;
  }

  @include coarse-pointer {
    padding: 10px 0;
  }
}

.group {
  padding: 56px 0 24px;
  border-top: 1px solid var(--border);
  scroll-margin-top: 64px;

  @include below(sm) {
    padding-top: 40px;
  }

  &__head {
    max-width: 44em;
    margin-bottom: 8px;

    h2 {
      margin-bottom: 8px;
      font-family: var(--font-mono);
      font-size: clamp(24px, 3vw, 34px);
      font-weight: 450;
      line-height: 1.15;
      letter-spacing: -0.035em;
    }

    p {
      color: var(--text-secondary);
      font-size: 16px;
      line-height: 1.6;
    }
  }
}

.feature {
  padding: 32px 0 40px;
  scroll-margin-top: 72px;

  & + & {
    border-top: 1px solid var(--border-subtle);
  }

  &--shot {
    display: grid;
    grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
    gap: 24px 56px;

    @include below(lg) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &--shot &__text {
    align-self: start;
    position: sticky;
    top: 96px;

    @include below(lg) {
      position: static;
    }
  }

  &:not(&--shot) &__text {
    display: grid;
    grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
    gap: 0 56px;

    @include below(lg) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &:not(&--shot) &__title,
  &:not(&--shot) &__body {
    grid-column: 1;
  }

  &:not(&--shot) &__points {
    grid-column: 2;
    grid-row: 1 / span 3;
    align-self: start;
    margin-top: 0;

    @include below(lg) {
      grid-column: 1;
      grid-row: auto;
      margin-top: 18px;
    }
  }

  &:not(&--shot) &__more {
    grid-column: 1;
  }

  &__title {
    margin-bottom: 10px;
    font-family: var(--font-mono);
    font-size: 20px;
    font-weight: 450;
    line-height: 1.3;
    letter-spacing: -0.02em;
    overflow-wrap: break-word;
    hyphens: auto;
  }

  &__body {
    color: var(--text-secondary);
    font-size: 15px;
    line-height: 1.65;
    text-wrap: pretty;
  }

  &__points {
    display: grid;
    gap: 8px;
    margin: 18px 0 0;
    padding: 0 0 0 1.1em;
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.55;
    list-style: '–  ';

    li::marker {
      color: var(--text-muted);
    }
  }

  &__more {
    margin-top: 16px;
    font-family: var(--font-mono);
    font-size: 13.5px;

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

  &__shot {
    align-self: start;

    &:has(:focus-visible) {
      outline: 3px solid var(--accent);
      outline-offset: 4px;
    }
  }
}

.planned {
  margin: 8px 0 32px;
  padding: 20px 0 0;
  border-top: 1px dashed var(--border-strong);

  &__title {
    margin-bottom: 14px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0;
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 18px 40px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__name {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
    color: var(--text-soft);
    font-family: var(--font-mono);
    font-size: 15px;
  }

  &__icon {
    flex: none;
    width: 15px;
    height: 15px;
    color: var(--text-muted);
  }

  &__body {
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.6;
  }
}
</style>
