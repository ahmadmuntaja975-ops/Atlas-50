function solve(lines,raw){
  let baskets=lines.map(s=>unique(words(s))),n=lines.length,freq=count(baskets.flat()),rules=[]
  check(freq.size<150)
  for(let [a,f] of freq){
    let pairs=count(baskets.filter(b=>b.includes(a)).flat())
    for(let [b,k] of pairs)if(a!==b)rules.push({a,b,support:k/n,confidence:k/f,lift:k*n/f/freq.get(b)})
  }
  rules.sort((a,b)=>b.lift-a.lift)
  return result(rules.slice(0,30),rules.slice(0,12).map(r=>r.lift),'bar')
}
