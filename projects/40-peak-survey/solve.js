function solve(lines,raw){
  let [height,gap]=nums(lines[0]),x=nums(lines[1])
  check(gap>=1)
  let candidates=range(x.length).filter(i=>x[i]>=height&&x[i]>x[i-1]&&x[i]>x[i+1])
  let chosen=[]
  for(let i of candidates.sort((i,j)=>x[j]-x[i]))if(chosen.every(j=>Math.abs(i-j)>=gap))chosen.push(i)
  return result({peaks:sorted(chosen).map(i=>[i,x[i]]),suppressed:candidates.length-chosen.length},x.map((v,i)=>[i,v,+chosen.includes(i)]),'dots')
}
