// Google autocomplete expansion: seeds x modifiers, depth 2 on new results. ~1 req/s.
import { writeFileSync } from 'node:fs'
const seeds = ['中央資管','中央資管所','中央大學資管','中大資管','中央資管系','中央大學資訊管理','中央資管碩士','中央資管碩專','中央資管博士','中央資管 實驗室','中央資管 金融','中央大學 金融科技','中央 資管 推甄','中央資管 在職','ncu im','ncu information management','national central university information management','中央大學 資管 教授','中央資管 vs','資管所 推薦']
const mods = ['', ' ', ...'abcdefghijklmnopqrstuvwxyz'.split('').map(c=>' '+c), ...'推 考 教 實 老 課 畢 就 薪 排 錄 備 分 學 碩 博 甄 面 研 論 怎 哪 好 金 AI 資 交 宿 獎 申 英 簡 必 選 轉 雙 口 書 甲 乙 丙 dcard ptt 心得 評價 排名 難度 出路'.split(' ').map(c=>' '+c)]
const seen = new Map(); const asked = new Set(); let n = 0
const sleep = ms => new Promise(r=>setTimeout(r,ms))
async function sug(q){ if(asked.has(q)) return []; asked.add(q); n++
  try{ const r = await fetch(`https://suggestqueries.google.com/complete/search?client=firefox&hl=zh-TW&gl=tw&q=${encodeURIComponent(q)}`); if(!r.ok){console.error('HTTP',r.status,q); if(r.status===429){await sleep(60000)} return []}
    const j = JSON.parse(await r.text()); await sleep(900); return j[1]||[] }catch(e){console.error('ERR',q,e.message); return []} }
const full=new Set(['中央資管','中央資管所','中央大學資管','中大資管','ncu im','中央資管 實驗室'])
for (const s of seeds) for (const m of (full.has(s)?mods:['',' '])) for (const k of await sug(s+m)) if(!seen.has(k)) seen.set(k, s+m)
const lvl1=[...seen.keys()]
for (const k of lvl1) for (const k2 of await sug(k+' ')) if(!seen.has(k2)) seen.set(k2, k+' ')
writeFileSync('suggest.tsv', [...seen].map(([k,src])=>`${k}\t${src}`).join('\n'))
console.log('requests',n,'unique suggestions',seen.size)
