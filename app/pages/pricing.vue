<script setup lang="ts">
const c = useContent()
const pricing = computed(() => c.value.pricing)
const to = useLocalLink()

usePageSeo({
  path: '/pricing',
  meta: () => ({
    title: pricing.value.metaTitle,
    description: pricing.value.lead,
    breadcrumb: pricing.value.title,
  }),
})

const faq = computed(() => pricing.value.faq.map(item => ({ label: item.question, content: item.answer })))
</script>

<template>
  <main id="main" class="pricing-page">
    <div class="wrap">
      <PageHead id="pricing-title" :title="pricing.title" :lead="pricing.lead" />
      <PricingTable />
    </div>

    <section class="section section--tinted" aria-labelledby="pricing-costs">
      <div class="wrap">
        <SectionHead id="pricing-costs" :title="pricing.costsTitle" />
        <div class="pricing-page__costs">
          <div v-for="cost in pricing.costs" :key="cost.title">
            <h3>{{ cost.title }}</h3>
            <p>{{ cost.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="pricing-faq">
      <div class="wrap pricing-page__faq">
        <SectionHead id="pricing-faq" :title="pricing.faqTitle" />
        <UAccordion
          :items="faq"
          type="multiple"
          :unmount-on-hide="false"
          :ui="{ trigger: 'text-base font-semibold text-highlighted py-4', body: 'text-[15px] text-toned pb-5' }"
        />
        <div class="pricing-page__legal">
          <NuxtLink :to="to('/terms')">{{ c.legal.documents.terms.short }}</NuxtLink>
          <NuxtLink :to="to('/dpa')">{{ c.legal.documents.dpa.short }}</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.pricing-page {
  overflow-wrap: anywhere;

  &__costs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 48px;

    @include below(sm) {
      grid-template-columns: minmax(0, 1fr);
    }

    p {
      max-width: 50ch;
      margin-top: 8px;
      color: var(--text-secondary);
    }
  }

  &__faq {
    max-width: 820px;

    :deep(button > span) {
      min-width: 0;
    }
  }

  &__legal {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-top: 24px;

    a {
      color: var(--accent-text);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}
</style>
