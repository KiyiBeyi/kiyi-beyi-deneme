// Dil: oyunun asıl metni Türkçedir. İngilizce seçilince ekrana yazılan her metin buradan çevrilir. Yeni bir Türkçe metin eklenince karşılığı da SOZ'e eklenir.
import {SOZ,AD,KURAL} from './dil_en.js';
const AN="kiyi-dil";let dil=(()=>{try{const k=localStorage.getItem(AN);if(k)return k}catch(e){}try{const k=document.cookie.match(/kiyi-dil=(tr|en)/);if(k)return k[1]}catch(e){}/* seçim yoksa: telefon Türkçe ya da Türkiye'deyse Türkçe */let tr=(navigator.languages||[navigator.language||"tr"]).some(l=>/^tr/i.test(l));try{tr||=/Istanbul|Turkey/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(e){}return tr?"tr":"en"})();
const bel=new Map(),eksik=window.__dilEksik=new Set(),TRH=/[çğıöşüÇĞİÖŞÜ]/;
const ad=s=>AD[s]||AD[s.charAt(0).toLocaleUpperCase("tr")+s.slice(1)]?.toLowerCase()||SOZ[s]||s;
/** Türkçe metnin seçili dildeki karşılığı */
export function ce(s){if(dil=="tr"||!s)return s;let r=bel.get(s);if(r!==undefined)return r;const k=s.trim();r=SOZ[k]??AD[k];if(r===undefined){for(const[q,f]of KURAL){const m=k.match(q);if(m){r=f(m,ce,ad);break}}}
 if(r===undefined){r=k;if(TRH.test(k))eksik.add(k)}else r=r.replace(/(\d),(\d)/g,"$1.$2");r=s.match(/^\s*/)[0]+r+(k?s.match(/\s*$/)[0]:"");if(bel.size>1500)bel.clear();bel.set(s,r);return r}
export const dilNe=()=>dil;
const ilk=new WeakMap(),NIT=["aria-label","alt"];
const dugum=n=>{const p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName))return;const r=ce(n.data);if(r!==n.data){ilk.set(n,[n.data,r]);n.data=r}},oge=e=>{for(const a of NIT)if(e.hasAttribute?.(a)){const v=e.getAttribute(a),r=ce(v);if(r!==v){const o=ilk.get(e)||{};o[a]=[v,r];ilk.set(e,o);e.setAttribute(a,r)}}};
const gez=(k,f,g)=>{if(k.nodeType==3)return f(k);if(k.nodeType!=1)return;g(k);const w=document.createTreeWalker(k,5);while(w.nextNode())w.currentNode.nodeType==3?f(w.currentNode):g(w.currentNode)};
new MutationObserver(L=>{if(dil=="tr")return;for(const m of L){if(m.type=="characterData")dugum(m.target);else if(m.type=="attributes")oge(m.target);else for(const n of m.addedNodes)gez(n,dugum,oge)}}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:NIT});
const dugmeler=()=>{document.querySelectorAll("[data-dl]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.dl==dil));document.querySelectorAll(".dilt").forEach(b=>{b.textContent=dil=="tr"?"EN":"TR";b.setAttribute("aria-label",dil=="tr"?"Switch to English":"Türkçeye geç")})};
export function dilSec(d){if(d==dil)return;dil=d;try{localStorage.setItem(AN,d)}catch(e){}try{document.cookie=AN+"="+d+";max-age=31536000;path=/;SameSite=Lax"}catch(e){}bel.clear();document.documentElement.lang=d;if(d=="tr")gez(document.documentElement,n=>{const o=ilk.get(n);if(o&&o[1]==n.data)n.data=o[0]},e=>{const o=ilk.get(e);if(o)for(const a in o)if(e.getAttribute(a)==o[a][1])e.setAttribute(a,o[a][0])});else gez(document.documentElement,dugum,oge);dugmeler();dispatchEvent(new Event("dil"))}
const st=document.createElement("style");st.textContent=`.dilt{min-width:48px;width:48px;height:48px;padding:0;font-size:19px}`;document.head.append(st);
document.addEventListener("click",e=>{const b=e.target.closest?.("[data-dl],.dilt");if(!b)return;e.stopPropagation();dilSec(b.dataset.dl||(dil=="tr"?"en":"tr"))},true);
document.documentElement.lang=dil;if(dil!="tr")gez(document.documentElement,dugum,oge);dugmeler();new MutationObserver(()=>{if(document.querySelector(".dilt:empty"))dugmeler()}).observe(document.documentElement,{subtree:true,childList:true});
