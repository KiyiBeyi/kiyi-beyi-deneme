// Takım kataloğu: marka > model > renk. Sponsor eklemek için MARKA'ya bir satır, URUN'e her renk için bir satır yeter (nasıl: oyun/SPONSOR.md).
// Gerçek marka, logo ve ürün fotoğrafı yalnızca o markayla anlaşma ya da yazılı izin olunca girilir. sponsor:true olan ürünün açılan penceresinde "Reklam" yazar (raf ve marka düğmesinde yazmaz).
// ad: görünen ad, logo: isteğe bağlı görsel (koyu, ürün penceresinde), logoB: beyazı (raftaki düğmede), link: markanın sayfası
export const MARKA=[
 {id:"fujin",ad:"Fujin",logo:"marka_fujin.webp",logoB:"marka_fujin_b.webp",sponsor:true},
 {id:"sf",ad:"Shore Fisher",ornek:1},
 {id:"o1",ad:"Dalgakıran",ornek:1},
 {id:"o2",ad:"Rıhtım",ornek:1},
 {id:"o3",ad:"Usta İşi",ornek:1}];
export const BOLUM={yem:"Yemler",kurarka:"Kurşun arkası",capari:"Çapariler",yemli:"Yemli takım",kancayem:"İğne yemi",kamis:"Kamışlar",makine:"Makineler",misina:"Misinalar",kiyafet:"Kıyafetler"};
// mar: marka, seri: aynı modelin renkleri tek kartta toplanır, renkAd: renk adı, oz: ürünün gerçek özellikleri [ad, değer], foto: markanın ürün fotoğrafı (yoksa oyunun kendi çizimi)
// tip: 3B model (maket | jig | silikon). renk: [sırt, yan, karın]. atis, sarma, guc: çarpan. etki: türe göre vuruş şansı
// kıyafetler mevsimliktir (mev: 0 ilkbahar, 1 yaz, 2 sonbahar, 3 kış); her mevsim için ayrı seçilir, oyunda o mevsiminki giyilir
// Shore Fisher makineleri: görseller ve değerler kullanıcıdan (shore_fisher_game_stats.csv, 30.12.2026); oyun için tasarlanmış ürünlerdir, gerçek ürün değildir.
// [ad, tür, kafa, gram, turda cm, PE, metre, ekrandaki boy, gövde rengi, vurgu rengi]. Oyundaki sarış hızı doğrudan turda cm / 80'dir. Görselleri blender/makineler.py hazırlar.
export const TUR9={genel:["Genel kullanım","Her işe gelir. Kıyıda at-çek, köprüde çapari ve yemli için ilk alınacak tür budur."],spin:["Spin","Hafif ve hızlıdır. Maketi gün boyu atıp çekerken kolunu yormaz."],lrf:["LRF","Küçük kafa, ince ip. Küçük silikonla istavrit ve mezgit ararken takımı hafif tutar."],surf:["Surf","Geniş kafası ipi rahat verir. Ağır kurşunu uzağa atarken işe yarar."],jig:["Jig","Sağlam gövdeli tuzlu su makinesi. Ağır jig ve büyük balık içindir."]};
const MAKINE=[
 ["coast","genel","3000",260,80,1.2,250,1,"#dfe1e1","#1f9a96"],
 ["harbor","genel","2000",225,68,0.8,200,0.91,"#1f2a4a","#aeb6c0"],
 ["rover","genel","2500",245,75,1,250,0.95,"#4c4d24","#dd7a1e"],
 ["ranger","genel","4000",295,88,1.5,300,1.07,"#3f4a2a","#b06a38"],
 ["mariner","genel","4000",310,95,2,240,1.07,"#1d4aa8","#dfe3ea"],
 ["nomad","genel","5000",335,98,2.5,250,1.15,"#c79f6c","#2c2a28"],
 ["workhorse","genel","6000",385,100,3,300,1.24,"#3c3d40","#d01c24"],
 ["aurora","spin","2500S",185,75,0.8,150,0.95,"#2a1c52","#9b3fe0"],
 ["blaze","spin","2500",180,86,1,250,0.95,"#1b1b1d","#c81e28"],
 ["tidal","spin","3000",195,88,1.2,250,1,"#16284a","#2cb6dc"],
 ["venom","spin","3000",205,94,1.5,200,1,"#2a2b2c","#a4d916"],
 ["reef","spin","4000",240,98,2,240,1.07,"#d9d7d3","#ee7a24"],
 ["shadow","spin","4000",255,101,2,250,1.07,"#2b2b2d","#c01a24"],
 ["vortex","spin","5000",285,105,2.5,250,1.15,"#16306e","#d9a52c"],
 ["pixel","lrf","1000S",155,62,0.3,150,0.86,"#2a2c2d","#2cc3cf"],
 ["sprite","lrf","1000S",160,65,0.4,150,0.86,"#d9a3cc","#b06fb0"],
 ["neon","lrf","2000S",170,68,0.4,200,0.91,"#242622","#a6d40f"],
 ["mist","lrf","2000S",165,69,0.6,150,0.91,"#d4d8dc","#3f8fd6"],
 ["ghost","lrf","2000S",180,69,0.6,200,0.91,"#4a464e","#a253c4"],
 ["finesse","lrf","2500S",190,73,0.8,150,0.95,"#2a2622","#c4a67c"],
 ["candy","lrf","2000SH",175,80,0.6,150,0.91,"#e6e4e2","#ee5a44"],
 ["dune","surf","5500",510,104,2,300,1.19,"#7d5c40","#b98a4e"],
 ["horizon","surf","6000",545,106,2.5,300,1.24,"#dfe2e8","#1f4fd6"],
 ["sandstorm","surf","8000",590,103,3,300,1.33,"#2b2725","#ee6a14"],
 ["breakwater","surf","10000",640,102,4,350,1.41,"#27406e","#9fb2c8"],
 ["longshot","surf","10000",620,108,4,300,1.41,"#3d3f3e","#a7d41a"],
 ["tempest","surf","14000",660,103,5,350,1.5,"#2a272c","#8a2fc0"],
 ["atlas","surf","14000",680,105,6,350,1.5,"#cbb58c","#e0a91e"],
 ["abyss","jig","5000",450,100,2,300,1.15,"#232528","#1f5fe0"],
 ["kraken","jig","6000",470,90,3,300,1.24,"#5a1f63","#b98fbe"],
 ["titan","jig","8000",650,105,4,300,1.33,"#3c3c3d","#ef7417"],
 ["riptide","jig","8000",665,110,4,300,1.33,"#26292b","#1aa6a6"],
 ["leviathan","jig","10000",690,102,5,300,1.41,"#1d2f5a","#e0a81c"],
 ["deepforce","jig","14000",735,105,6,300,1.5,"#c9cacf","#1d4fd0"],
 ["magma","jig","14000",720,130,6,300,1.5,"#2a2323","#d81e1e"]].map(([a,t,kf,gr,cm,pe,mt,ol,g,v])=>({id:"m-"+a,mar:"sf",tur:t,bol:"makine",model:a.toUpperCase()+" "+kf,ozet:gr+" gr, turda "+cm+" cm",oz:[["Tür",TUR9[t][0]],["Kafa",kf],["Ağırlık",gr+" gr"],["Sarım","Turda "+cm+" cm"],["İp","PE "+String(pe).replace(".",",")+" ile "+mt+" m"]],renk:[g,v],sarma:cm/80,olcek:ol,ac3:1,ders:TUR9[t][1]}));
