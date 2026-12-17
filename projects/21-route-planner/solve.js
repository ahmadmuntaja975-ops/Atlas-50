function solve(lines,raw){
  let [start,end]=lines.shift().split(/\s+/),edges=lines.map(s=>s.split(/\s+/))
  check(end&&edges.every(e=>e.length===3&&+e[2]>=0))
  let costs=new Map([[start,0]]),prev=new Map(),seen=new Set()
  while(true){
    let next=[...costs].filter(([x])=>!seen.has(x)).sort((a,b)=>a[1]-b[1])[0]
    if(!next)break
    let [u,d]=next
    seen.add(u)
    for(let [a,b,w] of edges)if(a===u&&d+(+w)<(costs.get(b)??Infinity)){
      costs.set(b,d+Number(w))
      prev.set(b,u)
    }
  }
  let path=[]
  if(costs.has(end))for(let u=end;u;u=prev.get(u))path.unshift(u)
  return result({path,cost:costs.get(end)??null,visited:[...seen]},path.map(u=>costs.get(u)))
}
