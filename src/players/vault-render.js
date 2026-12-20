const vertex=`
attribute vec3 position; attribute vec3 color;
uniform mat4 viewProjection; uniform vec3 eye;
varying vec3 tint; varying float distanceToEye; varying vec3 worldPos;
void main(){tint=color;worldPos=position;distanceToEye=distance(position,eye);gl_Position=viewProjection*vec4(position,1.0);}
`;
const fragment=`
precision highp float; varying vec3 tint; varying float distanceToEye; varying vec3 worldPos;
float grain(vec3 p){return fract(sin(dot(p,vec3(17.13,41.71,93.21)))*4375.34);}
void main(){float fog=smoothstep(5.0,19.0,distanceToEye);
float texture=grain(floor(worldPos*30.0))*.045+grain(floor(worldPos*5.0))*.025;
gl_FragColor=vec4(mix(tint*(0.965+texture),vec3(0.035,0.075,0.12),fog),1.0);}
`;
function normalize(v){const n=Math.hypot(...v)||1;return v.map(x=>x/n);}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot(a,b){return a.reduce((s,v,i)=>s+v*b[i],0);}
function multiply(a,b){const o=new Float32Array(16);
  for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o;}
function camera(eye,angle) {
  const z=normalize([-Math.sin(angle),0,Math.cos(angle)]), x=normalize(cross([0,1,0],z)), y=cross(z,x);
  const view=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1];
  const f=1/Math.tan(Math.PI/6), near=.05, far=30, aspect=960/540;
  const proj=[f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
  return multiply(proj,view);
}
const faces=[
  [[0,0,0],[1,0,0],[1,1,0],[0,1,0],.72],
  [[1,0,1],[0,0,1],[0,1,1],[1,1,1],.86],
  [[0,0,1],[0,0,0],[0,1,0],[0,1,1],.68],
  [[1,0,0],[1,0,1],[1,1,1],[1,1,0],.9],
  [[0,1,0],[1,1,0],[1,1,1],[0,1,1],1.15],
  [[0,0,1],[1,0,1],[1,0,0],[0,0,0],.55]
];
function box(out,x,y,z,w,h,d,color) {
  for(const f of faces)for(const i of [0,1,2,0,2,3]){
    const v=f[i],s=f[4];out.push(x+v[0]*w,y+v[1]*h,z+v[2]*d,...color.map(c=>Math.min(1,c*s)));
  }
}
function world(map) {
  const out=[];
  for(let z=0;z<map.length;z++)for(let x=0;x<map[z].length;x++) {
    const shade=((x*13+z*7)%5)*.009;
    box(out,x,-.12,z,1,.12,1,[.12+shade,.24+shade,.29+shade]);
    box(out,x+.04,.002,z+.04,.92,.008,.92,[.10+shade,.20+shade,.25+shade]);
    if(map[z][x]) {
      box(out,x,0,z,1,1.8,1,[.18+shade,.27+shade,.35+shade]);
      box(out,x-.025,.15,z-.025,1.05,.07,1.05,[.55,.39,.18]);
      box(out,x-.025,1.56,z-.025,1.05,.11,1.05,[.57,.42,.21]);
      box(out,x+.1,1.8,z+.1,.8,.08,.8,[.24,.39,.44]);
      for(const [dx,dz] of [[0,-1],[0,1],[-1,0],[1,0]])if(map[z+dz]?.[x+dx]===0){
        const px=dx<0?x-.018:dx>0?x+1:x+.13;
        const pz=dz<0?z-.018:dz>0?z+1:z+.13;
        const w=dx?.018:.74, d=dz?.018:.74;
        box(out,px,.38,pz,w,.95,d,[.10,.18,.24]);
        box(out,px-.004,.48,pz-.004,dx?.026:.62,.06,dz?.026:.62,[.14,.59,.55]);
        box(out,px-.004,1.2,pz-.004,dx?.026:.62,.035,dz?.026:.62,[.65,.46,.22]);
        if((x+z)%3===0) {
          box(out,dx?px-.006:px+.3,.73,dz?pz-.006:pz+.3,dx?.035:.14,.25,dz?.035:.14,[.16,.9,.78]);
        }
      }
    } else if((x*3+z)%5===0) {
      box(out,x+.43,.012,z+.15,.14,.018,.7,[.12,.62,.57]);
    }
    if(!map[z][x]) {
      box(out,x,1.95,z,1,.08,1,[.11,.19,.25]);
      if((x+z)%3===0)box(out,x+.25,1.92,z+.25,.5,.025,.5,[.15,.57,.53]);
    }
  }
  return out;
}
export function createVaultRenderer(canvas) {
  const gl=canvas.getContext("webgl",{alpha:false,antialias:true});
  if(!gl)throw new Error("3D graphics are unavailable in this browser.");
  function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
  const vs=shader(gl.VERTEX_SHADER,vertex), fs=shader(gl.FRAGMENT_SHADER,fragment), program=gl.createProgram();
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  const pos=gl.getAttribLocation(program,"position"), col=gl.getAttribLocation(program,"color");
  const vp=gl.getUniformLocation(program,"viewProjection"), eyeLoc=gl.getUniformLocation(program,"eye");
  const buffer=gl.createBuffer(), dynamic=gl.createBuffer();let lastMap=null,staticCount=0;
  function bind(buf) {
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);
    gl.enableVertexAttribArray(col);gl.vertexAttribPointer(col,3,gl.FLOAT,false,24,12);
  }
  function draw(g) {
    if(g.map!==lastMap){lastMap=g.map;const data=world(g.map);staticCount=data.length/6;
      bind(buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);}
    const data=[];
    for(const e of g.foes)if(e.hp>0) {
      const bob=Math.sin(g.time*3+e.i)*.05;
      box(data,e.x-.22,.2+bob,e.z-.22,.44,.52,.44,[.62,.21,.39]);
      box(data,e.x-.27,.35+bob,e.z-.27,.54,.09,.54,[.78,.48,.24]);
      box(data,e.x-.15,.55+bob,e.z-.24,.3,.1,.48,[1,.65,.35]);
      box(data,e.x-.11,.7+bob,e.z-.11,.22,.12,.22,e.cool<.5?[1,.25,.15]:[.15,.9,.75]);
    }
    if(!g.key.taken)box(data,g.key.x-.13,.45+Math.sin(g.time*3)*.08,g.key.z-.13,.26,.32,.26,[1,.76,.28]);
    const [ex,ez]=g.exit;
    box(data,ex+.13,.05,ez+.13,.74,.06,.74,[.1,.9,.75]);
    const eye=[g.p.x,1.04,g.p.z];
    gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.035,.075,.12,1);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);
    gl.uniformMatrix4fv(vp,false,camera(eye,g.p.angle));gl.uniform3fv(eyeLoc,eye);
    bind(buffer);gl.drawArrays(gl.TRIANGLES,0,staticCount);
    bind(dynamic);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES,0,data.length/6);
  }
  return {draw,dispose(){gl.deleteBuffer(buffer);gl.deleteBuffer(dynamic);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);}};
}
