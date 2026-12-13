<script setup lang="ts">
import notes from '#release-notes'
import { homeAgents } from '~/data/shared'
import { site } from '~/data/site'

const c = useContent()
const to = useLocalLink()
const latest = notes[0]
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <h1 id="hero-title" class="hero__title">
        {{ c.home.titleStrong }}
        <span class="hero__title-soft">{{ c.home.titleSoft }}</span>
      </h1>
      <p class="hero__sub">
        {{ c.home.sub }}
      </p>

      <div class="hero__actions">
        <UButton
          :to="site.links.download"
          external
          target="_blank"
          size="xl"
          icon="i-simple-icons-apple"
          :label="c.home.download"
        />
        <NuxtLink :to="to('/docs')" class="hero__docs">
          {{ c.home.docs }}
          <UIcon name="i-lucide-arrow-right" class="size-4" />
        </NuxtLink>
      </div>

      <p class="hero__facts">
        <NuxtLink v-if="latest" :to="to(`/changelog#${latest.tag}`)" class="hero__version">
          {{ fill(c.home.version, { version: latest.version }) }}
        </NuxtLink>
        <span>{{ c.home.facts }}</span>
      </p>

      <div class="hero__agents">
        <span class="hero__agents-label">{{ c.home.agentsLabel }}</span>
        <ul class="hero__agents-list">
          <li v-for="name in homeAgents" :key="name">
            {{ name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.hero {
  padding: 56px 0 40px;

  @include below(sm) {
    padding: 36px 0 32px;
  }

  &__title {
    max-width: 24em;
    margin-bottom: 20px;
    font-family: var(--font-mono);
    font-size: clamp(30px, 3.9vw, 48px);
    font-weight: 450;
    line-height: 1.1;
    letter-spacing: -0.045em;
    overflow-wrap: break-word;
    hyphens: auto;
  }

  &__title-soft {
    display: block;
    color: var(--text-muted);
    text-wrap: balance;
  }

  &__sub {
    max-width: 46em;
    margin-bottom: 28px;
    color: var(--text-secondary);
    font-size: clamp(16px, 1.5vw, 17.5px);
    line-height: 1.6;
    text-wrap: pretty;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 28px;
  }

  &__docs {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 2px;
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
  }

  &__facts {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 20px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12.5px;
    line-height: 1.6;
  }

  &__version {
    color: var(--accent-text);

    &:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  &__agents {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 10px 24px;
    margin-top: 28px;
  }

  &__agents-label {
    color: var(--text-muted);
    font-size: 14px;
  }

  &__agents-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 24px;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      color: var(--text-primary);
      font-family: var(--font-mono);
      font-size: 14px;
      white-space: nowrap;
    }
  }
}
</style>
