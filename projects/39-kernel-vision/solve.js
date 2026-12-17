function solve(lines,raw){
  let a=matrix(lines),h=a.length,w=a[0].length
  check(h>=3&&w>=3)
  let edges=range(h-2).map(i=>range(w-2).map(j=>{
    let gx=0,gy=0
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      let v=a[i+y][j+x]
      gx+=v*(x-1)*(y===1?2:1)
      gy+=v*(y-1)*(x===1?2:1)
    }
    return Math.hypot(gx,gy)
  }))
  return result({edges,columnEnergy:range(w-2).map(j=>sum(edges.map(r=>r[j])))},range(w-2).map(j=>sum(edges.map(r=>r[j]))),'bar')
}
