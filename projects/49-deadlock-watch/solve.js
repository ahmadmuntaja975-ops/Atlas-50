function solve(lines,raw){
  let g=new Map(),index=new Map(),low=new Map(),stack=[],active=new Set(),cycles=[]
  for(let line of lines){
    let [a,b]=line.split(/\s+/)
    check(b)
    if(!g.has(a))g.set(a,[])
    g.get(a).push(b)
  }
  function visit(v){
    index.set(v,index.size)
    low.set(v,index.get(v))
    stack.push(v)
    active.add(v)
    for(let w of g.get(v)||[]){
      if(!index.has(w)){
        visit(w)
        low.set(v,Math.min(low.get(v),low.get(w)))
      }else if(active.has(w))low.set(v,Math.min(low.get(v),index.get(w)))
    }
    if(low.get(v)!==index.get(v))return
    let group=[],w
    do{
      w=stack.pop()
      active.delete(w)
      group.push(w)
    }while(w!==v)
    if(group.length>1||g.get(v)?.includes(v))cycles.push(group)
  }
  for(let v of g.keys())if(!index.has(v))visit(v)
  return result({processes:index.size,cycles},cycles.map(c=>c.length),'bar')
}
