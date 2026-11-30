<script setup lang="ts">
import { useNotice } from '../composables/useNotice';
import { ui } from '../ui';
import Icon from './Icon.vue';

const { message, clearNotice } = useNotice();
</script>

<template>
  <div
    v-if="message"
    role="status"
    class="fixed right-5 bottom-5 left-5 z-50 mx-auto flex max-w-xl items-start gap-4 border border-[#a99b87] bg-[#fff8ed] p-5 shadow-xl"
  >
    <p class="flex-1 text-sm leading-relaxed">{{ message }}</p>
    <button
      type="button"
      aria-label="Fermer le message"
      class="flex h-11 w-11 shrink-0 items-center justify-center"
      :class="ui.focus"
      @click="clearNotice"
    >
      <Icon kind="close" />
    </button>
  </div>
</template>
