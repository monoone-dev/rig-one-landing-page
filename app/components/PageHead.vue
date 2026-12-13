<script setup lang="ts">
defineProps<{ id: string, title: string, lead?: string }>()
</script>

<template>
  <header class="page-head">
    <h1 :id="id" class="page-head__title">{{ title }}</h1>
    <p v-if="lead" class="page-head__lead">{{ lead }}</p>
    <div v-if="$slots.default" class="page-head__extra">
      <slot />
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.page-head {
  max-width: 52em;
  padding: 56px 0 40px;

  @include below(sm) {
    padding: 36px 0 28px;
  }

  &__title {
    margin-bottom: 16px;
    font-family: var(--font-mono);
    font-size: clamp(30px, 3.9vw, 48px);
    font-weight: 450;
    line-height: 1.1;
    letter-spacing: -0.045em;
    overflow-wrap: break-word;
    hyphens: auto;
  }

  &__lead {
    max-width: 46em;
    color: var(--text-secondary);
    font-size: clamp(16px, 1.5vw, 17.5px);
    line-height: 1.6;
    text-wrap: pretty;
  }

  &__extra {
    margin-top: 24px;
  }
}
</style>
