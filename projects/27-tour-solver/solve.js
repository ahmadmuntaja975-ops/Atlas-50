function solve(lines,raw){
  let p=matrix(lines,2),n=p.length,memo=new Map()
  check(n>=2&&n<=13)
  function visit(i,mask){
    if(!mask)return {cost:distance(p[i],p[0]),path:[0]}
    let key=mask*n+i
    if(memo.has(key))return memo.get(key)
    let best={cost:Infinity}
    for(let j=1;j<n;j++)if(mask&(1<<j)){
      let tail=visit(j,mask^(1<<j)),cost=distance(p[i],p[j])+tail.cost
      if(cost<best.cost)best={cost,path:[j,...tail.path]}
    }
    memo.set(key,best)
    return best
  }
  let {cost,path}=visit(0,(1<<n)-2)
  path.unshift(0)
  return result({cost,path,states:memo.size},path.map(i=>p[i]))
}
