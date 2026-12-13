<script setup lang="ts">
import { strengthShots } from '~/data/shared'
import { site } from '~/data/site'

const c = useContent()
</script>

<template>
  <div class="strengths">
    <div class="wrap">
      <PageHead id="strengths-title" :title="c.compare.title" :lead="c.compare.lead">
        <div class="strengths__actions">
          <UButton :to="site.links.download" external target="_blank" size="xl" icon="i-simple-icons-apple" :label="c.cta.download" />
          <a href="#compare" class="strengths__table">
            {{ c.compare.actions.table }}
            <UIcon name="i-lucide-arrow-down" class="size-4" />
          </a>
        </div>
        <p class="strengths__note">{{ c.cta.lead }}</p>
      </PageHead>
    </div>

    <section class="only" aria-labelledby="only-title">
      <div class="wrap">
        <header class="only__head">
          <h2 id="only-title">{{ c.compare.strengths.title }}</h2>
          <p>{{ c.compare.strengths.lead }}</p>
        </header>

        <article v-for="(item, i) in c.compare.strengths.items" :key="item.title" class="strength">
          <div class="strength__text">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
            <p class="strength__others">
              <UIcon name="i-lucide-scale" class="strength__others-icon" />
              <span>{{ item.others }}</span>
            </p>
          </div>
          <ScreenShot :id="strengthShots[i]!" class="strength__shot" />
        </article>

        <div class="extras">
          <h2 class="extras__title">{{ c.compare.extras.title }}</h2>
          <ul>
            <li v-for="item in c.compare.extras.items" :key="item.title">
              <b>{{ item.title }}</b>
              <span>{{ item.body }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.strengths {
  overflow-wrap: anywhere;

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 28px;
  }

  &__table {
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

    &:hover {
      text-decoration-color: currentColor;
    }
  }

  &__note {
    margin-top: 16px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12.5px;
  }
}

.only {
  padding: 56px 0 72px;
  border-top: 1px solid var(--border);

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
    }
  }
}

.strength {
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
  gap: 24px 56px;
  padding: 32px 0 40px;

  & + & {
    border-top: 1px solid var(--border-subtle);
  }

  @include below(lg) {
    grid-template-columns: minmax(0, 1fr);
  }

  &__text {
    align-self: start;
    position: sticky;
    top: 96px;

    @include below(lg) {
      position: static;
    }
  }

  h3 {
    margin-bottom: 10px;
    font-family: var(--font-mono);
    font-size: 20px;
    font-weight: 450;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }

  p {
    color: var(--text-secondary);
    font-size: 15px;
    line-height: 1.65;
  }

  p#{&}__others {
    display: flex;
    gap: 10px;
    margin-top: 16px;
    color: var(--text-muted);
    font-size: 14px;
  }

  &__others-icon {
    flex: none;
    width: 16px;
    height: 16px;
    margin-top: 3px;
  }

  &__shot {
    align-self: start;

    &:has(:focus-visible) {
      outline: 3px solid var(--accent);
      outline-offset: 4px;
    }
  }
}

.extras {
  margin-top: 24px;
  padding-top: 32px;
  border-top: 1px solid var(--border);

  &__title {
    margin: 0 0 20px;
    font-family: var(--font-mono);
    font-size: 18px;
    font-weight: 450;
    letter-spacing: -0.01em;
  }

  ul {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px 32px;
    margin: 0;
    padding: 0;
    list-style: none;

    @include below(xl) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include below(sm) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  li {
    display: grid;
    align-content: start;
    gap: 6px;
    font-size: 14.5px;
    line-height: 1.55;

    b {
      font-family: var(--font-mono);
      font-weight: 450;
    }

    span {
      color: var(--text-secondary);
    }
  }
}
</style>
