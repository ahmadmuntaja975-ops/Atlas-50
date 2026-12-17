const $ = id => document.getElementById(id)
const sum = xs => xs.reduce((a,b)=>a+b,0)
const mean = xs => sum(xs)/xs.length
const range = n => Array.from({length:n},(_,i)=>i)
const dot = (a,b) => sum(a.map((v,i)=>v*b[i]))
const distance = (a,b) => Math.hypot(...a.map((v,i)=>v-b[i]))
const words = s => s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]
const unique = xs => [...new Set(xs)]
const count = xs => xs.reduce((m,x)=>m.set(x,(m.get(x)||0)+1),new Map())
const sorted = xs => [...xs].sort((a,b)=>a-b)
const round = n => +n.toFixed(5)
function check(ok,msg='Check the input format and numerical ranges.'){
  if(!ok) throw Error(msg)
}
function nums(s){
  let xs=s.trim().split(/[ ,\t]+/).map(Number)
  check(s.trim() && xs.every(Number.isFinite),'Expected numbers separated by spaces or commas.')
  return xs
}
function matrix(lines,width){
  let rows=lines.map(nums)
  check(rows.length && rows.every(r=>r.length===(width||rows[0].length)),'Check row lengths.')
  return rows
}
function result(data,values=[],mode='line'){
  return {data,values,mode}
}
function paint(values,mode){
  const canvas=$('plot'), c=canvas.getContext('2d')
  canvas.hidden=!values.length
  c.clearRect(0,0,960,480)
  if(!values.length)return
  const colors=[getComputedStyle(document.body).getPropertyValue('--accent'),'#ff9b79','#98aafa','#fff192','#e4a7f9']
  const points=values.map((v,i)=>Array.isArray(v)?v:[i,v])
  let xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(0,...ys),y1=Math.max(0,...ys)
  const X=x=>86+840*(x-x0)/(x1-x0||1),Y=y=>420-380*(y-y0)/(y1-y0||1)
  c.font='18px monospace'
  c.fillStyle='#a5b6bf'
  for(let i=0;i<=4;i++){
    let y=y0+(y1-y0)*i/4
    c.fillText(+y.toPrecision(3),6,Y(y)+5)
    c.fillRect(70,Y(y),850,1)
    if(y1===y0)break
  }
  c.fillText(round(x0),70,457)
  c.textAlign='right'
  c.fillText(round(x1),920,457)
  c.strokeStyle=colors[0]
  c.lineWidth=3
  c.beginPath()
  for(const [x,y,k=0] of points){
    c.fillStyle=colors[k%5]
    if(mode==='bar')c.fillRect(X(x)-12,Y(0),Math.min(24,720/points.length),Y(y)-Y(0)||1)
    else if(mode==='dots'){c.beginPath();c.arc(X(x),Y(y),7,0,7);c.fill()}
    else c.lineTo(X(x),Y(y))
  }
  if(mode==='line'){
    c.stroke()
    if(points.length===1){c.beginPath();c.arc(X(x0),Y(ys[0]),5,0,7);c.fill()}
  }
}
const sample=$('source').value
let last
function run(){
  try{
    let raw=$('source').value.trim(),lines=raw.split(/\r?\n/).filter(s=>s.trim())
    check(raw && raw.length<=12000 && lines.length<=350,'Use 1–350 lines and up to 12,000 characters.')
    let {data,values,mode}=solve(lines,raw)
    last=JSON.stringify(data,(_,v)=>{
      if(typeof v!=='number')return v
      check(Number.isFinite(v),'Undefined result. Check for zero denominators or very large values.')
      return round(v)
    },2)
    paint(values,mode)
    $('out').textContent=last
    $('save').disabled=false
  }catch(e){
    $('plot').hidden=true
    $('out').textContent='Input error · '+e.message
    $('save').disabled=true
  }
}
$('go').onclick=run
$('reset').onclick=()=>{$('source').value=sample;run()}
$('save').onclick=()=>{
  let a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([last],{type:'application/json'}))
  a.download=document.title+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
run()
