// Haftanın trofesi: pazartesiden pazara, tutulan en ağır balıkla sıralama. Rakipler kıyının oyundaki balıkçılarıdır, gerçek oyuncu değildir (ekranda da yazar);
// gerçek oyuncularla sıralama sunucu ister, bkz. GELISTIRME-NOTLARI.md. Rakiplerin balığı haftanın numarasından hesaplanır ve gün geçtikçe büyür: telefon kapalıyken de yarış sürer.
import {kayit,yaz,adi,gram} from './harita.js';
import {para,tl} from './ekonomi.js';
import {oyuncu} from './profil.js';
const RK=["Kemal Usta","Sarı Hüseyin","Neriman Abla","Lodos Ali","Kasketli Rıza","Hatice Teyze","Genç Emre","Bahriyeli Nuri","Köprülü Cemal"],ODUL=[1500,900,500],GUN=864e5;
/** haftanın numarası: pazartesi 00.00'da artar (telefonun saatiyle) */
export const hafta=(d=new Date())=>Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()-new Date(d).getTimezoneOffset()*6e4+3*GUN)/GUN/7);
const zar=(a,b)=>{let k=Math.imul(a*73856093^b*19349663,2246822519)>>>0;k^=k>>>13;k=Math.imul(k,3266489917)>>>0;return((k^k>>>16)>>>0)/4294967296};
/** rakibin o ana kadarki en iyi balığı: haftada 4 kez denize çıkar, her seferinde daha irisini tutabilir */
function rakip(h,i,gecen){let en=null;for(let k=0;k<4;k++){if(zar(h*9+i,k*7+1)*7>gecen)continue;const u=zar(h*9+i,k*7+2),t=zar(h*9+i,k*7+3)<.62?"lufer":"palamut",q=zar(h*9+i,k*7+4)*4,boy=t=="lufer"?15+Math.pow(u,1.7)*28+q:28+Math.pow(u,1.7)*26+q,b={t,b:Math.round(boy*10)/10};b.gr=gram(b.t,b.b);if(!en||b.gr>en.gr)en=b}return en}
const gecenGun=(d=new Date())=>(d.getDay()+6)%7+(d.getHours()*60+d.getMinutes())/1440;
/** sıralama; h: hafta, g: haftanın kaç günü geçti */
export function liste(h=hafta(),g=gecenGun(),ben=kayit.hf?.h==h?kayit.hf.en:null){const L=RK.map((ad,i)=>({ad,...rakip(h,i,g)})).filter(x=>x.t);if(ben)L.push({ad:oyuncu()||"Sen",ben:1,...ben});L.sort((a,b)=>b.gr-a.gr);return L}
export const siram=()=>{const L=liste(),i=L.findIndex(x=>x.ben);return i<0?0:i+1};
/** kovaya giren her yasal balıkta çağrılır; sıra yükseldiyse yazısını döndürür */
export function tuttu(b){const h=hafta(),e=siram(),g=gram(b.tur,b.boy);if(kayit.hf?.h!=h){bitir();kayit.hf={h,en:null}}if(kayit.hf.en&&kayit.hf.en.gr>=g)return[];kayit.hf.en={t:b.tur,b:b.boy,gr:g};yaz();const s=siram();return s&&(!e||s<e)&&s<=5?["Haftanın trofesinde "+s+". sıradasın"]:[]}
/** geçen haftanın ödülü bir kez verilir */
export function bitir(){const k=kayit.hf;if(!k||k.h>=hafta()||k.od)return null;k.od=1;let r=null;if(k.en){const i=liste(k.h,7,k.en).findIndex(x=>x.ben);if(i<3){kayit.para+=ODUL[i];kayit.kazanc=(kayit.kazanc||0)+ODUL[i];r={s:i+1,p:ODUL[i]}}}yaz();return r}
const ka=s=>String(s).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";"),vir=x=>document.documentElement.lang=="en"?String(x):String(x).replace(".",",");
export function tablo(){const L=liste(),n=Math.max(1,Math.ceil(7-gecenGun()));return`<section class="yrs"><h4>Haftanın trofesi</h4><p class="yk">Bu hafta kovana koyduğun en ağır balık yarışır. <span>Bitmesine ${n} gün kaldı.</span></p>${L.length?`<ol>${L.slice(0,10).map((x,i)=>`<li class="${x.ben?"bn":""}"><i>${i+1}</i><b translate="no">${ka(x.ad)}</b><span><span>${ka(adi(x.t,x.b))}</span> <span>${vir(x.b)} cm</span></span><span>${x.gr<1000?x.gr+" gr":vir((x.gr/1000).toFixed(2))+" kg"}</span></li>`).join("")}</ol>`:""}${L.some(x=>x.ben)?"":'<p class="yk">Bu hafta henüz balığın yok. İlk balığını kovaya at, sıraya gir.</p>'}<p class="yk"><span>Hafta sonunda ilk üçe ödül:</span> ${ODUL.map(p=>para(p)).join(", ")}</p><p class="yk">Rakiplerin kıyının oyundaki balıkçıları. Gerçek oyuncularla yarış sonra gelecek.</p></section>`}
const st=document.createElement("style");st.textContent=`.yrs ol{list-style:none;margin:6px 0;padding:0}.yrs li{display:grid!important;grid-template-columns:2em 1.3fr 1.4fr auto!important;gap:12px;align-items:baseline;padding:8px 6px!important;font-size:17px}.yrs li i{font-style:normal;font-weight:700;font-size:20px;color:#ffd08a}.yrs li b{font-size:19px}.yrs li.bn{background:#ffb64826;border-radius:6px}.yrs li.bn b{color:#ffb648}#mnu .yr9{position:absolute;right:calc(var(--u)*85);top:calc(var(--u)*-1);white-space:nowrap;height:auto;min-height:44px;padding:0 .6em;border:1.5px solid #ffffff66;border-radius:6px;background:#0a2330b0;color:#ffe3b0;font:inherit;font-size:.86em}`;document.head.append(st);
