<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const props = defineProps<{ src: string; alt: string; color: string }>();
const failed = ref(false);
const available = computed(() => Boolean(props.src) && !props.src.includes('[À COMPLÉTER]'));

watch(() => props.src, () => { failed.value = false; });
</script>

<template>
  <figure class="mt-7">
    <img
      v-if="available && !failed"
      :src="src"
      :alt="alt"
      width="1200"
      height="750"
      loading="lazy"
      decoding="async"
      class="aspect-[8/5] w-full border border-[#c8c0ad] object-contain"
      @error="failed = true"
    />
    <div
      v-else
      class="flex min-h-56 flex-col items-center justify-center gap-4 border border-[#c8c0ad] bg-[#f4efdf] p-6 text-center"
    >
      <svg
        viewBox="0 0 120 80"
        fill="none"
        :stroke="color"
        stroke-width="2"
        class="h-20 w-30 shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="116" height="76" rx="3" />
        <path d="m15 63 26-26 22 18 15-12 27 20M15 18h28" />
        <circle cx="86" cy="23" r="8" />
      </svg>
      <p class="text-sm text-[#6b6152]">
        {{ failed ? 'Visuel indisponible — vérifiez le fichier.' : '[À COMPLÉTER] — capture réelle du projet' }}
      </p>
    </div>
    <figcaption class="mt-3 text-sm leading-relaxed text-[#6b6152]">{{ alt }}</figcaption>
  </figure>
</template>
