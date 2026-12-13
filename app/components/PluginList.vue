<script setup lang="ts">
import notes from '#release-notes'
import { plugins } from '~/data/shared'

const c = useContent()
const to = useLocalLink()
const latest = notes[0]
const plannedTitle = computed(() => latest ? fill(c.value.home.planned.title, { version: latest.version }) : c.value.home.planned.label)
</script>

<template>
  <div class="plugins">
    <div class="wrap">
      <PageHead id="plugins-title" :title="c.plugins.title" :lead="c.plugins.lead">
        <p class="plugins__how">
          {{ c.plugins.howTo }}
          <NuxtLink :to="to('/docs/settings#plugins')">{{ c.home.docs }}</NuxtLink>
        </p>
      </PageHead>
    </div>

    <section class="list" aria-labelledby="plugins-title">
      <div class="wrap">
        <article
          v-for="p in plugins"
          :id="p.id"
          :key="p.id"
          class="plugin"
          :class="{ 'plugin--shot': p.shot }"
          :aria-labelledby="`${p.id}-title`"
        >
          <div class="plugin__text">
            <p class="plugin__status" :data-status="p.status">
              <UIcon :name="p.status === 'soon' ? 'i-lucide-circle-dashed' : 'i-lucide-circle-check'" class="plugin__status-icon" />
              {{ c.plugins.status[p.status] }}
            </p>
            <h2 :id="`${p.id}-title`" class="plugin__title">{{ c.plugins.items[p.id].title }}</h2>
            <p class="plugin__body">{{ c.plugins.items[p.id].body }}</p>
            <ul class="plugin__points">
              <li v-for="point in c.plugins.items[p.id].points" :key="point">{{ point }}</li>
            </ul>
          </div>
          <ScreenShot v-if="p.shot" :id="p.shot" class="plugin__shot" />
        </article>

        <aside class="planned" aria-labelledby="plugins-planned">
          <h2 id="plugins-planned" class="planned__title">{{ plannedTitle }}</h2>
          <ul class="planned__list">
            <li v-for="item in c.features.groups.plugins.planned" :key="item.title">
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

.plugins {
  overflow-wrap: anywhere;

  &__how {
    max-width: 46em;
    color: var(--text-muted);
    font-size: 14.5px;
    line-height: 1.6;

    a {
      margin-left: 4px;
      color: var(--accent-text);
      font-family: var(--font-mono);
      font-size: 13.5px;
      text-decoration: underline;
      text-decoration-color: transparent;
      text-underline-offset: 4px;

      &:hover {
        text-decoration-color: currentColor;
      }
    }
  }
}

.list {
  padding-bottom: 48px;
  border-top: 1px solid var(--border);
}

.plugin {
  padding: 40px 0 48px;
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

  &__text {
    max-width: 44em;
  }

  &__status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    color: var(--safe-text);
    font-family: var(--font-mono);
    font-size: 13px;

    &[data-status='soon'] {
      color: var(--text-muted);
    }
  }

  &__status-icon {
    width: 15px;
    height: 15px;
  }

  &__title {
    margin-bottom: 10px;
    font-family: var(--font-mono);
    font-size: clamp(22px, 2.6vw, 28px);
    font-weight: 450;
    line-height: 1.2;
    letter-spacing: -0.03em;
  }

  &__body {
    color: var(--text-secondary);
    font-size: 15.5px;
    line-height: 1.65;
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

  &__shot {
    align-self: start;

    &:has(:focus-visible) {
      outline: 3px solid var(--accent);
      outline-offset: 4px;
    }
  }
}

.planned {
  padding: 24px 0 0;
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
    max-width: 44em;
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.6;
  }
}
</style>
