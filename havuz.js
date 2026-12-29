// Nesne havuzu: her karede yeniden yaratılıp atılan geçici vektörlerin yerine sırayla dönen hazır nesneler. Alınan nesne saklanmaz, en çok "n" alımdan sonra yeniden kullanılır.
export const havuz=(Tur,n)=>{const L=Array.from({length:n},()=>new Tur);let i=0;return()=>L[i=(i+1)%n]};
