// Takım satan dükkânlar. Oyuncu "Satın al" deyince bulunduğu meraya yakınlık sırasıyla gösterilir.
// Yeni dükkân ya da sponsor: bir satır. anlasma:1 yazılmadan mağaza sürümüne konmaz; o zaman satırda "Reklam" yazar. logo ve link isteğe bağlı.
import {kayit,MERA} from './harita.js';
export const DUKKAN=[
 {id:"murat-tahtakale",ad:"Murat Balık Tahtakale",semt:"Tahtakale, Eminönü",yer:[41.0165,28.9693],logo:"",link:"",anlasma:1},
 {id:"murat-karakoy",ad:"Murat Balık Karaköy",semt:"Karaköy",yer:[41.0229,28.9738],logo:"",link:"",anlasma:1},
 // Murat Balık: sözlü izin var, kullanıcının arkadaşı ve bayisi (29.12.2026)
 // oyunun kendi dükkânları: mağaza sürümünde, anlaşmalı dükkân yokken bunlar görünür
 {id:"oyun-rihtim",ad:"Rıhtım Av Malzemeleri",semt:"Eminönü",yer:[41.0170,28.9720],oyun:1},
 {id:"oyun-iskele",ad:"İskele Av Malzemeleri",semt:"Karaköy",yer:[41.0226,28.9760],oyun:1}];
const gorunur=()=>{const A=DUKKAN.filter(d=>d.anlasma||!d.oyun&&window.HATA?.uyar);return A.length?A:DUKKAN.filter(d=>d.oyun)};
const ara=([a,b],[c,d])=>{const r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)/2*r),y=(c-a)*r;return Math.hypot(x,y)*6371000};
export function yakinlar(){const m=MERA[kayit.secim?.mera]||MERA.eminonu;return gorunur().map(d=>({...d,m:ara(m.yer,d.yer)})).sort((a,b)=>a.m-b.m)}
export const dukkanAd=id=>DUKKAN.find(d=>d.id==id)?.ad;
const st=document.createElement("style");st.textContent=`#upen .dkl{display:grid;gap:9px;margin:10px 0}#upen .dkl button{display:grid;grid-template-columns:1fr auto;gap:0 10px;text-align:left;min-height:62px;padding:8px 14px;background:#fff;color:#0b1c26;border:2px solid #0b1c2640;border-radius:10px;white-space:normal}#upen .dkl button:active{border-color:#0b1c26}#upen .dkl b{font-size:21px;line-height:1.15}#upen .dkl span{font-size:16px;font-weight:500;color:#4c5f67}#upen .dkl .en{color:#1c6b3c;font-weight:700;align-self:center}#upen .dkl em{position:static;justify-self:end}#upen .dkl img{height:30px;max-width:170px;object-fit:contain}`;document.head.append(st);
