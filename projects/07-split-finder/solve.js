function solve(lines,raw){
  let p=matrix(lines,2).sort((a,b)=>a[0]-b[0])
  check(p.every(r=>[0,1].includes(r[1])))
  function node(rows){
    let f=mean(rows.map(r=>r[1]))
    return {label:+(f>=.5),gini:2*f*(1-f),size:rows.length}
  }
  let splits=[]
  for(let i=1;i<p.length;i++){
    if(p[i][0]===p[i-1][0])continue
    let left=node(p.slice(0,i)),right=node(p.slice(i))
    splits.push({threshold:(p[i][0]+p[i-1][0])/2,left,right,cost:(left.gini*i+right.gini*(p.length-i))/p.length})
  }
  check(splits.length)
  return result(splits.reduce((a,b)=>a.cost<b.cost?a:b),splits.map(s=>[s.threshold,s.cost]),'dots')
}
