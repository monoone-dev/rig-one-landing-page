<script setup lang="ts">
import { site } from '~/data/site'

const c = useContent()
const to = useLocalLink()
</script>

<template>
  <section class="cta" aria-labelledby="cta-title">
    <div class="wrap cta__grid">
      <div class="cta__text">
        <h2 id="cta-title">{{ c.cta.title }}</h2>
        <p>{{ c.cta.lead }}</p>
      </div>
      <div class="cta__side">
        <div class="cta__actions">
          <UButton :to="site.links.download" external target="_blank" size="xl" icon="i-simple-icons-apple" :label="c.cta.download" />
          <NuxtLink :to="to('/docs')" class="cta__docs">
            {{ c.cta.docs }}
            <UIcon name="i-lucide-arrow-right" class="size-4" />
          </NuxtLink>
        </div>
        <p class="cta__note">
          {{ c.cta.note }}
          <NuxtLink :to="to('/compare')">{{ c.cta.compare }}</NuxtLink>
        </p>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.cta {
  padding: 80px 0 96px;
  border-top: 1px solid var(--border);
  overflow-wrap: anywhere;

  @include below(sm) {
    padding: 56px 0 72px;
  }

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 28px 64px;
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

  &__text p {
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.6;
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

  &__note {
    margin-top: 20px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12.5px;
    line-height: 1.7;

    a {
      margin-left: 6px;
      color: var(--accent-text);
      text-decoration: underline;
      text-decoration-color: transparent;
      text-underline-offset: 3px;

      &:hover {
        text-decoration-color: currentColor;
      }
    }
  }
}
</style>
