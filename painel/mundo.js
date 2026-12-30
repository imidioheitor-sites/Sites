import * as THREE from '../vendor/three.module.min.js';
// Mundo 3D: uma ilha por agente, bonecos por terminal, estado real vindo de estado.json
const host=document.getElementById('mundo');
const HUE={seller:210,designer:305,coder:145,reacher:340,watchdog:35,verifier:275,posvenda:185,infra:250};
const COLR={work:0x52ff8a,think:0xc18bff,idle:0x6d6b96,erro:0xff5d5d,wait:0xffb347};
const leve=matchMedia('(max-width:700px)').matches;
const R=new THREE.WebGLRenderer({antialias:!leve,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,leve?1.5:2));host.appendChild(R.domElement);
const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x100e1c,.018);
const cam=new THREE.PerspectiveCamera(48,1,.1,200);
S.add(new THREE.AmbientLight(0x8d86c8,.9));const dl=new THREE.DirectionalLight(0xfff0d0,1.1);dl.position.set(10,18,8);S.add(dl);
const col=(h,l=.6)=>new THREE.Color().setHSL(h/360,.75,l);
const M=(c,e=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.25,emissive:c,emissiveIntensity:e,...o});
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const glow=(c,s)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));m.scale.set(s,s,1);return m};
function label(txt,sub,color){const c=document.createElement('canvas');c.width=512;c.height=160;const g=c.getContext('2d');g.textAlign='center';g.fillStyle='rgba(16,14,30,.94)';g.fillRect(0,20,512,120);g.strokeStyle=color;g.lineWidth=4;g.strokeRect(2,22,508,116);g.fillStyle='#f1ecff';g.font='700 54px ui-monospace,monospace';g.fillText(txt,256,84);g.fillStyle=color;g.font='700 36px ui-monospace,monospace';g.fillText(sub,256,124);
  const t=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.scale.set(4.4,1.375,1);s.renderOrder=9;s.userData={c,g,t,txt,sub,color};return s}
function relabel(s,sub,color){const u=s.userData;if(u.sub===sub&&u.color===color)return;Object.assign(u,{sub,color});const g=u.g;g.clearRect(0,0,512,160);g.fillStyle='rgba(16,14,30,.94)';g.fillRect(0,20,512,120);g.strokeStyle=color;g.lineWidth=4;g.strokeRect(2,22,508,116);g.fillStyle='#f1ecff';g.font='700 54px ui-monospace,monospace';g.textAlign='center';g.fillText(u.txt,256,84);g.fillStyle=color;g.font='700 36px ui-monospace,monospace';g.fillText(sub,256,124);u.t.needsUpdate=true}
// estrelas
{const n=leve?500:1400,p=new Float32Array(n*3);for(let i=0;i<n;i++){const r=40+Math.random()*60,a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);p[i*3]=r*Math.sin(b)*Math.cos(a);p[i*3+1]=Math.abs(r*Math.cos(b))*.8+2;p[i*3+2]=r*Math.sin(b)*Math.sin(a)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.22,color:0xcfc8ff,map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})))}
// galáxia ao fundo (adaptada do efeito "Gerador de galáxias" do Reverse Engineering)
const GU={uT:{value:0},uS:{value:R.getPixelRatio()}};
{const N=leve?40000:110000,A=4,pos=new Float32Array(N*3),cl=new Float32Array(N*3),sc=new Float32Array(N),a=new THREE.Color('#ff7a3d'),b=new THREE.Color('#3d6bff');
 for(let i=0;i<N;i++){const r=Math.pow(Math.random(),1.6)*7+.05,br=(i%A)/A*6.283,rr=()=>Math.pow(Math.random(),3)*(Math.random()<.5?1:-1)*.35*r;pos.set([Math.cos(br)*r+rr(),rr()*.45,Math.sin(br)*r+rr()],i*3);const m=a.clone().lerp(b,Math.min(r/6,1));if(Math.random()<.02)m.setRGB(1,1,1);cl.set([m.r,m.g,m.b],i*3);sc[i]=Math.random()}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(cl,3));g.setAttribute('aS',new THREE.BufferAttribute(sc,1));
 const gx=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:GU,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,
  vertexShader:`uniform float uT,uS;attribute float aS;varying vec3 vC;void main(){vec3 p=position;float r=length(p.xz);float a=atan(p.z,p.x)+1.1*r*.5+uT*(1.4/(r+.6));p.xz=vec2(cos(a),sin(a))*r;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(4.+aS*10.)*uS/-mv.z;vC=color*(1.+1.5*exp(-r*1.1));}`,
  fragmentShader:`varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);float s=pow(max(0.,1.-d*2.),2.5);gl_FragColor=vec4(vC*s*.8,1.);}`}));
 gx.scale.setScalar(6);gx.position.set(0,34,-70);gx.rotation.x=.5;S.add(gx)}
