// Oltaların dolanması: atılan takım yandakinin misinasının üstünden geçtiyse sararken ona takılır.
// Sıra: takılma ve uyarı, birlikte ağır ağır sarma, komşunun yanına gelmesi, birlikte çözme, teşekkür, herkes yerine.
export function dolas({T,V,sc,K,SOS,titre,vurus,yaz}){let D=null;const R=(a,b)=>a+Math.random()*(b-a),sec=a=>a[Math.floor(Math.random()*a.length)],yum=t=>{t=K(t,0,1);return t*t*(3-2*t)};
 const S1=[[["k","Hoop! Benim oltama takıldı! Yavaş sar, takımım kopmasın."],["b","Kusura bakma abi, yavaş yavaş alıyorum."]],[["k","Dur dur, karıştık! Ağır sar, ben de sarıyorum."],["b","Tamam abi, beraber alalım."]]],
  S2=[[["k","Dur geliyorum, beraber çözelim."]],[["k","Kesme sakın, geliyorum. Çözeriz."]]],
  S3=[[["k","Seninki benimkinin altından geçmiş."],["b","Ben ucunu tutayım, sen çöz."],["k","Hah, çıktı işte!"]],[["b","Fena dolanmış."],["k","Bunun daha beterini gördük. Şu ucu tut."],["k","Tamamdır, açıldı."]]],
  S4=[[["b","Eyvallah abi, sağ ol."],["k","Ne demek, rastgele!"]],[["b","Hakkını helal et, teşekkürler."],["k","Olur öyle şeyler. Hadi rastgele."]]];
 // karışık misina yumağı ve iki kurşun
 const Y=new T.Group(),ym=new T.LineBasicMaterial({color:0xdfe8e0,transparent:true,opacity:.85}),kr=new T.MeshStandardMaterial({color:0x565a5e,roughness:.55,metalness:.7});for(let k=0;k<3;k++){const p=[];for(let i=0;i<110;i++){const u=i*.47+k*2;p.push(V(Math.sin(u*1.3+k)*.034*(1+.4*Math.sin(u*.31)),Math.sin(u*.93)*.040,Math.cos(u*1.71)*.026))}Y.add(new T.Line(new T.BufferGeometry().setFromPoints(p),ym))}
 for(const x of[-.02,.024]){const b=new T.Mesh(new T.SphereGeometry(.0095,14,12),kr);b.scale.y=2.1;b.position.set(x,-.13-x,0);Y.add(b,new T.Line(new T.BufferGeometry().setFromPoints([V(x*.4,-.02,0),V(x,-.115-x,0)]),ym))}Y.visible=false;sc.add(Y);
 const soz=L=>{D.L=[...L];D.st=0},sozAdim=dt=>{D.st-=dt;if(D.st<0&&D.L.length)D.st=SOS().de(D.L.shift());else if(D.st<0&&!D.sus){D.sus=1;SOS().de(null)}if(D.L.length)D.sus=0;return!D.L.length&&D.st<0};
 const bitir=()=>{const q=D.q;q.x=D.x0;q.z=D.z0;q.yon=D.y0;q.yu=null;q.dl=null;q.d="geri";q.sz=q.savur?5.2:0;q.th0=-.16;Y.visible=false;SOS().de(null);D=null};
 const yuru=(q,x,z,dt)=>{const dx=x-q.x,dz=z-q.z,l=Math.hypot(dx,dz);if(l<.03)return true;const h=Math.atan2(-dx,-dz),v=Math.min(l,dt*1.15);q.x+=dx/l*v;q.z+=dz/l*v;q.yon+=Math.atan2(Math.sin(h-q.yon),Math.cos(h-q.yon))*Math.min(1,dt*6);q.yu=(q.yu||0)+v*4.9;return false},don=(q,h,dt)=>{const f=Math.atan2(Math.sin(h-q.yon),Math.cos(h-q.yon));q.yon+=f*Math.min(1,dt*5);q.yu=null;return Math.abs(f)<.08};
 return{get D(){return D},Y,bitir:()=>{D&&bitir()},
  /** oyuncunun misinası bekleyen bir komşununkini kesiyor mu; kesişme uzaklığı döner */
  kesis(U,aci,uz){for(const q of U.A){if(q.t!="f"||q.d!="bek"||!q.savur)continue;const x=q.x+U.G.position.x,z=q.z+U.G.position.z,a=[Math.sin(aci),-Math.cos(aci)],b=[-Math.sin(q.yon),-Math.cos(q.yon)],k=a[0]*-b[1]+b[0]*a[1];if(Math.abs(k)<.02)continue;const s=(x*-b[1]+b[0]*z)/k,w=(a[0]*z-a[1]*x)/k;if(s>6&&w>1&&w<34&&uz>s-1.6&&uz<s+.7)return{q,s}}return null},
  basla(U,q,F){D={U,q,f:0,u:0,x0:q.x,z0:q.z,y0:q.yon,L:[],st:0,s:Math.sign(q.x+U.G.position.x)||1};q.d="dol";q.sz=0;q.dl={f:0,p:F.p};soz(sec(S1));titre([60,40,90]);vurus(150,.16,.25,"sine")},
  /** döner: "sar" (birlikte sarma), "bekle", "bitti" (oyuncu yeniden atabilir) */
  adim(dt,F,bas){if(!D)return null;const{q,U}=D;D.u+=dt;const son=sozAdim(dt);q.dl.p=F?.p||q.dl.p;q.dl.bas=bas;
   if(D.f==0){if(D.u>1.4){D.f=1;q.dl.f=1}return"bekle"}
   if(D.f==1){if(F.uz>3.6)return"sar";if(!son)return"bekle";D.f=2;D.u=0;D.yl=0;q.dl.f=2;soz(sec(S2))}
   const gz=U.G.position.z,px=-U.G.position.x+D.s*.66,arka=1.45-gz,P=V(D.s>0?.24:-.30,1.17,-.36);
   if(D.f==2){const Q=[[q.x,arka],[px,arka],[px,.12-gz]][D.yl];if(D.yl==0?yuru(q,D.x0,arka,dt):yuru(q,Q[0],Q[1],dt))D.yl++;if(D.yl>2){D.f=3;D.u=0;q.dl.f=3;soz(sec(S3))}}
   if(D.f==3){don(q,Math.atan2(-(P.x-D.s*.66),-(P.z-.12)),dt)}
   if(D.f==2||D.f==3){D.p??=F.p.clone();D.p.lerp(P,1-Math.exp(-dt*2.2));F.p.copy(D.p);F.p.x+=Math.sin(D.u*3.1)*.006;F.p.y+=Math.sin(D.u*4.3)*.006;Y.visible=true;Y.position.copy(F.p);const c=D.f==3?yum((D.u-2.5)/5):0;Y.scale.set(1-.75*c,1,1-.75*c);Y.rotation.y=D.u*.5;if(D.f==3&&son&&D.u>6){D.f=4;D.u=0;D.yl=0;q.dl.f=4;Y.visible=false;soz(sec(S4));titre(30);return"bitti"}return"coz"}
   if(D.f==4){if(D.u<1.6)return null;if(D.yl==0?yuru(q,q.x,arka,dt):D.yl==1?yuru(q,D.x0,arka,dt):D.yl==2?yuru(q,D.x0,D.z0,dt):don(q,D.y0,dt))D.yl++;if(D.yl>3&&son)bitir()}return null}}}
