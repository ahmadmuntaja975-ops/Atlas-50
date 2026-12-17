function solve(lines,raw){
  let options=new Map(lines.map(s=>{let [p,...slots]=s.split(/\s+/);return [p,slots]}))
  check(options.size===lines.length)
  let owner=new Map()
  function assign(p,seen){
    for(let slot of options.get(p)){
      if(seen.has(slot))continue
      seen.add(slot)
      if(!owner.has(slot)||assign(owner.get(slot),seen)){
        owner.set(slot,p)
        return true
      }
    }
    return false
  }
  let unmatched=[...options.keys()].filter(p=>!assign(p,new Set()))
  return result({assigned:owner.size,shifts:Object.fromEntries(owner),unmatched},[owner.size,unmatched.length],'bar')
}
