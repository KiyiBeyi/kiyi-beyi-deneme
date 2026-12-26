// Kurşun arkası takımı: gezer kurşun önde, bedenin ucunda 7,5 cm maket balık arkasında. Atış, kullanıcının ağır çekim videosundaki gibidir.
// KOSTEK: askıda görünen köstek boyu (m). Gerçek takımın ölçüsü kullanıcıdan gelince buradan değişir.
export const KOSTEK=.46;
export function kursun({T,V,mt,doku,alm,maket}){
 const kur=doku(mt([.16,.165,.175],.48,.7),70,.0010),ip=new T.MeshBasicMaterial({color:0xc9d4d6,transparent:true,opacity:.65}),bon=mt([.55,.04,.03],.35),M=(g,m,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;return q};
 // yerel +Z kamış ucuna bakar
 const kursG=()=>{const g=new T.Group(),L=[[0,-.034],[.004,-.033],[.0095,-.022],[.0125,-.006],[.0115,.010],[.007,.026],[.003,.034],[0,.034]].map(([r,y])=>new T.Vector2(r,y)),b=M(new T.LatheGeometry(L,18).rotateX(Math.PI/2),kur,0,0,0);g.add(b,M(new T.SphereGeometry(.0036,10,8),bon,0,0,-.039),M(new T.CylinderGeometry(.0016,.0016,.014,8).rotateX(Math.PI/2),alm,0,0,-.050));return g},
  kos=n=>M(new T.CylinderGeometry(.0006,.0006,n,5).rotateX(Math.PI/2),ip,0,0,-.057-n/2);
 function rig(u9){const g=new T.Group(),as=new T.Group(),ba=new T.Group(),k=kursG();as.add(k,kos(KOSTEK));const u=new T.Group();u.position.z=-.057-KOSTEK-.037;const y=maket(u9);y.scale.setScalar(.625);u.add(y);as.add(u);
  // balık üstündeyken kurşun köstek boyu yukarıda kalır
  const k2=kursG();k2.position.z=KOSTEK-.10;ba.add(k2);const y2=maket(u9);y2.scale.setScalar(.625);y2.position.set(0,0,-.041);ba.add(y2);ba.visible=false;g.add(as,ba);g.userData={as,ba};return g}
 return{rig}}
