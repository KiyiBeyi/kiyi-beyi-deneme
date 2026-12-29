// Yaya: yolun ucunda yavaşlayıp döner, önündeki engelin (büfe, araba, bank, direk) ve duran kişinin etrafından dolaşır. Dönen değer yürüyüşün büyüklüğü (0-1)
// E: engeller [x, z, yarı en, yarı derinlik], A: bütün kişiler
export function gezin(a,dt,sol,sag,E=[],A=[]){if(a.z0==null){a.z0=a.z;/* kimse engelin içinde doğmaz */for(const[x,z,g,k]of E)if(Math.abs(a.x-x)<g+.4&&Math.abs(a.z-z)<k+.4)a.x=x+(a.x<x?-1:1)*(g+1.2)}if(a.x>sag)a.d=-1;if(a.x<sol)a.d=1;let hz=a.z0;
 for(const[x,z,g,k]of E){const on=(x-a.x)*a.d;if(on>-g-.5&&on<g+3.6&&Math.abs(a.z0-z)<k+.42)hz=z+(a.z0<z?-1:1)*(k+.45)}
 for(const q of A){if(q===a)continue;const on=(q.x-a.x)*a.d,y=q.z-a.z;if(on>-.2&&on<2.4&&Math.abs(y)<.62){const s=y>0||(y===0&&a.d>0)?-1:1;if(Math.abs(hz-q.z)<.7){/* kişiden kaçarken engele girmez: öbür yandan geçer */const dolu=y=>E.some(([x,z,g,k])=>Math.abs(q.x-x)<g+1.2&&Math.abs(y-z)<k+.35),u=q.z+s*.72;hz=dolu(u)?q.z-s*.72:u}}}
 const vz=Math.max(-.6,Math.min(.6,(hz-a.z)*1.3)),h=Math.atan2(-a.d,-vz),f=Math.atan2(Math.sin(h-a.yon),Math.cos(h-a.yon)),d=Math.max(-2.6*dt,Math.min(2.6*dt,f*Math.min(1,dt*5)));a.yon+=d;const M=Math.abs(f),hd=M>1.2?.12:1-M*.5;a.hz=(a.hz??1)+(hd-(a.hz??1))*Math.min(1,dt*4);
 a.x-=Math.sin(a.yon)*a.v*a.hz*dt;a.z-=Math.cos(a.yon)*a.v*a.hz*dt;a.a+=dt*4.86*Math.max(a.v*a.hz,Math.abs(d)/dt*.16);return Math.max(.35,Math.min(1,a.hz*1.15))}
