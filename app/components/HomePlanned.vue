<script setup lang="ts">
import notes from '#release-notes'

const c = useContent()
const latest = notes[0]
const title = computed(() => latest ? fill(c.value.home.planned.title, { version: latest.version }) : c.value.home.planned.label)
</script>

<template>
  <section class="planned" aria-labelledby="planned-title">
    <div class="wrap">
      <header class="planned__head">
        <h2 id="planned-title">{{ title }}</h2>
        <p>{{ c.home.planned.lead }}</p>
      </header>
      <ul class="planned__list">
        <li v-for="item in c.home.planned.items" :key="item.title" class="planned__item">
          <h3>
            <UIcon name="i-lucide-circle-dashed" class="planned__icon" />
            {{ item.title }}
          </h3>
          <p>{{ item.body }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.planned {
  padding: 72px 0;
  border-top: 1px solid var(--border);
  background: var(--surface-sunken);

  @include below(sm) {
    padding: 56px 0;
  }

  &__head {
    max-width: 44em;
    margin-bottom: 32px;

    h2 {
      margin-bottom: 10px;
      font-family: var(--font-mono);
      font-size: clamp(22px, 2.6vw, 28px);
      font-weight: 450;
      line-height: 1.2;
      letter-spacing: -0.03em;
    }

    p {
      color: var(--text-secondary);
      font-size: 15px;
    }
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    border-top: 1px dashed var(--border-strong);
    list-style: none;

    @include below(md) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__item {
    padding: 24px 28px 8px 0;

    & + & {
      padding-left: 28px;
      border-left: 1px dashed var(--border-strong);

      @include below(md) {
        padding-left: 0;
        border-top: 1px dashed var(--border-strong);
        border-left: 0;
      }
    }

    h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
      color: var(--text-soft);
      font-family: var(--font-mono);
      font-size: 16px;
      font-weight: 450;
      letter-spacing: -0.01em;
    }

    p {
      color: var(--text-secondary);
      font-size: 14.5px;
      line-height: 1.6;
    }
  }

  &__icon {
    flex: none;
    width: 16px;
    height: 16px;
    color: var(--text-muted);
  }
}
</style>
