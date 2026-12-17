function solve(lines,raw){
  let [eps,min]=nums(lines.shift()),p=matrix(lines,2),ids=range(p.length)
  check(eps>0&&min>0&&Number.isInteger(min))
  let near=p.map(x=>ids.filter(i=>distance(x,p[i])<=eps)),labels=ids.map(()=>0),groups=0
  for(let i of ids){
    if(labels[i]||near[i].length<min)continue
    groups++
    let queue=new Set([i])
    for(let j of queue){
      if(labels[j])continue
      labels[j]=groups
      if(near[j].length>=min)near[j].forEach(k=>queue.add(k))
    }
  }
  return result({groups,noise:ids.filter(i=>!labels[i]),labels},p.map((r,i)=>[...r,labels[i]]),'dots')
}
