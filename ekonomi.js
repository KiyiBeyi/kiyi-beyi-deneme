// Oyun parası: tutulan balık av bitince Karaköy balıkçı pazarındaki balıkçılara olta balığı diye verilir, parayla dükkândan takım alınır. Fiyatlar oyun içindir, gerçek ürün fiyatı değildir; ₺ kullanıcının isteğiyle yazar, ürün penceresinde not vardır.
import {kayit,yaz,adi,gram,bitenler,sahip} from './harita.js';
import {URUN} from './takim.js';
import {hazirMi,goster,yukle} from './reklam.js';
// kilo başına; lüfer ailesi ve palamut boyuna göre ayrı
const KG={"Defneyaprağı":0,"Çinekop":400,"Sarıkanat":550,"Lüfer":800,"Kofana":900,"Çingene palamutu":180,"Palamut":200,"Torik":260,"İspendek":300,"Levrek":500,"İstavrit":150,"Mezgit":280,"Sardalya":150,"İzmarit":110,"Ada izmariti":120,"Kefal":120};
export const fiyat=b=>Math.max(5,Math.round(gram(b.tur,b.boy)/1000*(KG[adi(b.tur,b.boy)]??200)/5)*5);
export const bin=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,document.documentElement.lang=="en"?",":".");
/** oyun parası: Türkçede ₺1.000, İngilizcede $1,000; rakam aynıdır, kur çevrilmez */
export const imge=()=>document.documentElement.lang=="en"?"$":"₺",tl=n=>imge()+bin(n);
export const para=n=>`<span class="pr" data-pr="${Math.round(n)}" translate="no">${tl(n)}</span>`;
/* dil değişince ekrandaki paralar da değişir */addEventListener("dil",()=>{for(const e of document.querySelectorAll("[data-pr]"))e.textContent=tl(+e.dataset.pr)});
// dükkân: burada yazmayan ürün baştan oyuncunundur
const FIY={"f-zbass":320,"j-zebra":190,"j-pembe":160,"s-beyaz":80,"s-yesil":110,"ka-pembe":140,"c-beyaz":60,"c-sim":70,"c-karides":70,"c-turuncu":90,"y-3":60,"y-23":110,"y-22":100,"y-4":80,"ky-midye":40,"ky-hamsi":50,"ky-fileto":50,"ky-kurt":70,
 "k-uzun":3600,"k-lrf":2400,"k-t39":2600,"k-t42":4200,"m-harbor":1200,"m-rover":1600,"m-ranger":2200,"m-mariner":2700,"m-nomad":3300,"m-workhorse":4000,"m-pixel":1500,"m-sprite":1700,"m-neon":2000,"m-mist":2100,"m-ghost":2400,"m-finesse":2900,"m-candy":3500,"m-aurora":2500,"m-blaze":2900,"m-tidal":3200,"m-venom":3600,"m-reef":4100,"m-shadow":4500,"m-vortex":5000,"m-dune":4500,"m-horizon":5000,"m-sandstorm":5600,"m-breakwater":6300,"m-longshot":6800,"m-tempest":7400,"m-atlas":8000,"m-abyss":5000,"m-kraken":5800,"m-titan":7200,"m-riptide":8000,"m-leviathan":9000,"m-deepforce":10500,"m-magma":12000,"i-018":700,"g-kirmizi":600,"g-tisort":400,"g-keten":650,"g-mavi":600,"g-kazak":900};
export const ucret=u=>FIY[u.id]||0;
export const benim=u=>!ucret(u)||sahip(u.id);
/** Satın alır; biten görevlerin yazılarını döndürür. Para yetmezse null. */
export function satinAl(u,yer){const f=ucret(u);if(benim(u))return[];if(kayit.para<f)return null;kayit.para-=f;kayit.esya.push(u.id);if(yer)kayit.alis[u.id]=yer;if(u.id=="k-lrf"&&!sahip("s-beyaz"))kayit.esya.push("s-beyaz");
 // takılı görünen ürün oyuncunun değilse yenisi takılır
 const t=URUN.find(q=>q.id==kayit.takim[u.bol]);if(u.bol!="kiyafet"&&(!t||!benim(t)))kayit.takim[u.bol]=u.id;
 const y=bitenler();yaz();return y}
