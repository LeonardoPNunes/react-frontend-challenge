const fallbackHtmlToText = (value: string) =>
  value
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

export const htmlToText = (value: string | null | undefined) => {
  if (!value) {
    return null;
  }

  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return fallbackHtmlToText(value);
  }

  const normalizedHtml = value
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/li>/gi, '\n');

  const parser = new DOMParser();
  const document = parser.parseFromString(normalizedHtml, 'text/html');

  return document.body.textContent
    ?.replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim() || null;
};
