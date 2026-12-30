// Harita, meralar, mevsimler, balık tablosu ve kayıt
import {SAYFA,sayfaAc} from './hikaye.js';
import {ILK} from './takim.js';
import {kayitCek,kayitGonder} from './galeri.js';
import {para} from './ekonomi.js';
import {menu} from './menu.js';
export const MEVSIM=["İlkbahar","Yaz","Sonbahar","Kış"];
/** seçim sırası: ad, numara. Öğlen sabahın dünyasını kullanır, göğü ve ışığı kendisinindir */export const VKT=[["Sabah",0],["Öğlen",3],["Akşam",1],["Gece",2]];
export const SAAT=["sabahı","akşamı","gecesi","öğleni"];
export const RUZGAR={lodos:{ad:"Lodos",geldigi:225,hiz:9},sakin:{ad:"Esinti",geldigi:225,hiz:1.5},poyraz:{ad:"Poyraz",geldigi:45,hiz:11}};
// bol: mevsime göre bolluk 0-3 (ilkbahar, yaz, sonbahar, kış). yasal: en küçük boy, cm. gr: a*boy^b
export const TUR={
 lufer:{ad:"Lüfer",tani:"Göğüs yüzgecinin dibinde siyah leke, sıra sıra keskin diş.",bilgi:"Boyuna göre ad değiştirir: çinekop, sarıkanat, lüfer, kofana. Dişleri ince misinayı keser, bu yüzden ucuna kalın beden bağlanır.",bol:[1,0,3,1],yasal:20,boy:[[12,28],[10,18],[12,42],[22,42]],gr:[.0092,3.05],guc:[78,1.55],rutbe:[[0,"Defneyaprağı"],[11,"Çinekop"],[18,"Sarıkanat"],[25,"Lüfer"],[35,"Kofana"]]},
 istavrit:{ad:"İstavrit",tani:"Yan çizgisi boyunca sert, dişli kalkanlar; iri göz.",bilgi:"Sürüyle gezer. Bir tane geldiyse aynı yere hemen yeniden at, arkadaşları oradadır.",bol:[1,1,2,3],yasal:13,boy:[[10,19],[9,18],[10,21],[11,22]],gr:[.0078,3.02],guc:[58,1.2]},
 palamut:{ad:"Palamut",tani:"Sırtında eğik koyu çizgiler, kuyruğa doğru küçük yalancı yüzgeçler.",bilgi:"Yazı Karadeniz'de geçirir, sonbaharda sürüyle Boğaz'dan iner. Büyüğüne torik denir. Çok hızlı yüzer, yemi hızlı sarmak gerekir.",bol:[0,1,3,1],yasal:25,boy:[[34,48],[22,32],[28,60],[34,64]],gr:[.0074,3.1],guc:[90,1.05],yasak:[1,0,0,0],rutbe:[[0,"Çingene palamutu"],[30,"Palamut"],[50,"Torik"]]},
 levrek:{ad:"Levrek",tani:"Gümüş gövde, iri pul, iki ayrı sırt yüzgeci.",bilgi:"Dalgalı ve bulanık suyu sever. Sırt dikenleri ve solungaç kapağı sivridir, avucunla sıkma.",bol:[2,1,2,3],yasal:25,boy:[[20,46],[18,38],[20,48],[24,58]],gr:[.0092,3.02],guc:[78,1.05],rutbe:[[0,"İspendek"],[30,"Levrek"]]},
 izmarit:{ad:"İzmarit",tani:"Yanının ortasında tek koyu leke.",bilgi:"Dişi olarak doğar, büyüyünce erkeğe dönüşür. Küçük ağzı için küçük yem gerekir.",bol:[3,2,2,0],yasal:0,boy:[[9,17],[9,19],[9,18],[0,0]],gr:[.0110,3.0],guc:[56,1.1]},
 ada:{ad:"Ada izmariti",tani:"Gövdesinde parlak mavi kesik çizgiler, yüzgeçleri mavi; yanında tek koyu leke.",bilgi:"İzmaritin mavi süslü hali. Küçük ağzı için küçük yem gerekir.",bol:[1,2,1,0],yasal:0,boy:[[10,17],[10,19],[10,18],[0,0]],gr:[.0110,3.0],guc:[56,1.1]},
 kefal:{ad:"Kefal",tani:"Yassı, geniş kafa; sırtında birbirinden ayrı iki kısa yüzgeç, gövdesinde boydan boya koyu ince çizgiler.",bilgi:"Köprüden ekmekle tutulur. Ekmeği iyice yoğurup iğneyi kapatacak kadar tak.",bol:[2,2,2,2],yasal:20,boy:[[20,42],[20,42],[20,45],[22,45]],gr:[.0098,2.98],guc:[70,1.2]},
 mezgit:{ad:"Mezgit",tani:"Üç ayrı sırt yüzgeci, sivri burun, sırtı kahverengi, yanları gümüş.",bilgi:"Kış balığıdır, soğuk suyu sever ve dibe yakın gezer. Takımı dibe kadar indir. Hamsi, midye ve karides yer.",bol:[1,0,0,3],yasal:13,boy:[[12,22],[0,0],[0,0],[12,26]],gr:[.0062,3.05],guc:[56,1.05]},
 sardalya:{ad:"Sardalya",tani:"Yanında sıra sıra küçük koyu benekler, iri ve kolay dökülen pullar; alt çenesi biraz önde.",bilgi:"Yüzeye yakın, büyük sürüyle gezer. Çapariye birkaçı birden gelir. Eti yağlıdır, çabuk bozulur; hemen serine koy.",bol:[1,3,3,1],yasal:11,boy:[[10,15],[11,17],[11,17],[10,15]],gr:[.0072,3.05],guc:[52,1.0]}};