/** Dükkânda parası yetmeyene: reklam izle, para kazan. Günde en çok üç kez; ilk iki avda yok */
export const RKP=1000;const gun=()=>new Date().toLocaleDateString("sv"),rkN=()=>kayit.rkl?.g==gun()?kayit.rkl.n:0;
export const rkVar=()=>(kayit.avlar||0)>=2&&rkN()<3&&hazirMi();
export async function rkIzle(){const o=await goster();if(o){kayit.rkl={g:gun(),n:rkN()+1};kayit.para+=RKP;kayit.kazanc=(kayit.kazanc||0)+RKP;yaz()}return o}
/** Buzluk: tezgâhta satılacak balık, türüne göre porsiyonla durur. p: porsiyon, d: değeri, boy: ortalama boy */
export function buzaKoy(L){for(const b of L){const a=adi(b.tur,b.boy),g=gram(b.tur,b.boy),k=kayit.buz[a]||={tur:b.tur,boy:0,n:0,p:0,d:0};k.boy=(k.boy*k.n+b.boy)/(k.n+1);k.n++;k.p+=g<160?.34:Math.max(1,Math.round(g/330));k.d+=fiyat(b)}yaz()}
export const buzSil=()=>{for(const a in kayit.buz)if(kayit.buz[a].p<.05)delete kayit.buz[a]};
/** Pazar: kovadaki balıklar türüne göre toplanır. bitti(kazanç) */
export function tezgah(el,L,bitti){const G=new Map();for(const b of L){const a=adi(b.tur,b.boy),g=G.get(a)||G.set(a,{n:0,gr:0,p:0}).get(a);g.n++;g.gr+=gram(b.tur,b.boy);g.p+=fiyat(b)}const top=[...G.values()].reduce((s,g)=>s+g.p,0),kg=g=>g<1000?g+" gram":(g/1000).toFixed(2).replace(".",",")+" kilo";
 el.innerHTML=`<div class="tzg"><section><p class="sz"><span data-kim>Balıkçı:</span> <q>${top>=900?"Bunlar olta balığı ha! Tezgâhın önüne koyarım, hemen gider.":"Olta balığı mı bu? Ver bakalım, tartalım."}</q></p><ul>${[...G].sort((a,b)=>b[1].p-a[1].p).map(([a,g])=>`<li><b><span>${g.n}</span> <span>${a}</span></b><span>${kg(g.gr)}</span>${para(g.p)}</li>`).join("")}</ul></section><div><p>Balıkçının verdiği para</p>${para(top)}<p class="cz">Cüzdanında</p>${para(kayit.para)}<button class="st">Olta balığı diye ver</button><button class="rk" hidden><span>Reklam izle, iki katını al</span> ${para(top*2)} <span class="op">oyun parası</span></button>${kayit.tz?'<button class="b tz">Tezgâhıma koy</button>':""}<button class="b ev">Verme, eve götür</button></div></div>`;
 el.querySelector(".st").onclick=()=>{kayit.para+=top;kayit.kazanc=(kayit.kazanc||0)+top;kayit.kova=[];yaz();bitti(top)};const tb=el.querySelector(".tz");if(tb)tb.onclick=()=>{buzaKoy(L);kayit.kova=[];yaz();bitti(0,1)};el.querySelector(".ev").onclick=()=>{kayit.kova=[];yaz();bitti(0)};
 /* ödüllü reklam: ilk iki avda teklif edilmez; elde reklam yoksa düğme görünmez */const rk=el.querySelector(".rk"),gor=()=>{if(!rk.isConnected){removeEventListener("reklam",gor);return}rk.hidden=!((kayit.avlar||0)>=2&&top>0&&hazirMi())};addEventListener("reklam",gor);gor();yukle();
 rk.onclick=async()=>{const B=[...el.querySelectorAll("button")];B.forEach(b=>b.disabled=true);const o=await goster();if(!rk.isConnected)return;if(o){removeEventListener("reklam",gor);kayit.para+=top*2;kayit.kazanc=(kayit.kazanc||0)+top*2;kayit.kova=[];yaz();bitti(top*2);return}B.forEach(b=>b.disabled=false);rk.hidden=true;el.querySelector("[data-kim]").closest(".sz").textContent="Reklam bitmedi, ödül verilmedi. Balığını yine satabilirsin."}}
const st=document.createElement("style");st.textContent=`.pr{display:inline-flex;align-items:center;gap:6px;font-weight:700;white-space:nowrap}.op{font-size:.82em;font-weight:500;opacity:.85}.gz{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.tzg{display:grid;grid-template-columns:1.5fr 1fr;gap:22px;align-items:start}.tzg ul{list-style:none;margin:0;padding:0}.tzg .sz{font-size:20px;color:#ffd08a;margin-bottom:6px}.tzg q{quotes:none}.tzg li{display:grid;grid-template-columns:1fr auto 5.2em;gap:14px;align-items:baseline;padding:10px 2px;border-bottom:1px solid #ffffff2b;font-size:19px}.tzg li b{font-size:23px}.tzg li .pr{justify-self:end}.tzg>div{position:sticky;top:0;display:grid;gap:4px}.tzg p{margin:0;font-size:18px;color:#b9c6cb}.tzg>div>.pr{font-size:40px;line-height:1.05}.tzg .cz~.pr{font-size:24px;margin-bottom:8px}.tzg button{height:52px;font-size:20px}.tzg .rk{display:flex;gap:9px;align-items:center;justify-content:center;border-color:#ffb648;color:#ffd08a}.tzg .rk[hidden]{display:none}.tzg button:disabled{opacity:.5}.tzg .st{background:#ffb648;border-color:#ffb648;color:#0b1c26;font-weight:700}
#cuz{margin-left:auto;margin-right:18px;font-size:23px}#hp .cz{font-size:21px;color:#fff}#ha button{padding:0 9px;font-size:16px}.urn.kl9 i img{opacity:.62}#upen .bld{color:#1c6b3c;font-weight:600}#upen .tk.al{background:#ffb648;border-color:#ffb648;color:#0b1c26;display:flex;gap:8px;align-items:center;justify-content:center}#upen .tk:disabled{background:#d8d2c4;border-color:#d8d2c4;color:#4c5f67}#hp .hed .od{white-space:nowrap}`;document.head.append(st);