const floor=new THREE.Mesh(new THREE.CircleGeometry(60,64),new THREE.MeshBasicMaterial({color:0x14121f}));floor.rotation.x=-Math.PI/2;floor.position.y=-.6;S.add(floor);
const grid=new THREE.GridHelper(80,40,0x3a3470,0x221f44);grid.position.y=-.55;S.add(grid);
// boneco voxel
function boneco(seed){const g=new THREE.Group(),H=['#2b1b12','#7a4a21','#d9a441','#c2412d','#3c3c52','#e8e0d0','#2fa36b','#7c4dff'],SH=['#e94f4f','#4f8fe9','#4fc97a','#e9b84f','#a24fe9','#4fd5e9','#e94fa3','#8fa3b5'],SK=['#f2c9a0','#e0a878','#b9774a','#8a5233'];
  const b=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(new THREE.Color(c)));m.position.set(x,y,z);g.add(m);return m};
  b(.5,.6,.3,SH[seed%8],0,.75,0);const head=b(.4,.4,.4,SK[(seed>>3)%4],0,1.25,0);b(.44,.16,.44,H[(seed>>2)%8],0,1.48,0);
  const al=b(.14,.5,.14,SK[(seed>>3)%4],-.34,.75,0),ar=b(.14,.5,.14,SK[(seed>>3)%4],.34,.75,0);b(.2,.4,.2,'#2a2850',-.13,.25,0);b(.2,.4,.2,'#2a2850',.13,.25,0);
  const ex=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),new THREE.MeshBasicMaterial({color:0xff5d5d}));ex.position.set(0,1.85,0);ex.visible=false;g.add(ex);
  g.userData={head,al,ar,ex};g.scale.setScalar(1.1);return g}
