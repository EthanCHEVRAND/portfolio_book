<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type ComponentPublicInstance } from 'vue';
import type { Project } from '../types';
import { ui } from '../ui';
import Icon from './Icon.vue';
import Record from './Record.vue';

const props = defineProps<{ projects: Project[]; modelValue: number }>();
const emit = defineEmits<{ 'update:modelValue': [index: number] }>();
const track = ref<HTMLDivElement | null>(null);
const cards: (HTMLButtonElement | null)[] = [];
let targetIndex: number | null = null;
let resizeObserver: ResizeObserver | undefined;

function registerCard(index: number, element: Element | ComponentPublicInstance | null) {
  cards[index] = element instanceof HTMLButtonElement ? element : null;
}

function select(index: number, animate = true) {
  if (!props.projects.length) return;
  const next = (index + props.projects.length) % props.projects.length;
  const container = track.value;
  const card = cards[next];
  if (!container || !card) return;

  targetIndex = next;
  emit('update:modelValue', next);
  // Layout coordinates stay stable while the selected vinyl scales visually.
  const left = card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  container.scrollTo({ left, behavior: animate && !reducedMotion ? 'smooth' : 'instant' });
}

function handleScroll() {
  const container = track.value;
  if (!container) return;
  const center = container.getBoundingClientRect().left + container.clientWidth / 2;
  let nearest = 0;
  let shortestDistance = Infinity;

  cards.forEach((card, index) => {
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const distance = Math.abs(bounds.left + bounds.width / 2 - center);
    if (distance < shortestDistance) {
      nearest = index;
      shortestDistance = distance;
    }
  });

  // Avoid flashing intermediate projects while a clicked record scrolls into place.
  if (targetIndex !== null && nearest !== targetIndex) return;
  targetIndex = null;
  if (nearest !== props.modelValue) emit('update:modelValue', nearest);
}

function allowManualScroll() {
  targetIndex = null;
}

onMounted(() => {
  select(props.modelValue, false);
  if (track.value) {
    resizeObserver = new ResizeObserver(() => select(props.modelValue, false));
    resizeObserver.observe(track.value);
  }
});

onBeforeUnmount(() => resizeObserver?.disconnect());
</script>

<template>
  <div class="mx-auto max-w-[1440px]">
    <div
      ref="track"
      role="region"
      aria-roledescription="carrousel"
      aria-label="Sélection du projet : utilisez les flèches gauche et droite"
      tabindex="0"
      class="relative flex snap-x snap-mandatory items-center gap-10 overflow-x-auto overscroll-x-contain pt-5 pb-7"
      :class="ui.focus"
      :style="{
        paddingInline: 'calc((100% - min(70vw, 300px)) / 2)',
        scrollbarWidth: 'thin',
        scrollbarColor: '#aa9582 transparent',
      }"
      @scroll="handleScroll"
      @pointerdown="allowManualScroll"
      @wheel.passive="allowManualScroll"
      @keydown.left.prevent="select(modelValue - 1)"
      @keydown.right.prevent="select(modelValue + 1)"
    >
      <button
        v-for="(project, index) in projects"
        :key="project.id"
        :ref="element => registerCard(index, element)"
        type="button"
        :aria-label="`Sélectionner le projet ${index + 1} : ${project.type}`"
        :aria-pressed="modelValue === index"
        aria-controls="selected-project"
        class="relative w-[min(70vw,300px)] shrink-0 snap-center cursor-pointer py-5 transition-transform duration-500 motion-reduce:transition-none"
        :class="[ui.focus, modelValue === index ? 'scale-100' : 'scale-[.84] hover:scale-90']"
        @click="select(index)"
      >
        <div
          class="absolute inset-x-3 top-3 aspect-square rotate-[-7deg]"
          :style="{ backgroundColor: project.color }"
        />
        <Record
          :key="`${project.id}-${modelValue === index}`"
          :color="project.color"
          :ink="project.ink"
          :label="project.title"
          :number="`00${index + 1}`"
          :spinning="modelValue === index"
        />
        <div class="relative mt-8 text-center">
          <span class="font-[IBM_Plex_Mono] text-xs text-[#6b6152]">A{{ index + 1 }} — {{ project.type }}</span>
          <p class="mt-2 text-xl font-medium" :class="{ 'text-[#822f40]': modelValue === index }">{{ project.title }}</p>
        </div>
      </button>
    </div>

    <div class="mt-5 flex items-center justify-center gap-5">
      <button type="button" aria-label="Projet précédent" :class="[ui.secondaryButton, ui.focus]" @click="select(modelValue - 1)">
        <Icon kind="left" />
      </button>
      <div class="flex">
        <button
          v-for="(project, index) in projects"
          :key="project.id"
          type="button"
          :aria-label="`Sélectionner le projet ${index + 1}`"
          :aria-pressed="modelValue === index"
          class="flex h-11 w-11 items-center justify-center"
          :class="ui.focus"
          @click="select(index)"
        >
          <span class="h-1.5 rounded-full" :class="modelValue === index ? 'w-6 bg-[#822f40]' : 'w-1.5 bg-[#948473]'" />
        </button>
      </div>
      <button type="button" aria-label="Projet suivant" :class="[ui.secondaryButton, ui.focus]" @click="select(modelValue + 1)">
        <Icon kind="right" />
      </button>
    </div>
  </div>
</template>
