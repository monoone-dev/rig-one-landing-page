<script setup lang="ts">
import { honest } from '~/data/shared'

const c = useContent()
</script>

<template>
  <section id="honest" class="section section--ruled-top honest-section" aria-labelledby="honest-title">
    <div class="wrap honest-section__grid">
      <SectionHead id="honest-title" :title="c.honest.title">
        {{ c.honest.lead }}
      </SectionHead>
      <ul class="honest">
        <li v-for="id in honest" :key="id" class="honest__item">
          <b>{{ c.honest.items[id].title }}</b> {{ c.honest.items[id].body }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.honest-section {
  padding: 72px 0;
  overflow-wrap: anywhere;
  background: var(--surface-sunken);

  @include below(sm) {
    padding: 56px 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 440px) minmax(0, 1fr);
    gap: 8px 56px;

    @include below(lg) {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}

.honest-section :deep(.section-head h2) {
  font-size: clamp(24px, 2.6vw, 30px);
}

.honest {
  margin: 0;
  padding: 0;
  list-style: none;

  &__item {
    padding: 12px 0;
    color: var(--text-secondary);
    font-size: 15px;
    line-height: 1.55;

    & + & {
      border-top: 1px solid var(--border-subtle);
    }

    b {
      font-family: var(--font-mono);
      font-weight: 450;
    }
  }
}
</style>