// adereços por agente
function props(id,c){const g=new THREE.Group(),m=M(c,.5),dark=M(0x1d1a38);const anim=[];
  if(id==='coder'){for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.8,2.2,.8),dark);r.position.set(-1.4+i*.9,1.1,-1.7);g.add(r);for(let k=0;k<5;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.05),M(c,1));l.position.set(-1.4+i*.9,.35+k*.4,-1.28);g.add(l);anim.push(t=>{l.material.emissiveIntensity=.3+.7*Math.abs(Math.sin(t*3+i+k))})}}}
  else if(id==='seller'){for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.35+i*.08,16,16),M(c,.4,{transparent:true,opacity:.8}));g.add(s);anim.push(t=>{s.position.set(Math.cos(t*.6+i*1.6)*1.6,2+Math.sin(t*1.2+i)*.4+i*.3,Math.sin(t*.6+i*1.6)*1.6)})}}
  else if(id==='designer'){for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.45,.45,.45),M(col(HUE.designer+i*40,.6),.6));g.add(s);anim.push(t=>{s.position.set(Math.cos(t*.5+i)*1.5,1.8+Math.sin(t+i)*.3,Math.sin(t*.5+i)*1.5);s.rotation.set(t+i,t*.7,0)})}}
  else if(id==='reacher'){const mast=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,3.2),dark);mast.position.set(-1.6,1.6,-1.4);g.add(mast);for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.03,8,48),new THREE.MeshBasicMaterial({color:c,transparent:true}));r.rotation.x=Math.PI/2;r.position.set(-1.6,3.2,-1.4);g.add(r);anim.push(t=>{const k=((t*.5+i/3)%1);r.scale.setScalar(.3+k*2.2);r.material.opacity=1-k})}}
  else if(id==='watchdog'){const disc=new THREE.Mesh(new THREE.CircleGeometry(1.7,48),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.18,side:2}));disc.rotation.x=-Math.PI/2;disc.position.set(0,.05,-.2);g.add(disc);const sw=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.06),new THREE.MeshBasicMaterial({color:c,side:2}));sw.rotation.x=-Math.PI/2;sw.position.y=.07;const pv=new THREE.Group();sw.position.x=.85;pv.add(sw);pv.position.set(0,0,-.2);g.add(pv);anim.push(t=>{pv.rotation.y=-t*1.6})}
  else if(id==='verifier'){const gear=new THREE.Group();gear.add(new THREE.Mesh(new THREE.TorusGeometry(.9,.22,8,24),m));for(let i=0;i<8;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(.3,.4,.3),m);t.position.set(Math.cos(i*.785)*1.2,Math.sin(i*.785)*1.2,0);gear.add(t)}gear.position.set(0,2,-1.3);g.add(gear);anim.push(t=>{gear.rotation.z=t*.7})}
  else if(id==='posvenda'){for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(1,.08,.7),M(0xf2f0ff,.15));p.position.set(-1.2,.15+i*.12,-1.3);p.rotation.y=i*.2;g.add(p)}const tag=new THREE.Mesh(new THREE.OctahedronGeometry(.4),m);tag.position.set(-1.2,1.6,-1.3);g.add(tag);anim.push(t=>{tag.rotation.y=t;tag.position.y=1.6+Math.sin(t*2)*.15})}
  else{ // infra / maestro: pilar com anéis
    const p=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,3.4,16),dark);p.position.set(0,1.7,-1.5);g.add(p);for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.9+i*.35,.05,8,40),M(c,1));r.position.set(0,1.2+i*.8,-1.5);r.rotation.x=Math.PI/2;g.add(r);anim.push(t=>{r.rotation.z=t*(i%2?-1:1)*.8})}}
  g.userData.anim=anim;return g}

