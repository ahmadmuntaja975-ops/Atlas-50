function solve(lines,raw){
  check(lines.length===2&&lines.every(x=>x.length<=500))
  let [a,b]=lines.map(x=>[...x]),m=a.length,n=b.length
  let d=range(m+1).map(i=>range(n+1).map(j=>i+j))
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]))
  let i=m,j=n,steps=[]
  while(i||j){
    if(i&&d[i][j]===1+d[i-1][j])steps.push(['delete',a[--i]])
    else if(j&&d[i][j]===1+d[i][j-1])steps.push(['insert',b[--j]])
    else steps.push([a[i-1]===b[j-1]?'keep':'replace',a[--i],b[--j]])
  }
  return result({distance:d[m][n],steps:steps.reverse()},d[m])
}
