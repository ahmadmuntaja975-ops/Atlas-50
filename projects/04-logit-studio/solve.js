function solve(lines,raw){
  let q=+lines.shift(),p=matrix(lines,2),loss=[],w=0,b=0
  check(p.every(r=>[0,1].includes(r[1])))
  let m=mean(p.map(r=>r[0])),s=Math.sqrt(mean(p.map(([x])=>(x-m)**2)))||1
  const predict=x=>1/(1+Math.exp(-w*(x-m)/s-b))
  for(let i=0;i<400;i++){
    let e=p.map(([x,y])=>predict(x)-y)
    w-=.2*mean(e.map((v,j)=>v*(p[j][0]-m)/s))
    b-=.2*mean(e)
    loss.push(-mean(p.map(([x,y])=>Math.log(Math.max(1e-15,y?predict(x):1-predict(x))))))
  }
  return result({probability:predict(q),label:+(predict(q)>=.5),loss:loss.at(-1),standardizedWeight:w,bias:b},loss)
}
