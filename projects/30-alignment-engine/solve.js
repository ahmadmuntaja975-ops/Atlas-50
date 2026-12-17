function solve(lines,raw){
  check(lines.length===2)
  let [a,b]=lines.map(nums),m=a.length,n=b.length
  check(m<=600&&n<=600)
  let d=range(m+1).map(()=>Array(n+1).fill(Infinity))
  d[0][0]=0
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    d[i][j]=Math.abs(a[i-1]-b[j-1])+Math.min(d[i-1][j],d[i][j-1],d[i-1][j-1])
  let path=[],i=m,j=n
  while(i&&j){
    path.push([i-1,j-1])
    let choices=[[i-1,j-1],[i-1,j],[i,j-1]]
    let next=choices.sort(([x,y],[u,v])=>d[x][y]-d[u][v])[0]
    i=next[0]
    j=next[1]
  }
  path.reverse()
  return result({cost:d[m][n],path},path)
}
