function solve(lines,raw){
  let p=matrix(lines,2),used=new Set(),best=p.map(()=>Infinity),parent=[],edges=[]
  best[0]=0
  for(let k=0;k<p.length;k++){
    let i=range(p.length).filter(j=>!used.has(j)).reduce((a,b)=>best[a]<best[b]?a:b)
    used.add(i)
    if(k)edges.push({from:parent[i],to:i,length:best[i]})
    p.forEach((x,j)=>{
      if(used.has(j))return
      let d=distance(x,p[i])
      if(d<best[j]){best[j]=d;parent[j]=i}
    })
  }
  return result({total:sum(best),edges},edges.map(e=>e.length),'bar')
}
