function solve(lines,raw){
  let n=+lines.shift(),jobs=matrix(lines,2)
  check(Number.isInteger(n)&&n>0&&n<=100&&jobs.every(([t,d],i)=>d>0&&t>=(jobs[i-1]?.[0]||0)))
  let reports=['Round robin','Earliest free'].map(policy=>{
    let free=Array(n).fill(0)
    let assignments=jobs.map(([t,d],i)=>{
      let worker=policy==='Round robin'?i%n:free.indexOf(Math.min(...free))
      let start=Math.max(t,free[worker])
      free[worker]=start+d
      return {worker,start,end:start+d,wait:start-t}
    })
    return {policy,finish:Math.max(...free),averageWait:mean(assignments.map(a=>a.wait)),assignments}
  })
  return result(reports,reports.map(r=>r.averageWait),'bar')
}