// ambientes: um efeito de partículas/ondas próprio por agente (ativo = mais intenso)
function pts(n,c,size){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));const p=new THREE.Points(g,new THREE.PointsMaterial({size,color:c,map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));p.frustumCulled=false;return p}
function ambiente(id,c){const g=new THREE.Group(),n=leve?60:160,seed=Array.from({length:n},()=>Math.random());
  if(id==='coder'){const p=pts(n,0x52ff8a,.22);g.add(p);return{g,u(t,k){const a=p.geometry.attributes.position;for(let i=0;i<n;i++){const col=i%16,x=(col-7.5)*.38,y=((seed[i]*7-t*(1.2+seed[i]*2)*k)%7+7)%7;a.setXYZ(i,x,y,-2.2+(i%3)*.5)}a.needsUpdate=true}}}
  if(id==='seller'){const p=pts(n,0x6db4ff,.3);g.add(p);return{g,u(t,k){const a=p.geometry.attributes.position;for(let i=0;i<n;i++){const y=((seed[i]*6+t*(.5+seed[i])*k)%6);a.setXYZ(i,Math.sin(t+i)*2.2*seed[i]+Math.cos(i)*1.2,y,Math.cos(t*.7+i*2)*2.2)}a.needsUpdate=true}}}
  if(id==='designer'){const p=pts(n*2,0xff7ae6,.28);const cl=new Float32Array(n*2*3);for(let i=0;i<n*2;i++){const k=new THREE.Color().setHSL(i/(n*2),.9,.6);cl.set([k.r,k.g,k.b],i*3)}p.geometry.setAttribute('color',new THREE.BufferAttribute(cl,3));p.material.vertexColors=true;p.material.color.set(0xffffff);g.add(p);return{g,u(t,k){const a=p.geometry.attributes.position;for(let i=0;i<n*2;i++){const f=i/(n*2),r=.5+f*3,an=f*18+t*(.3+.5*k);a.setXYZ(i,Math.cos(an)*r,.3+Math.sin(f*9+t*k)*.8+f*1.5,Math.sin(an)*r)}a.needsUpdate=true}}}
  if(id==='reacher'){const geo=new THREE.PlaneGeometry(7,7,leve?18:36,leve?18:36);geo.rotateX(-Math.PI/2);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.35}));m.position.y=-.05;g.add(m);const a=geo.attributes.position,o=Float32Array.from(a.array);
    return{g,u(t,k){for(let i=0;i<a.count;i++){const x=o[i*3],z=o[i*3+2],d=Math.hypot(x,z);a.setY(i,Math.sin(d*2.2-t*(1.5+2*k))*(.12+.2*k)*Math.max(0,1-d/3.6))}a.needsUpdate=true}}}
  if(id==='watchdog'){const cone=new THREE.Mesh(new THREE.ConeGeometry(1.9,3.2,32,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.12,side:2,blending:THREE.AdditiveBlending,depthWrite:false}));cone.position.set(0,1.7,-.2);cone.rotation.z=.9;const pv=new THREE.Group();pv.add(cone);pv.position.y=1;g.add(pv);
    const rings=[0,1,2].map(i=>{const r=new THREE.Mesh(new THREE.RingGeometry(.95,1,48),new THREE.MeshBasicMaterial({color:c,transparent:true,side:2}));r.rotation.x=-Math.PI/2;r.position.y=.1;g.add(r);return r});
    return{g,u(t,k){pv.rotation.y=-t*(1+k);rings.forEach((r,i)=>{const f=((t*.4*(1+k)+i/3)%1);r.scale.setScalar(.5+f*3);r.material.opacity=(1-f)*.6})}}}
  if(id==='verifier'){const p=pts(n,0xc18bff,.26);g.add(p);return{g,u(t,k){const a=p.geometry.attributes.position;for(let i=0;i<n;i++){const an=t*(.6+seed[i]*k*1.6)+i,r=1.6+seed[i]*1.4;a.setXYZ(i,Math.cos(an)*r,.2+seed[i]*3.5,Math.sin(an)*r)}a.needsUpdate=true}}}
  if(id==='posvenda'){const p=pts(n,0x4fe6d8,.24);const cl=new Float32Array(n*3);const pal=[0xffd23f,0x4fe6d8,0xff7ae6,0x6db4ff];for(let i=0;i<n;i++){const k=new THREE.Color(pal[i%4]);cl.set([k.r,k.g,k.b],i*3)}p.geometry.setAttribute('color',new THREE.BufferAttribute(cl,3));p.material.vertexColors=true;p.material.color.set(0xffffff);g.add(p);return{g,u(t,k){const a=p.geometry.attributes.position;for(let i=0;i<n;i++){const y=(5-((seed[i]*5+t*(.4+seed[i]*.6)*(.3+k))%5));a.setXYZ(i,Math.sin(i*5+t*.8)*2.4,y,Math.cos(i*3+t*.6)*2.4)}a.needsUpdate=true}}}
  return null}
