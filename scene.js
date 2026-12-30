// 3D background: Arfa Software Technology Park, Lahore. The camera follows the page scroll.
{
const box=document.getElementById('bg'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const start=()=>{
const T=THREE,R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;box.append(R.domElement);
const S=new T.Scene(),C=new T.PerspectiveCamera(42,1,.5,600);S.fog=new T.Fog(0x0a1a38,80,270);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const srgb=t=>(t.encoding=T.sRGBEncoding,t);
// sky used for glass reflections
const sky=cv(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1f5fb8');g.addColorStop(.42,'#8cc7ff');g.addColorStop(.52,'#ffd9b0');g.addColorStop(.56,'#26364f');g.addColorStop(1,'#0c1422');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(rnd()*w,40+rnd()*70,30+rnd()*40,5+rnd()*8,0,0,7);x.fill()}});
sky.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(R);S.environment=pm.fromEquirectangular(srgb(sky)).texture;
const sun=new T.DirectionalLight(0xffffff,1),hem=new T.HemisphereLight(0x9cc8ff,0x223044,.6);sun.position.set(-40,60,50);S.add(sun,hem);
const lit=[],mats=[],std=o=>{const m=new T.MeshStandardMaterial(o);mats.push(m);if(o.emissiveMap)lit.push(m);return m};
const windows=(cols,rows,p,cw=16,ch=32)=>cv(cols*cw,rows*ch,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if(rnd()<p){x.fillStyle=['#ffd58f','#ffe9c2','#bfe2ff'][rnd()*3|0];x.globalAlpha=.35+rnd()*.65;x.fillRect(c*cw+2,r*ch+7,cw-4,ch-14)}});
const F=17,FH=1.62,H=F*FH;
// lens-shaped plan of the tower
const plan=(w,d,n=40)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*Math.PI;a.push([-w*Math.cos(t),d*Math.sin(t)])}for(let i=0;i<n;i++){const t=i/n*Math.PI;a.push([w*Math.cos(t),-d*.55*Math.sin(t)])}return a};
const wall=(pts,y0,top,ru,inset=1)=>{const n=pts.length,p=[],u=[],ix=[];for(let i=0;i<=n;i++){const [x,z]=pts[i%n];p.push(x,y0,z,x*inset,top(x),z*inset);u.push(i/n*ru,0,i/n*ru,1);if(i<n){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g};
const slab=(pts,y,h,m)=>{const s=new T.Shape(pts.map(a=>new T.Vector2(a[0],-a[1]))),e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}),m);e.rotation.x=-Math.PI/2;e.position.y=y;return e};
const W=new T.Group();S.add(W);const add=(g,m,x=0,y=0,z=0,to=W)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);to.add(o);return o};
const panes=srgb(cv(1024,1088,(x,w,h)=>{x.fillStyle='#2c78b8';x.fillRect(0,0,w,h);for(let r=0;r<17;r++)for(let c=0;c<64;c++){x.fillStyle=`hsl(${206+rnd()*8},${55+rnd()*15}%,${30+rnd()*16}%)`;x.fillRect(c*16+1,r*64+3,14,58)}}));
const P=plan(10.4,6.2),conc=std({color:0xd9d2c4,roughness:.7}),dark=std({color:0x27303d,roughness:.6,metalness:.2,side:2}),glass=std({map:panes,emissiveMap:windows(64,17,.34),emissive:0xffffff,roughness:.12,metalness:.75,side:2});
add(wall(P,0,()=>H,1),glass);const PB=P.map(a=>[a[0]*1.035,a[1]*1.05]);for(let i=0;i<=F;i++)W.add(slab(PB,i*FH-.12,.3,conc));
// sign band, louvred crown and lit glass lobby, as in the evening photo
const crown=x=>H+3.6+2.2*(x+10.4)/20.8;add(wall(P,H,crown,1,1),std({color:0x31476b,roughness:.35,metalness:.5,side:2}));
const louv=std({color:0xd9d2c4,roughness:.7,side:2});for(let i=0;i<7;i++){const y=H+4+i*.42;add(wall(P.map(a=>[a[0]*.97,a[1]*.97]),y,()=>y+.2,1),louv)}
const front=[];for(let i=0;i<=40;i++){const t=Math.PI*(.2+.6*i/40);front.push([-10.4*Math.cos(t)*1.02,6.2*Math.sin(t)*1.03])}
const sg=wall(front,H+.35,()=>H+4,1),su=sg.attributes.uv;for(let i=0;i<=41;i++){const u=Math.min(1,i/40);su.setX(i*2,u);su.setX(i*2+1,u)}sg.setIndex([...sg.index.array].slice(0,240));
add(sg,new T.MeshBasicMaterial({side:2,transparent:true,map:srgb(cv(1024,256,(x,w,h)=>{x.fillStyle='#eaf2ff';x.textAlign='center';x.font='600 112px Arial';x.fillText('ARFA',w/2,108);x.font='600 62px Arial';x.fillText('SOFTWARE TECHNOLOGY PARK',w/2,202)}))}));
const lobby=std({color:0xbfe0ff,emissive:0xffe2ae,emissiveMap:windows(40,1,1),roughness:.15,metalness:.4,side:2});add(wall(P.map(a=>[a[0]*1.06,a[1]*1.09]),0,()=>5,1),lobby);
add(new T.CylinderGeometry(.06,.12,7,6),conc,5,H+8,0);const beacon=add(new T.SphereGeometry(.28,12,12),new T.MeshBasicMaterial({color:0xff3040}),5,H+11.6,0);
// long lower building and glass entrance
const strip=windows(48,6,.5),stripM=std({color:0x35506b,emissiveMap:strip,emissive:0xffffff,roughness:.2,metalness:.6}),beige=std({color:0xd8c29a,roughness:.8});
add(new T.BoxGeometry(27,12.4,11),stripM,21,6.2,-3);for(let i=0;i<=6;i++)add(new T.BoxGeometry(28,.95,12),beige,21,i*2.07+.3,-3);add(new T.BoxGeometry(1.6,14.4,12.4),beige,10.4,7.2,-3);add(new T.BoxGeometry(1.6,14,12.4),beige,34.8,7,-3);

