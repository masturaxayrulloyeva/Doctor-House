<script setup lang="ts">
import { AlertTriangle } from '@lucide/vue'

defineProps<{
  title?: string
  tone?: 'caution' | 'danger'
}>()
</script>

<template>
  <div
    class="rounded-2xl border p-4 text-sm leading-relaxed"
    :class="
      tone === 'danger'
        ? 'border-danger/45 bg-danger/10 text-ink'
        : 'border-amber/45 bg-amber/10 text-ink/90'
    "
    role="note"
  >
    <div class="flex items-start gap-3">
      <AlertTriangle
        :size="18"
        class="mt-0.5 shrink-0"
        :class="tone === 'danger' ? 'text-danger' : 'text-amber'"
        aria-hidden="true"
      />
      <div class="min-w-0">
        <p v-if="title" class="mb-1 font-bold" :class="tone === 'danger' ? 'text-danger' : 'text-heading'">
          {{ title }}
        </p>
        <slot />
      </div>
    </div>
  </div>
</template>
