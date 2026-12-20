const N=17, M=15;
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
export function createVault(stage=0,score=0) {
  let seed=73+stage*913;
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const map=Array.from({length:M},()=>Array(N).fill(1)), stack=[[1,1]];
  map[1][1]=0;
  while(stack.length) {
    const [x,z]=stack.at(-1);
    const choices=dirs.map(([a,b])=>[x+2*a,z+2*b,a,b]).filter(([u,v])=>u>0&&u<N-1&&v>0&&v<M-1&&map[v][u]);
    if(!choices.length){stack.pop();continue;}
    const [u,v,a,b]=choices[Math.floor(rand()*choices.length)];
    map[z+b][x+a]=0;map[v][u]=0;stack.push([u,v]);
  }
  const distances=Array.from({length:M},()=>Array(N).fill(-1)), q=[[1,1]];
  distances[1][1]=0;
  for(let i=0;i<q.length;i++){const [x,z]=q[i];
    for(const [a,b] of dirs){const u=x+a,v=z+b;
      if(map[v]?.[u]===0&&distances[v][u]<0){distances[v][u]=distances[z][x]+1;q.push([u,v]);}}}
  q.sort((a,b)=>distances[a[1]][a[0]]-distances[b[1]][b[0]]);
  const exit=q.at(-1), key=q[Math.floor(q.length*.52)];
  const foes=[.25,.4,.65,.8].map((f,i)=>{const [x,z]=q[Math.floor(q.length*f)];
    return {x:x+.5,z:z+.5,hp:2+stage,cool:1+i*.4,i};});
  return {map,exit,key:{x:key[0]+.5,z:key[1]+.5,taken:false},foes,stage,score,status:"playing",
    p:{x:1.5,z:1.5,angle:map[1][2]===0?Math.PI/2:Math.PI,hp:5,inv:1,attack:0,cd:0},time:0,flash:0};
}
function blocked(g,x,z) {
  const r=.19;
  return [-r,r].some(a=>[-r,r].some(b=>g.map[Math.floor(z+b)]?.[Math.floor(x+a)]!==0));
}
function clearLine(g,x,z,tx,tz) {
  const d=Math.hypot(tx-x,tz-z), steps=Math.ceil(d*8);
  for(let i=1;i<steps;i++) {
    const t=i/steps;
    if(g.map[Math.floor(z+(tz-z)*t)]?.[Math.floor(x+(tx-x)*t)]!==0)return false;
  }
  return true;
}
export function updateVault(g,dt,keys,hit) {
  if(g.status!=="playing")return;
  g.time+=dt;g.flash=Math.max(0,g.flash-dt);
  const p=g.p;
  p.inv=Math.max(0,p.inv-dt);p.cd=Math.max(0,p.cd-dt);p.attack=Math.max(0,p.attack-dt);
  p.angle+=(Number(!!(keys.e||keys.ArrowRight))-Number(!!(keys.q||keys.ArrowLeft)))*dt*2;
  const side=Number(!!keys.d)-Number(!!keys.a);
  const forward=Number(!!(keys.w||keys.ArrowUp))-Number(!!(keys.s||keys.ArrowDown));
  let dx=Math.sin(p.angle)*forward+Math.cos(p.angle)*side;
  let dz=-Math.cos(p.angle)*forward+Math.sin(p.angle)*side;
  const len=Math.hypot(dx,dz);if(len){dx/=len;dz/=len;}
  const nx=p.x+dx*dt*2.7,nz=p.z+dz*dt*2.7;
  if(!blocked(g,nx,p.z))p.x=nx;
  if(!blocked(g,p.x,nz))p.z=nz;
  if(hit&&!p.cd){p.attack=.13;p.cd=.3;
    const ax=Math.sin(p.angle),az=-Math.cos(p.angle);
    const target=g.foes.filter(e=>e.hp>0).map(e=>({e,d:Math.hypot(e.x-p.x,e.z-p.z)}))
      .filter(({e,d})=>d<8&&d>0&&((e.x-p.x)*ax+(e.z-p.z)*az)/d>Math.cos(.15)&&clearLine(g,p.x,p.z,e.x,e.z))
      .sort((a,b)=>a.d-b.d)[0]?.e;
    if(target){target.hp--;g.flash=.08;if(!target.hp)g.score+=150;}
  }
  for(const e of g.foes)if(e.hp>0) {
    const d=Math.hypot(p.x-e.x,p.z-e.z);
    if(d<5&&d>.65) {
      const x=e.x+(p.x-e.x)/d*dt*1.15,z=e.z+(p.z-e.z)/d*dt*1.15;
      if(!blocked(g,x,e.z))e.x=x;
      if(!blocked(g,e.x,z))e.z=z;
    }
    if(d<7&&clearLine(g,e.x,e.z,p.x,p.z)) {
      e.cool-=dt;
      if(e.cool<=0){e.cool=2.4;if(!p.inv){p.hp--;p.inv=1.2;g.flash=.2;
        if(p.hp<=0){g.status="lost";return;}}}
    }
  }
  if(!g.key.taken&&Math.hypot(p.x-g.key.x,p.z-g.key.z)<.7){g.key.taken=true;g.score+=250;}
  if(g.key.taken&&g.foes.every(e=>!e.hp)&&Math.hypot(p.x-g.exit[0]-.5,p.z-g.exit[1]-.5)<.8){
    g.score+=400;g.status=g.stage===2?"won":"clear";
  }
}
export function nextVault(g) {return createVault(g.stage+1,g.score);}
