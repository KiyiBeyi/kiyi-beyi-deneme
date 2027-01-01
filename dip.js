// Mera dibi: derinlik, akıntı ve verim. Şimdilik yalnız Üsküdar.
// Bilinen: Boğaz'ın üst suyu Karadeniz'den Marmara'ya akar, kıyı koylarında ters akıntı olur; Dolmabahçe-Üsküdar hattından başlayan oluk 50 metreyi geçer.
// Buradaki metreler ve hızlar bu bilgiden türetilmiş YAKLAŞIK değerlerdir, ölçüm değildir. Kullanıcı gerçeğini söyleyince yalnız U tablosu değişir.
const U={kiyi:4,dip:20,egim:26,ana:.95,ters:.16,donus:13};
export const dipVar=m=>m=="uskudar";
const yer=(x,a,uz)=>[x+Math.sin(a)*uz,Math.cos(a)*uz];
/** metre. x: oyuncunun kıyıdaki yeri, a: atış açısı (sağ artı), uz: uzaklık */
export function derin(x,a,uz){const[w,d]=yer(x,a,uz),i=Math.min(1,Math.max(0,(w-8)/14)); // iskele yanı daha sığ
 return Math.max(2.5,U.kiyi-.8*i+(U.dip-4*i-U.kiyi)*(1-Math.exp(-Math.pow(Math.max(0,d)/U.egim,1.3)))+.8*Math.sin(w*.19)+.5*Math.sin(w*.071+d*.11))}
/** m/sn, sağ artı. Kuzeybatıya bakan kıyıda üst su sağdan sola akar; ilk metrelerde ters döner */
export function akinti(x,a,uz,t,lodos=0){const[,d]=yer(x,a,uz),k=Math.min(1,Math.max(0,(d-U.donus+5)/14)),e=k*k*(3-2*k);return(U.ters*(1-e)-U.ana*e*(1-.45*lodos))*(.78+.22*Math.sin(t*.021))}
/** kurşun arkasında dibin verimi: yamaç, düz sığlıktan iyidir */
export const verim=dp=>.78+.55*Math.exp(-Math.pow((dp-14)/4.5,2));
/** LRF: yem dibin hemen üstünde çalışınca vurur; dipte yatarken ya da yukarıda azalır */
export const lrfVerim=(dp,dm,d)=>{const a=dp-dm;return(a<.2?.6:a<2?1.55:a<4?.9:.4)*(d<9?1.25:1)};
