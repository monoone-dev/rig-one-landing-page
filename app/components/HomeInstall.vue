<script setup lang="ts">
import notes from '#release-notes'

const c = useContent()
const to = useLocalLink()
const latest = notes[0]
</script>

<template>
  <section class="install" aria-labelledby="install-title">
    <div class="wrap install__grid">
      <div class="install__text">
        <h2 id="install-title">{{ c.home.install.title }}</h2>
        <p class="install__lead">{{ c.home.install.lead }}</p>
        <ol class="install__steps">
          <li v-for="text in c.home.install.steps" :key="text">{{ text }}</li>
        </ol>
        <p class="install__links">
          <NuxtLink v-if="latest" :to="to(`/changelog#${latest.tag}`)">{{ c.home.install.changelog }}</NuxtLink>
          <NuxtLink :to="to('/docs')">{{ c.home.docs }}</NuxtLink>
          <NuxtLink :to="to('/features')">{{ c.home.install.features }}</NuxtLink>
        </p>
      </div>

      <ReleaseFile />
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.install {
  padding: 88px 0 104px;
  border-top: 1px solid var(--border);

  @include below(sm) {
    padding: 56px 0 72px;
  }

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 40px 64px;
    align-items: start;

    @include below(lg) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  h2 {
    margin-bottom: 12px;
    font-family: var(--font-mono);
    font-size: clamp(26px, 3.4vw, 38px);
    font-weight: 450;
    line-height: 1.15;
    letter-spacing: -0.035em;
  }

  &__lead {
    margin-bottom: 24px;
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.6;
  }

  &__steps {
    display: grid;
    gap: 10px;
    margin: 0 0 28px;
    padding-left: 1.4em;
    color: var(--text-secondary);
    list-style: decimal;
    font-size: 15px;
    line-height: 1.6;

    li::marker {
      color: var(--accent-text);
      font-family: var(--font-mono);
      font-size: 13px;
    }
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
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
}
</style>