// Sırada, yandan fotoğrafı gelince açılacak (model: foto_balik.py). Köprü listesi ve yemli ağırlığı hazır.
// kirlangic:{ad:"Kırlangıç",tani:"Zırhlı, köşeli kafa; kanat gibi açılan mavi kenarlı göğüs yüzgeçleri, altında üç serbest parmak.",bilgi:"Dipte parmaklarının üstünde yürür gibi gezer, sudan çıkınca gırtlağından ses çıkarır. Kafasındaki dikenlere dikkat et.",bol:[2,2,2,1],yasal:18,boy:[[14,32],[14,30],[15,34],[15,34]],gr:[.0085,3.05],guc:[70,1.2]}
// Hangi stilde hangi balık gelir (kullanıcının kendi deneyimi, 26 Aralık 2026). 1 olağan, küçük sayı nadir. LRF listesi geçici, bilgisi kullanıcıdan gelecek.
// Levrek ve ispendek İstanbul'un şimdiki kıyılarında at-çekte çok çok nadirdir, belki silikonla; levrek meraları sonra gelecek.
export const STILTUR={kursun:{lufer:1,palamut:1},atcek:{lufer:1,palamut:1,levrek:.004},lrf:{istavrit:1,mezgit:1,lufer:1}};
export const sans=(stil,tur,tip)=>(STILTUR[stil]?.[tur]??0)*(tur=="levrek"&&stil=="atcek"&&tip=="silikon"?4:1);
// bol dizileri İstanbul balık takvimlerinden: istavrit yıl boyu ama asıl kış; lüfer ve palamut sonbahar göçü; mezgit kış; izmarit bahar ve yaz. Kefal her mevsim (kullanıcının bilgisi)
const AILE=["Çinekop","Sarıkanat","Lüfer"];
// görevler: bir meranın bütün görevleri bitince "acar" yazan mera açılır. odul: oyun parası (yazmazsa ODUL)
const ODUL=250,say=(id,ad,ne,n)=>({id,ad,ol:k=>(k[ne]||0)>=n,say:k=>Math.min(n,k[ne]||0)+"/"+n});
const KOPT=[["k-t39","k-t42"],["c-beyaz","c-sim","c-karides","c-turuncu"],["y-3","y-23","y-22","y-4"]],var9=g=>g.some(sahip);
export const sahip=id=>kayit.esya.includes("*")||kayit.esya.includes(id);
// merada hangi türler tutulur (kullanıcının kendi deneyimi); nadir: olur ama panelde yazılmaz
export const turler=m=>(MERA[m].tur||Object.keys(TUR)).filter(t=>TUR[t]);
// avcılık stilleri: ava çıkmadan sorulur. g: görsel
export const STIL={atcek:{ad:"At-çek",kisa:"Atar, sararak oynatırsın.",ne:"Maket balık ya da jig atar, sararak geri getirirsin.",g:"urun_m-pembe.webp"},
 kursun:{ad:"Kurşun arkası",kisa:"Dibi bulur, durmadan sararsın.",ne:"Uzun kamış, kurşunun arkasında 7-8 cm maket balık. Atar, dibi bulunca durmadan sararsın.",g:"urun_kursun.webp"},
 lrf:{ad:"LRF",kisa:"İnce kamış, küçük silikon.",ne:"İnce kamış, küçük silikon. İskelenin dibinde ufak balık ararsın.",g:"urun_s-beyaz.webp"},
 capari:{ad:"Çapari",kisa:"Dibe iner, tarayarak çekersin.",ne:"Altı tüylü iğne. Dibe indirir, tarayarak çekersin.",g:"urun_c-beyaz.webp",gunduz:1},
 yemli:{ad:"Yemli",kisa:"Yemi takar, vuruşu beklersin.",ne:"İğneye yemi kendin takarsın. Dibe indirir, vurmasını beklersin.",g:"urun_y-3.webp"}};
