function solve(lines,raw){
  let q=words(lines.shift()),groups=new Map(),vocab=new Set()
  for(let line of lines){
    let [label,...tokens]=words(line)
    check(label&&tokens.length)
    let g=groups.get(label)||{n:0,tokens:[]}
    g.n++
    g.tokens.push(...tokens)
    groups.set(label,g)
    tokens.forEach(t=>vocab.add(t))
  }
  check(groups.size>1)
  let scores=[...groups].map(([label,g])=>{
    let freq=count(g.tokens)
    return {label,log:Math.log(g.n/lines.length)+sum(q.filter(t=>vocab.has(t)).map(t=>Math.log(((freq.get(t)||0)+1)/(vocab.size+g.tokens.length))))}
  }).sort((a,b)=>b.log-a.log)
  let weights=scores.map(s=>Math.exp(s.log-scores[0].log))
  return result(scores.map((s,i)=>({intent:s.label,p:weights[i]/sum(weights)})),weights.map(x=>x/sum(weights)),'bar')
}
