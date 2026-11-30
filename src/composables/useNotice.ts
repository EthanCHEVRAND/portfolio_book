import { readonly, ref } from 'vue';

// Shared only within this browser page. Nothing is persisted.
const message = ref('');

export function useNotice() {
  function showNotice(text: string) {
    message.value = text;
  }

  function clearNotice() {
    message.value = '';
  }

  return { message: readonly(message), showNotice, clearNotice };
}
