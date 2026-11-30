// A deliberately small Markdown parser. Rendering uses Vue nodes, never v-html.
export interface InlineToken {
  kind: 'text' | 'bold' | 'underline' | 'italic' | 'code' | 'link';
  text: string;
  href?: string;
}

export interface ContentBlock {
  kind: 'h2' | 'h3' | 'paragraph' | 'list' | 'quote' | 'image' | 'code' | 'rule';
  text: string;
  items: string[];
  src: string;
}

export function safeUrl(url: string) {
  if (/[\\\u0000-\u0020]/.test(url)) return '';
  const allowedProtocol = /^(https?:\/\/|mailto:|\.\/|\/(?!\/)|#\/)/i;
  return allowedProtocol.test(url) ? url : '';
}

/** Split one line into ordinary text and the supported emphasis/link tokens. */
export function parseInline(value: string): InlineToken[] {
  // Capture groups: 2=bold, 3=underline, 4=italic, 5=code, 6=link text, 7=URL.
  const pattern = /(\*\*([^*]+)\*\*|\+\+([^+]+)\+\+|_([^_]+)_|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
  const tokens: InlineToken[] = [];
  let offset = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(value))) {
    if (match.index > offset) {
      tokens.push({ kind: 'text', text: value.slice(offset, match.index) });
    }
    if (match[2]) {
      tokens.push({ kind: 'bold', text: match[2] });
    } else if (match[3]) {
      tokens.push({ kind: 'underline', text: match[3] });
    } else if (match[4]) {
      tokens.push({ kind: 'italic', text: match[4] });
    } else if (match[5]) {
      tokens.push({ kind: 'code', text: match[5] });
    } else {
      const href = safeUrl(match[7]);
      tokens.push(href
        ? { kind: 'link', text: match[6], href }
        : { kind: 'text', text: match[6] });
    }
    offset = match.index + match[0].length;
  }

  if (offset < value.length) {
    tokens.push({ kind: 'text', text: value.slice(offset) });
  }
  return tokens;
}

function startsNewBlock(line: string) {
  return /^(#{1,3}\s|[-*]\s|!\[|>\s|```|---$)/.test(line);
}

/** Read paragraphs, headings, lists and media in their original document order. */
export function parseDocument(markdown: string): ContentBlock[] {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const blocks: ContentBlock[] = [];
  let index = 0;

  function add(kind: ContentBlock['kind'], text = '', items: string[] = [], src = '') {
    blocks.push({ kind, text, items, src });
  }

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index++;
      continue;
    }

    if (line.startsWith('```')) {
      const code: string[] = [];
      index++;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        code.push(lines[index++]);
      }
      add('code', code.join('\n'));
      index++;
      continue;
    }

    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      add('image', image[1], [], safeUrl(image[2]));
      index++;
      continue;
    }

    if (/^#{1,3}\s/.test(line)) {
      add(line.startsWith('### ') ? 'h3' : 'h2', line.replace(/^#{1,3}\s+/, ''));
      index++;
      continue;
    }

    if (line === '---') {
      add('rule');
      index++;
      continue;
    }

    if (/^[-*]\s/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s/.test(lines[index].trim())) {
        items.push(lines[index++].trim().slice(2));
      }
      add('list', '', items);
      continue;
    }

    if (line.startsWith('> ')) {
      add('quote', line.slice(2));
      index++;
      continue;
    }

    const paragraph: string[] = [line];
    index++;
    while (index < lines.length && lines[index].trim() && !startsNewBlock(lines[index].trim())) {
      paragraph.push(lines[index++].trim());
    }
    add('paragraph', paragraph.join(' '));
  }

  return blocks;
}
