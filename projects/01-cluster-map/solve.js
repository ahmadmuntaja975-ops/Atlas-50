function solve(lines,raw){
  let k=+lines.shift(),p=matrix(lines,2)
  check(Number.isInteger(k)&&k>=1&&k<=5&&k<=p.length)
  let centers=p.slice(0,k),labels
  for(let step=0;step<100;step++){
    labels=p.map(x=>{
      let d=centers.map(y=>distance(x,y))
      return d.indexOf(Math.min(...d))
    })
    let next=centers.map((c,j)=>{
      let members=p.filter((_,i)=>labels[i]===j)
      return members.length?[0,1].map(a=>mean(members.map(x=>x[a]))):c
    })
    if(next.every((x,i)=>distance(x,centers[i])<1e-8))break
    centers=next
  }
  return result({centers,labels,error:sum(p.map((x,i)=>distance(x,centers[labels[i]])**2))},p.map((x,i)=>[...x,labels[i]]),'dots')
}
