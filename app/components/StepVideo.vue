<script setup lang="ts">
import { homeVideo } from '~/data/shared'

const c = useContent()
const { asset } = useSiteUrl()
const colorMode = useColorMode()
const started = ref(false)
const player = useTemplateRef('player')
const suffix = (mode: string) => (mode === 'light' ? '-light' : '')
const file = (mode: string, ext: string) => asset(`videos/${homeVideo.file}${suffix(mode)}.${ext}`)
const mode = computed(() => (colorMode.value === 'light' ? 'light' : 'dark'))

async function start() {
  started.value = true
  await nextTick()
  player.value?.focus()
  await player.value?.play().catch(() => undefined)
}
</script>

<template>
  <figure class="step-video">
    <div class="step-video__frame">
      <video
        v-if="started"
        ref="player"
        :key="mode"
        :poster="file(mode, 'webp')"
        :width="homeVideo.width"
        :height="homeVideo.height"
        :aria-label="c.home.steps.video.alt"
        controls
        muted
        playsinline
        disablepictureinpicture
      >
        <source :src="file(mode, 'mp4')" type="video/mp4; codecs=&quot;avc1.640028&quot;">
        <source :src="file(mode, 'webm')" type="video/webm; codecs=&quot;vp9&quot;">
      </video>
      <button v-else type="button" class="step-video__start" @click="start">
        <ThemeImage
          :dark="file('dark', 'webp')"
          :light="file('light', 'webp')"
          :width="homeVideo.width"
          :height="homeVideo.height"
          :alt="c.home.steps.video.alt"
        />
        <span class="step-video__play">
          <UIcon name="i-lucide-play" class="size-4" />
          {{ c.home.steps.video.play }}
        </span>
      </button>
    </div>
    <figcaption class="step-video__caption">
      {{ fill(c.home.steps.video.caption, { version: homeVideo.version }) }}
    </figcaption>
  </figure>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.step-video {
  margin: 0;

  &__frame {
    overflow: hidden;
    border-radius: 14px;
    background: var(--surface-raised);
    box-shadow: var(--shadow-card), 0 0 0 1px var(--border-strong);

    @include below(xs) {
      border-radius: 8px;
    }
  }

  video {
    display: block;
    width: 100%;
    height: auto;
  }

  &__start {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  &__play {
    position: absolute;
    left: 16px;
    bottom: 16px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    max-width: calc(100% - 32px);
    padding: 8px 14px;
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    background: var(--surface-raised);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 13px;
    line-height: 1.3;
    text-align: left;
    overflow-wrap: anywhere;
    transition: border-color 0.15s;

    @include below(xs) {
      left: 10px;
      bottom: 10px;
      max-width: calc(100% - 20px);
      padding: 6px 10px;
      font-size: 12px;
    }
  }

  &__start:hover &__play {
    border-color: var(--accent);
  }

  &__caption {
    margin-top: 10px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12.5px;
  }
}
</style>
