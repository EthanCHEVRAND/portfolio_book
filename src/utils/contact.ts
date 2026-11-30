import type { ContactFields } from '../types';

/** Return a mail draft URL, or null when the form/destination is incomplete. */
export function createMailDraft(recipient: string, fields: ContactFields) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(recipient) || !emailPattern.test(fields.email)) return null;
  if (!fields.name.trim() || fields.message.trim().length < 10) return null;

  const subject = fields.subject.trim() || 'Prise de contact — portfolio';
  const body = `Nom : ${fields.name}\nE-mail : ${fields.email}\n\n${fields.message}`;
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
