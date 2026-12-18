<script setup lang="ts">
import { homeSteps, homeVideo } from '~/data/shared'

const c = useContent()
</script>

<template>
  <section id="steps" class="steps" aria-labelledby="steps-title">
    <div class="wrap">
      <header class="steps__head">
        <h2 id="steps-title">{{ c.home.steps.title }}</h2>
        <p>{{ c.home.steps.lead }}</p>
      </header>

      <ol class="steps__list" :aria-label="c.home.steps.label">
        <li v-for="(step, i) in homeSteps" :key="step.id" class="step">
          <div class="step__text">
            <span class="step__n" aria-hidden="true">{{ i + 1 }} / {{ homeSteps.length }}</span>
            <h3 class="step__title">{{ c.home.steps.items[step.id].title }}</h3>
            <p class="step__body">{{ c.home.steps.items[step.id].body }}</p>
            <p class="step__where">{{ c.home.steps.items[step.id].where }}</p>
          </div>
          <StepVideo v-if="step.id === homeVideo.step" class="step__shot" />
          <ScreenShot v-else :id="step.shot" class="step__shot" />
        </li>
      </ol>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.steps {
  padding: 0 0 96px;

  @include below(sm) {
    padding-bottom: 64px;
  }

  &__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 16px;
    padding: 16px 0;
    border-top: 1px solid var(--border);

    h2 {
      color: var(--text-primary);
      font-family: var(--font-mono);
      font-size: 14px;
      font-weight: 450;
      letter-spacing: 0;
    }

    p {
      color: var(--text-muted);
      font-size: 14px;
      line-height: 1.6;
    }
  }

  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.step {
  display: grid;
  grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
  gap: 24px 56px;
  padding: 40px 0 48px;
  border-top: 1px solid var(--border);

  &:first-child {
    padding-top: 24px;
    border-top: 0;
  }

  @include below(lg) {
    grid-template-columns: minmax(0, 1fr);
    padding: 32px 0;
  }

  &__text {
    align-self: start;
    position: sticky;
    top: 96px;

    @include below(lg) {
      position: static;
      max-width: 40em;
    }
  }

  &__n {
    display: block;
    margin-bottom: 14px;
    color: var(--accent-text);
    font-family: var(--font-mono);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }

  &__title {
    margin-bottom: 12px;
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

  &__where {
    margin-top: 16px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12.5px;
    overflow-wrap: anywhere;
  }

  &__shot {
    align-self: start;

    &:has(:focus-visible) {
      outline: 3px solid var(--accent);
      outline-offset: 4px;
    }
  }
}
</style>
