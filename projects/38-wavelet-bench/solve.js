function solve(lines,raw){
  let t=+lines[0],x=nums(lines[1]),a=x,detail=[],r=Math.SQRT2
  check(t>=0&&Number.isInteger(Math.log2(x.length)))
  while(a.length>1){
    let pairs=range(a.length/2)
    detail.push(pairs.map(i=>(a[2*i]-a[2*i+1])/r))
    a=pairs.map(i=>(a[2*i]+a[2*i+1])/r)
  }
  for(let level of [...detail].reverse())a=a.flatMap((v,i)=>{
    let d=Math.abs(level[i])<t?0:level[i]
    return [(v+d)/r,(v-d)/r]
  })
  return result({detail,reconstructed:a,rmse:distance(x,a)/Math.sqrt(x.length)},a)
}
