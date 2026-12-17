function solve(lines,raw){
  let [u,...others]=matrix(lines)
  check(others.length&&u.length<=150&&[u,...others].flat().every(x=>x>=0&&x<=5))
  let weights=others.map(v=>{
    let shared=range(u.length).filter(i=>u[i]&&v[i])
    return shared.length?1/(1+mean(shared.map(i=>(v[i]-u[i])**2))):0
  })
  let items=[]
  u.forEach((x,i)=>{
    if(x)return
    let w=weights.map((v,j)=>others[j][i]?v:0)
    if(sum(w))items.push({item:i,estimate:dot(w,others.map(r=>r[i]))/sum(w)})
  })
  items.sort((a,b)=>b.estimate-a.estimate)
  return result({items,weights},items.map(r=>r.estimate),'bar')
}
