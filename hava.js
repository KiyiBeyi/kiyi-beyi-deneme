// Hava döngüsü: açık → bulutlanır → 5-6 dakika yağar → diner → güneş çıkar, yerler ağır ağır kurur.
// Kışın bulut dağılmaz, yer ıslak kalır. Süreler saniyedir. yag: yağmur, bulut: kapalılık, islak: yerin ıslaklığı (hepsi 0-1)
const R=(a,b)=>a+Math.random()*(b-a),yon=(a,b,h)=>a<b?Math.min(b,a+h):Math.max(b,a-h);
export const YAGIS=[.55,.18,.65,.80];   // her açık havanın sonunda yağmur gelme ihtimali: ilkbahar, yaz, sonbahar, kış
export function hava(){const h={yag:0,bulut:0,islak:0,evre:"acik",kalan:0,guc:.7,mev:2};let t=0;
 h.basla=(mevsim,kapali)=>{const kis=mevsim==3;h.mev=mevsim;h.evre="acik";h.yag=0;h.bulut=kis||kapali?.9:0;h.islak=kis||kapali?.85:0;h.kapali=kis||kapali;h.kalan=h.kapali?R(15,50):R(100,240);h.ilk=true};
 h.adim=dt=>{t+=dt;h.kalan-=dt;const kis=h.kapali;
  if(h.kalan<0){if(h.evre=="acik"){if(h.ilk&&kis||Math.random()<YAGIS[h.mev]){h.evre="bulut";h.kalan=kis?8:45}else h.kalan=R(150,300);h.ilk=false}
   else if(h.evre=="bulut"){h.evre="yagmur";h.kalan=R(300,360);h.guc=R(.55,.95)}
   else if(h.evre=="yagmur"){h.evre="acik";h.kalan=R(420,720)}}
  const Y=h.evre=="yagmur",dal=.86+.14*Math.sin(t*.11)+.10*Math.sin(t*.043+1.7);
  h.yag=yon(h.yag,Y?Math.min(1,h.guc*dal):0,dt/(Y?22:30));h.bulut=yon(h.bulut,Y||h.evre=="bulut"?1:kis?.9:h.yag>.05?1:0,dt/(h.evre=="acik"?75:40));
  // yağarken ıslanır; güneş çıktıkça kurur, kapalı havada ıslak kalır
  h.islak=h.yag>.05?yon(h.islak,1,dt*h.yag/45):yon(h.islak,kis?.72:0,dt*(kis?.0006:(1-h.bulut)/230));return h};
 return h}
