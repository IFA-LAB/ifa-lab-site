import type { Bi } from '@/i18n/ui';

/**
 * Guide pages for prospective NCU IM master's students (/<lang>/guide/<slug>/).
 * Built from the 2026-12-13 keyword map (docs/seo/keyword-map-2026-12-13.tsv): each page answers one cluster of
 * real searches (Google autocomplete) with what the lab knows first-hand, and links the department's documents
 * for the rules. Department facts carry their source; lab facts come from member data or were approved by the owner.
 * Linked from the footer and the join page, not the main nav.
 */

export const IM_COURSE_TABLE_115 =
  'https://im.mgt.ncu.edu.tw/download/newpost/115%E5%AD%B8%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%B8%E9%81%A9%E7%94%A8-%E8%B3%87%E7%AE%A1%E7%B3%BB%E7%A2%A9%E5%A3%AB%E7%8F%AD%E5%BF%85%E4%BF%AE%E5%8F%8A%E9%81%B8%E4%BF%AE%E7%A7%91%E7%9B%AE%E8%A1%A8-v1150609.pdf';

// Department rules are from the NCU IM master's regulations (2025-06-18 version) and the course table for 115 entrants (v1150609);
// the lab-side pace (when topics settle, internships) was approved by the owner on 2026-11-27.
export const road: { when: Bi; t: Bi; d: Bi; rule?: Bi }[] = [
  { when: { zh: 'M0 · 入學前', en: 'M0 · Before you start' }, t: { zh: '先認識、先補課', en: 'Meet us, fill the gaps' },
    d: { zh: '來 712 聊聊，讀幾篇學長姐的碩論。資管所的先修是資料庫管理、系統分析與設計；管理組另要經濟、會計、統計三選二，資訊系統組要程式設計 6 學分和資料結構 3 學分。沒修過的要先排進課表。', en: 'Visit Room 712 and read a few past theses. The department (not the lab) sets the prerequisites: database management and systems analysis & design for everyone; two of economics, accounting and statistics for the management track; 6 credits of programming and 3 of data structures for the information systems track. Plan in any you have not taken.' },
    rule: { zh: '先修課不列入畢業學分', en: 'Prerequisites do not count toward the degree' } },
  { when: { zh: 'M1 · 上學期', en: 'M1 · Fall' }, t: { zh: '修課，跟著開會', en: 'Courses and weekly meetings' },
    d: { zh: '修第一學期的所必修（軟體工程、管理資訊系統）和組必修，先聽學長姐報告，從一個小資料集開始動手。畢業學分：管理組 33、資訊系統組 30。', en: 'Take the first-semester core courses (software engineering, management information systems) and your track’s required courses, sit in on the weekly meeting, and start on a small dataset. Credits to graduate: 33 on the management track, 30 on the information systems track.' },
    rule: { zh: '學分抵免在第一或第二學期辦', en: 'Credit transfer: first or second semester only' } },
  { when: { zh: 'M1 · 下學期', en: 'M1 · Spring' }, t: { zh: '定下題目', en: 'Settle on a topic' },
    d: { zh: '修研究方法；選定研究領域和題目，讀文獻、跑第一版實驗。暑假可以去實習，學長姐去過台積電、工研院。', en: 'Take research methods; pick an area and a topic, read the literature and run a first experiment. The summer is open for internships; past members interned at TSMC and ITRI.' },
    rule: { zh: '開學第二週結束前交論文指導同意書', en: 'Advisor agreement due by the end of week 2' } },
  { when: { zh: 'M2 · 上學期', en: 'M2 · Fall' }, t: { zh: '做實驗、開始寫', en: 'Experiments and writing' },
    d: { zh: '修管理溝通；完成主要實驗，開始寫論文，輪到自己報告進度。有興趣的話可以把成果整理成工作論文。', en: 'Take management communication; finish the main experiments and start writing; now you report at the meeting. If it works out, the results can become a working paper.' },
    rule: { zh: '碩士班進修英文一學年，70 分以上才能申請口試', en: 'One year of graduate English, 70 or above, before the defense' } },
  { when: { zh: 'M2 · 下學期', en: 'M2 · Spring' }, t: { zh: '口試、畢業', en: 'Defend and graduate' },
    d: { zh: '修書報研討；交論文初稿、論文比對報告和學術倫理課程證明，申請口試；口試委員 3–5 位，三分之一以上來自校外。', en: 'Take the seminar course; submit the draft, a similarity report and the research-ethics course record to apply for the defense; the committee has 3–5 members, at least a third from outside NCU.' },
    rule: { zh: '在校曆規定的期限內申請口試', en: 'Apply by the deadline in the academic calendar' } },
];

export type GuideSlug = 'recommendation' | 'exam' | 'courses' | 'two-years' | 'choosing-a-lab' | 'careers';
export const guideSlugs: GuideSlug[] = ['recommendation', 'exam', 'choosing-a-lab', 'courses', 'two-years', 'careers'];

/** Footer / cross-link labels. */
export const guideNav: Record<GuideSlug, Bi> = {
  recommendation: { zh: '中央資管碩士推甄', en: 'Admission by application' },
  exam: { zh: '中央資管碩士考試與備取', en: 'Admission by exam' },
  courses: { zh: '中央資管碩士修課', en: 'Courses in the NCU IM master’s' },
  careers: { zh: '中央資管碩士出路', en: 'Where NCU IM graduates go' },
  'two-years': { zh: '碩士兩年怎麼畢業', en: 'Finishing the master’s in two years' },
  'choosing-a-lab': { zh: '中央資管實驗室怎麼選', en: 'Choosing a lab at NCU IM' },
};

/** One line under each card on the guide index and the join page. */
export const guideBlurb: Record<GuideSlug, Bi> = {
  recommendation: { zh: '50 名、不用推薦信、兩間試場各 25 分鐘的口試，和報名到報到的日期。', en: '50 places, no letters, two 25-minute interview rooms, and the dates.' },
  exam: { zh: '甲乙組考科與名額、沒有面試、放榜和備取遞補怎麼走。', en: 'Tracks, papers and places, no interview, results and the waiting list.' },
  'two-years': { zh: '畢業學分、英文、口試規定，和學長姐實際花了多久。', en: 'Credits, English, the defense, and how long graduates actually took.' },
  'choosing-a-lab': { zh: '去哪查、要問的 8 件事、每位老師收幾位，附 IFA Lab 的回答。', en: 'Where to look, 8 questions, the advising quota, with IFA Lab’s answers.' },
  courses: { zh: '共同必修、管理組與資訊系統組的課，和走金融科技／AI 怎麼選。', en: 'Core and track courses, and picks for fintech and AI.' },
  careers: { zh: '學長姐畢業後的工作、在學時的實習，以及研替。', en: 'Graduates’ jobs, members’ internships, and R&D substitute service.' },
};

export const IM_FACULTY = 'https://im.mgt.ncu.edu.tw/teacher';
/** 碩士班研究生修業辦法, 114.06.18 教務會議核備, applies from AY 114 (checked 2026-12-13). */
export const IM_REGS = 'https://im.mgt.ncu.edu.tw/download/course/rules/%E5%9C%8B%E7%AB%8B%E4%B8%AD%E5%A4%AE%E5%A4%A7%E5%AD%B8%E8%B3%87%E8%A8%8A%E7%AE%A1%E7%90%86%E5%AD%B8%E7%B3%BB%E7%A2%A9%E5%A3%AB%E7%8F%AD%E7%A0%94%E7%A9%B6%E7%94%9F%E4%BF%AE%E6%A5%AD%E8%BE%A6%E6%B3%95(%E4%BF%AE%E6%AD%A3%E5%BE%8C).pdf';
/** 精進學位論文品質實施要點 (113.10.01): similarity limits and advising quota. */
export const IM_THESIS_QUALITY = 'https://im.mgt.ncu.edu.tw/download/course/rules/%E5%9C%8B%E7%AB%8B%E4%B8%AD%E5%A4%AE%E5%A4%A7%E5%AD%B8%E8%B3%87%E8%A8%8A%E7%AE%A1%E7%90%86%E5%AD%B8%E7%B3%BB%E7%B2%BE%E9%80%B2%E5%AD%B8%E4%BD%8D%E8%AB%96%E6%96%87%E5%93%81%E8%B3%AA%E5%AF%A6%E6%96%BD%E8%A6%81%E9%BB%9E-1131001%E9%99%A2%E5%8B%99%E6%9C%83%E8%AD%B0%E5%AF%A9%E8%AD%B0%E9%80%9A%E9%81%8E.pdf';
/** 研究生決定指導教授時間辦法 (112.1.10). */
export const IM_ADVISOR_DEADLINE = 'https://im.mgt.ncu.edu.tw/download/newpost/%E8%B3%87%E7%AE%A1%E7%B3%BB%E7%A0%94%E7%A9%B6%E7%94%9F%E6%B1%BA%E5%AE%9A%E6%8C%87%E5%B0%8E%E6%95%99%E6%8E%88%E6%99%82%E9%96%93%E8%BE%A6%E6%B3%951120110.pdf';
export const IM_RULES_PAGE = 'https://im.mgt.ncu.edu.tw/course/rule';
/** NCU 116 (2027 entry) master's admission brochures, checked 2026-12-13 against the PDFs. */
export const NCU_REC_116 = 'https://admission.ncu.edu.tw/static/file/24/1024/img/440/431136273.pdf';
export const NCU_EXAM_116 = 'https://admission.ncu.edu.tw/static/file/24/1024/img/458/455320457.pdf';
/** Department post on the 116 interview format (two rooms, 25 min each). */
export const IM_REC_INTERVIEW_116 = 'https://im.mgt.ncu.edu.tw/enrollment/9603/post';
export const IM_ENROLLMENT = 'https://im.mgt.ncu.edu.tw/enrollment';
export const NCU_ETD = 'https://etd.lib.ncu.edu.tw/';
export const NCU_IR = 'https://ir.lib.ncu.edu.tw/';

