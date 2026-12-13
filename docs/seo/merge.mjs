import { readFileSync, writeFileSync } from 'node:fs'
const norm = s => s.toLowerCase().replace(/\s+/g,'').replace(/中央大學資訊管理學系|中央大學資訊管理|中央大學資管系|中央大學資管|中大資管|中央資管系/g,'中央資管')
const sug = readFileSync('suggest.tsv','utf8').trim().split('\n').map(l=>l.split('\t')[0])
  .filter(k=>/資管|資訊管理|information management|ncu im$|ncu im |imba/i.test(k) && !/immobilien|implant|images|imap|import|betriebs/i.test(k))
const sugN = new Set(sug.map(norm))
const rows=[]; const seen=new Set()
for (const f of ['outA.md','outB.md','outC.md']) for (const l of readFileSync(f,'utf8').split('\n')) {
  const c=l.split('\t'); if(c.length<8||c[0]==='keyword') continue
  const k=c[0].trim(); if(seen.has(norm(k))) continue; seen.add(norm(k))
  const demand = sugN.has(norm(k)) ? 'autocomplete' : ([...sugN].some(s=>norm(k).startsWith(s)&&s.length>5) ? 'stem-in-autocomplete' : 'gemini-only')
  rows.push({k,intent:c[1],cluster:c[2],top:c[3],feat:c[4],gap:c[5],fit:c[6].trim()[0],diff:c[7].trim(),demand,src:f[3]})
}
for (const k of sug) if(!seen.has(norm(k))){ seen.add(norm(k)); rows.push({k,intent:'',cluster:'(autocomplete only)',top:'',feat:'',gap:'',fit:'?',diff:'',demand:'autocomplete',src:'S'}) }
const H='keyword\tdemand\tlab_fit\tdifficulty\tintent\tcluster\ttop3\tserp\tgap\tsource'
writeFileSync('keyword-map.tsv','\ufeff'+[H,...rows.map(r=>[r.k,r.demand,r.fit,r.diff,r.intent,r.cluster,r.top,r.feat,r.gap,r.src].join('\t'))].join('\n'))
const cnt=(f)=>rows.reduce((m,r)=>(m[f(r)]=(m[f(r)]||0)+1,m),{})
console.log('total',rows.length,'fit',cnt(r=>r.fit),'demand',cnt(r=>r.demand))
console.log('--- autocomplete-only (need fit labeling):'); console.log(rows.filter(r=>r.src==='S').map(r=>r.k).join(' | '))
console.log('--- Y/P with real demand:'); console.log(rows.filter(r=>r.demand!=='gemini-only'&&(r.fit==='Y'||r.fit==='P')).map(r=>`${r.fit} ${r.diff} ${r.k}`).join('\n'))
