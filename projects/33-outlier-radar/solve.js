function solve(lines,raw){
  let x=nums(lines[0])
  function median(values){
    let a=sorted(values),i=Math.floor(a.length/2)
    return a.length%2?a[i]:(a[i-1]+a[i])/2
  }
  let center=median(x),mad=median(x.map(v=>Math.abs(v-center)))
  check(mad>0,'Median deviation is zero. Try a more varied series.')
  let scores=x.map(v=>.67449*(v-center)/mad)
  return result({center,mad,flagged:range(x.length).filter(i=>Math.abs(scores[i])>3.5),scores},scores,'bar')
}
