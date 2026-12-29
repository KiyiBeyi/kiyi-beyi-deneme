// Yağmurda meydandaki insanlar: kimi şemsiyesini açar, şemsiyesiz yürüyen adımını sıklaştırır. Herkes kendi vaktinde açar, yağmur dinince kendi vaktinde kapatır.
// Kişi yaw 0'da -z'ye bakar, sağı +x. A: iskele.js, kordon.js ve uskudar.js'teki kişi listesi (t: "y" yürüyen, "s" / "q" duran)
export function semsiye({T,V,mt,kavra,birak}){const R=(a,b)=>a+Math.random()*(b-a),DIL=8,YC=.53,BOY=.90;
 // bez: sekiz dilim, teller arasında hafif çökük, etek kavisli; teller aynı ağda, köşe rengiyle koyu
 const bezG=(()=>{const P=[],C=[],I=[],n=DIL*6,m=9,yk=u=>-.235*Math.pow(u,1.85);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=j/m,a=i/n*Math.PI*2,s=Math.pow(Math.sin(a*DIL/2),2),r=YC*u*(1-.085*s*u),k=1-.16*Math.pow(1-s,14);P.push(Math.cos(a)*r,yk(u)-.022*s*u*(1.2-u),Math.sin(a)*r);C.push(k,k,k)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;I.push(o,o+1,o+n+1,o+1,o+n+2,o+n+1)}
  for(let d=0;d<DIL;d++){const a=d/DIL*Math.PI*2,x=Math.cos(a),z=Math.sin(a),b=P.length/3,w=.0028;for(let j=0;j<=6;j++){const u=j/6,y=yk(u)-.006;P.push(x*YC*u-z*w,y,z*YC*u+x*w,x*YC*u+z*w,y,z*YC*u-x*w,x*YC*u,y-.005,z*YC*u);for(let q=0;q<3;q++)C.push(.10,.10,.11);if(j<6)for(let q=0;q<3;q++){const e=b+j*3+q,f=b+j*3+(q+1)%3;I.push(e,f,e+3,f,f+3,e+3)}}}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("color",new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g})();
 const cel=mt([.40,.41,.43],.3,.85),sap=mt([.035,.024,.018],.42),milG=new T.CylinderGeometry(.0048,.0048,BOY+.10,8).translate(0,BOY/2+.02,0),ucG=new T.CylinderGeometry(.002,.0055,.055,8).translate(0,BOY+.085,0),sapG=new T.TubeGeometry(new T.CatmullRomCurve3([[0,.10,0],[0,-.02,0],[0,-.085,0],[.012,-.115,0],[.036,-.122,0],[.056,-.106,0],[.060,-.082,0]].map(p=>V(...p))),26,.0115,10);
 const RENK=[[.012,.012,.014],[.014,.022,.055],[.012,.012,.014],[.105,.012,.018],[.016,.045,.028],[.012,.012,.014],[.30,.24,.15],[.055,.058,.064],[.24,.018,.016],[.03,.06,.11]].map(r=>{const m=mt(r,.52,0,{side:T.DoubleSide,vertexColors:true,clearcoat:.25,clearcoatRoughness:.45});return m});let rn=0;
 const yap=()=>{const g=new T.Group(),b=new T.Mesh(bezG,RENK[rn++%RENK.length]);b.position.y=BOY+.035;b.castShadow=true;g.add(b);for(const[q,m]of[[milG,cel],[ucG,cel],[sapG,sap]])g.add(new T.Mesh(q,m));g.visible=false;g.bez=b;return g};
 // kim taşır: yürüyenlerin üçte ikisi; duranlarda şemsiyeler birbirine girmesin diye yan yana iki kişiden biri
 const dagit=A=>{A.sm9=true;const T9=[];let y=0;for(const a of A){a.sm=null;if(a.t=="y"){a.v0=a.v;if(y++%3!=1)a.sm={}}else if((a.t=="s"||a.t=="q")&&T9.every(b=>Math.hypot(a.x-b.x,a.z-b.z)>1.2)){T9.push(a);a.sm={}}if(a.sm)Object.assign(a.sm,{g:null,o:0,b:R(.6,9),e:R(.75,1.25),r:R(-.05,.05)})}};
 const el=V(0,0,0),uc=V(0,0,0),yon=V(0,0,0),Y=V(0,1,0),yum=x=>x*x*(3-2*x);let son=null,kuru=99;
 const sifir=A=>{for(const a of A){if(a.v0)a.v=a.v0;const s=a.sm;if(!s)continue;s.o=0;s.b=R(.6,9);if(s.g?.visible){s.g.visible=false;birak(a.y,"R")}}};
 return{adim(dt,yag,A){if(A!=son){if(son?.sm9)sifir(son);son=A;kuru=99}if(!A)return;if(!A.sm9)dagit(A);if(yag>.10)kuru=0;else kuru+=dt;const ac=kuru<6;
  for(const a of A){if(a.v0&&!a.sm)a.v+=((ac?a.v0*1.5:a.v0)-a.v)*Math.min(1,dt*.6);const s=a.sm;if(!s)continue;
   if(ac!=s.ac){s.ac=ac;s.b=ac?R(.6,9):R(1,12)}s.b-=dt;if(s.b<0)s.o=ac?Math.min(1,s.o+dt/s.e):Math.max(0,s.o-dt/s.e);
   if(s.o<=0){if(s.g?.visible){s.g.visible=false;birak(a.y,"R")}continue}if(!a.y.g.visible)continue;if(!s.g){s.g=yap();a.y.g.add(s.g)}
   // önce el kalkar, sonra bez açılır
   const k=yum(Math.min(1,s.o/.55)),f=yum(Math.max(0,(s.o-.40)/.60)),sal=a.t=="y"?Math.sin(a.a*2)*.008:0;el.set(.24-.05*k,.84+.30*k+sal,-.06-.17*k);uc.set(.06+s.r,2.06+sal,-.03);yon.copy(uc).sub(el).normalize().lerp(V(.05,.35,-1).normalize(),(1-k)*.9).normalize();
   s.g.visible=true;s.g.position.copy(el);s.g.quaternion.setFromUnitVectors(Y,yon);s.g.bez.scale.set(.09+.91*f,1+1.35*(1-f),.09+.91*f);kavra(a.y,"R",el,yon)}},
  durum:()=>son?{kisi:son.length,tasiyan:son.filter(a=>a.sm).length,acik:son.filter(a=>a.sm?.o>=1).length}:null}}
