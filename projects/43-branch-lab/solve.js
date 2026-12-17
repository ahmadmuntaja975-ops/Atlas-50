function solve(lines,raw){
  let trace=[...raw.toUpperCase().replace(/\s/g,'')],state=1,misses=0
  check(trace.every(x=>'TN'.includes(x))&&trace.length<=2000)
  let log=trace.map(actual=>{
    let guess=state>=2?'T':'N'
    if(guess!==actual)misses++
    state=Math.min(3,Math.max(0,state+(actual==='T'?1:-1)))
    return {guess,actual,state}
  })
  return result({accuracy:1-misses/trace.length,misses,log},log.map(e=>e.state))
}
