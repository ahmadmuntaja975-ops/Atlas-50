function solve(lines,raw){
  let p=matrix(lines,2),m=[0,1].map(i=>mean(p.map(x=>x[i])))
  let [x,y]=[0,1].map(i=>p.map(r=>r[i]-m[i]))
  let a=dot(x,x),b=dot(x,y),c=dot(y,y),angle=Math.atan2(2*b,a-c)/2
  let axis=[Math.cos(angle),Math.sin(angle)],scores=x.map((v,i)=>dot(axis,[v,y[i]]))
  return result({axis,explainedFraction:dot(scores,scores)/(a+c),scores},scores,'bar')
}
