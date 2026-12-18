<script setup lang="ts">
const c = useContent()
const to = useLocalLink()
const route = useRoute()

type ReturnState = 'paid' | 'cancelled' | 'portal' | 'unknown'
const state = ref<ReturnState>('unknown')
onMounted(() => {
  if (route.query.checkout === 'success') state.value = 'paid'
  else if (route.query.checkout === 'cancelled') state.value = 'cancelled'
  else if (route.query.portal === 'return') state.value = 'portal'
})
const view = computed(() => c.value.billingReturn[state.value])

useSeoMeta({
  title: () => c.value.billingReturn.title,
  description: () => c.value.billingReturn.description,
  robots: 'noindex, nofollow',
})
</script>

<template>
  <main id="main" class="billing-return">
    <div class="wrap">
      <PageHead id="billing-return-title" :title="view.title" :lead="view.lead">
        <p class="billing-return__where">{{ c.billingReturn.where }}</p>
        <UButton
          :to="to('/docs/plans-and-billing')"
          variant="outline"
          color="neutral"
          size="lg"
          :label="c.billingReturn.help"
        />
      </PageHead>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.billing-return {
  &__where {
    max-width: 40em;
    margin-bottom: 20px;
    color: var(--ui-text-muted);
  }
}
</style>