type Row = Bi[];
export type Block =
  | { kind: 'text'; id: string; h: Bi; p: Bi[] }
  | { kind: 'table'; id: string; h: Bi; head: Row; rows: Row[]; note?: Bi }
  | { kind: 'list'; id: string; h: Bi; items: { t: Bi; d?: Bi; url?: string }[]; ordered?: boolean; p?: Bi[] }
  | { kind: 'road'; id: string; h: Bi }
  | { kind: 'grads'; id: string; h: Bi; p?: Bi[] }
  /** internships and industry work from member profiles (experience entries) */
  | { kind: 'work'; id: string; h: Bi; p?: Bi[] };

export type Guide = {
  title: Bi;
  description: Bi;
  h1: Bi;
  /** The answer, first: what a search result or an AI answer should quote. */
  lede: Bi;
  blocks: Block[];
  faq: { q: Bi; a: Bi }[];
  sources: { t: Bi; url: string }[];
  /** Date the department facts were last checked against the sources. */
  verified: string;
  published: string;
};

const IFA_EMAIL = 'hychiu@ncu.edu.tw';

export const guides: Record<GuideSlug, Guide> = {
  courses: {
    title: { zh: '中央資管碩士修課：必修、選修與課表（115 學年度入學）', en: 'NCU IM master’s courses: required, electives, timetable' },
    description: {
      zh: '中央資管碩士班要修哪些課？共同必修 12 學分（軟體工程、管理資訊系統、研究方法、管理溝通、書報研討），管理組 33、資訊系統組 30 學分的組必修與應選修一次列出，含課號、學期與上課時段，以及想走金融科技或 AI 可以怎麼選。',
      en: 'Courses in the NCU Information Management master’s (2026 entrants): the 12 core credits, both tracks’ required and elective courses with codes and times, and picks for fintech and AI.',
    },
    h1: { zh: '中央資管碩士修課', en: 'Courses in the NCU IM master’s' },
    lede: {
      zh: '中央資管碩士班共同必修 12 學分：碩一上軟體工程、管理資訊系統，碩一下研究方法，碩二上管理溝通（英語授課），碩二下書報研討；先修的資料庫管理、系統分析與設計不算學分。管理組另修 21 學分（多變量分析＋六選三＋十二選三），共 33 學分；資訊系統組另修 18 學分（四選一＋九選三＋3 學分選修），共 30 學分。企業實習最多認 3 學分；碩士班進修英文要修兩學期（0 學分），英檢達標可申請免修。',
      en: 'The NCU IM master’s has 12 core credits: Software Engineering and Management Information Systems in year 1 fall, Research Methods in year 1 spring, Management Communication (in English) in year 2 fall and the Seminar in year 2 spring; the prerequisites (database management, systems analysis & design) earn no credit. The management track adds 21 credits (Multivariate Analysis, three of six, three of twelve) for 33 in all; the information systems track adds 18 (one of four, three of nine, 3 elective credits) for 30. Internships count for at most 3 credits; graduate English runs two semesters at 0 credits, waivable with a qualifying test score.',
    },
    blocks: [
      { kind: 'table', id: 'core', h: { zh: '共同必修（12 學分）', en: 'Core courses (12 credits)' },
        head: [{ zh: '課號', en: 'Code' }, { zh: '課名', en: 'Course' }, { zh: '學分', en: 'Credits' }, { zh: '學期', en: 'Term' }, { zh: '時間', en: 'Time' }],
        rows: [
          [{ zh: 'IM6003', en: 'IM6003' }, { zh: '軟體工程', en: 'Software Engineering' }, { zh: '3', en: '3' }, { zh: '一上', en: 'Year 1 fall' }, { zh: '週三 6–8 節', en: 'Wed, periods 6–8' }],
          [{ zh: 'IM6012', en: 'IM6012' }, { zh: '管理資訊系統', en: 'Management Information Systems' }, { zh: '3', en: '3' }, { zh: '一上', en: 'Year 1 fall' }, { zh: '週一 5–7 節', en: 'Mon, periods 5–7' }],
          [{ zh: 'IM6016', en: 'IM6016' }, { zh: '研究方法', en: 'Research Methods' }, { zh: '3', en: '3' }, { zh: '一下', en: 'Year 1 spring' }, { zh: '週三 6–8 節', en: 'Wed, periods 6–8' }],
          [{ zh: 'IM5019', en: 'IM5019' }, { zh: '管理溝通（英語授課）', en: 'Management Communication (in English)' }, { zh: '2', en: '2' }, { zh: '二上', en: 'Year 2 fall' }, { zh: '週四 2–4 節', en: 'Thu, periods 2–4' }],
          [{ zh: 'IM5026', en: 'IM5026' }, { zh: '書報研討', en: 'Seminar' }, { zh: '1', en: '1' }, { zh: '二下', en: 'Year 2 spring' }, { zh: '週二 A–C 節', en: 'Tue, periods A–C' }],
        ],
        note: { zh: '共同先修：資料庫管理 3 學分、系統分析與設計 3 學分（沒修過不能修軟體工程），不列入畢業學分。', en: 'Common prerequisites: Database Management (3) and Systems Analysis & Design (3), needed before Software Engineering; no degree credit.' } },
      { kind: 'table', id: 'mgmt', h: { zh: '管理組：組必修（畢業 33 學分）', en: 'Management track: required (33 credits to graduate)' },
        head: [{ zh: '課號', en: 'Code' }, { zh: '課名', en: 'Course' }, { zh: '學分', en: 'Credits' }, { zh: '學期', en: 'Term' }, { zh: '時間', en: 'Time' }],
        rows: [
          [{ zh: 'IM6053', en: 'IM6053' }, { zh: '多變量分析（必修）', en: 'Multivariate Analysis (required)' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週三 2–4 節', en: 'Wed, 2–4' }],
          [{ zh: 'IM6014', en: 'IM6014' }, { zh: '企業策略', en: 'Business Strategy' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週三 2–4 節', en: 'Wed, 2–4' }],
          [{ zh: 'IM7071', en: 'IM7071' }, { zh: '企業電腦網路', en: 'Enterprise Computer Networks' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週二 6–8 節', en: 'Tue, 6–8' }],
          [{ zh: 'IM6041', en: 'IM6041' }, { zh: '生產與作業管理', en: 'Production and Operations Management' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週一 2–4 節', en: 'Mon, 2–4' }],
          [{ zh: 'IM6082', en: 'IM6082' }, { zh: '行銷管理', en: 'Marketing Management' }, { zh: '3', en: '3' }, { zh: '一上', en: 'Year 1 fall' }, { zh: '週四 2–4 節', en: 'Thu, 2–4' }],
          [{ zh: 'IM6069', en: 'IM6069' }, { zh: '財務管理', en: 'Financial Management' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週一 5–7 節', en: 'Mon, 5–7' }],
          [{ zh: 'IM7065', en: 'IM7065' }, { zh: '人力資源管理', en: 'Human Resource Management' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週二 2–4 節', en: 'Tue, 2–4' }],
        ],
        note: { zh: '多變量分析必修，其餘六門選三門（共 12 學分）。組先修：經濟、會計、統計三選二，不列入畢業學分。', en: 'Multivariate Analysis is required; pick three of the other six (12 credits in all). Track prerequisites: two of economics, accounting and statistics, no degree credit.' } },
      { kind: 'table', id: 'mgmt-el', h: { zh: '管理組：應選修（十二選三，9 學分）', en: 'Management track: electives (three of twelve, 9 credits)' },
        head: [{ zh: '課號', en: 'Code' }, { zh: '課名', en: 'Course' }, { zh: '學分', en: 'Credits' }, { zh: '學期', en: 'Term' }, { zh: '時間', en: 'Time' }],
        rows: [
          [{ zh: 'IM5001', en: 'IM5001' }, { zh: '社會網路分析', en: 'Social Network Analysis' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週五 2–4 節', en: 'Fri, 2–4' }],
          [{ zh: 'IM5021', en: 'IM5021' }, { zh: '智慧醫療', en: 'Smart Healthcare' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週一 6–8 節', en: 'Mon, 6–8' }],
          [{ zh: 'IM6103', en: 'IM6103' }, { zh: '網路經濟與賽局智慧', en: 'Network Economics and Game Intelligence' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週四 5–7 節', en: 'Thu, 5–7' }],
          [{ zh: 'IM6002', en: 'IM6002' }, { zh: '資訊系統專案管理', en: 'IS Project Management' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週四 5–7 節', en: 'Thu, 5–7' }],
          [{ zh: 'IM5009', en: 'IM5009' }, { zh: '資訊經濟學導論', en: 'Introduction to Information Economics' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週一 2–4 節', en: 'Mon, 2–4' }],
          [{ zh: 'IM5020', en: 'IM5020' }, { zh: '創新管理專題', en: 'Topics in Innovation Management' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週四 5–7 節', en: 'Thu, 5–7' }],
          [{ zh: 'IM5023', en: 'IM5023' }, { zh: '數位品牌管理', en: 'Digital Brand Management' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週一 2–4 節', en: 'Mon, 2–4' }],
          [{ zh: 'IM5036', en: 'IM5036' }, { zh: '智慧商務', en: 'Smart Commerce' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週一 5–7 節', en: 'Mon, 5–7' }],
          [{ zh: 'IM6100', en: 'IM6100' }, { zh: '顧客關係管理', en: 'Customer Relationship Management' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週四 2–4 節', en: 'Thu, 2–4' }],
          [{ zh: 'IM6102', en: 'IM6102' }, { zh: '產業組織與智慧企業', en: 'Industrial Organization and Smart Enterprise' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週四 5–7 節', en: 'Thu, 5–7' }],
          [{ zh: 'IM7036', en: 'IM7036' }, { zh: '定性研究法', en: 'Qualitative Research Methods' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週四 5–7 節', en: 'Thu, 5–7' }],
          [{ zh: 'MT6011–MT6019', en: 'MT6011–MT6019' }, { zh: '企業實習', en: 'Internship' }, { zh: '3', en: '3' }, { zh: '上／下', en: 'Fall / spring' }, { zh: '—', en: '—' }],
        ] },
      { kind: 'table', id: 'sys', h: { zh: '資訊系統組：應選修（九選三，9 學分）', en: 'Information systems track: electives (three of nine, 9 credits)' },
        head: [{ zh: '課號', en: 'Code' }, { zh: '課名', en: 'Course' }, { zh: '學分', en: 'Credits' }, { zh: '學期', en: 'Term' }, { zh: '時間', en: 'Time' }],
        rows: [
          [{ zh: 'IM5008', en: 'IM5008' }, { zh: '商業智慧', en: 'Business Intelligence' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週五 2–4 節', en: 'Fri, 2–4' }],
          [{ zh: 'IM5022', en: 'IM5022' }, { zh: '多媒體資料庫', en: 'Multimedia Databases' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週四 6–8 節', en: 'Thu, 6–8' }],
          [{ zh: 'IM5038', en: 'IM5038' }, { zh: '進階區塊鏈應用與隱私防護', en: 'Advanced Blockchain Applications and Privacy' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週三 2–4 節', en: 'Wed, 2–4' }],
          [{ zh: 'IM6055', en: 'IM6055' }, { zh: '電腦網路安全', en: 'Computer Network Security' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週五 6–8 節', en: 'Fri, 6–8' }],
          [{ zh: 'IM5041', en: 'IM5041' }, { zh: '現代與後量子密碼學導論', en: 'Modern and Post-Quantum Cryptography' }, { zh: '3', en: '3' }, { zh: '上', en: 'Fall' }, { zh: '週五 2–4 節', en: 'Fri, 2–4' }],
          [{ zh: 'IM5002', en: 'IM5002' }, { zh: '電子商務技術', en: 'E-Commerce Technology' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週一 2–4 節', en: 'Mon, 2–4' }],
          [{ zh: 'IM5012', en: 'IM5012' }, { zh: '行動網路技術與應用', en: 'Mobile Network Technology and Applications' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週四 2–4 節', en: 'Thu, 2–4' }],
          [{ zh: 'IM5021', en: 'IM5021' }, { zh: '智慧醫療', en: 'Smart Healthcare' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週四 6–8 節', en: 'Thu, 6–8' }],
          [{ zh: 'IM5030', en: 'IM5030' }, { zh: '軟體流程與專案管理', en: 'Software Process and Project Management' }, { zh: '3', en: '3' }, { zh: '下', en: 'Spring' }, { zh: '週三 2–4 節', en: 'Wed, 2–4' }],
        ],
        note: { zh: '資訊系統組（畢業 30 學分）另有組必修：企業電腦網路、生產與作業管理、行銷管理、財務管理、人力資源管理五選一（3 學分；上課時段同管理組表），以及 3 學分選修（IM 開頭的研究所課或 MT 企業實習）。組先修：程式語言設計 6 學分、資料結構 3 學分，不列入畢業學分。', en: 'The information systems track (30 credits) also requires one of Enterprise Computer Networks, Production and Operations Management, Marketing Management, Financial Management or Human Resource Management (3 credits; times as in the management table), plus 3 elective credits (any IM graduate course or an MT internship). Track prerequisites: 6 credits of programming and 3 of data structures, no degree credit.' } },
      { kind: 'list', id: 'fintech', h: { zh: '想走金融科技／AI，可以怎麼選', en: 'Picks for fintech and AI' },
        p: [{ zh: '以下是 IFA Lab 的建議，不是系上規定；實際開課以每學期選課系統為準。', en: 'IFA Lab’s suggestions, not department rules; the course system each semester has the final word.' }],
        items: [
          { t: { zh: '財務管理（IM6069）', en: 'Financial Management (IM6069)' }, d: { zh: '兩組的必修選項裡都有，邱信瑜老師開的碩博班課；做金融資料的題目從這裡打底最快。', en: 'On the required-choice list of both tracks and taught by Prof. Hsin-Yu Chiu; the quickest grounding for finance-data topics.' } },
          { t: { zh: '多變量分析（IM6053）', en: 'Multivariate Analysis (IM6053)' }, d: { zh: '管理組必修；迴歸、因子這些實證財務和機器學習都會用到。', en: 'Required on the management track; regression and factor methods used in empirical finance and machine learning.' } },
          { t: { zh: '商業智慧（IM5008）、社會網路分析（IM5001）', en: 'Business Intelligence (IM5008), Social Network Analysis (IM5001)' }, d: { zh: '分別在資訊系統組和管理組的應選修裡，偏資料分析與網路結構，和學長姐的圖神經網路、推薦系統題目接得上。', en: 'Electives on the information systems and management tracks; data analysis and network structure, close to past theses on graph networks and recommenders.' } },
          { t: { zh: '進階區塊鏈應用與隱私防護（IM5038）', en: 'Advanced Blockchain Applications and Privacy (IM5038)' }, d: { zh: '資訊系統組應選修，想碰數位金融基礎設施可以考慮。', en: 'An information systems elective, for those curious about digital-finance infrastructure.' } },
        ] },
    ],
    faq: [
      { q: { zh: '中央資管碩士班必修有哪些？', en: 'What are the required courses?' },
        a: { zh: '共同必修 12 學分：軟體工程、管理資訊系統（碩一上）、研究方法（碩一下）、管理溝通（碩二上，英語授課）、書報研討（碩二下）。管理組另必修多變量分析和六選三，資訊系統組另有五選一。', en: '12 core credits: Software Engineering and MIS (year 1 fall), Research Methods (year 1 spring), Management Communication (year 2 fall, in English), Seminar (year 2 spring). The management track adds Multivariate Analysis and three of six; the information systems track one of five.' } },
      { q: { zh: '管理組和資訊系統組修課差在哪？', en: 'How do the two tracks differ?' },
        a: { zh: '管理組畢業 33 學分，先修經濟、會計、統計三選二，必修多變量分析加六選三，應選修十二選三；資訊系統組畢業 30 學分，先修程式設計 6 學分和資料結構 3 學分，必修五選一，應選修九選三，再加 3 學分選修。', en: 'Management: 33 credits, prerequisites two of economics/accounting/statistics, Multivariate Analysis plus three of six, three of twelve electives. Information systems: 30 credits, prerequisites programming (6) and data structures (3), one of five required, three of nine electives, plus 3 elective credits.' } },
      { q: { zh: '企業實習可以抵學分嗎？', en: 'Does an internship earn credit?' },
        a: { zh: '可以，管院 MT 課號的企業實習最多認列 3 學分畢業學分，修之前要有指導教授同意書。', en: 'Yes: College of Management MT internship courses count for at most 3 degree credits, with the advisor’s consent first.' } },
      { q: { zh: '碩士班進修英文要修嗎？', en: 'Do I have to take graduate English?' },
        a: { zh: '要修兩學期（MT4001、MT4002，0 學分），成績 70 分以上才能申請口試；英檢達免修標準可以申請免修。', en: 'Two semesters (MT4001, MT4002, 0 credits), 70 or above before the defense; a qualifying test score can waive it.' } },
    ],
    sources: [
      { t: { zh: '資管系碩士班必修及選修科目表（115 學年度入學適用，v1150609，PDF）', en: 'NCU IM master’s course table for 2026 entrants (v1150609, PDF, Chinese)' }, url: IM_COURSE_TABLE_115 },
      { t: { zh: '國立中央大學資訊管理學系碩士班研究生修業辦法（PDF）', en: 'NCU IM master’s regulations (PDF, Chinese)' }, url: IM_REGS },
    ],
    verified: '2026-12-13',
    published: '2026-12-13',
  },
  careers: {
    title: { zh: '中央資管碩士出路：IFA Lab 學長姐去了哪裡、實習過哪些地方', en: 'Where NCU IM master’s graduates go: IFA Lab’s record' },
    description: {
      zh: '中央資管碩士畢業去哪？IFA Lab 已畢業的碩士去了台積電、中華電信研究院（研替）、世界先進（研替）；成員實習或兼職過台積電、工研院、國網中心、兆豐證券、WorldQuant。附每位學長姐的碩論題目和去向，都是實驗室成員的真實紀錄。',
      en: 'Where do NCU Information Management master’s graduates go? IFA Lab’s graduates joined TSMC, Chunghwa Telecom Labs and VIS; members interned at TSMC, ITRI, NCHC, Mega Securities and WorldQuant.',
    },
    h1: { zh: '中央資管碩士出路', en: 'Where NCU IM graduates go' },
    lede: {
      zh: 'IFA Lab 已畢業 5 位碩士，其中 4 位公開了現職：2 位在台積電，1 位在中華電信研究院、1 位在世界先進（都是研發替代役）。在學和畢業的成員實習、兼職過的地方包括台積電、工研院、國家高速網路與計算中心、兆豐證券（產學合作）和 WorldQuant。下面每一筆都連到成員自己的頁面；我們沒有可靠的薪資資料，所以不寫薪水。',
      en: 'Five IFA Lab master’s students have graduated; four have shared where they work: two at TSMC, one at Chunghwa Telecom Laboratories and one at Vanguard International Semiconductor (both in R&D substitute service). Members have interned or worked part-time at TSMC, ITRI, the National Center for High-performance Computing, Mega Securities (an industry project) and WorldQuant. Every entry links to the member’s own page; we have no reliable salary data, so we give none.',
    },
    blocks: [
      { kind: 'grads', id: 'graduates', h: { zh: '學長姐做什麼題目、去了哪裡', en: 'What graduates wrote, and where they went' } },
      { kind: 'work', id: 'internships', h: { zh: '成員做過的實習與產業工作', en: 'Members’ internships and industry work' },
        p: [{ zh: '取自成員自己填的個人頁經歷，成員更新後這裡會跟著更新。', en: 'From the experience members list on their own pages; it updates when they do.' }] },
      { kind: 'text', id: 'pace', h: { zh: '實習和論文怎麼兼顧', en: 'Internships alongside the thesis' },
        p: [
          { zh: 'IFA Lab 可以實習，進度跟老師討論著走；謝子尉碩一升碩二的暑假在台積電實習，仍然兩年畢業。系上的 MT 企業實習課最多可抵 3 學分選修，修之前要有指導教授同意書。', en: 'Internships are fine in IFA Lab; you plan the pace with Prof. Chiu. Zi-Wei Xie interned at TSMC between his two years and still graduated in two. MT internship courses count for up to 3 elective credits, with the advisor’s consent first.' },
          { zh: '研替指研發替代役：符合資格的碩士以上役男，可以在核定的企業或研究機構做研發工作來服役。實驗室兩位學長畢業後就是走這條路。', en: 'R&D substitute service lets eligible men with a master’s degree serve by doing research and development at an approved company or institute; two graduates took this route.' },
        ] },
    ],
    faq: [
      { q: { zh: '中央資管碩士畢業後去哪裡工作？', en: 'Where do NCU IM master’s graduates work?' },
        a: { zh: '以 IFA Lab 為例：已畢業 5 位碩士中，2 位在台積電，1 位在中華電信研究院、1 位在世界先進（研發替代役），另 1 位沒有公開。系上整體的畢業生流向以學校公布的資料為準。', en: 'For IFA Lab: of five graduates, two are at TSMC, one at Chunghwa Telecom Laboratories and one at VIS (R&D substitute service); one has not shared. Department-wide figures are published by the university.' } },
      { q: { zh: '中央資管碩士在學可以實習嗎？', en: 'Can I intern during the master’s?' },
        a: { zh: '可以。IFA Lab 成員實習過台積電、工研院、國網中心等；MT 企業實習課最多抵 3 學分，修之前要有指導教授同意書。', en: 'Yes. IFA Lab members have interned at TSMC, ITRI, NCHC and others; MT internship courses count for up to 3 credits, with the advisor’s consent first.' } },
      { q: { zh: '中央資管碩士可以當研替嗎？', en: 'Can graduates do R&D substitute service?' },
        a: { zh: '符合資格的話可以申請研發替代役；IFA Lab 兩位學長畢業後分別在中華電信研究院和世界先進服研替。', en: 'Eligible graduates can apply; two IFA Lab graduates serve at Chunghwa Telecom Laboratories and VIS.' } },
      { q: { zh: '中央資管碩士薪水多少？', en: 'What do graduates earn?' },
        a: { zh: '我們沒有可靠的薪資資料，所以不提供數字；可以參考人力銀行的職缺薪資，或問學長姐。', en: 'We have no reliable salary data and give no figures; job boards and alumni are better sources.' } },
    ],
    sources: [
      { t: { zh: 'IFA Lab 成員頁（每位成員的經歷與現職）', en: 'IFA Lab members (each member’s experience and current role)' }, url: 'https://ifalab-ncu.com/zh-tw/members/' },
      { t: { zh: '國立中央大學資訊管理學系碩士班研究生修業辦法（企業實習學分，PDF）', en: 'NCU IM master’s regulations (internship credit, PDF, Chinese)' }, url: IM_REGS },
    ],
    verified: '2026-12-13',
    published: '2026-12-13',
  },
  recommendation: {
    title: { zh: '中央資管碩士推甄：名額、書審、口試與時程（116 學年度）', en: 'NCU IM master’s by application: places, documents, interview' },
    description: {
      zh: '中央資管碩士班推甄（甄試入學）一次看懂：116 學年度不分組招 50 名，資料審查和口試各占一半，資管系不用推薦信，自傳表（含學習計畫）與簡介表必繳；口試兩間試場各 25 分鐘。附報名、口試、放榜日期與準備方向。',
      en: 'NCU Information Management master’s by application (2027 entry): 50 places, no recommendation letters, two 25-minute interview rooms, key dates.',
    },
    h1: { zh: '中央資管碩士推甄', en: 'NCU IM master’s: admission by application' },
    lede: {
      zh: '116 學年度中央資管碩士班推甄不分組，招一般生 50 名。初試是資料審查、複試是口試，各占一半；資管系不用推薦信，必繳的是系上格式的自傳表（含碩士班學習計畫）和簡介表。初試成績特優的可直接錄取（最多名額的三分之一），其他人參加口試：兩間試場各 25 分鐘，每組 7–8 人。116 學年度是 115 年 9/30–10/7 報名、11/10 口試、12/10 報到；下一屆請看系上新公告的簡章。',
      en: 'For 2027 entry, NCU IM took 50 master’s students by application, with no tracks. Stage one is a document review and stage two an interview, weighted equally. No recommendation letters are needed; the department’s own autobiography form (with a study plan) and summary form are required. Top scorers in stage one can be admitted directly (up to a third of the places); everyone else interviews in two rooms of 25 minutes each, in groups of 7–8. The 2027-entry round ran from applications on 30 Sep–7 Oct 2026 to the interview on 10 Nov and enrolment on 10 Dec; check the next brochure for new dates.',
    },
    blocks: [
      { kind: 'table', id: 'facts', h: { zh: '116 學年度推甄重點', en: 'The 2027-entry round at a glance' },
        head: [{ zh: '項目', en: 'Item' }, { zh: '內容', en: 'Details' }],
        rows: [
          [{ zh: '名額', en: 'Places' }, { zh: '不分組，一般生 50 名', en: '50, no tracks' }],
          [{ zh: '甄試方式', en: 'Stages' }, { zh: '初試：資料審查（×1.0）；複試：口試（×1.0）；同分先比口試、再比資料審查', en: 'Document review (×1.0), then interview (×1.0); ties go to the interview score first' }],
          [{ zh: '必繳資料', en: 'Required' }, { zh: '報名表、學歷證件、歷年成績單；系上格式的自傳表（含碩士班學習計畫）與簡介表', en: 'Application form, degree documents, transcripts; the department’s autobiography form (with a study plan) and summary form' }],
          [{ zh: '選繳資料', en: 'Optional' }, { zh: '經歷（課外活動、競賽成果等）、其他有利證據（工作經驗、專案成果、GMAT、GRE、托福、全民英檢、著作等）', en: 'Experience (activities, competitions) and other evidence (work, projects, GMAT, GRE, TOEFL, GEPT, publications)' }],
          [{ zh: '推薦信', en: 'Recommendation letters' }, { zh: '資管系不用（財金、經濟等系才要）', en: 'Not required by IM (some other departments ask for two)' }],
          [{ zh: '英文門檻', en: 'English' }, { zh: '沒有門檻；英檢成績可當有利證據附上。部分課程英語授課', en: 'No minimum; test scores can be attached as evidence. Some courses are taught in English' }],
          [{ zh: '直接錄取', en: 'Direct admission' }, { zh: '初試成績特優可免口試直接錄取，最多招生名額的 1/3，在第 1 梯次放榜公告', en: 'Top document scores can skip the interview, up to a third of the places, announced in the first release' }],
          [{ zh: '口試形式', en: 'Interview' }, { zh: '分 A、B 試場各 8 組、每組 7–8 人；每人要跑 2 間試場，每間 25 分鐘（老師提問加回答），共約 50 分鐘', en: 'Rooms A and B, 8 groups each of 7–8 candidates; everyone does both rooms, 25 minutes each (questions and answers), about 50 minutes in all' }],
          [{ zh: '二月提前入學', en: 'Early (February) entry' }, { zh: '資管系不開放', en: 'Not offered by IM' }],
        ] },
      { kind: 'table', id: 'dates', h: { zh: '時程（116 學年度）', en: 'Dates (2027 entry)' },
        head: [{ zh: '階段', en: 'Step' }, { zh: '日期', en: 'Date' }],
        rows: [
          [{ zh: '網路報名', en: 'Online application' }, { zh: '115 年 9 月 30 日 9:00 – 10 月 7 日 15:30（審查資料上傳到當天 17:00）', en: '30 Sep 2026, 09:00 – 7 Oct, 15:30 (documents until 17:00 that day)' }],
          [{ zh: '公告口試名單', en: 'Interview list' }, { zh: '115 年 11 月 3 日，公告在資管系網頁並寄信通知', en: '3 Nov 2026, on the department site and by email' }],
          [{ zh: '第 1 梯次放榜（直接錄取）', en: 'First release (direct admits)' }, { zh: '115 年 11 月 6 日 16:00', en: '6 Nov 2026, 16:00' }],
          [{ zh: '口試', en: 'Interview' }, { zh: '115 年 11 月 10 日', en: '10 Nov 2026' }],
          [{ zh: '第 2 梯次放榜', en: 'Second release' }, { zh: '115 年 11 月 20 日 16:00', en: '20 Nov 2026, 16:00' }],
          [{ zh: '正取生報到', en: 'Enrolment' }, { zh: '115 年 12 月 10 日；之後如有缺額，系網依序公告備取生報到時間', en: '10 Dec 2026; any open places then go to the waiting list in order, announced on the department site' }],
        ],
        note: { zh: '這是 116 學年度（2027 年入學）的時程，已經辦完。117 學年度請看資管系招生公告與學校新簡章。', en: 'These are the 2027-entry dates, now past. For 2028 entry, see the department’s admission news and the new brochure.' } },
      { kind: 'list', id: 'prep', h: { zh: '準備方向', en: 'How to prepare' },
        p: [{ zh: '以下是我們的建議，不是系上的評分標準。', en: 'Our suggestions, not the department’s scoring rules.' }],
        items: [
          { t: { zh: '學習計畫寫得具體', en: 'A concrete study plan' }, d: { zh: '自傳表裡的碩士班學習計畫，寫你想研究的問題和打算怎麼做，比列一串興趣有說服力。可以先翻系上老師近年的論文和學長姐的碩論找方向。', en: 'Say what problem you want to study and how, rather than listing interests. Recent papers by the faculty and past theses are good places to find a direction.' } },
          { t: { zh: '把做過的東西變成證據', en: 'Turn what you built into evidence' }, d: { zh: '專題、實習、競賽、課堂專案，附上成果連結或說明你負責哪一塊；簡章明列「參與專案具體成果」是有利證據。', en: 'Projects, internships, competitions and course work, with links and your own part spelled out; the brochure lists concrete project results as evidence.' } },
          { t: { zh: '口試是兩間、各 25 分鐘的團體口試', en: 'Two group interviews of 25 minutes' }, d: { zh: '一組 7–8 人，每人能講的時間不多：準備好一段短的自我介紹，和你最想被問到的一個專案。', en: 'With 7–8 people a group, each of you has little time: prepare a short introduction and the one project you most want to be asked about.' } },
          { t: { zh: '先聯絡想找的老師', en: 'Write to the professors you are interested in' }, d: { zh: '推甄前後都可以寄信約時間聊題目；IFA Lab 什麼時候寄信都可以。', en: 'Before or after applying, email to talk about topics; IFA Lab welcomes emails any time.' } },
        ] },
    ],
    faq: [
      { q: { zh: '中央資管碩士推甄要推薦信嗎？', en: 'Does the NCU IM master’s application need recommendation letters?' },
        a: { zh: '不用。116 學年度簡章的資管系分則沒有列推薦信；必繳的是報名表、學歷證件、歷年成績單，以及系上格式的自傳表（含碩士班學習計畫）和簡介表。', en: 'No. The IM section of the 2027-entry brochure lists no letters; it asks for the application form, degree documents, transcripts, and the department’s autobiography (with study plan) and summary forms.' } },
      { q: { zh: '中央資管碩士推甄收幾個人？', en: 'How many students does NCU IM admit by application?' },
        a: { zh: '116 學年度不分組，一般生 50 名。', en: '50 for 2027 entry, with no tracks.' } },
      { q: { zh: '中央資管推甄怎麼算分？', en: 'How is the application scored?' },
        a: { zh: '初試資料審查和複試口試各占 1.0；同分先比口試、再比資料審查。初試特優的可直接錄取，最多名額的三分之一。', en: 'Document review and interview count equally (×1.0 each); ties go to the interview first. Top document scores can be admitted directly, up to a third of the places.' } },
      { q: { zh: '中央資管推甄面試怎麼進行？', en: 'What is the interview like?' },
        a: { zh: '116 學年度分 A、B 兩個試場、各 8 組，每組 7–8 位考生；每位考生都要完成 2 間考場，每間 25 分鐘（含老師提問和回答），共約 50 分鐘。', en: 'For 2027 entry: rooms A and B, 8 groups each of 7–8 candidates; everyone does both rooms, 25 minutes each including questions and answers, about 50 minutes in all.' } },
      { q: { zh: '推甄有英文門檻嗎？', en: 'Is there an English requirement?' },
        a: { zh: '資管系推甄沒有英文門檻；托福、全民英檢等成績可以當有利證據附上。入學後碩士班要修一學年進修英文。', en: 'No minimum for IM; TOEFL or GEPT scores can be attached as evidence. After you start, there is a year of graduate English.' } },
      { q: { zh: '推甄備取怎麼遞補？', en: 'How does the waiting list work?' },
        a: { zh: '正取生報到後如果有缺額，資管系會在系網依序公告各梯次備取生的報到時間，要自己隨時留意，逾時不能補救。', en: 'If places open after enrolment, the department posts each waiting-list round’s enrolment time on its site in order; watch it yourself, late enrolment is not accepted.' } },
    ],
    sources: [
      { t: { zh: '國立中央大學 116 學年度碩士班、博士班甄試入學招生簡章（PDF，資管系分則在簡章第 46 頁）', en: 'NCU 2027-entry master’s and PhD admission-by-application brochure (PDF, Chinese; IM on p. 46)' }, url: NCU_REC_116 },
      { t: { zh: '資管系 116 學年度碩士班甄試複試公告（口試形式）', en: 'NCU IM notice on the 2027-entry interview format (Chinese)' }, url: IM_REC_INTERVIEW_116 },
      { t: { zh: '資管系網：招生資訊', en: 'NCU IM admissions news (Chinese)' }, url: IM_ENROLLMENT },
    ],
    verified: '2026-12-13',
    published: '2026-12-13',
  },
  exam: {
    title: { zh: '中央資管碩士考試入學：甲乙組考科與備取（116 學年度）', en: 'NCU IM master’s admission by exam: tracks, subjects, waiting list' },
    description: {
      zh: '中央資管碩士班考試入學（116 學年度）：甲組 12 名考計算機概論＋資料結構，乙組 11 名考計算機概論＋管理資訊系統，屬「資訊管理暨大數據分析類」聯招，沒有面試。附筆試、放榜、報到日期、備取遞補方式，以及備取後什麼時候找指導教授。',
      en: 'NCU IM master’s by exam (2027 entry): Track A (12 places) and Track B (11), two written papers, no interview; dates, the waiting list, finding an advisor.',
    },
    h1: { zh: '中央資管碩士考試入學與備取', en: 'NCU IM master’s: admission by exam' },
    lede: {
      zh: '116 學年度中央資管碩士班考試入學分甲、乙兩組，都屬校內「資訊管理暨大數據分析類」聯合招生。甲組招 12 名，考計算機概論和資料結構；乙組招 11 名，考計算機概論和管理資訊系統；兩科各占 1.0，沒有面試。筆試在 116 年 1 月 29 日，2 月 18 日放榜，3 月 25 日報到；之後有缺額，系上會依序通知備取生。',
      en: 'For 2027 entry, the NCU IM master’s by exam has Track A and Track B, both in NCU’s joint “Information Management and Big Data Analytics” group. Track A takes 12 students on Introduction to Computer Science and Data Structures; Track B takes 11 on Introduction to Computer Science and Management Information Systems. Both papers count equally and there is no interview. The written exam is on 29 Jan 2027, results on 18 Feb, enrolment on 25 Mar; the department then calls the waiting list in order.',
    },
    blocks: [
      { kind: 'table', id: 'tracks', h: { zh: '甲組和乙組', en: 'Track A and Track B' },
        head: [{ zh: '組別', en: 'Track' }, { zh: '名額', en: 'Places' }, { zh: '考科（各 ×1.0）', en: 'Papers (×1.0 each)' }, { zh: '同分參酌', en: 'Tie-break' }],
        rows: [
          [{ zh: '甲組（一般生）', en: 'Track A' }, { zh: '12', en: '12' }, { zh: '計算機概論、資料結構', en: 'Intro to Computer Science; Data Structures' }, { zh: '計算機概論 → 資料結構', en: 'Intro to CS, then Data Structures' }],
          [{ zh: '乙組（一般生）', en: 'Track B' }, { zh: '11', en: '11' }, { zh: '計算機概論、管理資訊系統', en: 'Intro to Computer Science; Management Information Systems' }, { zh: '計算機概論 → 管理資訊系統', en: 'Intro to CS, then MIS' }],
        ],
        note: { zh: '同一聯招類裡，企管系大數據與智慧企業丁組（5 名）和工管所大數據組（5 名）也考計算機概論＋資料結構。資管系招生缺額要流用到哪一組由系上決定。', en: 'In the same joint group, the Business Administration big-data track and the Industrial Management big-data track (5 places each) also sit Intro to CS and Data Structures. IM decides which track takes over any unfilled places.' } },
      { kind: 'table', id: 'dates', h: { zh: '時程（116 學年度）', en: 'Dates (2027 entry)' },
        head: [{ zh: '階段', en: 'Step' }, { zh: '日期', en: 'Date' }],
        rows: [
          [{ zh: '網路報名', en: 'Online application' }, { zh: '115 年 11 月 17 日 9:00 – 11 月 26 日 15:30', en: '17 Nov 2026, 09:00 – 26 Nov, 15:30' }],
          [{ zh: '考區公告', en: 'Exam venues' }, { zh: '115 年 12 月 16 日；試場分配表 116 年 1 月 27 日', en: '16 Dec 2026; room lists on 27 Jan 2027' }],
          [{ zh: '筆試（資管系）', en: 'Written exam (IM)' }, { zh: '116 年 1 月 29 日', en: '29 Jan 2027' }],
          [{ zh: '放榜', en: 'Results' }, { zh: '116 年 2 月 18 日 16:00（同時可查各科成績）', en: '18 Feb 2027, 16:00 (scores per paper too)' }],
          [{ zh: '正取生報到', en: 'Enrolment' }, { zh: '116 年 3 月 25 日 9:00–16:00，管理二館 213 資管系辦公室', en: '25 Mar 2027, 09:00–16:00, IM office, Room 213, Management Building II' }],
        ] },
      { kind: 'text', id: 'waitlist', h: { zh: '備取怎麼遞補', en: 'How the waiting list works' },
        p: [
          { zh: '正取生報到後如果有缺額，資管系會依序通知備取生：主要公告在系網最新消息，另外寄電子郵件。系上提醒，電子郵件填錯而聯絡不到要自己負責，超過遞補期限也不能以沒收到通知要求補救，所以放榜後要常看系網。', en: 'If places open after enrolment, the department contacts the waiting list in order: mainly through news on its website, plus email. It warns that a wrong email address is the candidate’s responsibility and late responses are not accepted, so keep checking the site after results.' },
          { zh: '推甄的缺額也會在系網公告備取報到時間；推甄和考試的名額怎麼互相流用，以簡章和系上公告為準。', en: 'The application round posts its waiting-list dates on the site too; how places move between rounds follows the brochure and department notices.' },
        ] },
      { kind: 'text', id: 'advisor', h: { zh: '考試入學、備取，什麼時候找指導教授', en: 'Admitted by exam or waiting: when to find an advisor' },
        p: [
          { zh: '系上規定論文指導同意書要在碩一下學期開學第二週結束前交，每位老師每屆以 3 點為原則（最多 4 點）。考試入學的同學 3 月才報到，比推甄晚，所以放榜後就可以開始寄信。', en: 'The advisor agreement is due by the end of week 2 of your second semester, and each professor takes 3 points per cohort as a rule (up to 4). Exam admits enrol in March, later than the application round, so start writing once results are out.' },
          { zh: 'IFA Lab 推甄和考試都一樣：筆試前、放榜後、還在備取都可以寄信給邱信瑜老師聊題目。', en: 'For IFA Lab it is the same for every route: before the exam, after results or while on the waiting list, you can write to Prof. Hsin-Yu Chiu about topics.' },
        ] },
    ],
    faq: [
      { q: { zh: '中央資管碩士考試考哪些科目？', en: 'Which papers does the NCU IM master’s exam have?' },
        a: { zh: '116 學年度甲組考計算機概論、資料結構；乙組考計算機概論、管理資訊系統。兩科各占 1.0。', en: 'For 2027 entry: Track A sits Intro to Computer Science and Data Structures; Track B sits Intro to Computer Science and Management Information Systems, equally weighted.' } },
      { q: { zh: '中央資管碩士考試甲組和乙組差在哪？', en: 'What is the difference between Track A and Track B?' },
        a: { zh: '考科不同：甲組考資料結構，乙組考管理資訊系統，計算機概論兩組都考。116 學年度名額甲組 12、乙組 11。', en: 'The second paper: Data Structures for Track A, Management Information Systems for Track B; both sit Intro to CS. 12 and 11 places for 2027 entry.' } },
      { q: { zh: '中央資管碩士考試有面試嗎？', en: 'Is there an interview?' },
        a: { zh: '沒有。116 學年度考試入學無複試，只看筆試成績。', en: 'No. For 2027 entry there is no second stage; only the written exam counts.' } },
      { q: { zh: '中央資管碩士考試什麼時候放榜？', en: 'When are results out?' },
        a: { zh: '116 學年度 116 年 2 月 18 日下午 4 點放榜，3 月 25 日正取生報到，之後有缺額會依序通知備取生。', en: '18 Feb 2027 at 16:00; enrolment on 25 Mar, then the waiting list in order.' } },
      { q: { zh: '備取可以先找指導教授嗎？', en: 'Can I contact professors while on the waiting list?' },
        a: { zh: '可以寄信問，各老師習慣不同。IFA Lab 不論正取、備取都可以寄信給邱信瑜老師。', en: 'You can ask; each professor differs. For IFA Lab, admitted or waiting, you can write to Prof. Hsin-Yu Chiu.' } },
    ],
    sources: [
      { t: { zh: '國立中央大學 116 學年度碩士班考試入學招生簡章（PDF，資管系在簡章第 29 頁）', en: 'NCU 2027-entry master’s admission-by-exam brochure (PDF, Chinese; IM on p. 29)' }, url: NCU_EXAM_116 },
      { t: { zh: '資管系研究生決定指導教授時間辦法（PDF）', en: 'NCU IM rule on when to choose an advisor (PDF, Chinese)' }, url: IM_ADVISOR_DEADLINE },
      { t: { zh: '資管系網：招生資訊', en: 'NCU IM admissions news (Chinese)' }, url: IM_ENROLLMENT },
    ],
    verified: '2026-12-13',
    published: '2026-12-13',
  },
  'two-years': {
    title: { zh: '中央資管碩士兩年畢業：學分、門檻與時間表', en: 'Finishing the NCU IM master’s in two years' },
    description: {
      zh: '中央資管碩士班可以兩年畢業嗎？管理組 33、資訊系統組 30 學分，先修課、進修英文 70 分、論文指導同意書和口試規定一次看完；IFA Lab 已畢業的 5 位學長姐都在入學兩年後畢業，附各自的碩論與去向。',
      en: 'Can you finish the NCU Information Management master’s in two years? Credits, English, advisor and defense rules in one page; all five IFA Lab graduates did.',
    },
    h1: { zh: '中央資管碩士，兩年怎麼畢業', en: 'The NCU IM master’s in two years' },
    lede: {
      zh: '可以兩年畢業（修業年限是一到四年）。系上的門檻是：修滿畢業學分（管理組 33、資訊系統組 30，先修課不算）、碩一下學期開學第二週結束前交論文指導同意書、碩士班進修英文一學年 70 分以上，再帶著論文初稿、論文比對報告和學術倫理課程證明申請口試。IFA Lab 已畢業的 5 位學長姐，都是入學兩年後畢業。',
      en: 'Yes (the program allows one to four years). The department asks for: the credits to graduate (33 on the management track, 30 on the information systems track; prerequisites do not count), the advisor agreement by the end of week 2 of your second semester, one year of graduate English passed at 70 or above, and then a defense application with the thesis draft, a similarity report and the research-ethics course record. All five IFA Lab graduates so far finished two years after they started.',
    },
    blocks: [
      { kind: 'table', id: 'rules', h: { zh: '畢業門檻一覽', en: 'What the department requires' },
        head: [{ zh: '項目', en: 'Item' }, { zh: '規定', en: 'Rule' }, { zh: '什麼時候', en: 'When' }],
        rows: [
          [{ zh: '畢業學分', en: 'Credits' }, { zh: '管理組 33 學分、資訊系統組 30 學分；先修課不列入', en: '33 (management track) or 30 (information systems track); prerequisites do not count' }, { zh: '碩一到碩二', en: 'Years 1–2' }],
          [{ zh: '必修', en: 'Required courses' }, { zh: '共同必修 12 學分：管理資訊系統、研究方法、軟體工程、書報研討、管理溝通（英語授課）；管理組另有組必修 12 學分，資訊系統組 6 學分', en: '12 common credits: management information systems, research methods, software engineering, seminar, management communication (in English); plus 12 track credits (management) or 6 (information systems)' }, { zh: '碩一到碩二', en: 'Years 1–2' }],
          [{ zh: '先修課', en: 'Prerequisites' }, { zh: '資料庫管理、系統分析與設計；管理組另修經濟、會計、統計三選二，資訊系統組另修程式設計 6 學分、資料結構 3 學分', en: 'Database management, systems analysis & design; plus two of economics, accounting and statistics (management track) or 6 credits of programming and 3 of data structures (information systems track)' }, { zh: '入學前或碩一', en: 'Before you start or in year 1' }],
          [{ zh: '學分抵免', en: 'Credit transfer' }, { zh: '只能在第一或第二學期辦', en: 'First or second semester only' }, { zh: '碩一', en: 'Year 1' }],
          [{ zh: '論文指導同意書', en: 'Advisor agreement' }, { zh: '開學第二週結束前交', en: 'Due by the end of week 2' }, { zh: '碩一下學期', en: 'Year 1, spring' }],
          [{ zh: '碩士班進修英文', en: 'Graduate English' }, { zh: '修一學年，70 分以上才能申請口試；英檢達標可申請免修', en: 'One year, 70 or above to apply for the defense; waivable with a qualifying test score' }, { zh: '口試前', en: 'Before the defense' }],
          [{ zh: '企業實習', en: 'Internship credit' }, { zh: 'MT 課號的企業實習課最多抵 3 學分選修，修之前要有指導教授同意書', en: 'MT-coded internship courses count for up to 3 elective credits, with the advisor’s written consent first' }, { zh: '任何學期或暑假', en: 'Any term or summer' }],
          [{ zh: '學位口試', en: 'Defense' }, { zh: '交指導教授推薦函、論文比對報告、學術倫理課程證明、論文提要和初稿；口試委員 3–5 位，三分之一以上來自校外', en: 'Advisor’s recommendation, similarity report, research-ethics course record, abstract and draft; a committee of 3–5, at least a third from outside NCU' }, { zh: '碩二下學期，校曆期限內', en: 'Year 2, spring, by the calendar deadline' }],
          [{ zh: '論文相似度', en: 'Similarity limit' }, { zh: '任一單一來源 ≤ 5%；排除目錄和參考文獻後整體 ≤ 25%', en: 'No single source above 5%; 25% or less overall, excluding the table of contents and references' }, { zh: '申請口試時', en: 'At the defense application' }],
          [{ zh: '修業年限', en: 'Time limit' }, { zh: '一到四年', en: 'One to four years' }, { zh: '—', en: '—' }],
        ],
        note: { zh: '規定以系上公告的最新版本為準，來源列在本頁最下方。', en: 'The department’s latest documents have the final word; sources are at the bottom of this page.' } },
      { kind: 'road', id: 'timeline', h: { zh: '兩年時間表', en: 'The two years, stop by stop' } },
      { kind: 'grads', id: 'graduates', h: { zh: '學長姐實際花了多久', en: 'How long it actually took' },
        p: [{ zh: 'IFA Lab 2023 年 8 月成立，到現在畢業 5 位碩士，都是入學兩年後畢業：', en: 'IFA Lab started in August 2023. Five master’s students have graduated so far, each two years after starting:' }] },
      { kind: 'list', id: 'pace', h: { zh: '在實驗室裡怎麼兩年做完', en: 'How the lab keeps it to two years' },
        items: [
          { t: { zh: '每週 meeting 一次', en: 'One meeting a week' }, d: { zh: '碩一先聽學長姐報告，碩二輪到自己報告進度，問題每週就會被看到。', en: 'In year 1 you listen to the seniors; in year 2 you report your own progress, so problems surface every week.' } },
          { t: { zh: '碩一下學期就定題目', en: 'A topic by spring of year 1' }, d: { zh: '先用一個小資料集做做看，再決定要不要擴大；學長姐的題目從推薦系統、圖神經網路到生成式 AI 都有。', en: 'Start on a small dataset before scaling up; past topics run from recommender systems and graph networks to generative AI.' } },
          { t: { zh: '沒有硬性的發表門檻', en: 'No fixed publication bar' }, d: { zh: '畢業標準跟老師討論著走；成果好的可以整理成工作論文。', en: 'You agree the bar with Prof. Chiu; results that work out can become a working paper.' } },
          { t: { zh: '暑假可以實習', en: 'Summers are open for internships' }, d: { zh: '謝子尉碩一升碩二的暑假在台積電實習，隔年照樣兩年畢業。', en: 'Zi-Wei Xie interned at TSMC in the summer between his two years and still graduated on time.' } },
        ] },
    ],
    faq: [
      { q: { zh: '中央資管碩士班可以兩年畢業嗎？', en: 'Can you finish the NCU IM master’s in two years?' },
        a: { zh: '可以。修滿畢業學分（管理組 33、資訊系統組 30）、通過碩士班進修英文（70 分以上）、按時交論文指導同意書並通過口試，就能在兩年內畢業。IFA Lab 已畢業的 5 位碩士都是兩年畢業。', en: 'Yes: finish the credits (33 or 30 depending on the track), pass graduate English at 70 or above, hand in the advisor agreement on time and pass the defense. All five IFA Lab graduates finished in two years.' } },
      { q: { zh: '中央資管碩士最快幾年、最久幾年？', en: 'What is the shortest and longest time allowed?' },
        a: { zh: '修業年限是一到四年；因懷孕、分娩、撫育三歲以下子女或修雙主修，可再延長一年。', en: 'One to four years; one more year for pregnancy, childbirth, caring for a child under three, or a double major.' } },
      { q: { zh: '中央資管碩士畢業要幾學分？', en: 'How many credits does the NCU IM master’s need?' },
        a: { zh: '管理組 33 學分、資訊系統組 30 學分。先修課（資料庫管理、系統分析與設計，以及各組的先修）不列入畢業學分。', en: '33 on the management track and 30 on the information systems track. Prerequisites (database management, systems analysis & design and the track’s own) do not count toward them.' } },
      { q: { zh: '中央資管碩士班的英文畢業門檻是什麼？', en: 'What is the English requirement for graduating?' },
        a: { zh: '要修一學年的碩士班進修英文，成績 70 分以上才能申請口試。', en: 'One year of the graduate English course, passed at 70 or above, before you can apply for the defense.' } },
      { q: { zh: '跨考生要補哪些先修課？', en: 'Which prerequisites do students from other majors need?' },
        a: { zh: '所有人都要有資料庫管理、系統分析與設計；管理組另要經濟、會計、統計三選二，資訊系統組另要程式設計 6 學分和資料結構 3 學分。沒修過的要排進課表，而且不算畢業學分。', en: 'Everyone needs database management and systems analysis & design; the management track adds two of economics, accounting and statistics, the information systems track 6 credits of programming and 3 of data structures. Missing ones go into your timetable and do not count toward the degree.' } },
      { q: { zh: '去實習會延畢嗎？', en: 'Will an internship delay graduation?' },
        a: { zh: '不一定。系上的 MT 企業實習課最多可抵 3 學分選修（修之前要有指導教授同意書）。IFA Lab 可以實習，學長姐去過台積電、工研院；謝子尉碩一升碩二的暑假在台積電實習，仍然兩年畢業。', en: 'Not necessarily. MT-coded internship courses count for up to 3 elective credits (with the advisor’s consent first). Internships are fine in IFA Lab and members have interned at TSMC and ITRI; Zi-Wei Xie interned at TSMC between his two years and still graduated in two.' } },
      { q: { zh: '一定要發表論文才能畢業嗎？', en: 'Do I have to publish a paper to graduate?' },
        a: { zh: '不用。系上的修業辦法沒有要求期刊或研討會發表，只要寫碩士論文、通過口試；IFA Lab 也沒有硬性規定，成果好的可以整理成工作論文。', en: 'No. The department’s regulations ask for a thesis and a defense, not a journal or conference paper; IFA Lab has no fixed rule either, and good results can become a working paper.' } },
    ],
    sources: [
      { t: { zh: '國立中央大學資訊管理學系碩士班研究生修業辦法（114 學年度起適用，114.06.18 教務會議核備，PDF）', en: 'NCU IM master’s regulations (from AY 2025, PDF, Chinese)' }, url: IM_REGS },
      { t: { zh: '資管系精進學位論文品質實施要點（113.10.01 院務會議通過，PDF）', en: 'NCU IM rules on thesis quality: similarity limits and advising quota (PDF, Chinese)' }, url: IM_THESIS_QUALITY },
      { t: { zh: '資管系碩士班必修及選修科目表（115 學年度入學適用，v1150609，PDF）', en: 'NCU IM master’s course table for 2026 entrants (v1150609, PDF, Chinese)' }, url: IM_COURSE_TABLE_115 },
    ],
    verified: '2026-12-13',
    published: '2026-12-13',
  },
  'choosing-a-lab': {
    title: { zh: '中央資管實驗室怎麼選：找指導教授前要問的 8 件事', en: 'Choosing a lab at NCU IM: 8 questions to ask' },
    description: {
      zh: '中央資管碩士班怎麼選實驗室、什麼時候找指導教授？從老師近年論文、學長姐碩論、meeting 節奏、畢業時程和出路比較，附去哪裡查資料、寄信要寫什麼，以及 IFA Lab 自己對這 8 個問題的回答。',
      en: 'Choosing a lab and advisor in the NCU Information Management master’s: where to look, 8 questions to ask, the advising quota, and IFA Lab’s own answers.',
    },
    h1: { zh: '中央資管實驗室怎麼選', en: 'Choosing a lab at NCU IM' },
    lede: {
      zh: '先看題目，再問節奏，最後看出路。系上老師的名單和專長在資管系網的師資介紹；老師近年的論文查 Google Scholar，學長姐的碩論查中央大學博碩士論文系統。看完再寄信約時間，也問在學的學長姐 meeting 怎麼開、大家幾年畢業。論文指導同意書要在碩一下學期開學第二週結束前交，所以碩一上學期就該開始聊。',
      en: 'Look at topics first, then pace, then outcomes. The department’s faculty page lists every professor and their fields; check recent papers on Google Scholar and past students’ theses in the NCU thesis system. Then email to meet, and ask current students how meetings run and how long people take to graduate. The advisor agreement is due by the end of week 2 of your second semester, so start talking in your first.',
    },
    blocks: [
      { kind: 'list', id: 'where', h: { zh: '去哪裡查', en: 'Where to look' },
        items: [
          { t: { zh: '資管系網：師資介紹', en: 'Department faculty page' }, d: { zh: '每位老師的研究專長和聯絡方式，名單以這裡為準。', en: 'Every professor’s fields and contact details; the authoritative list.' }, url: IM_FACULTY },
          { t: { zh: '中央大學博碩士論文系統', en: 'NCU thesis system' }, d: { zh: '用指導教授姓名查學長姐的碩論題目，看你有沒有興趣。', en: 'Search by advisor to see what their students wrote.' }, url: NCU_ETD },
          { t: { zh: '中央大學機構典藏', en: 'NCU institutional repository' }, d: { zh: '已公開的論文全文和摘要。', en: 'Theses and papers with public full text or abstracts.' }, url: NCU_IR },
          { t: { zh: 'Google Scholar 與實驗室網站', en: 'Google Scholar and lab websites' }, d: { zh: '老師近三年發表什麼，比簡介上的專長更能看出現在在做的題目。', en: 'What a professor published in the last three years says more than a list of fields.' } },
        ] },
      { kind: 'list', id: 'questions', ordered: true, h: { zh: '找指導教授前要問的 8 件事', en: 'Eight questions to ask before you choose' },
        p: [{ zh: '每間實驗室的答案都不同，沒有標準答案，重點是合不合你。', en: 'Every lab answers differently; what matters is whether the answers fit you.' }],
        items: [
          { t: { zh: '老師近三年的題目，你有興趣嗎？', en: 'Do the professor’s recent topics interest you?' } },
          { t: { zh: '碩論題目可以自己帶，還是跟老師的計畫走？', en: 'Can you bring your own thesis topic, or do you work on the professor’s projects?' } },
          { t: { zh: 'meeting 多久一次、怎麼進行？', en: 'How often are meetings, and how do they run?' } },
          { t: { zh: '已畢業的學長姐，幾年畢業？', en: 'How long did past students take to graduate?' } },
          { t: { zh: '畢業前有沒有要求發表論文？', en: 'Is a publication required before graduating?' } },
          { t: { zh: '可以去實習嗎？什麼時候？', en: 'Are internships allowed, and when?' } },
          { t: { zh: '有沒有助學金（助教、研究計畫）？', en: 'Is there funding (teaching or project assistantships)?' } },
          { t: { zh: '學長姐畢業後去哪裡？', en: 'Where did graduates go?' } },
        ] },
      { kind: 'text', id: 'quota', h: { zh: '每位老師能收幾位', en: 'How many students a professor can take' },
        p: [
          { zh: '系上規定碩士班每位老師每屆以指導 3 點為原則（1 位學生 1 點，共同指導 0.5 點），經每學年第一學期第一次系務會議通過，才能收第 4 位，最多 4 點。所以熱門的老師可能很早就額滿，越早聯絡越好。', en: 'Department rules give each professor 3 points per master’s cohort (one student is 1 point, a co-supervised student 0.5); a 4th needs approval at the first department meeting of the year, up to 4 points. Popular advisors can fill up early, so write early.' },
          { zh: '論文指導同意書要在碩一下學期開學第二週結束前交到系辦（表單要附成績單、給指導教授審閱）。', en: 'The advisor agreement goes to the department office by the end of week 2 of your second semester, with your transcript attached for the advisor to review.' },
        ] },
      { kind: 'table', id: 'ifa', h: { zh: 'IFA Lab 的回答', en: 'IFA Lab’s answers' },
        head: [{ zh: '問題', en: 'Question' }, { zh: 'IFA Lab', en: 'IFA Lab' }],
        rows: [
          [{ zh: '題目', en: 'Topics' }, { zh: '實證財務、行為財務、資產定價、AI 與機器學習、財務預測、應用與視覺化；不懂金融也可以來', en: 'Empirical and behavioral finance, asset pricing, AI and machine learning, forecasting, applications and visualization; no finance background needed' }],
          [{ zh: '自己帶題目', en: 'Own topic' }, { zh: '可以，資訊管理領域的方向都能跟老師討論', en: 'Yes, any information-management direction is open to discuss' }],
          [{ zh: 'meeting', en: 'Meetings' }, { zh: '每週一次，報告進度、一起討論', en: 'Once a week, progress and discussion' }],
          [{ zh: '畢業時間', en: 'Time to graduate' }, { zh: '已畢業的 5 位都是兩年', en: 'All five graduates took two years' }],
          [{ zh: '發表要求', en: 'Publication' }, { zh: '沒有硬性規定，跟老師討論', en: 'No fixed rule; agreed with Prof. Chiu' }],
          [{ zh: '實習', en: 'Internships' }, { zh: '可以，學長姐去過台積電、工研院', en: 'Yes; members interned at TSMC and ITRI' }],
          [{ zh: '助學金', en: 'Funding' }, { zh: '有：助教或國科會計畫；研究設備和出國發表也有支援', en: 'Yes: TA or NSTC project work; equipment and conference travel supported' }],
          [{ zh: '畢業去向', en: 'Graduates' }, { zh: '台積電、中華電信研究院（研替）、世界先進（研替）', en: 'TSMC, Chunghwa Telecom Labs, Vanguard International Semiconductor' }],
        ] },
      { kind: 'text', id: 'email', h: { zh: '寄信給老師要寫什麼', en: 'What to put in the email' },
        p: [
          { zh: '三五句話就好：你是誰、修過哪些相關的課、對哪個題目好奇，再問能不能約時間聊。附上成績單或做過的專案連結會更清楚。', en: 'A few lines: who you are, the relevant courses you took, the topic you are curious about, and whether you can meet. A transcript or a link to a project helps.' },
          { zh: `想找邱信瑜老師的話，寄到 ${IFA_EMAIL}；加入我們頁面的「寄信」按鈕會幫你帶入信件範本。`, en: `To write to Prof. Hsin-Yu Chiu, use ${IFA_EMAIL}; the email button on the Join page fills in a template for you.` },
        ] },
    ],
    faq: [
      { q: { zh: '中央資管碩士班什麼時候要找指導教授？', en: 'When do NCU IM master’s students choose an advisor?' },
        a: { zh: '系上規定論文指導同意書要在碩一下學期開學第二週結束前交，所以碩一上學期就該開始和老師聊；每位老師每屆名額以 3 位為原則，越早聯絡越好。也可以入學前、甚至推甄或考試前就先寄信。', en: 'The advisor agreement is due by the end of week 2 of the second semester, so start talking in the first. Writing before you start, or even before applying, is fine too.' } },
      { q: { zh: '推甄備取或考試入學，什麼時候可以聯絡老師？', en: 'On the waiting list or admitted by exam: when can I contact a professor?' },
        a: { zh: '各實驗室習慣不同，直接寄信問最快。IFA Lab 兩種入學方式都一樣：面試前、放榜後都可以寄信給邱信瑜老師。', en: 'Each lab differs; asking by email is quickest. For IFA Lab it is the same either way: write to Prof. Chiu before the interview or after results.' } },
      { q: { zh: '中央資管一位老師可以收幾個碩士生？', en: 'How many master’s students can one NCU IM professor take?' },
        a: { zh: '每屆以 3 點為原則（1 位學生 1 點、共同指導 0.5 點），系務會議通過可收到 4 點。', en: '3 points per cohort as a rule (1 per student, 0.5 if co-supervised), up to 4 with department approval.' } },
      { q: { zh: '中央資管有哪些實驗室？', en: 'Which labs does NCU IM have?' },
        a: { zh: '以資管系網的師資介紹為準，那裡列出每位老師和研究專長；有些實驗室另外有自己的網站，例如做金融科技與 AI 的 IFA Lab（邱信瑜老師）。', en: 'The department faculty page is the authoritative list of professors and their fields; some labs also have their own sites, such as IFA Lab (Prof. Hsin-Yu Chiu) for fintech and AI.' } },
      { q: { zh: '中央資管做金融科技的是哪個實驗室？', en: 'Which NCU IM lab works on fintech?' },
        a: { zh: 'IFA Lab（智能金融分析實驗室）由邱信瑜副教授主持，研究實證財務、行為財務、資產定價、AI 與機器學習、財務預測，以及應用與視覺化。', en: 'IFA Lab (Intelligent Finance Analytics Lab), led by Associate Professor Hsin-Yu Chiu, works on empirical and behavioral finance, asset pricing, AI and machine learning, forecasting, and applications and visualization.' } },
      { q: { zh: '寄信給教授要寫什麼？', en: 'What should the email to a professor say?' },
        a: { zh: '三五句話介紹自己、修過的相關課程和好奇的題目，再約時間聊；附成績單或專案連結更好。', en: 'A few lines on who you are, relevant courses and the topic you are curious about, then ask to meet; a transcript or project link helps.' } },
    ],
    sources: [
      { t: { zh: '資管系網：師資介紹', en: 'NCU IM faculty page (Chinese)' }, url: IM_FACULTY },
      { t: { zh: '資管系研究生決定指導教授時間辦法（112.1.10 系務會議通過，PDF）', en: 'NCU IM rule on when to choose an advisor (PDF, Chinese)' }, url: IM_ADVISOR_DEADLINE },
      { t: { zh: '資管系精進學位論文品質實施要點（指導點數，PDF）', en: 'NCU IM thesis-quality rules, incl. advising quota (PDF, Chinese)' }, url: IM_THESIS_QUALITY },
      { t: { zh: '資管系碩士班必修及選修科目表（115 學年度入學適用，PDF）', en: 'NCU IM master’s course table for 2026 entrants (PDF, Chinese)' }, url: IM_COURSE_TABLE_115 },
    ],
    verified: '2026-12-13',
    published: '2026-12-13',
  },
};
