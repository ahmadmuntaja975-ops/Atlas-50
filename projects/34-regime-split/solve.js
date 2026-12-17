function solve(lines,raw){
  let x=nums(lines[0]),n=x.length
  check(n>=4)
  let s=[0],q=[0]
  for(let v of x){s.push(s.at(-1)+v);q.push(q.at(-1)+v*v)}
  const error=(i,j)=>q[j]-q[i]-(s[j]-s[i])**2/(j-i)
  let costs=range(n-3).map(i=>[i+2,error(0,i+2)+error(i+2,n)])
  let [split,loss]=costs.reduce((a,b)=>a[1]<b[1]?a:b)
  return result({split,loss,gain:error(0,n)-loss,before:mean(x.slice(0,split)),after:mean(x.slice(split))},costs)
}