// buraco negro (adaptado do artefato "Buraco negro"): shader em canvas próprio, textura no centro; versão leve no celular
function buracoNegro(){const g=new THREE.Group();
  if(!leve){const cv=document.createElement('canvas');cv.width=cv.height=300;const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false});
    if(gl){const frag=`#version 300 es
precision highp float;uniform vec2 R;uniform float T;out vec4 o;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 stars(vec3 d){vec3 c=vec3(0);for(int i=0;i<2;i++){vec3 q=d*(90.+float(i)*110.);vec3 id=floor(q);vec3 f=fract(q)-.5;float h=h3(id+float(i)*7.);if(h>.975){float b=smoothstep(.45,0.,length(f));c+=b*b*vec3(.8,.85,1.)*(h-.975)*80.;}}return c;}
vec4 disk(vec3 p,vec3 rd){float r=length(p.xz);if(r<2.8||r>11.)return vec4(0);float a=atan(p.z,p.x);float sp=a+T*2.2/pow(r,1.5);float n=fbm(vec2(r*1.6,sp*3.));n=n*.6+.6*fbm(vec2(r*5.,sp*6.));float d=smoothstep(2.8,3.4,r)*smoothstep(11.,5.5,r)*n;vec3 v=normalize(vec3(-p.z,0,p.x));float dop=pow(max(.15,1.+.62*dot(v,-rd)),3.5);vec3 col=mix(vec3(1.,.28,.06),vec3(1.,.86,.7),smoothstep(9.,3.2,r));return vec4(col*dop*2.2*d,clamp(d*1.4,0.,1.));}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;float yaw=T*.12,pitch=.22;vec3 ro=vec3(0,0,-24.);ro.yz*=rot(pitch);ro.xz*=rot(yaw);vec3 f=normalize(-ro),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 rd=normalize(f*1.5+uv.x*r+uv.y*u);
vec3 p=ro,v=rd;vec3 col=vec3(0);float al=0.;float hh=length(cross(p,v));hh*=hh;
for(int i=0;i<150;i++){float rr=length(p);float dt=clamp(.09*rr,.05,1.6);vec3 pp=p;v+=-1.5*hh*p/pow(rr,5.)*dt;p+=v*dt;if(rr<1.){al=1.;break;}
 if(pp.y*p.y<0.){vec3 hit=pp+(p-pp)*(pp.y/(pp.y-p.y));vec4 d=disk(hit,normalize(v));col+=(1.-al)*d.rgb;al+=(1.-al)*d.a;if(al>.99)break;}if(rr>60.)break;}
col+=(1.-al)*stars(normalize(v));col=1.-exp(-col*1.3);col=pow(col,vec3(.4545));float e=length(uv)*2.;col*=smoothstep(1.,.7,e);o=vec4(col,1);}`;
      const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
      gl.attachShader(pr,sh(gl.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,frag));gl.linkProgram(pr);
      if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
        const uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T');gl.viewport(0,0,300,300);const tex=new THREE.CanvasTexture(cv);
        const m=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2),new THREE.MeshBasicMaterial({map:tex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(0,8.2,-1);g.add(m);let fr=0;
        return{g,u(t,k,cam){m.lookAt(cam.position);if((fr++)%3)return;gl.uniform2f(uR,300,300);gl.uniform1f(uT,t*(.6+k));gl.drawArrays(gl.TRIANGLES,0,3);tex.needsUpdate=true}}}}}
  // versão leve: horizonte preto + disco de acreção
  const hole=new THREE.Mesh(new THREE.SphereGeometry(.7,24,24),new THREE.MeshBasicMaterial({color:0x000000}));hole.position.y=7;g.add(hole);
  const disk=new THREE.Mesh(new THREE.RingGeometry(.9,2.4,64),new THREE.MeshBasicMaterial({color:0xff8a3d,transparent:true,opacity:.75,side:2,blending:THREE.AdditiveBlending,depthWrite:false}));disk.rotation.x=-1.3;disk.position.y=7;g.add(disk);const gl2=glow(0xff7a3d,4.5);gl2.position.y=7;g.add(gl2);
  return{g,u(t,k){disk.rotation.z=t*(.8+k)}}}
const ILHAS={};let focus=null,D=null;const root=new THREE.Group();S.add(root);
const links=new THREE.Group();root.add(links);
function build(d){ // monta ilhas na 1ª vez
  const ag=d.agentes,ring=ag.filter(a=>a.id!=='infra');
  ag.forEach(a=>{if(ILHAS[a.id])return;const c=col(HUE[a.id]||250);let pos;
    if(a.id==='infra')pos=new THREE.Vector3(0,0,0);else{const i=ring.findIndex(x=>x.id===a.id),th=i/ring.length*Math.PI*2-Math.PI/2;pos=new THREE.Vector3(Math.cos(th)*9.5,0,Math.sin(th)*9.5)}
    const g=new THREE.Group();g.position.copy(pos);root.add(g);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.6,.5,6),M(0x1b1832,0));base.position.y=-.3;g.add(base);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(3.1,3.1,.12,6),M(c,.25));top.position.y=0;g.add(top);
    const edge=new THREE.Mesh(new THREE.TorusGeometry(3.15,.05,6,6),new THREE.MeshBasicMaterial({color:c}));edge.rotation.x=Math.PI/2;edge.rotation.z=Math.PI/6;edge.position.y=.08;g.add(edge);
    const lg=glow(c,9);lg.position.y=.3;g.add(lg);
    const pr=props(a.id,c);g.add(pr);const am=a.id==='infra'?buracoNegro():ambiente(a.id,c);if(am)g.add(am.g);
    const lb=label(a.nome,'—','#fff');lb.position.y=4.6;g.add(lb);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,6,6),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0}));beam.position.y=3;g.add(beam);
    ILHAS[a.id]={am,g,c,top,edge,lg,pr,lb,beam,bons:new Map(),id:a.id,pos,pulse:0};
    // ligação com o Maestro
    if(a.id!=='infra'){const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.4,0),pos.clone().setY(.4)]);const ln=new THREE.Line(geo,new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.35}));links.add(ln);const pt=glow(c,1.1);links.add(pt);ILHAS[a.id].pt=pt;ILHAS[a.id].ln=ln}
  })}
