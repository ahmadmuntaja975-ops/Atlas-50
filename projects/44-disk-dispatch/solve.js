function solve(lines,raw){
  let head=+lines[0],tracks=nums(lines[1]),rest=[...tracks],nearest=[],at=head
  check(head>=0&&tracks.length<=500&&tracks.every(x=>x>=0))
  while(rest.length){
    let next=rest.reduce((a,b)=>Math.abs(a-at)<=Math.abs(b-at)?a:b)
    nearest.push(next)
    rest.splice(rest.indexOf(next),1)
    at=next
  }
  let look=sorted(tracks.filter(x=>x>=head)).concat(sorted(tracks.filter(x=>x<head)).reverse())
  let plans=[tracks,nearest,look].map((order,i)=>({
    policy:['FCFS','SSTF','LOOK'][i],order,travel:sum(order.map((x,j)=>Math.abs(x-(j?order[j-1]:head))))
  }))
  return result(plans,plans.map(p=>p.travel),'bar')
}
