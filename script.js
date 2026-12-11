import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
const cv=document.getElementById("bg"),r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));
const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(60,1,.1,100);c.position.z=12;
s.add(new THREE.AmbientLight(0xffffff,.8));const L=new THREE.DirectionalLight(0xffffff,1.2);L.position.set(5,8,10);s.add(L);
const geos=[new THREE.BoxGeometry(1,1,1),new THREE.IcosahedronGeometry(.8),new THREE.TorusGeometry(.7,.25,16,40),new THREE.OctahedronGeometry(.9),new THREE.ConeGeometry(.7,1.4,4)];
const cols=[0x6c8cff,0xff8c6c,0x7be0a8,0xf2c94c,0xb48cff],m=[];
for(let i=0;i<22;i++){const o=new THREE.Mesh(geos[i%5],new THREE.MeshStandardMaterial({color:cols[i%5],roughness:.5,metalness:.1,flatShading:true}));
o.position.set((Math.random()-.5)*26,(Math.random()-.5)*18,-Math.random()*10-1);o.userData={v:Math.random()*.01+.003,f:Math.random()*2};s.add(o);m.push(o)}
let mx=0,my=0,sy=0;
addEventListener("mousemove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
addEventListener("scroll",()=>sy=scrollY);
function rs(){r.setSize(innerWidth,innerHeight);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()}rs();addEventListener("resize",rs);
const t0=performance.now();
(function a(){const t=(performance.now()-t0)/1000;
m.forEach(o=>{o.rotation.x+=o.userData.v;o.rotation.y+=o.userData.v*1.4;o.position.y+=Math.sin(t+o.userData.f)*.003});
c.position.x+=(mx*3-c.position.x)*.05;c.position.y+=(-my*2-sy*.004-c.position.y)*.05;c.lookAt(0,-sy*.004,0);
r.render(s,c);requestAnimationFrame(a)})();

document.querySelectorAll(".note,.card").forEach(el=>{
 el.classList.add("tilt");
 el.addEventListener("mousemove",e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  el.style.transform=`perspective(800px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.03)`});
 el.addEventListener("mouseleave",()=>el.style.transform="")});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.15});
document.querySelectorAll("section h2,.card,.cover>div").forEach(e=>{e.classList.add("reveal");io.observe(e)});