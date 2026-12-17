function solve(lines,raw){
  let [blocks,requests]=lines.map(nums)
  check(blocks.length<=500&&requests.length<=500&&blocks.concat(requests).every(x=>x>0))
  let plans=['First','Best','Worst'].map(policy=>{
    let free=[...blocks]
    let placement=requests.map(n=>{
      let fits=range(free.length).filter(i=>free[i]>=n)
      if(!fits.length)return null
      let j=policy==='First'?fits[0]:fits.reduce((a,b)=>policy==='Best'?(free[a]<=free[b]?a:b):(free[a]>=free[b]?a:b))
      free[j]-=n
      return j
    })
    return {policy,placement,failures:placement.filter(i=>i===null).length,free,fragmentation:sum(free)?1-Math.max(...free)/sum(free):0}
  })
  return result(plans,plans.map(p=>p.fragmentation),'bar')
}