export const stiller=(m,saat)=>(MERA[m].stil||["atcek"]).filter(k=>!(STIL[k].gunduz&&saat>0));
export const MERA={
 eminonu:{ad:"Eminönü kıyı",yer:[41.01774,28.97456],yon:22,bakis:"Karaköy ve Galata'ya bakar",et:[-14,24,"r"],tur:["lufer","palamut","levrek"],nadir:["levrek"],stil:["atcek","kursun"],acik:1,hazir:1,acar:"kopru",hedef:[say("y25","Kovaya 25 yasal balık at","yasal",25),{id:"aile",ad:"Çinekop, sarıkanat ve lüfer tut",ol:k=>AILE.every(a=>k.ad?.[a]),say:k=>AILE.filter(a=>k.ad?.[a]).length+"/3"},{id:"kofana",ad:"35 cm üstü kofana tut",ol:(k,b)=>b.tur=="lufer"&&b.boy>=35},{id:"takim",ad:"Köprü takımını al: kamış, çapari, yemli",odul:0,ol:()=>KOPT.every(var9),say:()=>KOPT.filter(var9).length+"/3"}]},
 kopru:{ad:"Galata Köprüsü",yer:[41.0201,28.9732],yon:115,dik:1,stil:["capari","yemli"],bakis:"Boğaz'a, Kız Kulesi ve Sarayburnu'na bakar. Gündüz çapari ya da yemli, akşam ve gece yemli tutulur",et:[-14,0,"r"],tur:["istavrit","izmarit","ada","kefal","lufer","mezgit","sardalya","kirlangic","palamut"],hazir:1,acar:"karakoy",hedef:[say("altmis","Köprüden 60 balık tut","adet",60),{id:"dort",ad:"Aynı anda 4 istavrit çek",ol:(k,b)=>b.ayni>=4},say("gece","Gece yemliyle 15 balık tut","gece",15),{id:"bestur",ad:"5 ayrı tür tut",ol:k=>Object.keys(k.tur).length>=5,say:k=>Math.min(5,Object.keys(k.tur).length)+"/5"}]},
 karakoy:{ad:"Karaköy kıyı",yer:[41.02168,28.97595],yon:175,bakis:"Yeni Cami ve Süleymaniye'ye bakar",et:[-14,-22,"r"],tur:["lufer","palamut","levrek"],nadir:["levrek"],stil:["atcek","kursun"],hazir:1,acar:"uskudar",hedef:[say("y40","Kovaya 40 yasal balık at","yasal",40),{id:"torik",ad:"50 cm üstü torik tut",ol:(k,b)=>b.tur=="palamut"&&b.boy>=50},say("poyraz","Poyrazlı günde 10 balık tut","poy",10),{id:"tekav",ad:"Tek avda 5 yasal balık tut",ol:k=>k.av5>=5,say:k=>Math.min(5,k.av5||0)+"/5"}]},
 uskudar:{ad:"Üsküdar Deniz Taksisi",yer:[41.0272,29.0131],yon:316,kis:1,stil:["kursun","lrf"],bakis:"Beşiktaş, Dolmabahçe ve Boğaz Köprüsü'ne bakar. Kıyı boyunca yürüyüp yer değiştirebilirsin",et:[14,-6,"l"],tur:["istavrit","mezgit","lufer","palamut"],hazir:1,acar:"sarayburnu",hedef:[say("elli","Üsküdar'dan 50 balık tut","adet",50),{id:"mez",ad:"20 cm üstü mezgit tut",ol:(k,b)=>b.tur=="mezgit"&&b.boy>=20},{id:"lufer",ad:"30 cm üstü lüfer tut",ol:(k,b)=>b.tur=="lufer"&&b.boy>=30},{id:"tekav",ad:"Tek avda 8 yasal balık tut",ol:k=>k.av5>=8,say:k=>Math.min(8,k.av5||0)+"/8"}]},
 sarayburnu:{ad:"Sarayburnu",yer:[41.01626,28.98704],et:[14,16,"l"],kosul:"Üsküdar'ı bitir"},
 salacak:{ad:"Salacak",yer:[41.02077,29.00707],et:[14,0,"l"],kosul:"Karaköy'ü bitir"},
 akintiburnu:{ad:"Akıntıburnu",yer:[41.06855,29.04646],et:[-14,0,"r"],kosul:"Sarayburnu'nu bitir"},
 moda:{ad:"Moda",yer:[40.97863,29.02391],et:[-14,0,"r"],kosul:"Salacak'ı bitir"},
 kirecburnu:{ad:"Kireçburnu",yer:[41.14654,29.05284],et:[-14,0,"r"],kosul:"Akıntıburnu'nu bitir"},
 fener:{ad:"Rumeli Feneri",yer:[41.23476,29.11295],et:[14,4,"l"],kosul:"Moda ve Kireçburnu'nu bitir"},
 kinaliada:{ad:"Kınalıada",yer:[40.90918,29.05539],et:[14,0,"l"],kosul:"Moda'yı bitir"},
 burgazada:{ad:"Burgazada",yer:[40.8804,29.06972],et:[-14,0,"r"],kosul:"Kınalıada'yı bitir"},
 heybeliada:{ad:"Heybeliada",yer:[40.87748,29.10097],et:[14,-12,"l"],kosul:"Burgazada'yı bitir"},
 buyukada:{ad:"Büyükada",yer:[40.87456,29.12768],et:[14,8,"l"],kosul:"Heybeliada'yı bitir"},
 turnuva:{ad:"Boğaz Turnuvası",yer:[41.0935,29.0605],et:[14,0,"l"],kosul:"Rumeli Feneri'ni bitir"}};
// yakınlaşınca adı yazılan küçük adalar
const ADACIK=[["Sivriada",40.8756,28.9718],["Yassıada",40.8648,28.9935],["Kaşık Adası",40.884,29.0773],["Sedef Adası",40.8506,29.1445],["Tavşan Adası",40.8197,29.1128]];
const SEHIR={istanbul:{ad:"İstanbul",yer:[41.03,28.99],acik:1},canakkale:{ad:"Çanakkale",yer:[40.15,26.41]},izmir:{ad:"İzmir",yer:[38.42,27.14]},antalya:{ad:"Antalya",yer:[36.89,30.70]},sinop:{ad:"Sinop",yer:[42.03,35.15]}};
// ---- kayıt
const AN="balikci-kayit";export const kayit=(()=>{let k={};try{k=JSON.parse(localStorage.getItem(AN))||{}}catch(e){HATA("Harita",e,1)}
 k={rekor:{},mera:{},acik:["eminonu"],para:0,kazanc:0,buz:{},tz:null,esya:[],alis:{},kova:[],isim:"",tut:{},gunluk:[],secim:{},ders:{},hikaye:{},avlar:0,...k,takim:{...ILK,...k.takim}};try{const e=+localStorage.getItem("eminonu-rekor");if(e&&!k.rekor.lufer)k.rekor.lufer=e}catch(e){HATA("Harita",e,1)}/* 2: para, dükkân ve kilitli meralar. Eski kayıtta rekorlar, fotoğraflar ve hikâye kalır; meralar ve takım baştan başlar */if(k.v!=2){k.v=2;k.acik=["eminonu"];k.mera={};k.takim={...ILK};k.secim={...k.secim,mera:"eminonu",stil:undefined}}return k})();
