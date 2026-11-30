<script setup lang="ts">
import type { Project } from '../types';
import { ui } from '../ui';
import ExternalLink from './ExternalLink.vue';
import ProjectMedia from './ProjectMedia.vue';
import ProjectArticle from './ProjectArticle.vue';

defineProps<{ project: Project; index: number }>();
</script>

<template>
  <article
    id="selected-project"
    aria-labelledby="selected-project-title"
    class="border border-[#c8c0ad] bg-[#eee7d6] p-6 motion-safe:animate-[sleeve-in_.4s_ease-out] md:p-9"
  >
    <div class="grid gap-7 md:grid-cols-[1fr_1.3fr]">
      <div>
        <p class="mb-3 text-[#822f40]" :class="ui.eyebrow">SÉLECTION A{{ index + 1 }} · {{ project.type }}</p>
        <h2 id="selected-project-title" class="text-3xl font-medium tracking-tight">{{ project.title }}</h2>
        <dl class="mt-5 space-y-2 text-sm text-[#6b6152]">
          <div><dt class="inline font-medium">Dates : </dt><dd class="inline">{{ project.dates }}</dd></div>
          <div><dt class="inline font-medium">Structure : </dt><dd class="inline">{{ project.organization }}</dd></div>
          <div><dt class="inline font-medium">Équipe : </dt><dd class="inline">{{ project.team }}</dd></div>
        </dl>
      </div>
      <div class="min-w-0">
        <p class="text-base leading-relaxed">{{ project.subtitle }}</p>
        <p class="mt-3 text-sm leading-relaxed text-[#6b6152]">{{ project.context }}</p>
        <div class="mt-5 flex flex-wrap gap-3">
          <ExternalLink :href="project.demo" label="Voir la démonstration" :class="ui.primaryButton" />
          <ExternalLink :href="project.repo" label="Code source" :class="ui.secondaryButton" />
        </div>
      </div>
    </div>

    <ProjectMedia :src="project.screenshot" :alt="project.alt" :color="project.color" />

    <div class="mt-7 grid gap-6 md:grid-cols-2">
      <div>
        <h3 class="text-base font-medium">Ce que permet le projet</h3>
        <ul class="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#6b6152]">
          <li v-for="(feature, featureIndex) in project.features" :key="featureIndex">{{ feature }}</li>
        </ul>
      </div>
      <div>
        <h3 class="text-base font-medium">Ma contribution</h3>
        <p class="mt-3 text-sm leading-relaxed text-[#6b6152]">{{ project.role }}</p>
        <p class="mt-3 text-sm leading-relaxed text-[#6b6152]">{{ project.result }}</p>
      </div>
    </div>

    <details class="mt-7 border-y border-[#c8c0ad] py-3">
      <summary class="min-h-12 cursor-pointer py-3 text-sm text-[#822f40]" :class="ui.focus">
        Technologies & défis techniques
      </summary>
      <div class="pb-4">
        <h3 class="mt-4 text-base font-medium">Outils, langages et tests</h3>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li v-for="tool in project.tools" :key="tool" class="border border-[#c8c0ad] px-3 py-2 font-[IBM_Plex_Mono] text-xs text-[#6b6152]">
            {{ tool }}
          </li>
        </ul>
        <h3 class="mt-6 text-base font-medium">Un défi, ma solution</h3>
        <p class="mt-3 text-sm leading-relaxed text-[#6b6152]">{{ project.challenge }}</p>
      </div>
    </details>

    <div class="mx-auto max-w-3xl pt-8">
      <ProjectArticle :slug="project.id" :color="project.color" />
    </div>
  </article>
</template>
