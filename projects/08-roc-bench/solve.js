function solve(lines,raw){
  let p=matrix(lines,2),pos=sum(p.map(r=>r[1])),neg=p.length-pos
  check(pos&&neg&&p.every(r=>[0,1].includes(r[1])))
  let curve=[[0,0]],auc=0
  for(let t of sorted(unique(p.map(r=>r[0]))).reverse()){
    let hits=p.filter(r=>r[0]>=t),tp=sum(hits.map(r=>r[1]))
    let x=(hits.length-tp)/neg,y=tp/pos,[a,b]=curve.at(-1)
    auc+=(x-a)*(y+b)/2
    curve.push([x,y])
  }
  return result({auc,curve},curve)
}
