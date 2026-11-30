<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import VinylCarousel from '../components/VinylCarousel.vue';
import ProjectDetails from '../components/ProjectDetails.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { projects } from '../data/projects';
import { findProjectIndex } from '../utils/navigation';
import { ui } from '../ui';

const props = withDefaults(defineProps<{ initialProjectId?: string }>(), { initialProjectId: '' });
const selectedIndex = ref(0);
const selectedProject = computed(() => projects[selectedIndex.value]);

watch(() => props.initialProjectId, id => {
  selectedIndex.value = findProjectIndex(projects.map(project => project.id), id);
}, { immediate: true });
</script>

<template>
  <section class="py-12 md:py-16">
    <div :class="ui.container">
      <SectionTitle
        side="FACE A / PROJETS"
        title="Mes projets. Du concret."
        subtitle="Sélectionnez un vinyle : son contexte, ses captures et son récit s’affichent directement ci-dessous."
      />
    </div>

    <template v-if="selectedProject">
      <VinylCarousel
        :key="initialProjectId"
        v-model="selectedIndex"
        :projects="projects"
      />
      <p aria-live="polite" aria-atomic="true" class="sr-only">
        Projet {{ selectedIndex + 1 }} sur {{ projects.length }} : {{ selectedProject.type }}
      </p>
      <div class="mt-10" :class="ui.container">
        <ProjectDetails :key="selectedProject.id" :project="selectedProject" :index="selectedIndex" />
      </div>
    </template>
    <p v-else class="py-8 text-base text-[#6b6152]" :class="ui.container">
      Aucun projet renseigné pour le moment.
    </p>
  </section>
</template>
