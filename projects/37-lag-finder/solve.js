function solve(lines,raw){
  let [a,b]=lines.map(nums),n=a.length,k=Math.floor(n/2)
  check(n===b.length&&n>=6&&n<=1000)
  let curve=[]
  for(let lag=-k;lag<=k;lag++){
    let x=a.slice(Math.max(0,-lag),Math.min(n,n-lag)),y=b.slice(Math.max(0,lag),Math.min(n,n+lag))
    let mx=mean(x),my=mean(y)
    x=x.map(v=>v-mx)
    y=y.map(v=>v-my)
    let norm=Math.sqrt(dot(x,x)*dot(y,y))
    if(norm)curve.push([lag,dot(x,y)/norm])
  }
  check(curve.length)
  let [delay,correlation]=curve.reduce((a,b)=>a[1]>=b[1]?a:b)
  return result({delay,correlation,curve},curve)
}