export const yaz=()=>{try{localStorage.setItem(AN,JSON.stringify(kayit))}catch(e){HATA("Harita",e,1)}kayitGonder(kayit)};
// hesaptaki ilerlemeyle birleştir: her iki yerdeki kazanım da kalır
let birlesti=()=>{};kayitCek(u=>{for(const t in u.rekor||{})kayit.rekor[t]=Math.max(kayit.rekor[t]||0,u.rekor[t]);if(u.v==2){kayit.isim||=u.isim||"";for(const a in u.tut||{}){const t=kayit.tut[a]||={n:0,gr:0,boy:0};for(const q of["n","gr","boy"])t[q]=Math.max(t[q],u.tut[a][q]||0)}if(!kayit.gunluk.length)kayit.gunluk=u.gunluk||[];for(const m of u.acik||[])if(!kayit.acik.includes(m))kayit.acik.push(m);if((u.kazanc||0)>kayit.kazanc){kayit.kazanc=u.kazanc;kayit.para=u.para||0}kayit.alis={...u.alis,...kayit.alis};if(u.tz&&!kayit.tz){kayit.tz=u.tz;kayit.buz=u.buz||{}}for(const e of u.esya||[])if(!kayit.esya.includes(e))kayit.esya.push(e);for(const m in u.mera||{}){const a=kayit.mera[m]||={tur:{},ok:{}};for(const q of["tur","ok","ad"])if(u.mera[m][q])a[q]={...u.mera[m][q],...a[q]};for(const q of["adet","yasal","gece","poy","av5"])if(u.mera[m][q])a[q]=Math.max(a[q]||0,u.mera[m][q])}}kayit.ders={...u.ders,...kayit.ders};for(const m in u.hikaye||{})kayit.hikaye[m]=Math.max(kayit.hikaye[m]||0,u.hikaye[m]);kayit.avlar=Math.max(kayit.avlar,u.avlar||0);yaz();birlesti()});
const mk=m=>kayit.mera[m]||={tur:{},ok:{}};
export const adi=(tur,boy)=>{const t=TUR[tur];return t.rutbe?t.rutbe.filter(r=>boy>=r[0]).pop()[1]:t.ad};
// hangi 3B model: çinekop ve sarıkanat ayrı fotoğraftan, 25 cm'den irisi lüfer
export const model=b=>b.tur=="lufer"&&b.boy<25?"cinekop":b.tur,modeller=t=>t=="lufer"?["lufer","cinekop"]:[t];
export const gram=(tur,boy)=>Math.round(TUR[tur].gr[0]*Math.pow(boy,TUR[tur].gr[1]));
let av9={};   // bu avda kovaya giren yasal balık
/** Biten görevleri işaretler, ödülünü verir, meranın bütün görevleri bittiyse sıradakini açar. Balıksız da çağrılır (dükkândan alınca). */
export function bitenler(m,b={}){const y=[];for(const i of m?[m]:kayit.acik){const M=MERA[i],k=mk(i);if(!M.hedef)continue;for(const h of M.hedef)if(!k.ok[h.id]&&h.ol(k,b)){k.ok[h.id]=1;const o=h.odul??ODUL;kayit.para+=o;kayit.kazanc+=o;y.push("Görev tamam: "+h.ad);if(o)y.push(o+" para kazandın")}
  if(M.acar&&!kayit.acik.includes(M.acar)&&M.hedef.every(h=>k.ok[h.id])){kayit.acik.push(M.acar);y.push(MERA[M.acar].ad+(MERA[M.acar].hazir?" açıldı":" sırada, hazırlanıyor"))}}return y}
/** b: {tur,boy,ruz,kovada}. Yeni biten hedefleri ve açılan merayı döndürür. */
export function isle(m,b){const k=mk(m),y=[];if(b.boy>(kayit.rekor[b.tur]||0))kayit.rekor[b.tur]=b.boy;k.tur[b.tur]=1;(k.ad||={})[adi(b.tur,b.boy)]=1;if(!b.kovada){const a9=adi(b.tur,b.boy),t9=kayit.tut[a9]||={n:0,gr:0,boy:0};t9.n++;t9.gr+=gram(b.tur,b.boy);t9.boy=Math.max(t9.boy,b.boy);kayit.gunluk.push({t:b.tur,b:b.boy,m,z:Date.now()});if(kayit.gunluk.length>200)kayit.gunluk.splice(0,kayit.gunluk.length-200);k.adet=(k.adet||0)+1;if(b.yemli&&b.vk==2)k.gece=(k.gece||0)+1;if(b.ruz=="poyraz")k.poy=(k.poy||0)+1}
 else{k.yasal=(k.yasal||0)+1;if(av9.no!=kayit.avlar||av9.m!=m)av9={no:kayit.avlar,m,n:0};av9.n++;k.av5=Math.max(k.av5||0,av9.n)}y.push(...bitenler(m,b));yaz();return y}
/** Mevsime, rüzgâra ve atış uzaklığına göre balık seçer. */
export function balikSec(mevsim,karsi,uzak,etki={},rnd=Math.random){const A=Object.entries(TUR).map(([id,t])=>[id,t.bol[mevsim]*(etki[id]??1)*(id=="levrek"&&karsi>.4?1.7:1)*(id=="palamut"?.35+.65*Math.min(1,uzak/45):1)*(id=="izmarit"&&uzak>35?.6:1)]);
 let r=rnd()*A.reduce((s,a)=>s+a[1],0),id=A[0][0];for(const[a,w]of A){r-=w;if(r<=0){id=a;break}}const t=TUR[id],[a,b]=t.boy[mevsim],z=Math.min(1,Math.max(0,(uzak-18)/34)),boy=Math.round((a+(b-a)*Math.min(1,Math.pow(rnd(),2.2-.8*z)+z*.08))*10)/10;return{tur:id,boy,guc:t.guc[0]+boy*t.guc[1]}}
export const karsiHiz=(yon,ruz)=>Math.cos((RUZGAR[ruz].geldigi-yon)*Math.PI/180)*RUZGAR[ruz].hiz/10;
export const ruzYazi=k=>k<-.25?"arkandan: uzağa atarsın":k>.25?"yüzüne: atış kısalır":"hafif";

// Rüzgârı oyuncu seçmez. Şimdilik güne göre gelir ve herkes için aynıdır (İstanbul'da poyraz ağır basar); ileride meranın gerçek günlük verisi buraya bağlanacak.
export const gunRuzgar=(z=new Date())=>{let h=z.getFullYear()*372+z.getMonth()*31+z.getDate();h=Math.imul(h^h>>>7,2654435761)>>>0;const r=(h>>>8)%100;return r<55?"poyraz":r<85?"lodos":"sakin"};

