import type { APIRoute } from 'astro';
import { t, href, locales, type Locale } from '@/i18n/ui';
import { labNews, kindName } from '@/lib/news';

/** RSS 2.0 feed of the news page, one per language. Items without an exact day are dated to the 1st (month) or 1 Jan (year). */
export function getStaticPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pubDate = (d: string) => new Date(`${d.length === 4 ? `${d}-01-01` : d.length === 7 ? `${d}-01` : d}T00:00:00+08:00`).toUTCString();

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Locale;
  const zh = lang === 'zh-tw';
  const page = new URL(href(lang, 'news'), site).href;
  const items = (await labNews(lang)).slice(0, 30);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(zh ? 'IFA Lab 最新消息（中央大學資管）' : 'IFA Lab news (NCU Information Management)')}</title>
<link>${page}</link>
<atom:link href="${new URL(href(lang, 'news/rss.xml').replace(/\/$/, ''), site).href}" rel="self" type="application/rss+xml"/>
<description>${esc(zh ? '招生、論文、計畫、獎項與實驗室動態' : 'Admissions, papers, grants, awards and lab life')}</description>
<language>${zh ? 'zh-TW' : 'en'}</language>
${items.map((e) => {
  const link = e.link ? new URL(e.link, site).href : `${page}#${e.id}`;
  return `<item><title>${esc(`${t(kindName[e.kind], lang)}：${t(e.text, lang)}`.slice(0, 140))}</title><link>${link}</link><guid isPermaLink="false">${page}#${e.id}</guid><pubDate>${pubDate(e.date)}</pubDate><description>${esc(t(e.text, lang))}</description></item>`;
}).join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
