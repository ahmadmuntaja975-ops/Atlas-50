const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const index=fs.readFileSync('index.html','utf8')
const dirs=fs.readdirSync('projects')
assert.equal(dirs.length,50)
for(const dir of dirs){
  const path='projects/'+dir+'/'
  assert(index.includes(path+'index.html'))
  let html=fs.readFileSync(path+'index.html','utf8')
  let elements=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]))
  elements.source.value=html.match(/<textarea[^>]+>([^<]+)/)[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&')
  elements.plot.getContext=()=>new Proxy({},{get:()=>()=>{}})
  let context={document:{getElementById:id=>elements[id]},getComputedStyle:()=>({getPropertyValue:()=>'green'})}
  vm.runInNewContext(fs.readFileSync(path+'solve.js','utf8')+'\n'+fs.readFileSync('lab.js','utf8'),context,{timeout:3000})
  const actual=elements.out.textContent
  assert(!elements.save.disabled,dir+' '+actual)
  JSON.parse(actual)
  elements.source.value=''
  elements.go.onclick()
  assert(elements.save.disabled)
  elements.reset.onclick()
  assert.equal(elements.out.textContent,actual)
}
console.log('50 demos passed simulated UI checks')
