// Kurşun arkası takımı: gezer kurşun önde, köstek ve yemli iğne arkasında. Atış, kullanıcının ağır çekim videosundaki gibidir.
// KOSTEK: askıda görünen köstek boyu (m). Gerçek takımın ölçüsü kullanıcıdan gelince buradan değişir.
export const KOSTEK=.46;
export function kursun({T,V,mt,doku,alm,yem1}){
 const kur=doku(mt([.16,.165,.175],.48,.7),70,.0010),ip=new T.MeshBasicMaterial({color:0xc9d4d6,transparent:true,opacity:.65}),bon=mt([.55,.04,.03],.35),M=(g,m,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;return q};
 // yerel +Z kamış ucuna bakar
 const kursG=()=>{const g=new T.Group(),L=[[0,-.034],[.004,-.033],[.0095,-.022],[.0125,-.006],[.0115,.010],[.007,.026],[.003,.034],[0,.034]].map(([r,y])=>new T.Vector2(r,y)),b=M(new T.LatheGeometry(L,18).rotateX(Math.PI/2),kur,0,0,0);g.add(b,M(new T.SphereGeometry(.0036,10,8),bon,0,0,-.039),M(new T.CylinderGeometry(.0016,.0016,.014,8).rotateX(Math.PI/2),alm,0,0,-.050));return g},
  kos=n=>M(new T.CylinderGeometry(.0006,.0006,n,5).rotateX(Math.PI/2),ip,0,0,-.057-n/2);
 const igne=()=>{const c=new T.CatmullRomCurve3([V(0,.012,0),V(0,-.012,0),V(.002,-.019,0),V(.0075,-.0205,0),V(.0105,-.015,0),V(.0102,-.008,0)]),g=new T.Group();g.add(M(new T.TubeGeometry(c,22,.0008,6),alm,0,0,0),M(new T.TorusGeometry(.0018,.0005,5,12),alm,0,.0138,0));return g};
 function rig(tur){const g=new T.Group(),as=new T.Group(),ba=new T.Group(),k=kursG();as.add(k,kos(KOSTEK));const u=new T.Group();u.position.z=-.057-KOSTEK;u.rotation.x=Math.PI/2;const y=yem1(tur,0);u.add(igne(),y);as.add(u);
  // balık üstündeyken kurşun köstek boyu yukarıda kalır
  const k2=kursG();k2.position.z=KOSTEK-.10;ba.add(k2);ba.visible=false;g.add(as,ba);g.userData={as,ba};return g}
 return{rig}}
/** kamışın rulodaki duruşu: dibi yerde, rulo üstünden geçer. ry, rz: borunun yüksekliği ve uzaklığı */
export function dayali(ry,rz,dip=1.4,sap=.60){const h=ry+.075-.02,a=Math.atan2(h,dip-rz);return{a,y:.02+Math.sin(a)*sap,z:dip-Math.cos(a)*sap}}
