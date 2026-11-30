<script setup lang="ts">
import Icon from '../components/Icon.vue';
import { ui } from '../ui';
</script>

<template>
  <section class="mx-auto max-w-3xl px-6 py-24 text-center">
    <p :class="ui.eyebrow">PISTE INTROUVABLE / 404</p>
    <h1 class="mt-5 font-[Instrument_Serif] text-6xl italic">Ce disque n’est pas dans la collection.</h1>
    <p class="mt-6 text-base leading-relaxed text-[#6b6152]">
      Cette adresse ne correspond à aucune page. Retrouvez la collection pour continuer votre visite.
    </p>
    <a href="#/projets" class="mt-8" :class="[ui.primaryButton, ui.focus]">Voir les projets <Icon /></a>
  </section>
</template>
