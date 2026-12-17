function solve(lines,raw){
  let x=nums(lines[0]),seed=123
  check(x.length>=2&&x.length<=500)
  function draw(){
    seed=seed*16807%2147483647
    return x[Math.floor(seed/2147483647*x.length)]
  }
  let samples=sorted(range(2000).map(()=>mean(x.map(draw))))
  let low=samples[0],span=samples.at(-1)-low||1,hist=Array(20).fill(0)
  for(let v of samples)hist[Math.min(19,Math.floor((v-low)*20/span))]++
  return result({estimate:mean(x),interval95:[samples[50],samples[1949]],binStart:low,binWidth:span/20,hist},hist,'bar')
}
