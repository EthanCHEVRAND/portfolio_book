/** Only web and e-mail destinations are allowed in configurable link buttons. */
export function resolveLink(value: string, email = false) {
  if (value.includes('[À COMPLÉTER]') || /[\u0000-\u0020\\]/.test(value)) return '';
  if (email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? `mailto:${value}` : '';
  }
  return /^https?:\/\//i.test(value) ? value : '';
}
