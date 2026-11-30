<script setup lang="ts">
import { computed } from 'vue';
import { useNotice } from '../composables/useNotice';
import { resolveLink } from '../utils/links';
import { ui } from '../ui';
import Icon from './Icon.vue';

const props = withDefaults(defineProps<{
  href: string;
  label: string;
  email?: boolean;
}>(), { email: false });

const destination = computed(() => resolveLink(props.href, props.email));
const { showNotice } = useNotice();

function handleClick() {
  if (!destination.value) {
    showNotice(`${props.label} : Aucune adresse fictive n’a été ouverte.`);
  }
}
</script>

<template>
  <component
    :is="destination ? 'a' : 'button'"
    :href="destination || undefined"
    :type="destination ? undefined : 'button'"
    :target="destination && !email ? '_blank' : undefined"
    :rel="destination && !email ? 'noopener noreferrer' : undefined"
    class="inline-flex min-h-11 items-center gap-4 text-sm"
    :class="ui.focus"
    @click="handleClick"
  >
    {{ label }}
    <Icon />
  </component>
</template>
