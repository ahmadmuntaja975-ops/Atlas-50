function solve(lines,raw){
  let n=+lines.shift(),tokens=words(lines.join(' ')).map(w=>[...w]),trace=[],sizes=[]
  check(n>=1&&n<=60&&tokens.length)
  for(let step=0;step<n;step++){
    let pairs=count(tokens.flatMap(t=>t.slice(1).map((b,i)=>t[i]+' '+b)))
    let best=[...pairs].sort((a,b)=>b[1]-a[1])[0]
    if(!best||best[1]<2)break
    let [a,b]=best[0].split(' ')
    trace.push(best)
    tokens=tokens.map(t=>{
      let next=[]
      for(let i=0;i<t.length;i++){
        if(t[i]===a&&t[i+1]===b){next.push(a+b);i++}
        else next.push(t[i])
      }
      return next
    })
    sizes.push(tokens.flat().length)
  }
  return result({trace,tokens},sizes)
}
