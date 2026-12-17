function solve(lines,raw){
  let ctx=words(lines.shift()),corpus=words(lines.join(' '))
  check(corpus.length)
  for(let k=Math.min(2,ctx.length);k>=0;k--){
    let candidates=corpus.filter((_,i)=>i>=k&&range(k).every(j=>corpus[i-k+j]===ctx[ctx.length-k+j]))
    if(!candidates.length)continue
    let ranked=[...count(candidates)].map(([word,n])=>({word,p:n/candidates.length})).sort((a,b)=>b.p-a.p)
    return result({contextLength:k,ranked},ranked.slice(0,15).map(r=>r.p),'bar')
  }
}
