function solve(lines,raw){
  let [a,b,h]=nums(lines[0]),x=nums(lines[1])
  check(a>=0&&a<=1&&b>=0&&b<=1&&h>=1&&h<=500&&Number.isInteger(h)&&x.length>1)
  let level=x[0],trend=x[1]-x[0],errors=[]
  for(let v of x.slice(1)){
    let old=level
    errors.push(Math.abs(v-level-trend))
    level=a*v+(1-a)*(level+trend)
    trend=b*(level-old)+(1-b)*trend
  }
  let forecast=range(h).map(i=>level+trend*(i+1))
  return result({level,trend,mae:mean(errors),forecast},x.concat(forecast))
}
