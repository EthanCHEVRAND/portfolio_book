<script setup lang="ts">
import { ref, watch } from 'vue';
import { mainNavigation } from '../data/navigation';
import { profile } from '../data/profile';
import { ui } from '../ui';
import Icon from './Icon.vue';

const props = defineProps<{ currentPath: string }>();
const menuOpen = ref(false);
watch(() => props.currentPath, () => { menuOpen.value = false; });
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[#c8c0ad] bg-[#f4efdf]">
    <div class="relative flex min-h-22 items-center justify-between gap-4" :class="ui.container">
      <a href="#/" aria-label="Retour à l’accueil" class="flex min-h-11 min-w-0 items-center gap-3" :class="ui.focus">
        <Icon kind="star" class="hidden h-7 w-7 text-[#822f40] md:block" />
        <span class="truncate text-sm font-semibold tracking-tight md:text-lg">{{ profile.name }}</span>
      </a>

      <nav aria-label="Navigation principale" class="hidden items-center gap-6 text-sm lg:flex">
        <a
          v-for="page in mainNavigation"
          :key="page.path"
          :href="`#${page.path}`"
          :aria-current="currentPath === page.path ? 'page' : undefined"
          class="flex min-h-11 items-center hover:text-[#822f40]"
          :class="[ui.focus, { 'font-semibold text-[#822f40]': currentPath === page.path }]"
        >
          {{ page.label }}
        </a>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <a :href="profile.cv" download="Ethan_CHEVRAND_CV.pdf" class="flex min-h-11 items-center gap-3 border border-[#a99b87] px-3 text-sm" :class="ui.focus">
          CV · PDF <Icon class="hidden md:block" />
        </a>
        <button
          type="button"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          class="flex h-11 w-11 items-center justify-center lg:hidden"
          :class="ui.focus"
          @click="menuOpen = !menuOpen"
        >
          <Icon :kind="menuOpen ? 'close' : 'menu'" />
        </button>
      </div>

      <nav
        v-if="menuOpen"
        id="mobile-menu"
        aria-label="Navigation mobile"
        class="absolute top-full right-4 left-4 flex flex-col border border-[#c8c0ad] bg-[#f4efdf] p-5 shadow-lg lg:hidden"
        @keydown.esc="menuOpen = false"
      >
        <a
          v-for="page in mainNavigation"
          :key="page.path"
          :href="`#${page.path}`"
          :aria-current="currentPath === page.path ? 'page' : undefined"
          class="flex min-h-12 items-center text-sm"
          :class="ui.focus"
          @click="menuOpen = false"
        >
          {{ page.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
