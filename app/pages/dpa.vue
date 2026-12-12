<script setup lang="ts">
import { dpaSections } from '~/data/shared'

const c = useContent()

const doc = computed(() => c.value.legal.dpa)
const sections = computed(() => dpaSections.map(id => ({ id, ...doc.value.sections[id] })))

usePageSeo({
  path: '/dpa',
  meta: () => ({
    title: doc.value.title,
    description: doc.value.description,
    breadcrumb: doc.value.breadcrumb,
  }),
})
</script>

<template>
  <LegalDocument id="dpa" :title="doc.heading" :lead="doc.lead" :sections="sections" />
</template>
