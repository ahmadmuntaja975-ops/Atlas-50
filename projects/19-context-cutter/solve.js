function solve(lines,raw){
  let [size,overlap]=nums(lines.shift()),tokens=lines.join(' ').trim().split(/\s+/)
  check(lines.length&&Number.isInteger(size)&&Number.isInteger(overlap)&&size>overlap&&overlap>=0&&size<=500)
  let chunks=[]
  for(let i=0;i<tokens.length;i+=size-overlap){
    let part=tokens.slice(i,i+size)
    chunks.push({start:i,length:part.length,text:part.join(' ')})
    check(chunks.length<=500,'Reduce overlap or shorten the text.')
    if(i+size>=tokens.length)break
  }
  return result({extraWords:sum(chunks.map(c=>c.length))-tokens.length,chunks},chunks.map(c=>c.length),'bar')
}
