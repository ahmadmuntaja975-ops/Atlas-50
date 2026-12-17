function solve(lines,raw){
  let nodes=[...count([...raw])].map(([symbol,n])=>({symbol,n})),codes=new Map()
  check(nodes.length<=256)
  while(nodes.length>1){
    nodes.sort((a,b)=>a.n-b.n)
    let [left,right]=nodes.splice(0,2)
    nodes.push({left,right,n:left.n+right.n})
  }
  function walk(node,bits){
    if(node.symbol!=null)codes.set(node.symbol,bits||'0')
    else{walk(node.left,bits+'0');walk(node.right,bits+'1')}
  }
  walk(nodes[0],'')
  let encoded=[...raw].map(c=>codes.get(c)).join('')
  let originalBits=sum([...raw].map(c=>encodeURIComponent(c).replace(/%../g,'x').length))*8
  return result({originalBits,payloadBits:encoded.length,codes:Object.fromEntries(codes),encoded},[...codes.values()].map(c=>c.length),'bar')
}
