<script setup lang="ts">
type IconName = 'arrow' | 'left' | 'right' | 'star' | 'menu' | 'close';

withDefaults(defineProps<{ kind?: IconName }>(), { kind: 'arrow' });

const paths: Record<IconName, string> = {
  arrow: 'M5 19 19 5M5 5h14v14',
  left: 'm14 5-7 7 7 7',
  right: 'm10 5 7 7-7 7',
  star: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',
  menu: 'M3 8h18M3 16h18',
  close: 'm6 6 12 12M6 18 18 6',
};
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    class="h-5 w-5 shrink-0"
    aria-hidden="true"
  >
    <path :d="paths[kind]" />
  </svg>
</template>
