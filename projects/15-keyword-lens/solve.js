function solve(lines,raw){
  let docs=lines.map(words),df=count(docs.flatMap(unique))
  let output=docs.map(d=>[...count(d)].map(([term,n])=>({
    term,score:n/d.length*(1+Math.log((1+docs.length)/(1+df.get(term))))
  })).sort((a,b)=>b.score-a.score).slice(0,5))
  return result(output,output.map(d=>d[0]?.score||0),'bar')
}
