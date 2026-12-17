function solve(lines,raw){
  let p=matrix(lines,2)
  let scored=p.map(([x,y],i)=>{
    let dominatedBy=range(p.length).filter(j=>{
      let [a,b]=p[j]
      return a<=x&&b>=y&&(a<x||b>y)
    })
    return {i,cost:x,quality:y,dominatedBy}
  })
  return result({frontier:scored.filter(s=>!s.dominatedBy.length).map(s=>s.i),scored},p.map((x,i)=>[...x,+!!scored[i].dominatedBy.length]),'dots')
}
