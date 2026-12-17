function solve(lines,raw){
  let program=lines.map(l=>l.trim().split(/\s+/))
  let modes=[false,true].map(forwarding=>{
    let ready=new Map(),cycle=1
    let schedule=program.map(([op,dest,...src])=>{
      check(['ALU','LD'].includes(op)&&dest&&src.length)
      let issue=Math.max(cycle,...src.map(x=>ready.get(x)||0)),stalls=issue-cycle
      ready.set(dest,issue+(forwarding?(op==='LD'?2:1):3))
      cycle=issue+1
      return {op,dest,issue,stalls,writeBack:issue+4}
    })
    return {forwarding,cycles:cycle+3,stalls:sum(schedule.map(x=>x.stalls)),schedule}
  })
  return result(modes,modes.map(m=>m.cycles),'bar')
}
