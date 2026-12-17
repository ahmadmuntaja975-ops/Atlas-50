function solve(lines,raw){
  let rooms=[],plan=matrix(lines,2).map(([start,end],id)=>({start,end,id})).sort((a,b)=>a.start-b.start)
  for(let event of plan){
    check(event.start>=0&&event.end>event.start&&event.end<=1440)
    let room=rooms.findIndex(t=>t<=event.start)
    event.room=room<0?rooms.length:room
    rooms[event.room]=event.end
  }
  let times=sorted(unique(plan.flatMap(e=>[e.start,e.end])))
  return result({minimumRooms:rooms.length,plan},times.map(t=>[t,plan.filter(e=>e.start<=t&&t<e.end).length]),'dots')
}
