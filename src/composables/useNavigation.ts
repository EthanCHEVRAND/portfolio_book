import { computed, nextTick, onBeforeUnmount, onMounted, shallowRef, watch } from 'vue';
import { pages } from '../data/navigation';
import { profile } from '../data/profile';
import { parseNavigation } from '../utils/navigation';
import { useNotice } from './useNotice';

/** Lightweight hash navigation: no server rewrite is needed on static hosting. */
export function useNavigation() {
  const route = shallowRef(parseNavigation(window.location.hash));
  const path = computed(() => route.value.path);
  const selection = computed(() => route.value.selection);
  const currentPage = computed(() => pages.find(page => page.path === path.value));
  const { clearNotice } = useNotice();

  function updateRoute() {
    route.value = parseNavigation(window.location.hash);
  }

  watch(route, async () => {
    clearNotice();
    document.title = `${currentPage.value?.title || 'Page introuvable'} · ${profile.name} · Liner Notes`;
    await nextTick();
    window.scrollTo(0, 0);
    document.getElementById('contenu')?.focus({ preventScroll: true });
  }, { immediate: true });

  onMounted(() => window.addEventListener('hashchange', updateRoute));
  onBeforeUnmount(() => window.removeEventListener('hashchange', updateRoute));

  return { path, selection, currentPage };
}
