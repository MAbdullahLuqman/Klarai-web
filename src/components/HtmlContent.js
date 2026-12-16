import { normalizeStoredHtml } from '@/lib/html';

export default function HtmlContent({ initialHtml, isHeading = false }) {
  const html = normalizeStoredHtml(initialHtml || '');
  const content = isHeading ? html.replace(/^<\/?p[^>]*>/g, '').replace(/<\/?p[^>]*>$/g, '') : html;

  return isHeading
    ? <span dangerouslySetInnerHTML={{ __html: content }} />
    : <div dangerouslySetInnerHTML={{ __html: content }} />;
}
