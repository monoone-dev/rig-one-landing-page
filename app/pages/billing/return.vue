<script setup lang="ts">
const c = useContent()

const states = [
  { key: 'paid', icon: 'i-lucide-circle-check' },
  { key: 'cancelled', icon: 'i-lucide-circle-x' },
  { key: 'portal', icon: 'i-lucide-arrow-left-right' },
  { key: 'unknown', icon: 'i-lucide-arrow-left-right' },
] as const

useSeoMeta({
  title: () => c.value.billingReturn.title,
  description: () => c.value.billingReturn.description,
  robots: 'noindex, nofollow',
})

useHead({
  script: [{
    key: 'billing-return-state',
    innerHTML: `(function(){var q=new URLSearchParams(location.search);var s=q.get('checkout')==='success'?'paid':q.get('checkout')==='cancelled'?'cancelled':q.get('portal')==='return'?'portal':'unknown';document.documentElement.setAttribute('data-billing-return',s)})()`,
  }],
})
</script>

<template>
  <main id="main" class="billing-return">
    <section
      v-for="one in states"
      :key="one.key"
      class="wrap billing-return__body"
      :class="`billing-return__body--${one.key}`"
      :aria-labelledby="`billing-return-${one.key}`"
    >
      <UIcon :name="one.icon" class="billing-return__icon" aria-hidden="true" />
      <h1 :id="`billing-return-${one.key}`">
        {{ c.billingReturn[one.key].title }}
      </h1>
      <p class="billing-return__lead">
        {{ c.billingReturn[one.key].lead }}
      </p>
      <p class="billing-return__where">
        {{ c.billingReturn.where }}
      </p>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.billing-return {
  &__body {
    display: none;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding-top: 120px;
    padding-bottom: 160px;
    max-width: 40em;
  }
  &__icon {
    width: 40px;
    height: 40px;
    color: var(--ui-primary);
  }
  &__lead {
    font-size: 1.125rem;
  }
  h1 {
    font-size: clamp(2rem, 4vw, 2.75rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
  &__where {
    color: var(--ui-text-muted);
  }
}
</style>

<style lang="scss">
html:not([data-billing-return]) .billing-return__body--unknown,
html[data-billing-return='paid'] .billing-return__body--paid,
html[data-billing-return='cancelled'] .billing-return__body--cancelled,
html[data-billing-return='portal'] .billing-return__body--portal,
html[data-billing-return='unknown'] .billing-return__body--unknown {
  display: flex;
}
</style>
