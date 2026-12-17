function solve(lines,raw){
  let [cap,rate]=nums(lines.shift()),balance=cap,prev=0
  check(cap>0&&rate>=0)
  let events=matrix(lines,2).map(([time,cost])=>{
    check(time>=prev&&cost>0)
    balance=Math.min(cap,balance+(time-prev)*rate)
    prev=time
    let allowed=balance>=cost
    if(allowed)balance-=cost
    return {time,cost,allowed,balance}
  })
  return result({rejected:events.filter(e=>!e.allowed).length,events},events.map(e=>[e.time,e.balance,+!e.allowed]),'dots')
}
