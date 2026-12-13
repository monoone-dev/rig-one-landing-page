<script setup lang="ts">
import { homeSteps, screens } from '~/data/shared'

const c = useContent()
const app = useSoftwareApplicationSchema()
const { absolute } = useSiteUrl()

usePageSeo({
  path: '/',
  meta: () => c.value.meta.home,
  schema: () => [
    app({
      description: c.value.meta.home.description,
      featureList: homeSteps.map(step => c.value.home.steps.items[step.id].title),
      screenshot: homeSteps.map(step => screens.find(s => s.id === step.shot)!).map(s => ({
        '@type': 'ImageObject',
        'url': absolute(`screenshots/${s.id}.webp`),
        'width': s.width,
        'height': s.height,
        'caption': c.value.screens.items[s.id].alt,
      })),
    }),
  ],
})
</script>

<template>
  <main id="main" class="home">
    <HomeHero />
    <HomeSteps />
    <HomePlanned />
    <HomeInstall />
  </main>
</template>

<style scoped>
.home {
  overflow-wrap: anywhere;
}
</style>
