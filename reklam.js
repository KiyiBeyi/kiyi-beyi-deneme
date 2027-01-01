// Ödüllü reklam: yalnız oyuncu isterse izlenir. Uygulamada Google'ın reklam parçası (uygulama/eklenti-reklam), tarayıcıda yoktur. İnternet ya da reklam yoksa düğme hiç görünmez.
// GERCEK=0: Google'ın deneme reklamları. Mağazaya açık yayında yayin.sh "reklam" ile 1 olur; deneme ve test sürümlerinde gerçek reklama basmak hesabı kapattırır.
export const GERCEK=0;
const BIRIM={android:["ca-app-pub-3940256099942544/5224354917","ca-app-pub-2539824800017000/8809565638"],ios:["ca-app-pub-3940256099942544/1712485313","ca-app-pub-2539824800017000/8463537541"]};
let zaman=0,yuk=null,bek=0,sonH="";const C=()=>window.Capacitor,P=()=>C()?.isPluginAvailable?.("Reklam")?C().Plugins.Reklam:null,birim=()=>BIRIM[C()?.getPlatform?.()]?.[GERCEK];
/** reklam elde ve taze mi (yüklenen reklam bir saatte bayatlar) */
export const hazirMi=()=>!!zaman&&performance.now()-zaman<33e5;
/** arkada bir reklam yükler; olmazsa artan aralıkla yeniden dener. Oyunu hiç bekletmez */
export function yukle(){if(hazirMi()||yuk||!P()||!birim()||navigator.onLine===false||performance.now()<bek)return;yuk=P().yukle({birim:birim()}).then(()=>{zaman=performance.now();dispatchEvent(new Event("reklam"))}).catch(e=>{zaman=0;sonH=String(e?.message||e).slice(0,90);bek=performance.now()+6e4;HATA("Reklam",e,1)}).finally(()=>{yuk=null})}
/** Profilim'in altındaki sürüm satırında yazar: reklam neden yok, oradan anlaşılır */
export const durum=()=>!P()?"":", reklam "+(hazirMi()?"hazır":yuk?"yükleniyor":navigator.onLine===false?"yok: internet yok":sonH?"yok: "+sonH:"istenmedi");
/** Reklamı gösterir. Sonuna kadar izlendiyse true. Bu sırada oyunun sesi susar ("reklam-ses" olayı) */
const sus=v=>dispatchEvent(new CustomEvent("reklam-ses",{detail:v}));
export async function goster(){if(!hazirMi())return false;zaman=0;sus(true);try{return!!(await P().goster()).odul}catch(e){HATA("Reklam",e,1);return false}finally{sus(false);setTimeout(yukle,1500)}}
