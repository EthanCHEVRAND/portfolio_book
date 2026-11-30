<script setup lang="ts">
import { reactive, ref } from 'vue';
import Icon from '../components/Icon.vue';
import ExternalLink from '../components/ExternalLink.vue';
import { profile } from '../data/profile';
import { createMailDraft } from '../utils/contact';
import { ui } from '../ui';
import type { ContactFields } from '../types';

const form = reactive<ContactFields>({ name: '', email: '', subject: '', message: '' });
const privacyRead = ref(false);
const status = ref('');

// No submission is stored or sent by this static application.
function prepareMessage() {
  if (!privacyRead.value) {
    status.value = 'Merci de lire la mention relative aux données personnelles.';
    return;
  }
  const draft = createMailDraft(profile.email, form);
  if (!draft) {
    status.value = 'Vérifiez les champs et le destinataire. Aucun message n’a été envoyé.';
    return;
  }
  window.location.href = draft;
  status.value = 'Votre messagerie a été sollicitée. Vérifiez et envoyez le brouillon depuis votre logiciel ; le site ne confirme pas l’envoi.';
}
</script>

<template>
  <section class="bg-[#822f40] py-16 text-[#fff8ed]">
    <div class="grid gap-12 lg:grid-cols-[.9fr_1.1fr]" :class="ui.container">
      <div>
        <p class="mb-6 font-[IBM_Plex_Mono] text-xs tracking-[.15em]">BONUS TRACK / CONTACT</p>
        <h1 class="text-5xl leading-[1.05] tracking-tight md:text-6xl">
          Parlons de votre équipe.<br />
          <span class="font-[Instrument_Serif] italic">Et de ma place à ses côtés.</span>
        </h1>
        <p class="mt-6 max-w-md text-base leading-relaxed">
          Je suis disponible pour échanger sur une mission, mon parcours ou un projet.
          Présentez-moi votre besoin : nous pourrons préparer un entretien.
        </p>
        <div class="mt-6 flex flex-col items-start gap-3">
          <ExternalLink :href="profile.email" :label="`E-mail : ${profile.email}`" email class="focus-visible:outline-2 focus-visible:outline-white" />
          <p class="py-2 text-sm">Téléphone : {{ profile.phone }}</p>
          <div class="flex flex-wrap gap-6">
            <ExternalLink :href="profile.github" label="GitHub / GitLab" class="focus-visible:outline-2 focus-visible:outline-white" />
            <ExternalLink :href="profile.linkedin" label="LinkedIn" class="focus-visible:outline-2 focus-visible:outline-white" />
          </div>
        </div>
      </div>

      <form
        aria-labelledby="contact-title"
        aria-describedby="contact-mode contact-privacy"
        class="min-w-0 border border-[#d8cfbc] bg-[#f4efdf] p-6 text-[#29251f] md:p-8"
        @submit.prevent="prepareMessage"
        @input="status = ''"
      >
        <h2 id="contact-title" class="text-2xl font-medium">Préparons le premier échange.</h2>
        <p id="contact-mode" class="mt-3 text-sm leading-relaxed text-[#6b6152]">
          Ce formulaire prépare un e-mail dans votre messagerie ; il ne l’envoie pas automatiquement.
          Les champs marqués * sont obligatoires.
        </p>
        <div class="mt-6 grid gap-5 md:grid-cols-2">
          <label for="contact-name" class="text-sm">
            Votre nom *
            <input id="contact-name" v-model="form.name" name="name" aria-label="Votre nom" autocomplete="name" required maxlength="100" :class="ui.field" />
          </label>
          <label for="contact-email" class="text-sm">
            Votre e-mail *
            <input id="contact-email" v-model="form.email" name="email" aria-label="Votre e-mail" type="email" autocomplete="email" required maxlength="200" :class="ui.field" />
          </label>
        </div>
        <label for="contact-subject" class="mt-5 block text-sm">
          Objet
          <input id="contact-subject" v-model="form.subject" name="subject" aria-label="Objet de votre message" maxlength="150" :class="ui.field" />
        </label>
        <label for="contact-message" class="mt-5 block text-sm">
          Votre message *
          <textarea id="contact-message" v-model="form.message" name="message" aria-label="Votre message" rows="5" required minlength="10" maxlength="4000" :class="ui.field" />
        </label>
        <p id="contact-privacy" class="mt-5 text-sm leading-relaxed text-[#6b6152]">
          <strong>Données personnelles.</strong> Les champs restent dans cette page, sans stockage par le site.
          Ils seront transmis via votre messagerie uniquement si vous envoyez le brouillon.
          Destinataire et responsable : {{ profile.name }}, {{ profile.email }}.
          Après réception, je les utiliserai pour répondre à votre demande ;
          Vous pouvez me contacter pour exercer vos droits d’accès, de rectification et d’effacement.
          Aucun traceur publicitaire n’est utilisé.
        </p>
        <label class="mt-4 flex min-h-11 cursor-pointer items-start gap-3 py-2 text-sm">
          <input v-model="privacyRead" name="privacy" type="checkbox" aria-label="J’ai lu la mention relative aux données personnelles" required class="mt-1 h-5 w-5 shrink-0 accent-[#822f40] focus-visible:ring-2" />
          <span>J’ai lu la mention relative aux données personnelles. *</span>
        </label>
        <button type="submit" class="mt-4 w-full" :class="[ui.primaryButton, ui.focus]">
          Préparer mon e-mail <Icon />
        </button>
        <p role="status" aria-live="polite" class="mt-4 text-sm leading-relaxed text-[#6b6152]">{{ status }}</p>
      </form>
    </div>
  </section>
</template>
