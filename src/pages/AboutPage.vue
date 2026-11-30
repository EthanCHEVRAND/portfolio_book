<script setup lang="ts">
import Icon from '../components/Icon.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { profile } from '../data/profile';
import { skills } from '../data/background';
import { ui } from '../ui';
</script>

<template>
  <section class="border-y border-[#c8c0ad] bg-[#eee7d6] py-16">
    <div :class="ui.container">
      <SectionTitle side="FACE B / À PROPOS" title="La personne derrière le code." />
      <div class="grid gap-10 md:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div class="flex rotate-[-2deg] flex-col justify-between border border-[#c8c0ad] bg-[#f4efdf] p-7 shadow-sm">
          <p :class="ui.eyebrow">QUELQUES NOTES PERSONNELLES</p>
          <div class="py-9">
            <Icon kind="star" class="mb-5 h-12 w-12 text-[#822f40]" />
            <p class="font-[Instrument_Serif] text-4xl italic">{{ profile.firstName }}</p>
            <p class="mt-4 text-sm leading-relaxed text-[#6b6152]">{{ profile.passion }}</p>
          </div>
          <p :class="ui.eyebrow">{{ profile.city }}</p>
        </div>
        <div>
          <p class="text-lg leading-relaxed">{{ profile.bio }}</p>
          <p class="mt-5 text-base leading-relaxed text-[#6b6152]">
            Je me forme en {{ profile.education }} à {{ profile.school }}.
          </p>
          <p class="mt-5 text-base leading-relaxed text-[#6b6152]">
            Mon fil conducteur : comprendre un besoin, proposer une réponse claire et améliorer mon travail grâce aux retours.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="#/parcours" :class="[ui.secondaryButton, ui.focus]">Ma formation <Icon /></a>
            <a href="#/veille" :class="[ui.secondaryButton, ui.focus]">Ma veille informatique <Icon /></a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-16 md:py-20" :class="ui.container">
    <SectionTitle level="h2" side="LE MATÉRIEL / COMPÉTENCES" title="Ce que je peux apporter." />
    <div class="grid gap-8 md:grid-cols-3">
      <div v-for="(skill, index) in skills" :key="skill.title" class="min-w-0 border-t border-[#a99b87] pt-5">
        <p class="mb-5" :class="ui.eyebrow">PISTE 0{{ index + 1 }}</p>
        <h3 class="text-xl font-medium">{{ skill.title }}</h3>
        <p class="mt-3 text-sm leading-relaxed text-[#6b6152]">{{ skill.description }}</p>
        <ul class="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed">
          <li v-for="item in skill.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
