<script setup lang="ts">
import { profile } from '../data/profile';
import { ui } from '../ui';
</script>

<template>
  <footer class="border-t border-[#c8c0ad]">
    <div class="flex flex-wrap items-center justify-between gap-4 py-7 text-xs text-[#6b6152]" :class="ui.container">
      <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
      <a href="#/" class="flex min-h-11 items-center" :class="ui.focus">Retour à l’accueil ↑</a>
    </div>
  </footer>
</template>