const NOMEEST={work:'trabalhando',think:'ativo agora',idle:'em espera',erro:'com erro',wait:'precisa de você'};
const hexs=c=>'#'+c.getHexString();
function atualizar(d){D=d;if(!Object.keys(ILHAS).length)build(d);
  d.agentes.forEach(a=>{const I=ILHAS[a.id];if(!I)return;I.estado=a.estado;I.a=a;const sc=COLR[a.estado]||0x6d6b96;
    relabel(I.lb,NOMEEST[a.estado]||a.estado,hexs(new THREE.Color(sc)));
    const want=new Set();a.fluxos.forEach((f,i)=>{want.add(f.id);let b=I.bons.get(f.id);if(!b){const seed=[...a.id+f.id].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);b={m:boneco(seed),seed,f};I.bons.set(f.id,b);I.g.add(b.m);const k=I.bons.size-1,ang=k*1.3+.5;b.home=new THREE.Vector3(Math.cos(ang)*1.7,0,Math.sin(ang)*1.7+.7)}b.f=f;b.st=f.rodando?'work':(f.ultimoStatus==='erro'?'erro':(a.estado==='work'&&f.ativo?'work':'idle'))});
    for(const [k,b] of I.bons)if(!want.has(k)){I.g.remove(b.m);I.bons.delete(k)}})}
