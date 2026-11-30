import { onBeforeUnmount, ref, watch } from 'vue';

/** Abort the previous request when the visitor selects another record. */
export function useProjectMarkdown(getId: () => string) {
  const content = ref('');
  const loading = ref(true);
  const error = ref(false);
  let controller: AbortController | undefined;

  async function reload() {
    controller?.abort();
    const request = new AbortController();
    controller = request;
    content.value = '';
    loading.value = true;
    error.value = false;

    try {
      const url = `./content/projects/${encodeURIComponent(getId())}.md`;
      const response = await fetch(url, { signal: request.signal });
      if (!response.ok) throw new Error('Document absent');
      const text = await response.text();
      if (/^\s*(<!doctype|<html)/i.test(text)) throw new Error('Document absent');
      if (!request.signal.aborted) content.value = text;
    } catch {
      if (!request.signal.aborted) error.value = true;
    } finally {
      if (!request.signal.aborted) loading.value = false;
    }
  }

  watch(getId, reload, { immediate: true });
  onBeforeUnmount(() => controller?.abort());

  return { content, loading, error, reload };
}
