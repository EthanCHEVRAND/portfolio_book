<script setup lang="ts">
import Icon from '../components/Icon.vue';
import Record from '../components/Record.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { ui } from '../ui';

</script>

<template>
  <section class="grid items-center gap-14 pt-12 pb-16 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16" :class="ui.container">
    <div class="min-w-0">
      <h1 class="text-[clamp(50px,6vw,84px)] leading-[1.07] font-medium tracking-[-.065em]">
        Des idées claires.<br />
        <span class="font-[Instrument_Serif] italic text-[#822f40]">Du rythme dans le code.</span>
      </h1>
      <p class="mt-7 max-w-lg text-base leading-relaxed text-[#6b6152]">
        Je suis <strong class="font-medium text-[#29251f]">{{ profile.firstName }}</strong>,
        étudiant en {{ profile.education }}.
      </p>
      <div class="mt-7 flex flex-wrap gap-4">
        <a href="#/contact" :class="[ui.secondaryButton, ui.focus]">Proposer un entretien <Icon /></a>
      </div>
      <dl class="mt-7 grid gap-3 text-sm text-[#6b6152]">
        <div><dt class="inline font-medium text-[#29251f]">Localisation : </dt><dd class="inline">{{ profile.city }}</dd></div>
      </dl>
    </div>

    <div class="relative mx-auto aspect-square w-full max-w-[450px]" aria-hidden="true">
      <div class="absolute top-[5%] right-0 w-[88%] rotate-12">
        <Record color="#c38067" ink="#29251f" label="Mes réalisations" number="001" />
      </div>
      <div class="absolute top-[3%] left-[2%] flex h-[90%] w-[82%] rotate-[-6deg] flex-col justify-between bg-[#822f40] p-7 text-[#f4efdf] shadow-[0_20px_35px_#29251f25] md:p-9">
        <p class="flex justify-between gap-2 font-[IBM_Plex_Mono] text-xs">
          <span>{{ profile.name }}</span><span>LP — 001</span>
        </p>
        <div>
          <p class="mt-4 font-[Instrument_Serif] text-[clamp(64px,8vw,100px)] leading-[.83] italic">
            My<br />work
          </p>
        </div>
        <div class="flex justify-between gap-2 border-t border-[#dca9a9] pt-4 font-[IBM_Plex_Mono] text-xs">
          <span>{{ projects.length }} PROJETS · UNE HISTOIRE</span><span>33⅓ RPM</span>
        </div>
      </div>
      <span class="absolute right-0 bottom-0 rotate-[-5deg] font-[Instrument_Serif] text-2xl italic text-[#822f40]">
        Le fond avant les effets.
      </span>
    </div>
  </section>

  <section class="border-t border-[#c8c0ad] bg-[#eee7d6] py-12">
    <div :class="ui.container">
      <SectionTitle
        level="h2"
        side="FACE A / APERÇU DE LA COLLECTION"
        title="Des projets à découvrir."
        subtitle="Sélectionnez une réalisation pour l’afficher dans la collection."
      />
      <div class="grid gap-5 md:grid-cols-3">
        <a
          v-for="project in projects"
          :key="project.id"
          :href="`#/projets?selection=${project.id}`"
          class="group flex min-w-0 items-center gap-5 border border-[#c8c0ad] bg-[#f4efdf] p-5"
          :class="ui.focus"
        >
          <div aria-hidden="true" class="w-20 shrink-0 transition-transform group-hover:rotate-12 motion-reduce:transition-none">
            <Record :color="project.color" :ink="project.ink" label="" number="" compact />
          </div>
          <div class="min-w-0">
            <p :class="ui.eyebrow">{{ project.type }}</p>
            <h3 class="mt-2 text-lg font-medium">{{ project.title }}</h3>
            <span class="mt-3 inline-flex min-h-11 items-center gap-3 text-sm text-[#822f40]">
              Sélectionner ce projet <Icon />
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>

</template>
