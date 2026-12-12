<script setup lang="ts">
import { privacySections } from '~/data/shared'

const c = useContent()
const localePath = useLocalePath()
const router = useRouter()

const doc = computed(() => c.value.legal.privacy)
const sections = computed(() => privacySections.map(id => ({ id, ...doc.value.sections[id] })))
const href = (path: string) => router.resolve(localePath(path)).href
const links = computed(() => ({
  extensionPrivacy: href('/extension-privacy'),
  files: href('/docs/files-on-disk'),
}))

usePageSeo({
  path: '/privacy',
  meta: () => ({
    title: doc.value.title,
    description: doc.value.description,
    breadcrumb: doc.value.breadcrumb,
  }),
})
</script>

<template>
  <LegalDocument id="privacy" :title="doc.heading" :lead="doc.lead" :sections="sections" :links="links" />
</template>
