<script setup lang="ts">
const c = useContent()

usePageSeo({
  path: '/plugins',
  meta: () => c.value.meta.plugins,
  image: 'og/plugins.png',
})
</script>

<template>
  <main id="main">
    <PluginList />
    <CtaSection />
  </main>
</template>
