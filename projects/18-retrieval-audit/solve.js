function solve(lines,raw){
  let rows=lines.map(s=>{
    let [a,b]=s.split(':')
    check(b!=null)
    let gold=unique(words(a)),rank=unique(words(b)),hits=0,ap=0,rr=0
    check(gold.length)
    rank.forEach((x,i)=>{
      if(!gold.includes(x))return
      hits++
      ap+=hits/(i+1)
      rr=rr||1/(i+1)
    })
    return {rr,recall:hits/gold.length,ap:ap/gold.length}
  })
  return result({MRR:mean(rows.map(r=>r.rr)),MAP:mean(rows.map(r=>r.ap)),rows},rows.map(r=>r.recall),'bar')
}
