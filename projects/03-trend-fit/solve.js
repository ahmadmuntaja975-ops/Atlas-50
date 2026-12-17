function solve(lines,raw){
  let q=+lines.shift(),p=matrix(lines,2)
  let x=mean(p.map(r=>r[0])),y=mean(p.map(r=>r[1]))
  let slope=sum(p.map(([a,b])=>(a-x)*(b-y)))/sum(p.map(([a])=>(a-x)**2))
  let intercept=y-slope*x,residuals=p.map(([a,b])=>b-slope*a-intercept)
  return result({slope,intercept,forecast:slope*q+intercept,rmse:Math.sqrt(mean(residuals.map(r=>r*r))),residuals},residuals,'bar')
}
