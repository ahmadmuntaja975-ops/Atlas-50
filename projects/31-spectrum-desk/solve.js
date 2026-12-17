function solve(lines,raw){
  let rate=+lines[0],x=nums(lines[1]),n=x.length
  check(rate>0&&n>1&&n<=1024)
  let bins=range(Math.floor(n/2)+1).map(k=>{
    let angle=2*Math.PI*k/n
    let re=sum(x.map((v,i)=>v*Math.cos(angle*i)))
    let im=sum(x.map((v,i)=>-v*Math.sin(angle*i)))
    return [k*rate/n,Math.hypot(re,im)*(k===0||2*k===n?1:2)/n]
  })
  return result({peakHz:bins.reduce((a,b)=>a[1]>b[1]?a:b)[0],bins},bins,'bar')
}
