import { href, type Bi, type Locale } from '@/i18n/ui';
import { labEvents, newestFirst, type Event } from '@/lib/history';

/**
 * The news feed (/<lang>/news/, RSS at /<lang>/news/rss.xml): the history events plus announcements the history does
 * not keep (admissions, site launches). Announcements need an exact date (YYYY-MM-DD) and must be facts the owner
 * confirmed; newest first.
 */
const announcements = (lang: Locale): Event[] => [
  {
    date: '2026-12-13', kind: 'news', link: href(lang, 'join'),
    text: {
      zh: '116 學年度（2027 年 9 月入學）碩士班預計收 3 位。推甄、考試入學都可以寄信給邱信瑜老師聊題目。',
      en: 'For entry in September 2027, IFA Lab expects to take three master’s students. Whether you apply by application or by exam, you can write to Prof. Hsin-Yu Chiu about topics.',
    },
  },
  {
    date: '2026-12-13', kind: 'news', link: href(lang, 'guide'),
    text: {
      zh: '準研究生指南上線：推甄、考試與備取、實驗室怎麼選、修課、兩年畢業、出路，共 6 篇，都附系上簡章與修業辦法的出處。',
      en: 'Guides for applicants are up: admission by application and by exam, choosing a lab, courses, graduating in two years, and careers, each sourced from the department’s documents.',
    },
  },
  {
    date: '2026-11-27', kind: 'news', link: href(lang, ''),
    text: {
      zh: '實驗室新網站 ifalab-ncu.com 上線，取代舊的 Google 協作平台。',
      en: 'The lab’s new website, ifalab-ncu.com, is live and replaces the old Google Sites page.',
    },
  },
];

export type NewsItem = Event & { id: string };

/** Every item, newest first, each with a stable anchor id (date, kind and order within that day). */
export async function labNews(lang: Locale): Promise<NewsItem[]> {
  const all = [...announcements(lang), ...(await labEvents(lang))].sort(newestFirst);
  const seen = new Map<string, number>();
  return all.map((e) => {
    const base = `${e.date}-${e.kind}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { ...e, id: n > 1 ? `${base}-${n}` : base };
  });
}

/** 2026 / 2026-12 / 2026-12-04 in the page language. */
export function fmtDate(d: string, lang: Locale): string {
  const zh = lang === 'zh-tw';
  const [y, m, day] = d.split('-');
  if (!m) return zh ? `${y} 年` : y;
  if (!day) return zh ? `${y} 年 ${+m} 月` : new Date(`${y}-${m}-01T00:00:00Z`).toLocaleString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return zh ? `${y} 年 ${+m} 月 ${+day} 日` : new Date(`${d}T00:00:00Z`).toLocaleString('en', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export const kindName: Record<Event['kind'], Bi> = {
  news: { zh: '公告', en: 'News' },
  paper: { zh: '論文', en: 'Paper' },
  award: { zh: '獎項', en: 'Award' },
  grant: { zh: '計畫', en: 'Grant' },
  thesis: { zh: '碩士論文', en: 'Thesis' },
  milestone: { zh: '里程碑', en: 'Milestone' },
};
