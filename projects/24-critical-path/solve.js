function solve(lines,raw){
  let tasks=new Map(),done=new Map()
  for(let s of lines){
    let [id,d,...deps]=s.split(/\s+/)
    check(!tasks.has(id)&&+d>=0)
    tasks.set(id,{d:+d,deps})
  }
  function visit(id,stack=[]){
    check(!stack.includes(id)&&tasks.has(id),'Cycle or missing task '+id)
    if(done.has(id))return done.get(id)
    let {d,deps}=tasks.get(id)
    let last=deps.map(x=>visit(x,[...stack,id])).sort((a,b)=>b.finish-a.finish)[0]
    let start=last?.finish||0,task={id,start,finish:start+d,path:[...(last?.path||[]),id]}
    done.set(id,task)
    return task
  }
  let plan=[...tasks.keys()].map(x=>visit(x)),end=Math.max(...plan.map(x=>x.finish))
  return result({end,critical:plan.find(x=>x.finish===end).path,plan},plan.map(x=>x.finish),'bar')
}
