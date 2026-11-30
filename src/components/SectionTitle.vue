<script setup lang="ts">
import { ui } from '../ui';

withDefaults(defineProps<{
  side: string;
  title: string;
  subtitle?: string;
  level?: 'h1' | 'h2';
}>(), { level: 'h1' });
</script>

<template>
  <div class="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-[#c8c0ad] pb-6">
    <div>
      <p class="mb-3" :class="ui.eyebrow">{{ side }}</p>
      <component :is="level" class="text-4xl font-medium tracking-[-.045em] md:text-5xl">
        {{ title }}
      </component>
    </div>
    <p v-if="subtitle" class="max-w-sm text-sm leading-relaxed text-[#6b6152]">
      {{ subtitle }}
    </p>
  </div>
</template>
