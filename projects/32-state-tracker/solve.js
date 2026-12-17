function solve(lines,raw){
  let [q,r]=nums(lines[0]),obs=nums(lines[1]),x=obs[0],p=r
  check(q>=0&&r>0)
  let estimates=[x],variance=[p]
  for(let z of obs.slice(1)){
    p+=q
    let gain=p/(p+r)
    x+=gain*(z-x)
    p*=1-gain
    estimates.push(x)
    variance.push(p)
  }
  return result({estimates,variance},estimates)
}
