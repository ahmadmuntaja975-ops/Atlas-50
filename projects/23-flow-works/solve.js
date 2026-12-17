function solve(lines,raw){
  let [s,t]=lines.shift().split(/\s+/),g=new Map(),paths=[],flow=0
  check(t&&s!==t)
  function add(a,b,v){
    if(!g.has(a))g.set(a,new Map())
    let m=g.get(a)
    m.set(b,(m.get(b)||0)+v)
  }
  for(let line of lines){
    let [a,b,w]=line.split(/\s+/)
    check(Number.isSafeInteger(+w)&&+w>=0)
    add(a,b,+w)
  }
  while(true){
    let prev=new Map([[s,null]]),queue=[s]
    for(let u of queue)for(let [v,w] of g.get(u)||[])if(w>0&&!prev.has(v)){
      prev.set(v,u)
      queue.push(v)
    }
    if(!prev.has(t))break
    let route=[t],amount=Infinity
    for(let v=t;v!==s;v=prev.get(v)){
      amount=Math.min(amount,g.get(prev.get(v)).get(v))
      route.unshift(prev.get(v))
    }
    for(let v=t;v!==s;v=prev.get(v)){
      add(prev.get(v),v,-amount)
      add(v,prev.get(v),amount)
    }
    flow+=amount
    paths.push({route,amount})
  }
  return result({flow,paths},paths.map(p=>p.amount),'bar')
}
