<script setup lang="ts">
import { computed } from 'vue';
import { parseInline } from '../utils/markdown';
import { ui } from '../ui';

const props = defineProps<{ text: string }>();
const tokens = computed(() => parseInline(props.text));
</script>

<template>
  <span>
    <template v-for="(token, index) in tokens" :key="index">
      <strong v-if="token.kind === 'bold'" class="font-semibold text-[#29251f]">{{ token.text }}</strong>
      <u v-else-if="token.kind === 'underline'" class="decoration-[#822f40] decoration-2 underline-offset-4">{{ token.text }}</u>
      <em v-else-if="token.kind === 'italic'">{{ token.text }}</em>
      <code v-else-if="token.kind === 'code'" class="break-words bg-[#e9e0cd] px-1.5 py-0.5 font-[IBM_Plex_Mono] text-sm text-[#692637]">{{ token.text }}</code>
      <a
        v-else-if="token.kind === 'link'"
        :href="token.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-11 items-center text-[#822f40] underline underline-offset-4"
        :class="ui.focus"
      >{{ token.text }} ↗</a>
      <template v-else>{{ token.text }}</template>
    </template>
  </span>
</template>
