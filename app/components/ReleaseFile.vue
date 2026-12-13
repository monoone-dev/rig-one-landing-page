<script setup lang="ts">
import notes from '#release-notes'
import { site } from '~/data/site'

const c = useContent()
const latest = notes[0]
const pkg = latest?.package
const state = ref<'idle' | 'copied' | 'failed'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  if (!pkg) return
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(pkg.sha256)
    state.value = 'copied'
    timer = setTimeout(() => { state.value = 'idle' }, 2500)
  }
  catch {
    state.value = 'failed'
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <dl v-if="latest && pkg" class="file">
    <div class="file__row">
      <dt>{{ c.home.install.file }}</dt>
      <dd>
        <a :href="site.links.download" target="_blank" rel="noopener" class="file__name">{{ pkg.file }}</a>
        <span class="file__meta">{{ fill(c.home.version, { version: latest.version }) }} · <time :datetime="latest.date">{{ latest.date }}</time></span>
      </dd>
    </div>
    <div class="file__row">
      <dt>{{ c.home.install.checksum }}</dt>
      <dd>
        <code class="file__sum">{{ pkg.sha256 }}</code>
        <UButton
          size="sm"
          color="neutral"
          variant="outline"
          class="file__copy"
          :icon="state === 'copied' ? 'i-lucide-check' : 'i-lucide-copy'"
          :label="state === 'copied' ? c.home.install.copied : c.home.install.copy"
          @click="copy"
        />
        <span class="file__status" :class="{ 'sr-only': state !== 'failed' }" role="status">{{ state === 'failed' ? c.home.install.copyFailed : state === 'copied' ? c.home.install.copied : '' }}</span>
      </dd>
    </div>
  </dl>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.file {
  margin: 0;
  border: 1px solid var(--border);
  border-radius: var(--round-md);
  background: var(--surface-raised);

  &__row {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 8px 20px;
    padding: 20px 22px;

    & + & {
      border-top: 1px solid var(--border-subtle);
    }

    @include below(xs) {
      grid-template-columns: minmax(0, 1fr);
      padding: 16px;
    }

    dt {
      color: var(--text-muted);
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.7;
    }

    dd {
      display: grid;
      justify-items: start;
      gap: 10px;
      margin: 0;
      min-width: 0;
    }
  }

  &__name {
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 14px;
    overflow-wrap: anywhere;
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-underline-offset: 4px;

    &:hover {
      text-decoration-color: currentColor;
    }
  }

  &__meta {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12.5px;
  }

  &__sum {
    max-width: 100%;
    color: var(--text-soft);
    font-size: 13px;
    line-height: 1.6;
    overflow-wrap: anywhere;
    user-select: all;
  }

  &__status {
    color: var(--text-muted);
    font-size: 13px;

    &:empty {
      display: none;
    }
  }
}
</style>
