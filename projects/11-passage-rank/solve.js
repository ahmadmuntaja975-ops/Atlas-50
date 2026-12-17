function solve(lines,raw){
  let q=unique(words(lines.shift())),docs=lines.map(words),avg=mean(docs.map(d=>d.length))
  check(q.length&&docs.length&&avg>0)
  let counts=docs.map(count),idf=q.map(w=>{
    let n=counts.filter(m=>m.has(w)).length
    return Math.log(1+(docs.length-n+.5)/(n+.5))
  })
  let ranks=docs.map((d,i)=>{
    let score=sum(q.map((w,j)=>{
      let f=counts[i].get(w)||0
      return idf[j]*f*2.2/(f+1.2*(.25+.75*d.length/avg))
    }))
    return {text:lines[i],score}
  }).sort((a,b)=>b.score-a.score)
  return result(ranks,ranks.map(x=>x.score),'bar')
}
