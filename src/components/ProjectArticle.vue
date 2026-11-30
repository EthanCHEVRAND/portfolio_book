<script setup lang="ts">
import { useProjectMarkdown } from '../composables/useProjectMarkdown';
import { ui } from '../ui';
import RichContent from './RichContent.vue';

const props = defineProps<{ slug: string; color: string }>();
const { content, loading, error, reload } = useProjectMarkdown(() => props.slug);
</script>

<template>
  <div :aria-busy="loading">
    <p v-if="loading" role="status" class="py-8 text-sm text-[#6b6152]">
      Ouverture des notes du projet…
    </p>
    <div v-else-if="error" role="alert" class="border border-[#822f40] p-5 text-sm leading-relaxed">
      <p>Impossible de charger le récit. Vérifiez le fichier public/content/projects/{{ slug }}.md.</p>
      <button type="button" class="mt-4" :class="[ui.secondaryButton, ui.focus]" @click="reload">
        Réessayer
      </button>
    </div>
    <RichContent v-else :content="content" :color="color" />

    <details class="mt-12 border-t border-[#c8c0ad] pt-5">
      <summary class="min-h-12 cursor-pointer py-3 text-sm text-[#822f40]" :class="ui.focus">
        Comment compléter cette fiche ?
      </summary>
      <div class="mt-4 space-y-4 text-sm leading-relaxed text-[#6b6152]">
        <p>Modifiez <code class="break-all">public/content/projects/{{ slug }}.md</code>.</p>
        <p>Utilisez ## pour les titres, **texte** pour le gras et ++texte++ pour le soulignement.</p>
        <p>Placez les captures dans public/images/, puis référez-y dans votre Markdown.</p>
        <a href="./GUIDE-CONTENU.md" download class="inline-flex min-h-11 items-center text-[#822f40] underline" :class="ui.focus">
          Télécharger le guide complet
        </a>
      </div>
    </details>
  </div>
</template>
