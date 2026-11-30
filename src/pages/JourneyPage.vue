<script setup lang="ts">
import Icon from '../components/Icon.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { profile } from '../data/profile';
import { journey } from '../data/background';
import { ui } from '../ui';
</script>

<template>
  <section class="py-12 md:py-16" :class="ui.container">
    <SectionTitle
      side="LES SESSIONS / FORMATION & EXPÉRIENCE"
      title="Un parcours qui se construit."
      subtitle="Je présente ma formation, mes expériences et les étapes utiles à ma candidature."
    />
    <article
      v-for="(step, index) in journey"
      :key="step.title"
      class="grid gap-4 border-b border-[#c8c0ad] py-7 md:grid-cols-[.7fr_1.2fr_1fr]"
    >
      <div class="flex items-start gap-4" :class="ui.eyebrow">
        <span class="text-[#822f40]">0{{ index + 1 }}</span>
        <span>{{ step.date }}</span>
      </div>
      <div>
        <h2 class="text-xl font-medium">{{ step.title }}</h2>
        <p class="mt-2 text-sm text-[#6b6152]">{{ step.place }}</p>
      </div>
      <p class="text-sm leading-relaxed text-[#6b6152]">{{ step.description }}</p>
    </article>
    <div class="mt-7 flex flex-wrap items-center gap-5">
      <a :href="profile.cv" download="Ethan_CHEVRAND_CV.pdf" :class="[ui.primaryButton, ui.focus]">
        Télécharger mon CV · PDF <Icon />
      </a>
    </div>
  </section>
</template>
