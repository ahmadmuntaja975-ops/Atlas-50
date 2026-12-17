function solve(lines,raw){
  let d=lines.map(s=>new Set(words(s))),n=d.length
  let edges=d.map((a,i)=>d.map((b,j)=>i===j?0:[...a].filter(t=>b.has(t)).length))
  let weights=edges.map(r=>{let z=sum(r);return r.map(x=>z?x/z:1/n)})
  let rank=d.map(()=>1/n)
  for(let k=0;k<35;k++)rank=d.map((_,i)=>.15/n+.85*sum(weights.map((r,j)=>r[i]*rank[j])))
  let top=range(n).sort((a,b)=>rank[b]-rank[a]).slice(0,2)
  return result({summary:sorted(top).map(i=>lines[i]),rank},rank,'bar')
}
