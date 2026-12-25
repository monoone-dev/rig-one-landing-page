<script setup lang="ts">
import { termsSections } from '~/data/shared'

const c = useContent()

const doc = computed(() => c.value.legal.terms)
const sections = computed(() => termsSections.map(id => ({ id, ...doc.value.sections[id] })))

usePageSeo({
  path: '/terms',
  meta: () => ({
    title: doc.value.title,
    description: doc.value.description,
    breadcrumb: doc.value.breadcrumb,
  }),
})
</script>

<template>
  <LegalDocument id="terms" :title="doc.heading" :lead="doc.lead" :sections="sections" />
</template>