// Shore Fisher kamışları: görseller ve değerler kullanıcıdan (Shore_Fisher_Kamis_Teknik_Veriler.csv, 02.01.2027); oyun için tasarlanmış ürünlerdir, gerçek ürün değildir.
// [ad, tür, boy cm, en az gr, en çok gr, parça, teleskopik mi, gövde rengi, vurgu, ikinci vurgu, yazı rengi, desen, sap]. Görselleri blender/kamislar.py hazırlar, elde duran kamışı index.html kamisYap çizer.
const KTUR={genel:"Teleskopik, çantaya sığar. Kıyıda at-çek, köprüde çapari ve yemli için ilk alınacak kamış budur.",spin:"Maketi gün boyu atıp çekmek için. Üstünde yazan gram, rahat atacağı yemin ağırlığıdır; ağırını takarsan kamış yorulur.",lrf:"İnce uçlu ve hassas. Küçük balığın vuruşunu elinde hissedersin; vurmak için daha çok vaktin olur.",surf:"Uzun ve güçlü. Ağır kurşunu uzağa atar; köprüde üç dört balık birden gelince ağırlığı kaldırır. Elde tutması yorar.",jig:"Ağır jigi uzağa savurur, büyük balıkta gücü vardır. Uzun avda kolu yorar."};
const KAMIS=[
 ["coast","genel",240,10,30,6,1,"#e6eaea","#1f9f98","#15181a","#16211f","dalga","eva"],
 ["harbor","genel",180,3,14,5,1,"#16244a","#dfe4ea","#8fa0bd","#f2f5f8","dalga","mantar"],
 ["rover","genel",210,7,21,5,1,"#3b441f","#e0772c","#8d9a4e","#f4f1e4","harita","mantar"],
 ["ranger","genel",270,14,40,6,1,"#2c3b20","#c8783c","#8f7a4c","#f4f1e4","kamuflaj","koyu"],
 ["mariner","genel",300,10,30,6,1,"#15181e","#2257d8","#e4e8ee","#e9edf3","dalga","eva"],
 ["nomad","genel",300,14,40,6,1,"#1b1a19","#b48b58","#6d5538","#d9b98a","harita","koyu"],
 ["workhorse","genel",330,20,50,6,1,"#17161a","#dc1f24","#7d1114","#f2f2f2","ok","eva"],
 ["blaze","spin",213,7,21,2,0,"#17171a","#d21f26","#7d1216","#ececec","dalga","eva"],
 ["tidal","spin",213,10,30,2,0,"#10161f","#1fa0d8","#16507e","#e4edf3","dalga","eva"],
 ["aurora","spin",244,7,21,2,0,"#1a1b21","#2aa9b8","#7a3fc0","#eceff3","dalga","eva"],
 ["venom","spin",244,14,40,2,0,"#15171a","#9bd11c","#4f6d12","#f1f5e6","petek","eva"],
 ["reef","spin",244,10,25,2,0,"#e9e4dc","#f08a3c","#c96a22","#1b1b1d","harita","eva"],
 ["shadow","spin",254,21,50,2,0,"#17161a","#b81f24","#5d0f13","#ededed","kamuflaj","eva"],
 ["vortex","spin",274,10,30,2,0,"#15171c","#1f3fb0","#d0a040","#f0e6cc","dalga","eva"],
 ["pixel","lrf",173,0.2,2.5,2,0,"#15191c","#1fb6c4","#0f6670","#e8f2f3","petek","eva"],
 ["sprite","lrf",188,0.2,3,2,0,"#26242a","#c88fb8","#8d5d80","#f0e9ee","ok","eva"],
 ["neon","lrf",203,0.2,3,2,0,"#17191a","#b4dc1e","#5d7410","#f1f5e6","petek","eva"],
 ["mist","lrf",188,0.6,5,2,0,"#b9c3d2","#6c9ad0","#e6ecf4","#1a222c","dalga","eva"],
 ["candy","lrf",203,0.6,5,2,0,"#eceeee","#ee6fa8","#2bb5aa","#1e2326","dalga","eva"],
 ["ghost","lrf",221,0.5,10,2,0,"#2a2436","#7e48b8","#4c2e70","#e4dcef","kamuflaj","eva"],
 ["finesse","lrf",229,0.8,15,2,0,"#1c1b1a","#b08a58","#5d4a30","#e4d3b4","petek","mantar"],
 ["breakwater","surf",390,100,200,6,1,"#14213f","#e4e8ee","#7f8fae","#f2f5f8","dalga","eva"],
 ["longshot","surf",420,100,200,6,1,"#17191a","#9fdc1c","#577a10","#f1f5e6","dalga","eva"],
 ["dune","surf",390,100,250,3,0,"#1a1816","#a9825a","#6a5138","#e6c9a0","harita","eva"],
 ["horizon","surf",420,100,250,3,0,"#dfe6f2","#1f57c8","#12357c","#14284f","dalga","eva"],
 ["atlas","surf",425,100,250,3,0,"#e5d6a8","#c79a3a","#8d7434","#1c1a14","kamuflaj","mantar"],
 ["sandstorm","surf",450,100,250,3,0,"#19191a","#e8821e","#8b4c10","#f2efe9","kamuflaj","eva"],
 ["tempest","surf",450,150,250,5,1,"#1d1826","#9a3fe0","#54237c","#eee8f4","dalga","eva"],
 ["abyss","jig",284,15,40,2,0,"#121418","#1e78d8","#123f72","#e9edf3","dalga","eva"],
 ["kraken","jig",290,15,50,2,0,"#2a1c40","#7b3fc4","#c0c4cc","#eee8f4","dalga","eva"],
 ["leviathan","jig",290,20,60,2,0,"#131a2e","#c9a24a","#7c6430","#ecd9a4","ok","eva"],
 ["riptide","jig",305,15,50,2,0,"#121719","#17b8a8","#0c6860","#e8f2f1","dalga","eva"],
 ["titan","jig",305,20,60,2,0,"#16161a","#ee7d1e","#8b4710","#f2efe9","ok","eva"],
 ["magma","jig",305,40,80,2,0,"#19181a","#d81e24","#7a1014","#f2f2f2","kamuflaj","eva"],
 ["deepforce","jig",305,60,100,2,0,"#16181c","#2c5fd0","#9fb4de","#eef2f8","ok","eva"]].map(([a,t,cm,g0,g1,pr,tel,g,v,v2,yz,ds,sap])=>{const s=x=>String(x).replace(".",","),boy=cm/100,m=boy.toFixed(2).replace(".",",")+" m",gr=s(g0)+"-"+s(g1)+" gr";return{id:"k-"+a,mar:"sf",tur:t,bol:"kamis",model:a.toUpperCase()+(tel?" TELE ":" ")+cm,ozet:m+", "+gr+" atar",oz:[["Tür",TUR9[t][0]],["Boy",m],["Atar",gr],["Yapı",tel?"Teleskopik, "+pr+" boğum":pr+" parça"]],renk:[g,v,v2],yz,ds,sap,pr,tel,boy,tamG:1,
 // atış: uzun kamış uzağa savurur; surf kamış kendi ağır takımıyla hesaplanır (kurşun arkası çarpanı 1,55)
 atis:t=="surf"?.9+(boy-3.9)*.1:t=="lrf"?.86+(boy-2.1)*.3:Math.min(1.18,1+(boy-2.4)*.3),hassas:t=="lrf"?(g1<=3?1.4:g1<=5?1.35:1.25):g1<=21?1.1:1,kopru:t=="surf"?1.6+(boy-3.9)*.5:boy>=3?1.35:boy>=2.7?1.15:1,ders:KTUR[t]}});
