<script setup lang="ts">
import { competitors } from '~/data/shared'
import { site } from '~/data/site'

const c = useContent()
const to = useLocalLink()
</script>

<template>
  <section id="picks" class="section section--ruled-top" aria-labelledby="picks-title">
    <div class="wrap">
      <SectionHead id="picks-title" :title="c.compare.losses.title">
        {{ c.compare.losses.lead }}
      </SectionHead>

      <ul class="gaps">
        <li v-for="item in c.compare.losses.items" :key="item.title">
          <b>{{ item.title }}</b>
          <span>{{ item.body }}</span>
        </li>
      </ul>

      <h3 class="picks__title">{{ c.compare.picks.title }}</h3>
      <p class="picks__lead">{{ c.compare.picks.lead }}</p>
      <ul class="picks">
        <li class="pick pick--us">
          <h4 class="pick__name">{{ site.name }}</h4>
          <p>{{ c.compare.picks.rigone }}</p>
          <NuxtLink :to="to('/download')" class="pick__link">
            {{ c.nav.download }} <UIcon name="i-lucide-arrow-right" />
          </NuxtLink>
        </li>
        <li v-for="p in competitors" :key="p.id" class="pick">
          <h4 class="pick__name">
            {{ p.name }}
            <span class="pick__kind">{{ c.compare.products[p.id].kind }}</span>
          </h4>
          <p>{{ c.compare.products[p.id].pick }}</p>
          <a class="pick__link" :href="p.url" rel="noopener" target="_blank">
            {{ c.compare.picks.website }} <UIcon name="i-lucide-arrow-up-right" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

#picks {
  overflow-wrap: anywhere;
}

.gaps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 40px;
  max-width: 960px;
  margin: 0 0 72px;
  padding: 0;
  list-style: none;

  @include below(md) {
    grid-template-columns: minmax(0, 1fr);
  }

  li {
    display: grid;
    gap: 4px;
    padding: 16px 0;
    border-top: 1px solid var(--border-subtle);
    font-size: 15px;
  }

  b {
    color: var(--text-primary);
    font-weight: 600;
  }

  span {
    color: var(--text-secondary);
  }
}

.picks__title {
  margin: 0 0 8px;
  font-family: var(--font-mono);
  font-size: clamp(22px, 2.6vw, 28px);
  font-weight: 450;
  letter-spacing: -0.03em;
}

.picks__lead {
  margin: 0 0 24px;
  color: var(--text-secondary);
}

.picks {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 32px;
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

.pick {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 0 24px;
  border-top: 1px solid var(--border);

  &--us {
    border-top: 2px solid var(--accent);
  }

  &__name {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 17px;
    font-weight: 450;
    letter-spacing: -0.01em;
  }

  &--us &__name {
    color: var(--accent-text);
  }

  &__kind {
    display: block;
    margin-top: 2px;
    color: var(--text-muted);
    font-family: var(--font);
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0;
  }

  p {
    flex: 1;
    margin: 0;
    color: var(--text-secondary);
    font-size: 14.5px;
  }

  &__link {
    display: inline-flex;
    gap: 4px;
    align-items: center;
    align-self: flex-start;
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
</style>
