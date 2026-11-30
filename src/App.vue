<script setup lang="ts">
import { computed, type Component } from 'vue';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import NotificationToast from './components/NotificationToast.vue';
import HomePage from './pages/HomePage.vue';
import ProjectsPage from './pages/ProjectsPage.vue';
import AboutPage from './pages/AboutPage.vue';
import JourneyPage from './pages/JourneyPage.vue';
import WatchPage from './pages/WatchPage.vue';
import ContactPage from './pages/ContactPage.vue';
import NotFoundPage from './pages/NotFoundPage.vue';
import { useNavigation } from './composables/useNavigation';
import { profile } from './data/profile';
import { ui } from './ui';

// App only assembles the shared layout. Each page owns its own content and state.
const { path, selection, currentPage } = useNavigation();
const views: Record<string, Component> = {
  '/': HomePage,
  '/a-propos': AboutPage,
  '/parcours': JourneyPage,
  '/veille': WatchPage,
  '/contact': ContactPage,
};
const currentView = computed(() => views[path.value] || NotFoundPage);

function focusContent() {
  document.getElementById('contenu')?.focus();
}
</script>

<template>
  <div class="min-h-screen overflow-x-clip bg-[#f4efdf] font-[DM_Sans] text-[#29251f] selection:bg-[#822f40] selection:text-[#fff8ed]">
    <a
      href="#contenu"
      class="fixed top-3 left-4 z-50 -translate-y-24 bg-[#fffaf0] p-4 text-sm focus:translate-y-0"
      :class="ui.focus"
      @click.prevent="focusContent"
    >
      Aller au contenu
    </a>

    <SiteHeader :current-path="path" />

    <main id="contenu" tabindex="-1">
      <nav
        v-if="path !== '/' && currentPage"
        aria-label="Fil d’Ariane"
        class="flex flex-wrap items-center gap-3 pt-7 text-sm text-[#6b6152]"
        :class="ui.container"
      >
        <a href="#/" class="flex min-h-11 items-center text-[#822f40]" :class="ui.focus">Accueil</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ currentPage.title }}</span>
      </nav>

      <ProjectsPage v-if="path === '/projets'" :initial-project-id="selection" />
      <component :is="currentView" v-else />
    </main>

    <SiteFooter />
    <NotificationToast />
  </div>
</template>