/** köprü görevinde sayılan kamışlar: surf ya da 3 metre ve üstü teleskopik */
export const KOPKAM=KAMIS.filter(u=>u.tur=="surf"||u.tel&&u.boy>=3).map(u=>u.id),LRFKAM=KAMIS.filter(u=>u.tur=="lrf").map(u=>u.id),SURFKAM=KAMIS.filter(u=>u.tur=="surf").map(u=>u.id);
const MEVS=["İlkbahar","Yaz","Sonbahar","Kış"];
export const kiyafetSec=(sec,m)=>{const u=URUN.find(u=>u.id==sec["g"+m]&&u.bol=="kiyafet"&&u.mev==m)||URUN.find(u=>u.bol=="kiyafet"&&u.mev==m);return u.kyf};
export const URUN=[
 {id:"g-ceket",bol:"kiyafet",mev:0,kyf:"ceket",model:"İnce hâki ceket",ozet:"Bereyle",renk:["#6b6d4c"],ders:"Bahar sabahı rıhtım serin olur. İnce ceket rüzgârı keser, öğlene doğru çıkarırsın."},
 {id:"g-kirmizi",bol:"kiyafet",mev:0,kyf:"kirmizi",model:"Kırmızı kareli gömlek",ozet:"Bereyle",renk:["#b8292c"],ders:"Kalın pamuklu gömlek. Kolunu ilikli tut, kamışın halkasına takılmasın."},
 {id:"g-ince",bol:"kiyafet",mev:1,kyf:"ince",model:"Uzun kollu keten gömlek",ozet:"Şapkayla",renk:["#c9d6da"],ders:"İnce keten serin tutar, uzun kol güneşten ve sinekten korur. Balıkçı yazın da kolunu örter."},
 {id:"g-tisort",bol:"kiyafet",mev:1,kyf:"tisort",model:"Çizgili tişört",ozet:"Şapkayla",renk:["#1c2a44"],ders:"Yazın sudan yansıyan güneş de yakar. Şapkayı takmadan rıhtıma çıkma."},
 {id:"g-keten",bol:"kiyafet",mev:1,kyf:"keten",model:"Keten gömlek, kollar kıvrık",ozet:"Şapkayla",renk:["#c9d6da"],ders:"Açık renk ve ince kumaş serin tutar. Uzun kolu akşam sinek gelince indirirsin."},
 {id:"g-yelek",bol:"kiyafet",mev:2,kyf:"yelek",model:"Balıkçı yeleği ve gri kazak",ozet:"Bereyle",renk:["#6a6040"],ders:"Cepleri iğne, fırdöndü ve yedek yem için. Aradığın şey elinin altında olur, balık kaçmadan takımı yenilersin."},
 {id:"g-mavi",bol:"kiyafet",mev:2,kyf:"mavi",model:"Mavi kareli gömlek",ozet:"Bereyle",renk:["#2e4f86"],ders:"Lodoslu günde yeter. Poyraz dönerse üstüne bir kat daha al."},
 {id:"g-mont",bol:"kiyafet",mev:3,kyf:"mont",model:"Şişme mont",ozet:"Bereyle",renk:["#6d1f1e"],ders:"Kışın saatlerce ayakta durursun. Sıcak tutan mont, elin titremeden iğne bağlamak demek."},
 {id:"g-yagmurluk",bol:"kiyafet",mev:3,kyf:"yagmurluk",model:"Sarı yağmurluk",ozet:"Bereyle",renk:["#e0a020"],ders:"Su geçirmez ve uzaktan görünür. Karanlıkta ve yağmurda görünür olmak güvenliktir."},
 {id:"g-kazak",bol:"kiyafet",mev:3,kyf:"kazak",model:"Lacivert örgü kazak",ozet:"Bereyle",renk:["#1b2540"],ders:"Yün ıslansa da ısıtmayı sürdürür. Eski balıkçıların kazağı bu yüzden yündür."},
 // Fujin: ürün fotoğrafları kullanıcıdan. boy: metre, bic: fotoğraftan çıkan üst ve alt kenar, kt: karın iğnelerinin burundan uzaklığı (0-1)
 {id:"f-hiroshi",mar:"fujin",oz:[["Boy","12 cm"],["Ağırlık","21 gr"],["Yapı","Yavaş batar"],["Kanca","2 adet üçlü"],["Hedef","Levrek, lüfer, akya, turna, barakuda"],["Yer","Liman içi, mendirek, kayalık, akıntılı su"]],bol:"yem",tip:"maket",model:"Hiroshi 120SS",ozet:"21 gr, yavaş batar",renk:["#d3f04a","#e9e2d8","#e98a4a"],foto:"urun_f-hiroshi.webp",doku:"doku_f-hiroshi.webp",boy:.120,bic:{u:[0.0126,0.0251,0.0358,0.0457,0.0543,0.0617,0.0678,0.0725,0.0755,0.0767,0.0766,0.0752,0.0723,0.0689,0.0642,0.0585,0.0524,0.0459,0.0386,0.0298,0.0218,0.0138,0.0052,-0.0032,-0.0118],a:[-0.0152,-0.0423,-0.0556,-0.0615,-0.064,-0.0665,-0.0709,-0.0729,-0.0755,-0.0784,-0.081,-0.0832,-0.0853,-0.0858,-0.0858,-0.0858,-0.0846,-0.0825,-0.0798,-0.0762,-0.0722,-0.0678,-0.0627,-0.0575,-0.0537]},kt:[.25],atis:1.12,etki:{lufer:1.5,levrek:1.6,palamut:.9,istavrit:.35,izmarit:.15},ders:"Uzağa gider, dengeli yüzer. Sarış hızını suya göre ayarla: akıntıya karşı ve akıntıyla çekiş farklı sonuç verir."},
 {id:"f-zbass",mar:"fujin",oz:[["Boy","12,5 cm"],["Ağırlık","21 gr"],["Yapı","Yüzer"],["Kanca","3 adet üçlü, Fujin ST46 No 4"],["Aksiyon","Wobbling, rolling"],["Hedef","Lüfer, levrek, barakuda"]],bol:"yem",tip:"maket",model:"Z-Bass Minnow 125F",ozet:"21 gr, yüzer",renk:["#d8f95a","#d9dbda","#f08a70"],foto:"urun_f-zbass.webp",doku:"doku_f-zbass.webp",boy:.125,bic:{u:[0.0042,0.0167,0.0268,0.0355,0.0455,0.0529,0.0597,0.0656,0.0707,0.0754,0.0789,0.0804,0.0804,0.0772,0.0742,0.0679,0.0601,0.0524,0.0434,0.0342,0.0241,0.0139,0.0017,-0.0117,-0.0278],a:[-0.0256,-0.0528,-0.0666,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0707,-0.0688]},kt:[.23,.61],atis:1.12,etki:{lufer:1.6,levrek:1.5,palamut:.9,istavrit:.35,izmarit:.15},ders:"Spin için yapıldı, zor havada da uzağa gider. Sarış hızını akıntıya göre değiştir."},
 {id:"j-zebra",mar:"o2",seri:"j30",seriAd:"Metal jig 30 gr",renkAd:"Zebra",oz:[["Boy","9,5 cm"],["Ağırlık","30 gr"],["Dalış","Dibe kadar batar"],["Yapı","Batar"],["Kanca","1 asist, 1 üçlü"],["Sarış","Hızlı, kamışı silkerek"]],bol:"yem",tip:"jig",model:"Metal jig 30 gr, zebra",ozet:"30 gr, batar",renk:["#cfd6da","#aeb7bd","#d9dde0"],cizgi:1,atis:1.22,etki:{lufer:1.1,palamut:1.9,istavrit:.7,levrek:.7,izmarit:.2},ders:"Ağır ve dar olduğu için uzağa gider. Hızlı sarınca kaçan balık gibi görünür; palamut buna dayanamaz."},
 {id:"j-pembe",mar:"o2",seri:"j20",seriAd:"Metal jig 20 gr",renkAd:"Pembe",oz:[["Boy","8 cm"],["Ağırlık","20 gr"],["Dalış","Dibe kadar batar"],["Yapı","Batar"],["Kanca","1 asist, 1 üçlü"],["Sarış","Hızlı, kamışı silkerek"]],bol:"yem",tip:"jig",model:"Metal jig 20 gr, pembe",ozet:"20 gr, batar",renk:["#ff4f8c","#d5dade","#d5dade"],atis:1.12,etki:{lufer:1.2,palamut:1.5,istavrit:1,levrek:.7,izmarit:.3},ders:"Karşıdan esen rüzgârı deler. Hafif yemin gitmediği havada işe yarar."},
 {id:"s-beyaz",mar:"o3",seri:"s6",seriAd:"Silikon balık 6 cm",renkAd:"Beyaz",oz:[["Boy","6 cm"],["Ağırlık","7 gr"],["Dalış","İstediğin derinlik"],["Yapı","Yavaş batar"],["Kanca","1 tekli"],["Sarış","Yavaş, dibe yakın"]],bol:"yem",tip:"silikon",model:"Silikon balık 6 cm, beyaz",ozet:"7 gr, LRF",renk:["#e9e6dc","#f3f1ea","#ffffff"],atis:.68,etki:{lufer:.6,palamut:.25,istavrit:2,levrek:1.1,izmarit:2},ders:"LRF, küçük yemle hafif av demek. Hafif olduğu için uzağa gitmez."},
 {id:"s-yesil",mar:"o3",seri:"s9",seriAd:"Silikon balık 9 cm",renkAd:"Yeşil",oz:[["Boy","9 cm"],["Ağırlık","14 gr"],["Dalış","İstediğin derinlik"],["Yapı","Batar"],["Kanca","1 tekli"],["Sarış","Yavaş, dibe yakın"]],bol:"yem",tip:"silikon",model:"Silikon balık 9 cm, yeşil",ozet:"14 gr, spin",renk:["#4d6b2f","#c9c58d","#ece7cf"],atis:.86,etki:{lufer:.8,palamut:.4,istavrit:1.1,levrek:1.9,izmarit:.9},ders:"Kuyruğu yavaş sarışta bile sallanır. Yumuşaktır, lüferin dişi çabuk keser; yanında yedek bulundur."},
 {id:"ka-sardalya",mar:"o2",seri:"k75",seriAd:"Küçük maket 7,5 cm",renkAd:"Sardalya",oz:[["Boy","7,5 cm"],["Ağırlık","6 gr"],["Yapı","Yavaş batar"],["Kanca","2 adet üçlü, No 8"],["Yer","Kurşun arkası bedeni"],["Sarış","Dibi bulunca durmadan"]],bol:"kurarka",tip:"maket",kucuk:1,model:"Küçük maket 7,5 cm, sardalya",ozet:"Kurşun arkasına bağlanır",renk:["#123f63","#a9b8c2","#f4f4ee"],etki:{lufer:1.2,palamut:1.2},ders:"Kurşun onu dibe indirir ve uzağa götürür; tek başına bu kadar hafif maket oraya gitmez. Doğal rengi gündüz ve berrak suda iyidir."},
 {id:"ka-pembe",mar:"o2",seri:"k75",seriAd:"Küçük maket 7,5 cm",renkAd:"Pembe",oz:[["Boy","7,5 cm"],["Ağırlık","6 gr"],["Yapı","Yavaş batar"],["Kanca","2 adet üçlü, No 8"],["Yer","Kurşun arkası bedeni"],["Sarış","Dibi bulunca durmadan"]],bol:"kurarka",tip:"maket",kucuk:1,model:"Küçük maket 7,5 cm, pembe",ozet:"Kurşun arkasına bağlanır",renk:["#ff1464","#b3bcc6","#f4f4f0"],etki:{lufer:1.4,palamut:1},ders:"Akşam, gece ve bulanık suda daha kolay görünür. Lüferin dişi boyasını çizer, bu iyiye işarettir."},
 {id:"c-beyaz",mar:"o1",seri:"c6",seriAd:"Çapari 6'lı",renkAd:"Beyaz tüy",oz:[["İğne","6 adet"],["Süs","Tüy"],["Zaman","Gündüz"],["Yer","Galata Köprüsü"]],bol:"capari",model:"Çapari 6'lı, beyaz tüy",ozet:"Galata Köprüsü'nde kullanılır",renk:["#f5f3ea"],etki:{istavrit:1.2},ders:"Altı iğnenin her birinde tüy vardır, istavrit onu küçük balık sanır. Bir takımda en fazla altı iğneye izin var."},
 {id:"c-sim",mar:"o1",seri:"c6",seriAd:"Çapari 6'lı",renkAd:"Simli",oz:[["İğne","6 adet"],["Süs","Simli tüy"],["Zaman","Gündüz"],["Yer","Galata Köprüsü"]],bol:"capari",model:"Çapari 6'lı, simli",ozet:"Galata Köprüsü'nde kullanılır",renk:["#9fe6ee"],etki:{istavrit:1,sardalya:1.3},ders:"Simli tüy güneşte parlar, uzaktan görünür. Çapari gündüz takımıdır, akşam olunca yemliye geçilir."},
 {id:"c-karides",mar:"o2",seri:"c6k",seriAd:"Çapari 6'lı, küçük iğne",renkAd:"Karides",oz:[["İğne","6 adet, küçük"],["Süs","Tüy"],["Zaman","Gündüz"],["Yer","Galata Köprüsü"]],bol:"capari",model:"Çapari 6'lı, küçük iğne",ozet:"Galata Köprüsü'nde kullanılır",renk:["#f0a184"],etki:{istavrit:1.1,sardalya:1.6},ders:"Küçük iğne küçük ağza girer. Sardalya ve küçük istavrit için en iyisi budur."},
 {id:"c-turuncu",mar:"o2",seri:"c6l",seriAd:"Çinekop çaparisi 6'lı",renkAd:"Kırmızı, turuncu",oz:[["İğne","6 adet"],["Süs","Kırmızı ve turuncu tüy"],["Zaman","Gündüz"],["Yer","Galata Köprüsü"]],bol:"capari",model:"Çinekop çaparisi 6'lı, kırmızı ve turuncu",ozet:"Galata Köprüsü'nde kullanılır",renk:["#e8401c","#ff8a1e"],etki:{istavrit:.22,sardalya:.15,lufer:26,palamut:3},ders:"Çinekobun çaparisi ayrıdır: tüyü kırmızı ve turuncu olur. İstavrit az gelir, çinekop bu renge koşar. Arada çingene palamutu da takılır."},
 {id:"y-3",mar:"o1",oz:[["İğne","3 adet"],["Zaman","Akşam ve gece"],["Yer","Galata Köprüsü"]],bol:"yemli",model:"Yemli takım, 3 iğne",ozet:"Galata Köprüsü'nde akşam ve gece",renk:["#ffffff"],etki:{istavrit:1,izmarit:1},ders:"Altta kurşun, üstünde üç iğne. Karanlıkta balık tüyü göremez, yemin kokusunu bulur. Yemi iğneye kendin takarsın."},
 {id:"y-23",mar:"o2",oz:[["Beden","2"],["İğne","Köstek başına 3"],["Zaman","Akşam ve gece"],["Yer","Galata Köprüsü"]],bol:"yemli",model:"2 bedenli 3 iğneli lüfer takımı",ozet:"Çinekop, lüfer. Köprüde akşam ve gece",renk:["#ffffff"],etki:{lufer:3.4,istavrit:.35,izmarit:.3,kefal:.3},ders:"Her köstekte arka arkaya üç iğne var. Filetoyu üçüne birden geçir: lüfer yemi kuyruğundan ısırır, son iğne onu yakalar. Yeşil boncuk karanlıkta parlar."},
 {id:"y-22",mar:"o2",oz:[["Beden","2"],["İğne","Köstek başına 2"],["Zaman","Akşam ve gece"],["Yer","Galata Köprüsü"]],bol:"yemli",model:"2 bedenli 2 iğneli lüfer takımı",ozet:"Çinekop, sarıkanat, lüfer. Köprüde akşam ve gece",renk:["#ffffff"],etki:{lufer:2.8,istavrit:.5,izmarit:.45,kefal:.4},ders:"İki iğne arka arkaya durur, daha kısa yemle çalışır. Çinekop ve sarıkanat gibi küçük ağızlara daha uygundur."},
 {id:"y-4",mar:"o3",oz:[["İğne","4 adet, No 8"],["Beden","0,25"],["Köstek","0,15"],["Yer","Galata Köprüsü"]],bol:"yemli",model:"4'lü istavrit, izmarit, mezgit takımı",ozet:"Köprüde her saat",renk:["#ffffff"],etki:{istavrit:1.6,izmarit:1.8,lufer:.35,kefal:1},ders:"0,25 beden, 0,15 köstek, 8 numara iğne. Kısa kösteklerde kırmızı ip sarımı vardır. Küçük yem tak, dibe indir."},
 {id:"ky-karides",bol:"kancayem",yem:"karides",model:"Karides",ozet:"Yemli takıma takılır",renk:["#fff"],etki:{izmarit:1.3,mezgit:1.6},ders:"Kuyruğundan geçir, iğnenin ucu karın tarafından biraz çıksın. Taze karides koku verir, balık onu karanlıkta da bulur."},
 {id:"ky-midye",bol:"kancayem",yem:"midye",model:"Midye",ozet:"Yemli takıma takılır",renk:["#fff"],etki:{izmarit:2.1,mezgit:1.8},ders:"Kabuğundan ayır, sert dilinden geçir. Yumuşaktır, sert savurursan düşer."},
 {id:"ky-hamsi",bol:"kancayem",yem:"hamsi",model:"Hamsi",ozet:"Yemli takıma takılır",renk:["#fff"],etki:{lufer:3.6,mezgit:2.2},ders:"Bütün hamsiyi arka arkaya iğnelere boydan boya geçir. Lüfer kuyruğundan ısırır, son iğne onu bekler."},
 {id:"ky-fileto",bol:"kancayem",yem:"fileto",model:"Fileto",ozet:"Yemli takıma takılır",renk:["#fff"],etki:{lufer:3.2,mezgit:1.2},ders:"Hamsi ya da istavriti ince uzun dilimle, derisi üstünde kalsın. Deri yemi iğnede tutar."},
 {id:"ky-kurt",bol:"kancayem",yem:"kurt",model:"Deniz kurdu",ozet:"Yemli takıma takılır",renk:["#fff"],etki:{izmarit:1.6,mezgit:1.3},ders:"Boydan boya iğneye geçir, ucu biraz sarksın. Kıpırdadıkça balığı çeker."},
 {id:"ky-ekmek",bol:"kancayem",yem:"ekmek",model:"Ekmek",ozet:"Yemli takıma takılır",renk:["#fff"],etki:{kefal:7},ders:"İçini ıslatıp yoğur, iğneyi kapatacak kadar sık. Kefal ağzıyla yoklar, sert ekmeği tükürür."},
 ...KAMIS,
 ...MAKINE,
 {id:"i-012",mar:"o1",seri:"ip",seriAd:"İp misina",renkAd:"0,12 mm",oz:[["Kalınlık","0,12 mm"],["Kullanım","Uzağa atış"]],bol:"misina",model:"İp misina 0,12",ozet:"ince, uzağa gider",renk:["#5d9c4a"],atis:1,guc:1,ders:"İnce ip rüzgârdan az etkilenir ve uzağa gider, ama daha az yük taşır."},
 {id:"i-018",mar:"o1",seri:"ip",seriAd:"İp misina",renkAd:"0,18 mm",oz:[["Kalınlık","0,18 mm"],["Kullanım","Büyük balık"]],bol:"misina",model:"İp misina 0,18",ozet:"kalın, sağlam",renk:["#d6b23c"],atis:.94,guc:1.2,ders:"Kalın ip büyük balıkta güven verir. Ucuna mutlaka görünmez beden misinası bağlanır."}];
