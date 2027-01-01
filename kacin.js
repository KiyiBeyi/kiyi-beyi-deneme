// Kimse eşyanın ya da başkasının içinden geçmez: yürüyen, önündeki engeli bir adım önceden görüp yana açılır; yine de değerse yumuşakça itilir.
import {ENGEL9} from './engel.js';
/** L: kişiler {x,z,...}; mera: engel listesi; dt; ek: o anki ek engeller [x,z,yarı en,yarı derinlik] (oyuncu ve eşyası, araba).
 *  a.serbest: sahnesi olan kişi (fotoğraf çektiren, sana yemek veren) itilmez, yolu kendi bellidir. a.sabit: yerinden oynamaz */
export function kacin(L,mera,dt,ek=[]){const E=ENGEL9[mera]||[],n=L.length;if(!(dt>0))return;
 for(const a of L){if(a.gizli||a.sabit){a.kx=null;continue}if(a.serbest){a.kx=a.x;a.kz=a.z;continue}const ilk=a.kx==null,vx=ilk?0:(a.x-a.kx)/dt,vz=ilk?0:(a.z-a.kz)/dt,hz=Math.hypot(vx,vz);
  if(!ilk&&hz>6){a.kx=a.x;a.kz=a.z;continue}
  if(hz>.2){const ux=vx/hz,uz=vz/hz,nx=-uz,nz=ux;let en=9,yan=0;
   const bak=(x,z,w,d,pay)=>{const rx=x-a.x,rz=z-a.z;if(Math.abs(rx)>w+2.4||Math.abs(rz)>d+2.4)return;const on=rx*ux+rz*uz,kal=Math.abs(ux)*w+Math.abs(uz)*d,c=rx*nx+rz*nz,hl=Math.abs(nx)*w+Math.abs(nz)*d+pay;const m=on-kal;if(m>1.5||on+kal<-.1||Math.abs(c)>=hl)return;if(m<en){en=m;let y=Math.abs(c)<.06?(a.ks||1):c>0?-1:1;/* kenardaki eşyanın deniz yanına geçilmez, orada sıkışılır: hep kara yanından dolaşılır */if(nz*y<-.3&&z<2)y=-y;yan=y}};
   for(const e of E)bak(e[0],e[1],e[2],e[3],.38);for(const e of ek)bak(e[0],e[1],e[2],e[3],.38);
   for(const q of L)if(q!==a&&!q.gizli&&!(a.es&&a.es===q)){const qx=q.kx==null?0:(q.x-q.kx)/dt;const ay=qx*ux>.2;if(!(ay&&Math.abs(qx)>hz*.9))bak(q.x,q.z,.10,.10,q.sabit?.64:.54)}
   if(yan){if(a.ks&&a.ks!=yan&&a.kt>0)yan=a.ks;a.ks=yan;a.kt=.6;const s=Math.min(1,(1.6-Math.max(0,en))/1.1)*.95*dt;a.x+=nx*yan*s;a.z+=nz*yan*s}else if((a.kt=(a.kt||0)-dt)<0)a.ks=0}
  {const it=(x,z,w,d)=>{const dx=a.x-x,dz=a.z-z,px=w+.26-Math.abs(dx),pz=d+.26-Math.abs(dz);if(px<=0||pz<=0)return;const u=ilk?9:2.4*dt,zy=dz>=0||z<2?1:-1;if(pz<px||hz>.2&&pz<px*2.5)a.z+=zy*Math.min(u,zy==(dz>=0?1:-1)?pz:2*d+.52-pz);else a.x+=(dx>=0?1:-1)*Math.min(u,px)};for(let k=0;k<(ilk?4:1);k++){for(const e of E)it(...e);for(const e of ek)it(...e)}}}
 for(let i=0;i<n;i++){const a=L[i];if(a.gizli)continue;for(let j=i+1;j<n;j++){const b=L[j];if(b.gizli||a.sabit&&b.sabit)continue;const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d>=.52)continue;const u=Math.min((d<.45?2.6:1.1)*dt,.52-d),X=d>.02?dx/d:0,Z=d>.02?dz/d:1,p=a.sabit||a.serbest?0:b.sabit||b.serbest?1:.5;a.x-=X*u*p;a.z-=Z*u*p;b.x+=X*u*(1-p);b.z+=Z*u*(1-p)}}
 for(const a of L)if(!a.gizli&&!a.sabit&&!a.serbest){a.z=Math.max(.42,a.z);a.kx=a.x;a.kz=a.z}}
