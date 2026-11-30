<script setup lang="ts">
withDefaults(defineProps<{
  color: string;
  ink: string;
  label: string;
  number: string;
  spinning?: boolean;
  compact?: boolean;
}>(), { spinning: false, compact: false });

const grooves = 'repeating-radial-gradient(circle,#242321 0px,#242321 2px,#393733 3px,#242321 4px)';
const reflection = 'conic-gradient(from 30deg,transparent,#ffffff12,transparent 30%,#ffffff10,transparent 65%,#ffffff16,transparent)';
</script>

<template>
  <div
    class="relative aspect-square w-full rounded-full border border-[#504b43] shadow-[0_12px_24px_#29251f30]"
    :class="{ 'motion-safe:animate-[record-cue_.85s_ease-out]': spinning }"
    :style="{ background: grooves }"
  >
    <div class="absolute inset-0 rounded-full" :style="{ background: reflection }" />
    <div
      class="absolute inset-[29%] flex flex-col items-center justify-center rounded-full border border-black/15 px-2 text-center"
      :style="{ backgroundColor: color, color: ink }"
    >
      <span v-if="!compact" class="font-[IBM_Plex_Mono] text-xs">LN — {{ number }}</span>
      <span v-if="!compact" class="mt-1 max-w-full break-words text-xs font-medium">{{ label }}</span>
      <span class="mt-2 h-2 w-2 rounded-full bg-[#f4efdf] ring-1 ring-black/30" />
    </div>
  </div>
</template>
