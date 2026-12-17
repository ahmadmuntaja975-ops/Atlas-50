function solve(lines,raw){
  let sets=lines.map(line=>{
    let w=words(line)
    check(w.length>1)
    return new Set(w.slice(1).map((s,i)=>w[i]+' '+s))
  })
  let pairs=[]
  sets.forEach((a,i)=>sets.slice(i+1).forEach((b,j)=>{
    let overlap=[...a].filter(x=>b.has(x)).length
    pairs.push({rows:[i,i+j+1],score:overlap/(a.size+b.size-overlap)})
  }))
  pairs.sort((a,b)=>b.score-a.score)
  return result(pairs.slice(0,20),pairs.slice(0,20).map(p=>p.score),'bar')
}
