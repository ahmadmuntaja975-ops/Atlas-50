function solve(lines,raw){
  let size=+lines[0],trace=lines[1].split(/\s+/)
  check(Number.isInteger(size)&&size>0&&trace.length<=500)
  let runs=['FIFO','LRU','Optimal'].map(policy=>{
    let cache=[],misses=0,events=[]
    trace.forEach((page,i)=>{
      let hit=cache.includes(page)
      if(!hit){
        misses++
        if(cache.length===size){
          let victim=0
          if(policy==='Optimal'){
            let next=cache.map(x=>{let j=trace.indexOf(x,i+1);return j<0?Infinity:j})
            victim=next.indexOf(Math.max(...next))
          }
          cache.splice(victim,1)
        }
        cache.push(page)
      }else if(policy==='LRU')cache.push(...cache.splice(cache.indexOf(page),1))
      events.push(hit?'hit':'miss')
    })
    return {policy,misses,hitRate:1-misses/trace.length,events}
  })
  return result(runs,runs.map(r=>r.misses),'bar')
}
