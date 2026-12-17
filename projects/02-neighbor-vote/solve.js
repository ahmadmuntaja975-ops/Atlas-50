function solve(lines,raw){
  let [k,...q]=nums(lines.shift()),p=matrix(lines,3)
  check(q.length===2&&Number.isInteger(k)&&k>0&&k<=p.length)
  let nearest=p.map(([x,y,label])=>({label,d:distance(q,[x,y])})).sort((a,b)=>a.d-b.d).slice(0,k)
  let votes=[...count(nearest.map(v=>v.label))].sort((a,b)=>b[1]-a[1])
  return result({prediction:votes[0][0],votes,nearest},nearest.map(v=>v.d),'bar')
}
