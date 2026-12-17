function solve(lines,raw){
  let q=+lines.shift(),p=matrix(lines,2).map(([start,burst],id)=>({id,start,burst,left:burst})).sort((a,b)=>a.start-b.start)
  check(q>0&&p.every(t=>t.start>=0&&t.burst>0)&&sum(p.map(t=>Math.ceil(t.burst/q)))<=5000)
  let time=0,queue=[],j=0,log=[]
  function admit(){while(j<p.length&&p[j].start<=time)queue.push(p[j++])}
  while(queue.length||j<p.length){
    if(!queue.length)time=p[j].start
    admit()
    let task=queue.shift(),dt=Math.min(task.left,q)
    log.push([task.id,time,time+dt])
    time+=dt
    task.left-=dt
    admit()
    if(task.left>0)queue.push(task)
    else task.wait=time-task.start-task.burst
  }
  return result({averageWait:mean(p.map(t=>t.wait)),p,log},p.map(t=>t.wait),'bar')
}