// ground, lawn, roads
const flat=(w,d,c,x,y,z)=>{const m=add(new T.PlaneGeometry(w,d),std({color:c,roughness:1}),x,y,z);m.rotation.x=-Math.PI/2;return m};
const land=flat(700,700,0x1c2736,0,-.06,0);flat(84,34,0x4c7a37,12,0,14);flat(70,3,0xb8b2a2,12,.03,10);flat(700,13,0x20242c,0,.02,40);
for(let i=-30;i<30;i++)flat(4,.25,0xe8e4d6,i*11,.04,40);
const leaf=new T.ConeGeometry(.42,3.6,4);leaf.translate(0,1.8,0);leaf.scale(1,1,.25);const lm=std({color:0x3c8a3a,roughness:.8}),tm=std({color:0x7a5b3c,roughness:1});
for(const [x,z] of [[-16,14],[-12,24],[-2,18],[7,14],[16,20],[25,13],[35,22],[44,14],[-24,22]]){const g=new T.Group(),h=3.6+rnd()*2;add(new T.CylinderGeometry(.2,.36,h,7),tm,0,h/2,0,g);for(let i=0;i<11;i++){const l=add(leaf,lm,0,h,0,g);l.rotation.order='YXZ';l.rotation.set(1.05+(i%3)*.33,i*.571,0)}g.position.set(x,0,z);W.add(g)}
// city
const cm=std({color:0x5b7088,emissiveMap:windows(8,14,.3),emissive:0xffffff,roughness:.7}),city=new T.InstancedMesh(new T.BoxGeometry(1,1,1),cm,240),O=new T.Object3D();
for(let i=0;i<240;i++){const a=i<60?2.2+rnd()*1.9:rnd()*6.283,r=(i<60?74:128)+rnd()*(i<60?30:105),h=5+rnd()*rnd()*(i<60?9:30);O.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);O.scale.set(7+rnd()*8,h,7+rnd()*8);O.rotation.y=0;O.updateMatrix();city.setMatrixAt(i,O.matrix)}S.add(city);
// traffic
const N=44,head=new T.InstancedMesh(new T.BoxGeometry(9,.16,.4),new T.MeshBasicMaterial({color:0xfff0c4}),N),tail=new T.InstancedMesh(new T.BoxGeometry(9,.16,.4),new T.MeshBasicMaterial({color:0xff3b30}),N),cars=[...Array(N)].map(()=>[rnd()*300,12+rnd()*12,rnd()<.5?0:2.6]);head.frustumCulled=tail.frustumCulled=false;S.add(head,tail);
// stars and drifting lights
const pts=(n,f,size,color,op)=>{const a=[];for(let i=0;i<n;i++)a.push(...f());const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({size,color,transparent:true,opacity:op,fog:false,depthWrite:false,sizeAttenuation:size>1?false:true}));S.add(p);return p};
const stars=pts(700,()=>{const a=rnd()*6.283,e=.08+rnd()*1.4;return[260*Math.cos(a)*Math.cos(e),260*Math.sin(e),260*Math.sin(a)*Math.cos(e)]},1.7,0xdcecff,.85),dust=pts(160,()=>[(rnd()-.5)*70,rnd()*42,(rnd()-.5)*70],.24,0x7cc8ff,.8);
// camera stops: angle, height, distance, look-at height
const K=[[.3,5,58,18],[-.55,20,46,20],[-1.5,34,50,22],[-2.7,48,58,16],[-3.6,14,64,18]];
let w=0,h=0,mx=0,my=0,sx=0,sy=0,sp=0,first=true;
const prog=()=>{const m=document.documentElement.scrollHeight-innerHeight;return m>0?Math.min(1,Math.max(0,scrollY/m)):0};
const size=()=>{if(w==innerWidth&&Math.abs(h-innerHeight)<90)return;w=innerWidth;h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,w<800?1.4:1.6));R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix()};
const theme=()=>{const day=getComputedStyle(document.documentElement).colorScheme=='light';S.fog.color.set(day?0xbfdcf5:0x0a1a38);sun.intensity=day?2.1:.55;sun.color.set(day?0xfff1d8:0x9fc0ff);hem.intensity=day?.9:.3;lit.forEach(m=>m.emissiveIntensity=day?.06:1.5);mats.forEach(m=>m.envMapIntensity=day?(m.metalness>.5?1.1:.55):(m.metalness>.5?.55:.16));land.material.color.set(day?0x8b9a86:0x162030);stars.visible=!day;R.toneMappingExposure=day?1.05:1.1;first=true};
const draw=ms=>{const t=calm?20:ms/1000,p=prog();sp+=(p-sp)*(first||calm?1:.06);sx+=(mx-sx)*.05;sy+=(my-sy)*.05;first=false;
 const k=Math.min(3.999,sp*4),i=k|0,f=k-i,e=f*f*(3-2*f),v=K[i].map((a,j)=>a+(K[i+1][j]-a)*e),intro=calm?0:Math.pow(Math.max(0,1-ms/3800),3);
 const a=v[0]+Math.sin(t*.13)*.38+sx*.22+intro*1.8,tall=w<h?1.5+Math.max(0,1-sp*5)*.35:1,d=v[2]*tall+intro*60,y=Math.max(2.5,v[1]+Math.sin(t*.2)*2.4-sy*4+intro*38);
 C.position.set(Math.sin(a)*d,y,Math.cos(a)*d);C.lookAt(0,v[3],0);const off=Math.max(0,1-sp*5);
 if(w>800)C.setViewOffset(w,h,-w*.22*off,0,w,h);else C.setViewOffset(w,h,0,h*.17*off,w,h);
 for(let n=0;n<N;n++){const c=cars[n],q=(c[0]+t*c[1])%300-150;O.rotation.set(0,0,0);O.scale.set(1,1,1);O.position.set(q,.6,42+c[2]);O.updateMatrix();head.setMatrixAt(n,O.matrix);O.position.set(-q,.6,35.4+c[2]);O.updateMatrix();tail.setMatrixAt(n,O.matrix)}head.instanceMatrix.needsUpdate=tail.instanceMatrix.needsUpdate=true;
 dust.rotation.y=t*.04;beacon.visible=calm||t%1.6<.9;R.render(S,C)};
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
size();theme();new MutationObserver(()=>{theme();if(calm)draw(0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
addEventListener('resize',()=>{size();if(calm)draw(0)});
if(calm){draw(0);addEventListener('scroll',()=>draw(0),{passive:true})}else{let t0;R.setAnimationLoop(ms=>{t0??=ms;if(!document.hidden&&(first||scrollY>innerHeight*.12||getComputedStyle(document.documentElement).colorScheme=='light'))draw(ms-t0)})}
box.classList.add('on')};
try{start()}catch(e){console.warn('3D scene not available',e)}
}