export const ILK={yem:"f-hiroshi",kurarka:"ka-sardalya",capari:"c-beyaz",yemli:"y-3",kancayem:"ky-karides",kamis:"k-coast",makine:"m-coast",misina:"i-012"};
export const ESKI={"m-pembe":"f-hiroshi","m-sardalya":"f-zbass","r-3000":"m-coast","r-hizli":"m-shadow","r-5000":"m-nomad","r-6000":"m-workhorse","k-spin":"k-coast","k-uzun":"k-vortex","k-lrf":"k-ghost","k-t39":"k-breakwater","k-t42":"k-longshot"};   // kalkan ürünü takılı olanlar yenisine geçer
export const urun=id=>URUN.find(u=>u.id==(ESKI[id]||id));
const marka=u=>MARKA.find(m=>m.id==u.mar),reklam=u=>!!(u.sponsor||marka(u)?.sponsor);
export const tam=u=>(marka(u)&&!marka(u).ornek?marka(u).ad+" ":"")+u.model;
const ka=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),rk=u=>u.renk?`background:linear-gradient(${u.renk[0]} 45%,${u.renk[2]||u.renk[1]||u.renk[0]} 55%)`:"";
/** el: kap, sec: seçili ürünler, resim(u): görsel adresi, degis(sec): seçim değişince */
export function canta(el,{sec,resim,degis,adlar,ucret,benim,satinAl,para,kasa,dukkanlar,rkl,ilk="yem"}){let b=ilk,mr="";
 const takili=u=>benim(u)&&(u.bol=="kiyafet"?kiyafetSec(sec,u.mev)==u.kyf&&(!sec.kar||sec.kar=="sakalli"||sec.kk=="dolap"):sec[u.bol]==u.id),gor=u=>u.foto||resim(u),ad=u=>u.seriAd||u.model;
 // aynı modelin renkleri tek kart: takılı olan, yoksa ilk renk görünür
 const kartlar=()=>{const G=new Map();for(const u of URUN)if(u.bol==b&&(!mr||u.mar==mr||u.tur==mr)){const k=u.seri?u.mar+u.seri:u.id;(G.get(k)||G.set(k,[]).get(k)).push(u)}return[...G.values()]};
 const ciz=()=>{const M=MARKA.filter(m=>URUN.some(u=>u.bol==b&&u.mar==m.id)).sort((x,y)=>(y.sponsor?1:0)-(x.sponsor?1:0)),G=kartlar();
  el.innerHTML=`<div class="dk9"><div class="sekme">${Object.entries(BOLUM).map(([k,a])=>`<button data-b="${k}" aria-pressed="${k==b}">${a}</button>`).join("")}</div>`+`<div class="sg9">`+(/* makine ve kamışlar tek marka: marka yerine türe göre ayrılır */b=="makine"||b=="kamis"?`<div class="mrk" role="group" aria-label="Tür seç"><button data-m="" aria-pressed="${!mr}">${b=="kamis"?"Bütün kamışlar":"Bütün makineler"}</button>${Object.entries(TUR9).map(([k,t])=>`<button data-m="${k}" aria-pressed="${mr==k}"><span>${t[0]}</span></button>`).join("")}</div>`:M.length?`<div class="mrk" role="group" aria-label="Marka seç"><button data-m="" aria-pressed="${!mr}">Bütün markalar</button>${M.map(m=>`<button data-m="${m.id}" aria-pressed="${mr==m.id}">${m.logo?`<img${m.logoB?' class="bz"':""} alt="${ka(m.ad)}" src="${ka(m.logoB||m.logo)}">`:`<span>${ka(m.ad)}</span>`}</button>`).join("")}</div>`:b=="kiyafet"?'<div class="mrk"><button class="kr7">Karakterini değiştir</button></div>':'<div class="mrk"></div>')+
   `<div class="raf">${G.map(g=>{const u=g.find(takili)||g.find(benim)||g[0],t=takili(u),m=marka(u),kf=u.bol=="kiyafet",be=benim(u);return`<div role="button" tabindex="0" class="urn${t?" s":""}${kf?" kf":""}${be?"":" kl9"}" data-u="${u.id}"><i><img alt="" loading="lazy" src="${ka(gor(u))}"></i><div><small>${kf?MEVS[u.mev]+" kıyafeti":m?ka(m.ad):""}</small><b>${ka(ad(u))}</b>${u.ozet?`<span class="oz9">${ka(u.ozet)}</span>`:""}${g.length>1?`<s>${g.map(r=>`<q style="${rk(r)}"></q>`).join("")}</s>`:""}</div>${t?`<u>${kf?"Seçili":"Takılı"}</u>`:`<button class="hz9${be?"":" fy"}" data-h="${u.id}">${be?kf?"Giy":"Tak":para(ucret(u))}</button>`}</div>`}).join("")}</div></div></div>`;
  el.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>{b=x.dataset.b;mr="";ciz()});{const q=el.querySelector(".kr7");if(q)q.onclick=()=>window.__karSec?.(ciz)}el.querySelectorAll("[data-m]").forEach(x=>x.onclick=()=>{mr=x.dataset.m;ciz()});el.querySelectorAll("[data-u]").forEach(x=>{x.onclick=()=>ac(urun(x.dataset.u));x.onkeydown=e=>{if(e.key=="Enter"&&e.target==x)x.click()}});/* satırdaki düğme: sahipse hemen takar, değilse alma penceresini açar */el.querySelectorAll("[data-h]").forEach(x=>x.onclick=e=>{e.stopPropagation();const u=urun(x.dataset.h);if(!benim(u))return ac(u);const y=el.querySelector(".raf").scrollTop;if(u.bol=="kiyafet")sec.kk="dolap";sec[u.bol=="kiyafet"?"g"+u.mev:u.bol]=u.id;degis(sec);ciz();el.querySelector(".raf").scrollTop=y})};
 // ürün penceresi
 const kap=document.createElement("div");kap.id="upen";kap.hidden=true;el.parentNode.querySelector("#upen")?.remove();el.parentNode.append(kap);const kapat=()=>{kap.hidden=true;kap.innerHTML=""};kap.onclick=e=>{if(e.target==kap)kapat()};
 function ac(u,bld=[]){const m=marka(u),R=u.seri?URUN.filter(r=>r.bol==u.bol&&r.mar==u.mar&&r.seri==u.seri):[],t=takili(u),iyi=u.etki?Object.entries(u.etki).filter(e=>e[1]>=1.2).sort((a,b)=>b[1]-a[1]).map(e=>adlar[e[0]]):[],link=u.link||m?.link;
  kap.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${ka(ad(u))}"><i class="${u.bol=="kiyafet"?"kf":""}"><img alt=""${u.tamG?' class="tm9"':""} src="${ka(u.tamG?`urun_${u.id}_b.webp`:gor(u))}">${reklam(u)?"<em>Reklam</em>":""}${u.ac3?`<span class="ac3">${["","_2","_3"].map((k,i)=>`<button data-ac="urun_${u.id}${k}.webp" aria-pressed="${!i}" aria-label="${["Çapraz","Yandan","Önden"][i]} görünüş"><img alt="" src="urun_${u.id}${k}.webp"></button>`).join("")}</span>`:""}</i><section><small>${u.bol=="kiyafet"?MEVS[u.mev]+" kıyafeti":m?m.logo?`<img class="mlg" alt="${ka(m.ad)}" src="${ka(m.logo)}">`:ka(m.ad):""}</small><h3>${ka(ad(u))}</h3>${R.length>1?`<div class="rnk">${R.map(r=>`<button data-r="${r.id}" aria-pressed="${r==u}"><q style="${rk(r)}"></q><span>${ka(r.renkAd)}</span></button>`).join("")}</div>`:""}${iyi.length?`<p class="etk"><span>Etkili olduğu balık</span> <b>${iyi.map(x=>`<span>${ka(x)}</span>`).join(", ")}</b></p>`:""}<dl>${(u.oz||[]).map(([k,v])=>`<div><dt>${ka(k)}</dt><dd>${ka(v)}</dd></div>`).join("")}</dl><p>${ka(u.ders)}</p>${bld.map(x=>`<p class="bld">${ka(x)}</p>`).join("")}${m?.ornek?"<p class=not>Oyunun kendi ürünü, değerler temsilidir.</p>":ucret(u)?"<p class=not>Fiyat oyun içindir, gerçek ürün fiyatı değildir.</p>":""}</section><footer>${link?`<a href="${ka(link)}" target="_blank" rel="noopener sponsored">Ürünü incele</a>`:""}<button class="kp">Kapat</button>${!benim(u)?`<button class="tk al"${kasa()<ucret(u)?" disabled":""}>${kasa()<ucret(u)?`<span>Paran yetmiyor</span>${para(ucret(u))}`:`<span>Satın al</span>${para(ucret(u))}`}</button>`:`<button class="tk" aria-pressed="${t}">${t?u.bol=="kiyafet"?"Seçili":"Takılı":u.bol=="kiyafet"?"Giy":"Tak"}</button>`}${!benim(u)&&kasa()<ucret(u)&&rkl?.var()?`<button class="rz"><span>Reklam izle</span> ${para(rkl.odul)} <span class="op">oyun parası kazan</span></button>`:""}</footer></div>`;kap.hidden=false;{const z=kap.querySelector(".rz");if(z)z.onclick=async()=>{const B=[...kap.querySelectorAll("button")];B.forEach(b=>b.disabled=true);const o=await rkl.izle();if(kap.hidden)return;if(o){const y=el.querySelector(".raf").scrollTop;ciz();el.querySelector(".raf").scrollTop=y}ac(u,[o?"Paran eklendi.":"Reklam bitmedi, ödül verilmedi."])}}
  kap.querySelectorAll("[data-ac]").forEach(x=>x.onclick=()=>{kap.querySelector("i>img").src=x.dataset.ac;kap.querySelectorAll("[data-ac]").forEach(y=>y.setAttribute("aria-pressed",y==x))});kap.querySelector(".kp").onclick=kapat;kap.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>ac(urun(x.dataset.r)));kap.querySelector(".tk").onclick=()=>{if(!benim(u)){sor(u);return}if(!t){if(u.bol=="kiyafet")sec.kk="dolap";sec[u.bol=="kiyafet"?"g"+u.mev:u.bol]=u.id;degis(sec);const y=el.querySelector(".raf").scrollTop;ciz();el.querySelector(".raf").scrollTop=y}kapat()}}
 // hangi dükkândan? en yakın olan üstte
 function sor(u){const s=kap.querySelector("section"),f=kap.querySelector("footer"),D=dukkanlar();s.innerHTML=`<h3>Sana en yakın balıkçıyı seç</h3><p>${ka(ad(u))}, ${para(ucret(u))}</p><div class="dkl">${D.map((d,i)=>`<button data-d="${d.id}">${d.logo?`<img alt="${ka(d.ad)}" src="${ka(d.logo)}">`:`<b>${ka(d.ad)}</b>`}${i?d.anlasma?"<em>Reklam</em>":"<span></span>":`<span class="en">En yakın</span>`}<span>${ka(d.semt)}</span>${!i&&d.anlasma?"<em>Reklam</em>":""}</button>`).join("")}</div>`;s.scrollTop=0;f.innerHTML='<button class="kp">Geri</button>';f.querySelector(".kp").onclick=()=>ac(u);
  s.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const d=D.find(q=>q.id==b.dataset.d),y=satinAl(u,d.id);if(!y)return ac(u);const x=el.querySelector(".raf").scrollTop;ciz();el.querySelector(".raf").scrollTop=x;degis(sec);ac(u,["Senin oldu. Aldığın yer: "+d.ad,...y])})}
 ciz()}
