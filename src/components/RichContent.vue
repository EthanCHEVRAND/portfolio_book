<script setup lang="ts">
import { computed } from 'vue';
import { parseDocument } from '../utils/markdown';
import InlineText from './InlineText.vue';
import ProjectMedia from './ProjectMedia.vue';

const props = defineProps<{ content: string; color: string }>();
const blocks = computed(() => parseDocument(props.content));
</script>

<template>
  <div class="space-y-7">
    <template v-for="(block, index) in blocks" :key="index">
      <h3 v-if="block.kind === 'h2'" class="pt-5 text-3xl font-medium tracking-tight md:text-4xl">
        <InlineText :text="block.text" />
      </h3>
      <h4 v-else-if="block.kind === 'h3'" class="pt-3 text-xl font-medium">
        <InlineText :text="block.text" />
      </h4>
      <p v-else-if="block.kind === 'paragraph'" class="text-base leading-8 text-[#6b6152]">
        <InlineText :text="block.text" />
      </p>
      <ul v-else-if="block.kind === 'list'" class="list-disc space-y-3 pl-5 text-base leading-relaxed text-[#6b6152]">
        <li v-for="(item, itemIndex) in block.items" :key="itemIndex">
          <InlineText :text="item" />
        </li>
      </ul>
      <blockquote v-else-if="block.kind === 'quote'" class="border-l-2 border-[#822f40] bg-[#eee7d6] p-5 text-lg leading-relaxed text-[#6b6152]">
        <InlineText :text="block.text" />
      </blockquote>
      <ProjectMedia
        v-else-if="block.kind === 'image'"
        :src="block.src"
        :alt="block.text"
        :color="color"
      />
      <pre v-else-if="block.kind === 'code'" class="overflow-x-auto bg-[#29251f] p-5 text-sm leading-relaxed text-[#f4efdf]"><code>{{ block.text }}</code></pre>
      <hr v-else-if="block.kind === 'rule'" class="border-[#c8c0ad]" />
    </template>
  </div>
</template>