window.addEventListener('estado',e=>atualizar(e.detail));
// câmera: órbita automática, arrasto, clique foca ilha
let BASE=27,yaw=.6,pitch=.62,dist=27,tyaw=yaw,tpitch=pitch,tdist=dist,tgt=new THREE.Vector3(),ttgt=new THREE.Vector3(),drag=null,moved=0,auto=true,lastIn=0;
const el=R.domElement;el.style.touchAction='none';
el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=0;el.setPointerCapture(e.pointerId)});
el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};moved+=Math.abs(dx)+Math.abs(dy);tyaw-=dx*.006;tpitch=Math.max(.15,Math.min(1.35,tpitch+dy*.004));lastIn=performance.now()});
el.addEventListener('pointerup',e=>{drag=null;if(moved<6)clique(e)});
el.addEventListener('wheel',e=>{e.preventDefault();tdist=Math.max(9,Math.min(BASE*1.3,tdist+e.deltaY*.02));lastIn=performance.now()},{passive:false});
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function clique(e){const r=el.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mp,cam);
  const alvos=[];Object.values(ILHAS).forEach(I=>{I.g.traverse(o=>{if(o.isMesh)alvos.push(o)})});const h=ray.intersectObjects(alvos,false)[0];
  if(!h){focus=null;ttgt.set(0,0,0);tdist=BASE;return}
  const I=Object.values(ILHAS).find(x=>{let o=h.object;while(o){if(o===x.g)return true;o=o.parent}});if(!I)return;
  focus=I.id;ttgt.copy(I.pos);tdist=13;lastIn=performance.now();if(window.detalhe)window.detalhe(I.id)}
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);el.style.width='100%';el.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix();const f=Math.max(1,1.15/cam.aspect);BASE=27*f;if(!focus){tdist=BASE}}
new ResizeObserver(resize).observe(host);
const clock=new THREE.Clock();let run=true;
function frame(){requestAnimationFrame(frame);if(document.hidden||!host.offsetParent)return;const t=clock.getElapsedTime();GU.uT.value=t*.06;const dt=Math.min(.05,clock.getDelta()||.016);
  if(!drag&&performance.now()-lastIn>6000&&!focus)tyaw+=.0016;
  yaw+=(tyaw-yaw)*.08;pitch+=(tpitch-pitch)*.08;dist+=(tdist-dist)*.06;tgt.lerp(ttgt,.06);
  cam.position.set(tgt.x+Math.sin(yaw)*Math.cos(pitch)*dist,tgt.y+Math.sin(pitch)*dist,tgt.z+Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(tgt.x,tgt.y+1,tgt.z);
  for(const I of Object.values(ILHAS)){const st=I.estado||'idle',sc=new THREE.Color(COLR[st]||0x6d6b96),ativo=st==='work'||st==='think',err=st==='erro'||st==='wait';
    const pul=ativo?.55+.25*Math.sin(t*4):err?.3+.5*Math.abs(Math.sin(t*5)):.12;
    I.top.material.emissive.lerp(sc,.08);I.top.material.emissiveIntensity=pul;I.edge.material.color.lerp(sc,.08);I.lg.material.color.lerp(sc,.08);I.lg.material.opacity=.4+pul*.6;
    I.beam.material.color.copy(sc);I.beam.material.opacity=(ativo||err)?.25+.15*Math.sin(t*3):0;I.lb.position.y=4.6+Math.sin(t*1.5+I.pos.x)*.08;{const dd=cam.position.distanceTo(I.g.position),k=Math.max(.7,Math.min(1.15,dd/30));I.lb.scale.set(4.4*k,1.375*k,1)}
    I.pr.userData.anim.forEach(fn=>fn(ativo?t*1.6:t*.5));if(I.am)I.am.u(t,ativo?1:err?.6:.15,cam);
    let k=0;for(const b of I.bons.values()){const m=b.m,u=m.userData,s=b.st;k++;
      if(s==='work'){const sp=new THREE.Vector3(-1.0+k*.9-I.bons.size*.45,0,1.0);m.position.lerp(sp,.06);m.rotation.y+=(Math.PI-m.rotation.y)*.1;m.position.y=Math.abs(Math.sin(t*9+b.seed))*.05;u.al.rotation.x=Math.sin(t*14+k)*.7;u.ar.rotation.x=-Math.sin(t*14+k)*.7;u.ex.visible=false}
      else if(s==='erro'){m.position.lerp(b.home,.06);m.position.y=0;u.al.rotation.x=u.ar.rotation.x=-2.6;u.ex.visible=true;u.ex.scale.setScalar(.8+.4*Math.abs(Math.sin(t*6)));m.rotation.y=Math.sin(t*6)*.3}
      else{const w=b.home.clone();w.x+=Math.sin(t*.4+b.seed)*.6;w.z+=Math.cos(t*.35+b.seed)*.5;m.position.lerp(w,.02);m.position.y=0;m.rotation.y=Math.atan2(Math.cos(t*.4+b.seed)*.24,-Math.sin(t*.35+b.seed)*.18)||0;u.al.rotation.x=Math.sin(t*1.2+b.seed)*.15;u.ar.rotation.x=-Math.sin(t*1.2+b.seed)*.15;u.ex.visible=false}
      u.head.rotation.y=Math.sin(t*1.1+b.seed)*.3}
    if(I.pt){I.pulse=(I.pulse+(ativo?.012:err?.004:.0015))%1;I.pt.position.lerpVectors(new THREE.Vector3(0,.5,0),I.pos.clone().setY(.5),ativo?I.pulse:1-I.pulse);I.pt.material.color.copy(sc);I.pt.material.opacity=ativo?1:.4;I.ln.material.color.copy(sc);I.ln.material.opacity=ativo?.8:.25}}
  R.render(S,cam)}
resize();frame();
if(D===null&&window.__estado)atualizar(window.__estado);
