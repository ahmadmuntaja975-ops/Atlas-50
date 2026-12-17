function solve(lines,raw){
  let cap=+lines.shift(),items=matrix(lines,2)
  check(cap>=1&&cap<=4000&&Number.isInteger(cap)&&items.every(([w])=>Number.isInteger(w)&&w>0))
  let dp=[range(cap+1).map(()=>0)]
  for(let [w,v] of items){
    let last=dp.at(-1)
    dp.push(last.map((x,j)=>j<w?x:Math.max(x,v+last[j-w])))
  }
  let selected=[],j=cap
  for(let i=items.length;i>0;i--)if(dp[i][j]>dp[i-1][j]){
    selected.unshift(i-1)
    j-=items[i-1][0]
  }
  return result({selected,weight:cap-j,value:dp.at(-1)[cap]},dp.at(-1))
}