const my=la=>-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))*180/Math.PI,NS="http://www.w3.org/2000/svg";
const KILIT='<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v7H3V7zm2 0h4V5a2 2 0 0 0-4 0z" fill="currentColor"/></svg>';
export function harita(el,{basla,onHazir,sayfa}){
 const s={duzey:0,mera:null,mevsim:2,saat:0,...kayit.secim,duzey:0};let acik=true,hazir=false,bekle=false,okur=false,g=[15,-26,330],hd=null,an=0;
 el.innerHTML=`<svg id="hs" aria-label="Harita"><defs><pattern id="iz" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 0H30M0 0V30" stroke="#5f93a6" stroke-width=".04"/></pattern></defs><g id="hd"></g><g id="hb"></g><g id="hi"></g><g id="hk" style="display:none"></g></svg><div id="hm"></div>
 <nav id="hy" aria-label="Harita düzeyi"><button data-d="0">Dünya</button><button data-d="1">Türkiye</button><button data-d="2">İstanbul</button></nav><div id="hz"><button data-z=".6" aria-label="Yakınlaş">+</button><button data-z="1.667" aria-label="Uzaklaş">−</button></div><button class="dilt" id="hdil"></button><div id="ha"><button data-s="canta">Takım ve dükkân</button><button data-s="profil">Profilim</button><button data-s="rehber">Rehber</button><button data-s="galeri">Galerim</button><button data-s="defter">Defter</button></div><a id="hosm" hidden href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a><p id="ht" role="status"></p><aside id="hp"></aside>`;
 const q=i=>el.querySelector(i),svg=q("#hs"),im=q("#hm"),pn=q("#hp");
 const yol=(d,c,a={})=>{const p=document.createElementNS(NS,"path");p.setAttribute("d",d);p.setAttribute("class",c);for(const k in a)p.setAttribute(k,a[k]);return p};
 const kiyi=(gr,d,c,kat)=>{for(const w of kat){const p=yol(d,"sig");p.style.strokeWidth=w+"px";gr.append(p)}gr.append(yol(d,c))};
 fetch("harita.json").then(r=>r.json()).then(v=>{const a=q("#hd");kiyi(a,v.ulke.map(u=>u[2]).join(""),"alt",[7]);for(const[i,ad,d]of v.ulke){const p=yol(d,i=="792"?"tr":"ulke");p.onclick=()=>i=="792"?git(1):soz("Şimdilik yalnız Türkiye açık. Bu ülke sonra gelecek.");a.append(p)}
  const b=q("#hb");kiyi(b,v.komsu+v.tr,"alt",[18,9]);b.append(yol(v.komsu,"ulke"),yol(v.tr,"tr"));
  const c=q("#hi"),r=document.createElementNS(NS,"rect"),y0=my(41.45),y1=my(40.75);for(const[k,x]of Object.entries({x:28.05,y:y0,width:2,height:y1-y0,class:"deniz"}))r.setAttribute(k,x);c.append(r);kiyi(c,v.ist,"kara",[44,28,14]);ciz();yakinKur()}).catch(e=>{HATA("Harita",e);soz("Harita yüklenemedi. Sayfayı yenile.")});
 // ---- yakınlaşınca açılan ayrıntılı kıyı: parça parça, yalnız görünen parçalar çizilir
 let PR=null;const yakinKur=()=>fetch("kiyi.json").then(r=>r.json()).then(v=>{const c=q("#hk"),K=[0,1,2,3,4].map(()=>{const n=document.createElementNS(NS,"g");c.append(n);return n}),W=[44,28,14];const r=document.createElementNS(NS,"rect"),y0=my(41.45),y1=my(40.70);for(const[k,x]of Object.entries({x:28.05,y:y0,width:2,height:y1-y0,class:"deniz"}))r.setAttribute(k,x);c.prepend(r);
  PR=v.parca.map(([a,b,e,f,dol,ciz9])=>{const T={transform:`translate(${a} ${f}) scale(.00001)`},E=W.map((w,i)=>{const p=yol(ciz9,"sig",T);p.style.strokeWidth=w+"px";p.style.fill="none";K[i].append(p);return p});const z=yol(dol,"kara",T),k=yol(ciz9,"kara",T);z.style.stroke="none";k.style.fill="none";K[3].append(z);K[4].append(k);E.push(z,k);for(const p of E)p.style.display="none";return{a,b,e,f,E,ac:false}});K[4].append(yol(v.kop,"kopr"));ciz()}).catch(HATA.k("Harita",1));
 // ---- görünüm
 const boyut=()=>[el.clientWidth||800,el.clientHeight||390],pan=()=>s.duzey==2?Math.min(330,boyut()[0]*.42):0;
 function ciz(){const[W,H]=boyut(),[x,y,w]=g,h=w*H/W;svg.setAttribute("viewBox",[x-w/2,y-h/2,w,h].join(" "));q("#hd").style.display=w>46?"":"none";q("#hb").style.display=w<=46&&w>1.7?"":"none";{const ay=PR&&w<=.30;q("#hi").style.display=w<=1.7&&!ay?"":"none";q("#hk").style.display=ay?"":"none";if(ay)for(const p of PR){const o=p.a<x+w/2&&p.e>x-w/2&&p.b<y+h/2&&p.f>y-h/2;if(o!=p.ac){p.ac=o;for(const n of p.E)n.style.display=o?"":"none"}}for(const b of im.querySelectorAll(".adk"))b.hidden=w>.5;q("#hosm").hidden=w>1.7}
  for(const b of im.children){const p=b.k;b.style.transform=`translate(${((p[1]-x)/w+.5)*W}px,${((my(p[0])-y)/h+.5)*H}px)`}}
 function hedefG(){const[W,H]=boyut(),P=pan(),kay=w=>w*P/W/2;if(s.duzey==0)return[12,-24,Math.max(300,Math.min(345,150*W/H))];if(s.duzey==1){const w=Math.max(25,11.5*W/H);return[35.4,my(39.0),w]}
  if(s.mera&&s.yakin){const[a,b]=MERA[s.mera].yer,w=.075*W/390;return[b+.004+kay(w),my(a),w]}const h=.43,w=h*W/H;return[29.045+kay(w),my(41.090),w]}
 function uc(){const a=g.slice(),b=hedefG(),t0=performance.now(),sr=matchMedia("(prefers-reduced-motion:reduce)").matches?1:900,n=++an;const ad=t=>{if(n!=an)return;const u=Math.min(1,(t-t0)/sr),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,w=a[2]*Math.pow(b[2]/a[2],e),m=Math.abs(a[2]-b[2])<1e-9?e:(a[2]-w)/(a[2]-b[2]);g=[a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m,w];ciz();if(u<1)requestAnimationFrame(ad)};requestAnimationFrame(ad)}
 // ---- yakınlaştırma ve sürükleme: düğme, fare tekerleği, iki parmak. Ekran yan çizilirken parmak konumu da döner
 const sinir=()=>[s.duzey==2?.018:s.duzey==1?3:40,s.duzey==2?1.25:s.duzey==1?44:345],yer=e=>{const r=el.getBoundingClientRect();return el.closest(".yan")?[e.clientY-r.top,r.right-e.clientX]:[e.clientX-r.left,e.clientY-r.top]};
 function yakin(k,px,py){const[W,H]=boyut(),[a,b]=sinir(),w=Math.min(b,Math.max(a,g[2]*k)),h=w*H/W,X=g[0]+(px/W-.5)*g[2],Y=g[1]+(py/H-.5)*g[2]*H/W;g=[X-(px/W-.5)*w,Y-(py/H-.5)*h,w];tut();ciz()}
 function tut(){const h=s.duzey==2?[28.75,29.35,my(41.32),my(40.80)]:s.duzey==1?[24,46,my(43),my(35)]:[-170,180,-85,70];g[0]=Math.min(h[1],Math.max(h[0],g[0]));g[1]=Math.min(h[3],Math.max(h[2],g[1]))}
 q("#hz").querySelectorAll("button").forEach(b=>b.onclick=()=>{const[W,H]=boyut(),k=+b.dataset.z,n=++an,t0=performance.now();let o=1;const ad=t=>{if(n!=an)return;const u=Math.min(1,(t-t0)/260),h=Math.pow(k,u*(2-u));yakin(h/o,(W-pan())/2,H/2);o=h;if(u<1)requestAnimationFrame(ad)};requestAnimationFrame(ad)});
 {const P=new Map();let yol9=0,ara9=0,kes9=false;const bas=e=>{if(e.target.closest("#hp,#hy,#ha,#hz,#hdil"))return;P.set(e.pointerId,yer(e));if(P.size==1){yol9=0;kes9=false}if(P.size==2){const[a,b]=[...P.values()];ara9=Math.hypot(a[0]-b[0],a[1]-b[1])}an++};
  const kay=e=>{const o=P.get(e.pointerId);if(!o)return;const n=yer(e),[W,H]=boyut();if(P.size==1){const x=n[0]-o[0],y=n[1]-o[1];yol9+=Math.hypot(x,y);if(yol9<7)return P.set(e.pointerId,n);kes9=true;g[0]-=x/W*g[2];g[1]-=y/W*g[2];tut();ciz()}P.set(e.pointerId,n);if(P.size==2){kes9=true;const[a,b]=[...P.values()],r=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,mY=(a[1]+b[1])/2,x=(n[0]-o[0])/2,y=(n[1]-o[1])/2;g[0]-=x/W*g[2];g[1]-=y/W*g[2];if(r>8&&ara9>8)yakin(ara9/r,mx,mY);ara9=r}},cek=e=>{P.delete(e.pointerId)};
  el.addEventListener("pointerdown",bas);addEventListener("pointermove",kay);addEventListener("pointerup",cek);addEventListener("pointercancel",cek);el.addEventListener("click",e=>{if(kes9){kes9=false;if(!e.target.closest("#hp,#hy,#ha,#hz")){e.stopPropagation();e.preventDefault()}}},true);
  el.addEventListener("wheel",e=>{if(e.target.closest("#hp"))return;e.preventDefault();an++;yakin(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.006),...yer(e))},{passive:false})}
 let sT;const soz=m=>{q("#ht").textContent=m;q("#ht").classList.add("a");clearTimeout(sT);sT=setTimeout(()=>q("#ht").classList.remove("a"),2600)};
 const isaret=(k,ad,c,f,et=[0,-20,"c"])=>{const b=document.createElement("button");b.className="im "+c;b.k=k;b.innerHTML=`<i></i><span class="${et[2]}" style="--x:${et[0]}px;--y:${et[1]}px">${c.includes("kl")?KILIT:""}${ad}</span>`;b.setAttribute("aria-label",ad+(c.includes("kl")?", kilitli":""));b.onclick=f;im.append(b)};
 const acikMi=m=>kayit.acik.includes(m)&&MERA[m].hazir;
 function git(d,m){s.duzey=d;s.yakin=!!m;if(m)s.mera=m;im.innerHTML="";el.dataset.d=d;el.querySelectorAll("#hy button").forEach(b=>{b.hidden=+b.dataset.d>d;b.setAttribute("aria-current",+b.dataset.d==d)});
  if(d==0)isaret([39.2,35.2],"Türkiye","ac nab",()=>git(1),[0,-24,"c"]);
  if(d==1)for(const[i,c]of Object.entries(SEHIR))isaret(c.yer,c.ad,c.acik?"ac nab":"kl",()=>c.acik?git(2):soz(c.ad+", İstanbul bölümleri bitince açılacak."));
  if(d==2)for(const[i,c]of Object.entries(MERA))isaret(c.yer,c.ad,(acikMi(i)?"ac":"kl")+(s.mera==i&&s.yakin?" sc":""),()=>git(2,i),c.et);
  if(d==2)for(const[ad9,a,b9]of ADACIK){const b=document.createElement("span");b.className="adk";b.k=[a,b9];b.innerHTML=`<span>${ad9}</span>`;im.append(b)}
  pn.hidden=d<2;if(d==2)panel();uc()}
 const cip=(ad,k,v,sec)=>`<button data-k="${k}" data-v="${v}" aria-pressed="${sec}">${ad}</button>`;
 const once=i=>Object.keys(MERA).find(a=>MERA[a].acar==i),kos=i=>{const o=once(i);return o?MERA[o].ad+" görevlerini bitir":MERA[i].kosul},gorev=i=>{const k=mk(i);return`<h3>Görevler</h3><ul class="hed">${MERA[i].hedef.map(h=>`<li class="${k.ok[h.id]?"ok":""}"><span>${h.ad}</span>${!k.ok[h.id]&&h.say?` <span class="od">(${h.say(k)})</span>`:""}</li>`).join("")}</ul>`};
 function panel(){const u=pn.scrollTop;
  if(!s.yakin){pn.innerHTML=`<h2>İstanbul</h2><p>${kayit.acik.filter(acikMi).length} mera açık. Görevleri bitirdikçe yenisi açılır.</p><p class="cz">${para(kayit.para)}</p><ol>${Object.entries(MERA).map(([i,m])=>`<li><button data-m="${i}" class="${acikMi(i)?"":"kl"}"><b>${m.ad}</b><span>${acikMi(i)?Object.keys(mk(i).ok).length+"/"+m.hedef.length+" görev":KILIT+(kayit.acik.includes(i)?"Hazırlanıyor":kos(i))}</span></button></li>`).join("")}</ol>`;pn.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>git(2,b.dataset.m));pn.scrollTop=0;return}
  const m=MERA[s.mera],ok=acikMi(s.mera),bas=`<button class="geri">‹ Bütün meralar</button><h2>${m.ad}</h2>`;
  if(!ok){pn.innerHTML=bas+`<p class="kld">${KILIT}${kayit.acik.includes(s.mera)?"Bu mera hazırlanıyor.":m.hazir?kos(s.mera)+".":kos(s.mera)+". Bu mera hazırlanıyor."}</p>`+(m.hazir&&once(s.mera)?gorev(once(s.mera)):"")}
  else{if(MERA[s.mera].kis){s.m0??=s.mevsim;s.mevsim=3}else if(s.m0!=null){s.mevsim=s.m0;s.m0=null}const kk=mk(s.mera),n=Object.entries(TUR).filter(([i,t])=>t.bol[s.mevsim]&&turler(s.mera).includes(i)&&!m.nadir?.includes(i)).sort((a,b)=>b[1].bol[s.mevsim]-a[1].bol[s.mevsim]);
   pn.innerHTML=bas+`<p>${m.bakis}.</p><h3>Günün saati</h3><div class="sira">${VKT.map(([a,i])=>cip(a,"saat",i,s.saat==i)).join("")}</div>
   <h3>Mevsim</h3><div class="sira">${MERA[s.mera].kis?cip("Kış","mevsim",3,true)+"<small>Öteki mevsimler sonra gelecek</small>":MEVSIM.map((a,i)=>cip(a,"mevsim",i,s.mevsim==i)).join("")}</div>
   <h3>${MEVSIM[s.mevsim]} balıkları</h3><ul class="tur">${n.map(([i,t])=>`<li><b>${t.rutbe&&i=="palamut"?"Palamut, torik":i=="lufer"?"Lüfer ailesi":t.ad}</b><i aria-label="bolluk ${t.bol[s.mevsim]}/3">${[1,2,3].map(q=>`<u class="${q<=t.bol[s.mevsim]?"d":""}"></u>`).join("")}</i><span>${t.yasak?.[s.mevsim]?"Av yasağı":["","az","orta","bol"][t.bol[s.mevsim]]}${kayit.rekor[i]?", rekor "+String(kayit.rekor[i]).replace(".",",")+" cm":""}</span></li>`).join("")}</ul>
   ${gorev(s.mera)}<button class="git"></button>`;
   pn.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const v=b.dataset.v;s[b.dataset.k]=isNaN(+v)?v:+v;panel()});pn.querySelector(".git").onclick=()=>{const S=stiller(s.mera,s.saat%3);if(S.length>1)stilSor(S,yola);else{s.stil=S[0];yola()}};const yola=()=>{bekle=true;const ilk9=!kayit.hikaye[s.mera]&&SAYFA[s.mera];if(ilk9){kayit.hikaye[s.mera]=1;okur=true;sayfaAc(el.parentNode,s.mera,"once","Ava çık").then(()=>{okur=false;if(hazir)cik()})}kayit.secim={mera:s.mera,mevsim:s.mevsim,ruz:gunRuzgar(),saat:s.saat,stil:s.stil};yaz();dugme();if(hazir&&!okur)cik()}}
  pn.querySelector(".geri").onclick=()=>git(2);pn.scrollTop=u;dugme()}
 // Ava çık'tan sonra, her seferinde: nasıl avlanacaksın?
 // av seçimi: beş av yan yana, oyundan kareler; bu merada olmayan soluk durur, nerede yapıldığını söyler
 function stilSor(S,tamam){const HP=["atcek","kursun","lrf","capari","yemli"],NER={atcek:"Kıyıda yapılır",kursun:"Kıyıda yapılır",lrf:"Üsküdar'da yapılır",capari:"Köprüde yapılır",yemli:"Köprüde yapılır"},eng=k=>!S.includes(k)?(k=="capari"&&MERA[s.mera].stil?.includes(k)?"Gündüz yapılır":NER[k]):k=="lrf"&&!sahip("k-lrf")&&!kayit.deneme?"Önce dükkândan LRF kamış al":"",ac1=S.includes(s.stil)&&!eng(s.stil)?s.stil:S.find(k=>!eng(k))||S[0],d=document.createElement("div");d.id="stl";
  d.innerHTML=`<div class="av9">${HP.map(k=>{const e=eng(k);return`<div class="p9${k==ac1?" a":""}${e?" y":""}" data-p="${k}"${e?"":' role="button" tabindex="0"'}><i style="background-image:url(stil_${k}.webp);--k:${{atcek:43,yemli:43,capari:54}[k]||59}%;--g:${{atcek:4,yemli:4,capari:27}[k]||36}%"></i><div><b>${STIL[k].ad}</b><span>${e||STIL[k].kisa}</span><button data-st="${k}"${e?" disabled":""}>Bununla avlan</button></div></div>`}).join("")}</div><h2>Nasıl avlanacaksın?</h2><button class="gr9">Geri</button>`;el.append(d);d.querySelector(".gr9").onclick=()=>d.remove();
  const P=[...d.querySelectorAll(".p9")],ac=p=>{if(p.classList.contains("y"))return;P.forEach(q=>q.classList.toggle("a",q==p))};P.forEach(p=>{p.onclick=()=>ac(p);p.onkeydown=e=>{if(e.key=="Enter"&&e.target==p)ac(p)}});d.querySelectorAll("[data-st]").forEach(b=>b.onclick=e=>{e.stopPropagation();s.stil=b.dataset.st;d.remove();tamam()})}
 const dugme=(o)=>{const b=pn.querySelector(".git");if(b){b.disabled=bekle;b.textContent=bekle?"Mera hazırlanıyor"+(o?" %"+Math.round(o*100):""):"Ava çık"}for(const q of el.querySelectorAll("[data-basla]")){q.disabled=bekle;q.textContent=bekle?"Mera hazırlanıyor"+(o?" %"+Math.round(o*100):""):"Başla"}};
 // mera açılamazsa arkada kendiliğinden yeniden kurulur; son denemede en sade ayarla. Bu sırada düğme "Yeniden dene" olur, basan beklemeden dener
 let sira9=0;async function cik(){const no=++sira9;for(let k=0;k<4;k++){try{await basla({mera:s.mera,mevsim:s.mevsim,ruz:gunRuzgar(),saat:k==3?0:s.saat,stil:k==3?stiller(s.mera,0)[0]:s.stil});if(no!=sira9)return;acik=false;el.hidden=true;HATA.duzeldi("Mera açılamadı");break}catch(e){HATA("Mera açılamadı",e);if(no!=sira9)return;if(k==3){HATA.yenile();break}if(HATA.uyar)soz("Mera açılamadı, düzeltiyorum.");bekle=false;dugme();const b=pn.querySelector(".git");if(b)b.textContent="Yeniden dene";await new Promise(r=>setTimeout(r,900*(k+1)));if(no!=sira9)return;bekle=true;dugme()}}bekle=false;dugme()}
 birlesti=()=>{if(acik&&s.duzey==2)git(2,s.yakin?s.mera:undefined)};
 el.querySelectorAll("#hy button").forEach(b=>b.onclick=()=>git(+b.dataset.d));new ResizeObserver(()=>{if(acik){an++;g=hedefG();ciz()}}).observe(el);
 if(kayit.secim.mera)git(2,kayit.secim.mera);else git(2);g=hedefG();ciz();
 let hz9=0;const hazirla=m=>{clearTimeout(hz9);hz9=setTimeout(()=>{/* tezgâh sayfasındayken Karaköy gecesi hazırlanır; öteki sayfalarda (çanta, rehber) bellek boşuna doldurulmaz */const tzg=m=="tezgah";if(tzg!=(MNU.ad=="tezgah")||!tzg&&MNU.sec>1)return;if(acik&&!bekle&&hazir)onHazir?.(tzg?{mera:"karakoy",mevsim:kayit.secim?.mevsim??2,ruz:"sakin",saat:2,stil:"atcek",tzg:1}:{mera:m,mevsim:MERA[m].kis?3:s.mevsim,ruz:gunRuzgar(),saat:s.saat,stil:kayit.secim?.mera==m?kayit.secim.stil:undefined})},900)};
 // ana menü haritanın üstünde durur; "Haritada gör" deyince kalkar
 const KP9={canta:1,rehber:1,profil:1,ayar:1,tezgah:1},MNU=menu(el,{hazirla,s,MERA,MEVSIM,TUR,kayit,KILIT,mk,kos,acikMi,turler,gunRuzgar,karsiHiz,dugme,kapa:()=>sayfa(null),sayfa:k=>{if(!hazir&&KP9[k]&&k!="ayar"){soz("Bir saniye, oyun hazırlanıyor.");return false}sayfa(k,{mn:1});return true},basla:i=>{git(2,i);pn.querySelector(".git")?.click()},haritaya:i=>{MNU.goster(false);git(2,i)}});
 {const b=document.createElement("button");b.id="hgr";b.textContent="‹ Menü";b.onclick=()=>MNU.goster(true,1);q("#ha").replaceWith(b)}MNU.goster(true);
 return{MNU,devam(){if(!kayit.secim?.mera||!acikMi(kayit.secim.mera))return;Object.assign(s,kayit.secim,{yakin:true,duzey:2});bekle=true;dugme();cik()},gizle(){acik=false;el.hidden=true},get acik(){return acik},get bekler(){return bekle},tazele(){MNU.tazele();if(acik&&s.duzey==2)panel()},soz,ilerle:o=>{if(bekle)dugme(o)},hazir(){hazir=true;if(bekle&&!okur)cik()},ac(){acik=true;el.hidden=false;git(2,s.mera);MNU.goster(true);const m=s.mera,k=mk(m).ok;if(kayit.hikaye[m]!=2&&SAYFA[m]&&(k.ana||MERA[m].hedef.every(h=>k[h.id]))){kayit.hikaye[m]=2;yaz();sayfaAc(el.parentNode,m,"sonra","Menüye dön")}},git(d,m){MNU.goster(false);git(d,m)}}
}
