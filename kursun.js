// Kurşun arkası takımı, kullanıcının fotoğrafı ve tarifiyle: en altta surf kurşunu, üstünde sert telli aparat (tepesine makineden gelen ip bağlanır),
// aparatın ortasındaki fırdöndüden bir kamış boyu beden, bedenin ucunda klipsle 7-8 cm maket. Beden ve maket serbesttir: beklerken sarkar, atışta kurşunun ardından gelir.
export const BEDEN=3.9;
export function kursun({T,V,mt,doku,alm,maket}){
 const kur=doku(mt([.36,.37,.385],.52,.75),46,.0016),ip=new T.LineBasicMaterial({color:0x2a3134,transparent:true,opacity:.8}),tel=mt([.62,.63,.64],.25,1),mak=mt([.018,.018,.020],.55),M=(g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;return q},cy=(a,b,n,k=10)=>new T.CylinderGeometry(a,b,n,k).rotateX(Math.PI/2),hal=(r,k)=>new T.TorusGeometry(r,k,8,18);
 // yerel +Z ip yönü (yukarı). Göz +.063'te: ip oraya bağlanır
 const FZ=-.020; // fırdöndünün yeri
 const kursG=()=>{const g=new T.Group(),L=[[0,-.098],[.0125,-.098],[.0165,-.095],[.0172,-.088],[.0168,-.045],[.0150,-.034],[.0085,-.019],[.0050,-.013],[.0032,-.008],[0,-.007]].map(([r,y])=>new T.Vector2(r,y));g.add(M(new T.LatheGeometry(L,26).rotateX(Math.PI/2),kur),M(hal(.0042,.0011).rotateY(Math.PI/2),tel,0,0,-.004));return g};
 const aparat=()=>{const g=new T.Group();g.add(M(hal(.0042,.0011).rotateY(Math.PI/2),tel,0,0,.063),M(cy(.0011,.0011,.142),tel,0,0,-.010),M(cy(.0034,.0040,.030),mak,0,0,.040),M(cy(.0040,.0034,.022),mak,0,0,-.052));
  // fırdöndü: boncuk gövde ve yana bakan halkası, altta üstte küçük stoper
  g.add(M(cy(.0032,.0032,.010),tel,0,0,FZ),M(hal(.0034,.0010),tel,.0062,0,FZ),M(new T.SphereGeometry(.0026,10,8),mak,0,0,FZ+.009),M(new T.SphereGeometry(.0026,10,8),mak,0,0,FZ-.009),M(hal(.0040,.0010),tel,0,0,-.079));return g};
 const mak9=u=>{const g=new T.Group(),y=maket(u);y.scale.setScalar(.625);y.position.z=-.047;g.add(M(hal(.0030,.0008).rotateY(Math.PI/2),tel,0,0,-.003),y);return g};// başı +Z'de, klipsi 0'da
 const NB=22;const ipG=()=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(NB*3),3));const l=new T.Line(g,ip);l.frustumCulled=false;return l};
 function rig(u9){const g=new T.Group(),as=new T.Group(),ba=new T.Group();const k=kursG();k.position.z=-.083;as.add(aparat(),k);const mk=mak9(u9),bd=ipG();as.add(mk,bd);
  // balık üstündeyken: maket balığın ağzında, aparat ile kurşun bedenin öbür ucunda, ipin üstünde
  const y2=maket(u9);y2.scale.setScalar(.625);y2.position.set(0,0,-.041);const ust=new T.Group(),k2=kursG(),as2=new T.Group();ust.add(aparat());k2.position.z=0;as2.add(k2);ust.add(as2);as2.position.z=-.083;ba.add(y2,ust);ba.visible=false;g.add(as,ba);g.userData={as,ba,mk,bd,ust,as2,p:null,v:V(0,0,0),s:null};return g}
 const S=V(0,0,0),dg=V(0,0,0),h1=V(0,0,0),sv=V(0,0,0),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),Y=V(0,1,0),c1=V(0,0,0),c2=V(0,0,0);
 /** her karede: bedenin ucundaki maketi yürütür. uc: kamış ucu, su: su yüksekliği, kenar: rıhtım kenarının z'si */
 function adim(g,dt,uc,su,kenar=-1.1){const u=g.userData;dt=Math.min(dt,.05);if(u.as.visible){u.as.updateWorldMatrix(true,false);S.set(.0090,0,FZ).applyMatrix4(u.as.matrixWorld);if(!u.p||u.p.distanceTo(S)>BEDEN*2.2){u.p=S.clone().add(h1.set(0,-BEDEN,0));u.v.set(0,0,0);u.s=S.clone()}
   sv.subVectors(S,u.s).divideScalar(Math.max(dt,.001)).clampLength(0,45);const N=4,h=dt/N;for(let i=0;i<N;i++){const y0=u.p.z>kenar?.025:su+.01,suda=u.p.y<=y0+.004;u.v.y-=9.8*h;u.v.multiplyScalar(Math.exp(-h*(suda?7:.9)));u.p.addScaledVector(u.v,h);if(u.p.y<y0){u.p.y=y0;if(u.v.y<0)u.v.y=0}h1.lerpVectors(u.s,S,(i+1)/N);dg.subVectors(u.p,h1);const l=dg.length();if(l>BEDEN){dg.divideScalar(l);u.p.copy(h1).addScaledVector(dg,BEDEN);const r=c1.subVectors(u.v,sv).dot(dg);if(r>0)u.v.addScaledVector(dg,-r)}}
   u.s.copy(S);dg.subVectors(S,u.p);const l=dg.length()||1,bol=Math.max(0,BEDEN-l);dg.divideScalar(l);
   // gevşek beden: maket yatar, gerginse ipe doğru bakar
   if(bol>.25)h1.set(dg.x,0,dg.z).normalize().lerp(dg,.12).normalize();else h1.copy(dg);c2.copy(Math.abs(h1.y)>.95?c2.set(1,0,0):Y);c1.crossVectors(c2,h1).normalize();c2.crossVectors(h1,c1);q1.setFromRotationMatrix(m1.makeBasis(c1,c2,h1));u.q?u.q.slerp(q1,1-Math.exp(-dt*9)):u.q=q1.clone();u.as.getWorldQuaternion(q2).invert();u.mk.quaternion.copy(q2).multiply(u.q);u.mk.position.copy(u.p);u.as.worldToLocal(u.mk.position);
   const a=u.bd.geometry.attributes.position,sg=Math.min(1.2,Math.sqrt(bol*l)*.42);for(let i=0;i<NB;i++){const e=i/(NB-1);h1.lerpVectors(S,u.p,e);h1.y=Math.max(h1.y-Math.sin(e*Math.PI)*sg,h1.z>kenar?.01:su);u.as.worldToLocal(h1);a.setXYZ(i,h1.x,h1.y,h1.z)}a.needsUpdate=true}
  else{u.p=null;u.ba.updateWorldMatrix(true,false);h1.copy(uc);u.ba.worldToLocal(h1);const d=Math.min(BEDEN,h1.length()-.16);u.ust.visible=d>.35;u.ust.position.copy(h1).normalize().multiplyScalar(d);u.ust.quaternion.setFromUnitVectors(c1.set(0,0,1),c2.copy(h1).normalize());u.ust.updateWorldMatrix(true,false);u.ust.getWorldQuaternion(q2).invert();u.as2.quaternion.copy(q2).multiply(q1.setFromUnitVectors(c1.set(0,0,1),Y))}}
 /** ürün resmi: fotoğraftaki gibi, aparat dik, beden yana, ucunda maket (beden kısaltılmış gösterilir) */
 function resim(u9,n=.20){const g=new T.Group(),d=new T.Group(),k=kursG();k.position.z=-.083;d.add(aparat(),k);d.rotation.x=-Math.PI/2;const m=mak9(u9);m.rotation.y=Math.PI/2;m.position.set(-.010-n,FZ,0);const b=M(new T.CylinderGeometry(.0007,.0007,n,6).rotateZ(Math.PI/2),mak,-.010-n/2,FZ,0);g.add(d,m,b);d.children[0].children[5].position.x*=-1;return g}
 return{rig,adim,resim}}
