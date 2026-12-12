<script setup lang="ts">
import { eulaSections } from '~/data/shared'

const c = useContent()

const doc = computed(() => c.value.legal.eula)
const sections = computed(() => eulaSections.map(id => ({ id, ...doc.value.sections[id] })))

usePageSeo({
  path: '/eula',
  meta: () => ({
    title: doc.value.title,
    description: doc.value.description,
    breadcrumb: doc.value.breadcrumb,
  }),
})
</script>

<template>
  <LegalDocument id="eula" :title="doc.heading" :lead="doc.lead" :sections="sections" />
</template>
