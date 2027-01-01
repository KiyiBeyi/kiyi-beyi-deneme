# Fotoğraf kaynakları

| Dosya | Fotoğraf | Sahibi | İzin | Satıştan önce |
|---|---|---|---|---|
| `deneme-3b/pano_0..2.jpg` (Eminönü fonundaki Karaköy) | [Panoramic view of Istanbul, Yeni Cami, Galata Bridge](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Istanbul-_Yeni_Cami_(The_New_Mosque),_Galata_Bridge._Turkey,_Southeastern_Europe.jpg) | Mstyslav Chernov | CC BY-SA 3.0: ad yazılır, düzenlenen görsel aynı izinle paylaşılır | Ad oyunda yazıyor |

Kurallar: izni belli olan fotoğraf önceliklidir. İzni belirtilmemiş fotoğraf yalnız denemede kullanılır ve bu tabloda "izin yok" diye yazılır; oyun satışa çıkmadan izni alınır ya da değiştirilir.

## Galata Köprüsü gecesi (`panop_2.jpg`, `gokp_2.jpg`, `vapur.webp`, `vapur_g.webp`)

Hepsi Wikimedia Commons'tan, gündüz fotoğrafları geceye çevrildi. Kod: `blender/foto_fon/gece_kopru.py`, `vapur.py`.

| Ne | Dosya | Kişi | Lisans |
|---|---|---|---|
| Eminönü, Yeni Cami, vapur | https://commons.wikimedia.org/wiki/File:Eminonu_waterfront_with_Yeni_Cami_and_Suleymaniye_Mosque_from_Galata_Bridge,_Istanbul_-_Tarik_Kaan_Muslu.jpg | Tarık Kaan Muslu | CC BY-SA 4.0 |
| Sarayburnu, Kız Kulesi | https://commons.wikimedia.org/wiki/File:Istanbul_bogazici_siluet.jpg | Sadrettin | CC BY-SA 3.0 |
| Karaköy ve bulutlar | yukarıdaki panorama | Mstyslav Chernov | CC BY-SA 3.0 |

Kıyı meralarında yanlara dönünce görünen binalar (`arka_*.webp`, kod `blender/foto_fon/arka.py`) da bu Eminönü ve Karaköy fotoğraflarından.

Üsküdar tepelerindeki ışıklar, Çamlıca kulesi ve Boğaz Köprüsü çizimdir. Vapurun gerçek adı ve amblemi silindi.

## İnsan modelleri

Oyuncunun balıkçısı, köprüdeki komşu balıkçılar ve tekne yolcuları **Microsoft Rocketbox** kütüphanesinden (github.com/microsoft/Microsoft-Rocketbox), MIT lisansı, ticari kullanım serbest.
Kullanılanlar: Delivery_Male_01, Male_Adult_05, 07, 13, 17, Female_Adult_07, 09. Dönüştüren kod: `blender/gercek.py`.

> MIT License. Copyright (c) 2020 Microsoft. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Eminönü rıhtımının kara tarafı

| Ne | Dosya | Kişi | Lisans |
|---|---|---|---|
| Yeni Cami (`cami_*.webp`) | https://commons.wikimedia.org/wiki/File:The_New_Mosque_(Yeni_Cami)_(8396058068).jpg | Jorge Láscar | CC BY 2.0 |
| İskele cephesi (`isk_on.webp`) ve yerleşim | https://commons.wikimedia.org/wiki/File:Eminönü_Istanbul_(2834697651).jpg | mwanasimba | CC BY-SA 2.0 |
| Sirkeci binaları (`sirk_*.webp`) | yukarıdaki Eminönü fotoğrafı | Tarık Kaan Muslu | CC BY-SA 4.0 |

İskele binaları, büfe, mısırcı arabası ve balonlar modeldir (`iskele.js`).
Köprünün batısındaki Haliç (`halic_*.webp`): Eminönü meydanı panoraması, https://commons.wikimedia.org/wiki/File:Panaromik_İstanbul_Eminönü.jpg, İbrahimferhadli, CC BY-SA 3.0; soldaki cepheler Tarık Kaan Muslu, CC BY-SA 4.0. Tramvay ve araçlar modeldir (`trafik.js`).

## Sesler

| Ses | Kaynak | Kaydeden | Lisans |
|---|---|---|---|
| Kalama (`kalama.wav`), kayıttaki tıklardan dizildi | https://freesound.org/s/725424/ | mwchristian95 | CC0 |
| Küçük balıkta kalama (`kalama_k.wav`), kayıttaki tıklardan dizildi | https://freesound.org/s/725424/ | mwchristian95 | CC0 |
| Makara sarma (`sarma.wav`) | https://freesound.org/s/408252/ | 170129 | CC0 |
| Yürüyüp konuşanlar, İstanbul (`y_i0`) | https://freesound.org/s/410342/ | mertkarax | CC0 |
| Pazar, satıcılar ve müşteriler, Türkiye (`y_p0..4`) | https://freesound.org/s/698089/ | tomhannen | CC0 |
| Beşiktaş iskelesi (`y_b0..5`) | https://freesound.org/s/465487/ | egealpsoysal | CC0 |
| Karaköy iskelelerinin yanı (`y_k0..2`) | https://freesound.org/s/505544/ | selcukartut | CC0 |
| İstanbul martıları (`y_m0..1`) | https://freesound.org/s/167374/ | felix.blume | CC0 |
| Martılar (`sokak.mp3`) | https://freesound.org/s/829207/ | bruno.auzet | CC0 |
| Korna (`sokak.mp3`) | https://freesound.org/s/423990/ , https://freesound.org/s/871628/ | AmishRob, innov8_Music | CC0 |
| Vapur düdüğü (`sokak.mp3`) | https://freesound.org/s/398415/ | bone666138 | CC0 |
| Mısırcı ve baloncu (`sokak.mp3`) | vidIQ seslendirme | yapay ses | üretildi |

## Balıklar

Bütün balıklar (`cinekop, lufer, palamut, istavrit, izmarit, ada, levrek, kefal .glb`) kullanıcının verdiği fotoğraf ve resimlerden yapıldı (`foto_balik.py`). Resimlerin sahibi ve izni kayıtlı değil; hak konusunu kullanıcı üstlendi. Satıştan önce kendi çektiği fotoğraflarla değiştirilmesi önerilir.

## Galataport ve Boğaziçi Köprüsü

Galataport cephesi ve üç cruise gemisi (`gport_*, gemi1..3_*.webp`) kullanıcının verdiği fotoğraftan kesildi; sahibi ve izni kayıtlı değil. Gemilerin görünen adları ve amblemleri satıştan önce silinmeli. Boğaziçi Köprüsü (`bogaz.webp`) gerçek ölçülerle çizildi, 1,35 kat iri gösterilir (`bogaz.py`, `bogaz.js`).

## Kediler

- `kedi_tekir.glb`: "Black mackerel tabby DSH (no background)", foto Bhaskaranaidu, zemini YukiKoKo ayırdı, Wikimedia Commons, CC BY-SA 3.0.
- `kedi_o_sarman.glb` (gri kedi de aynı fotoğrafın rengi değişmiş hali): "European Shorthair Fond Blanc", Desaix83, Heikki Siltala'nın fotoğrafından, Wikimedia Commons, CC BY 3.0.
- `kedi.mp3`: Freesound 362953 (Jofae) ve 412017 (skymary), ikisi de CC0.

## Anadolu yakası (`uskudar.py`)

- `usk_*.webp`: Üsküdar yamacı ve Çamlıca Kulesi, "Çamlıca Tower and Maiden's Tower under construction (52505393321)", Joe Wallace, Flickr/Wikimedia Commons, CC BY-SA 2.0. Fotoğraf Karaköy'den, oyundaki av noktasının hemen karşısından çekilmiş. Sola doğru Beylerbeyi'ne kadar aynı fotoğrafın parçalarıyla uzatıldı; Büyük Çamlıca tepesi ve camisi gerçek yön ve yüksekliğiyle çizimdir.
- `kiz_*.webp`: "Kız Kulesi February 2013 01", Arild Vågen, Wikimedia Commons, CC BY-SA 3.0. Gerçek yönünde, 2,2 kat iri gösterilir.

## Galata Köprüsü'nün hayatı (`hayat.js`)

- `kopru.mp3`: ciğerci, çaycı, komşu balıkçılar ve turistlerin konuşmaları vidIQ seslendirme ile üretildi (yapay ses).
- Ciğerci tezgâhı kullanıcının verdiği fotoğrafa bakılarak modellendi; fotoğrafın kendisi oyunda kullanılmıyor. Camdaki fiyat örnektir (`sepet()` içinde).
- Kız Kulesi'nin gece ışık gösterisi çizimdir (`bogaz.js`).

## Balıkçının kıyafetleri ve sesi

- `g_*.webp`: Microsoft Rocketbox "Delivery_Male_01" kumaş dokusundan (MIT) `giysi.py` ile üretildi; şapka çizimdir.
- `ben.mp3`: balıkçının kendi kendine konuşması ve komşunun lafları, vidIQ seslendirme (yapay ses).
- `yan.mp3`: yandaki ikinci balıkçının 19 lafı ve yanına gelen çocuk, adam ve kadının sözleri, VoxCPM2 (Apache-2.0) ile tariften üretilmiş yapay ses.
- `laf.mp3`: sohbetin kalan 38 cümlesi, vidIQ seslendirme (yapay ses), yankısı temizlendi.

## Karaköy kordonu (`karakoy.py`, `kordon.js`)

Bütün yönler koordinattan hesaplandı. Kaynaklar Wikimedia Commons:

- `kcep_*`, `kkul_*`, `kbat_*`: "Karakoy shore.JPG", Helge Høifødt, CC BY-SA 3.0. Üzerindeki reklam ve kurum adları silindi.
- `kdog_*`: "Karaköy ferry pier (2).jpg", Sadrettin, CC BY-SA 4.0. İskele binası da bu fotoğrafa bakılarak modellendi.
- `kkuz_*`: "Karaköy desde el puente de Gálata, Estambul, Turquía, 2024-09-28, DD 93.jpg", Diego Delso, CC BY-SA 4.0.
- `panok_*`: Yeni Cami tarafı Tarık Kaan Muslu (CC BY-SA 4.0); Süleymaniye ve Beyazıt "Eminönü iskele - panoramio.jpg", Aziz Akbiyik, CC BY-SA 3.0; Topkapı "Hobyar, Fatih, Istanbul 01.jpg", Kadı, CC BY 4.0; Ayasofya ve Sultanahmet silueti "Istanbul siluet.jpg", Sinoplu diyojen, kamu malı (cephe ayrıntısı çizimdir); Üsküdar Joe Wallace (CC BY-SA 2.0). Galata Köprüsü çizimdir.
- Kafe adları uydurmadır.

## Giriş ekranı ve simge (`giris.py`, `giris.js`, `uygulama/simge.py`)

- `giris.jpg` ve simge: kullanıcının GPT ile ürettiği görselden (yapay). Simgedeki lüfer oyundaki modeldir.
- El yazısı: Caveat, SIL Open Font License.
- `logo.webp`: kullanıcının kendi hazırlayıp gönderdiği altın logo. Eski çizim `uygulama/logo/logo.py` artık kullanılmıyor.
- `vapur*.webp`: üzerindeki gerçek ad, hat yazısı ve işletme amblemi silindi (`adsil.py`).
- Ses: `y_m0.mp3`.

## Galata Köprüsü manzarası (`kopru_pano.py`)

- `panop_*`: Karaköy, Üsküdar, Kız Kulesi, Boğaz Köprüsü, Yeni Cami, Topkapı ve Sultanahmet için yukarıda listelenen fotoğraflar kullanıldı. İTO binası: "ITO.EMİNÖNÜ.ISTANBUL - panoramio.jpg" (Wikimedia Commons). Lisansı ve sahibi bu notu yazarken okunamadı, yayına çıkmadan önce kontrol edilecek.
- Kamış tahtası (`tahta.js`), yemli takımlar (`kopru.js`) ve kaldırımdaki eşyalar (`esya.js`) çizimdir; kullanıcının gönderdiği fotoğraflara bakılarak yapıldı, fotoğraflar oyunda yok.

## Harita (`harita.json`, `kiyi.json`)

- İstanbul kıyısı, gölleri, adaları ve köprüleri: © OpenStreetMap katkıcıları, ODbL (Overture Maps 2026-12-16 sürümünden, `harita/overture.py` ve `harita/istanbul.py`). Haritada adı görünür.
- Dünya ve Türkiye: Natural Earth, kamu malı.

## Yemler, mezgit, arka planlar

- `mezgit.glb`: "Wijting002.jpg", `hamsi.glb` ve `yem_deri.jpg`: "Engraulis encrasicolus (Engraulidae), Westenschouwen, the Netherlands.jpg" (Wikimedia Commons). Site sınır koyduğu için sahip ve lisans sayfaları okunamadı; yayına çıkmadan önce kontrol edilecek.
- `yem_kabuk.jpg`: Poly Haven "hamburger_buns", CC0.
- `halic_*`: köprü manzarasıyla aynı fotoğraflar (`kopru_pano.py`).
- `emi_*` (Eminönü rıhtımının arkası, `eminonu_arka.py`): Pexels 13205150 (Yeni Cami), 10472126 (Süleymaniye ve sahil binaları), 29127539 (Hocapaşa çatıları); fotoğrafçı adları okunamadı, Pexels lisansı serbest kullanıma izin verir. İTO binası: Wikimedia; üzerindeki gerçek ad ve bayraklar görünür, yayına çıkmadan karar verilecek.
- Artık kullanılmayan: `cami_*`, `sirk_*`.
- Köprü altı derinliği 38 m: Haliç ağzı deniz haritasında yaklaşık 40 m, köprü hattı sondajlarında ortaya doğru 35-40 m (ikinci elden, arama özetinden; harita kendisi okunamadı). Köprüde avlanan kullanıcı 38 metreyi doğruladı.
- Sandalye, çanta, köpük kutu, çay, ciğer, teleskopik kamış: kendi çizimimiz.
- `el.json`, `adam.glb` elleri: tutuşlar oyundaki insan modelinin (Rocketbox, MIT) parmak kemikleriyle pozlandı (`blender/insan.py`, `blender/el_aktar.py`).
- `halic_*`: Süleymaniye yamacı artık Pexels 10472126 (`halic_yama.py`).
- `onb.json`: çanta ve rehber resimleri, oyunun kendi modellerinden önceden çizildi.

## Üsküdar Deniz Taksisi
- `panou_*, goku_*, isiku_*, uark_*, uvap, utak, uisk, uzem_*, ubaba, urulo`: kullanıcının 26 Aralık 2026'da kendi çektiği fotoğraflardan (`uskudar_kis.py`, `uskudar_kes.py`, `uskudar_doku.py`). Asıl fotoğraflar depoda değil. Vapurun adı ve kamyondaki marka bulanıklaştırıldı; vapurun turuncu şeridi ve arkadaki küçük tabelalar satıştan önce yeniden bakılmalı.

## Çanta görselleri
- `urun_*.webp`: oyunun kendi 3B modellerinden çekildi (`yemler3b.js`), gerçek bir markanın ürünü ya da fotoğrafı değildir.
- `sardalya.glb`: "Sardina pilchardus 2011.jpg" (Wikimedia Commons). Site sınır koyduğu için sahip ve lisans sayfası okunamadı; yayına çıkmadan önce kontrol edilecek.

## Tanıtım videosunun sesi (`tanitim/ses3.py`), hepsi Freesound, CC0
- Müzik: "Epic Heroic Soundtrack - Above The Sky", MusicByMisterbates, https://freesound.org/s/716385/ (sahibi adının yazılmasını rica ediyor: video açıklamasına ekle)
- Kalama 507099 ve 563556, balık sıçraması 507091, 507092, balık suya dönüşü 507093, 507094, misina kopuşu 529665 (paulprit); sarma 347840 (fennelliott); savurma 725426 (mwchristian95); kurşunun suya düşüşü 853278 (el_boss); derin vuruş 825864 (Alliare); iskele suyu 151747 (Eakoontz); sayfa 511402 (KikeVilaplana); kalem 546367 (PanosA)

## Yağmur ve Üsküdar kışı
- `y_r0.mp3`: Freesound 454143 (kyles), `y_r1.mp3`: Freesound 350628 (Cinemabursts), ikisi de CC0.
- `uzem_*`, `ubaba.jpg`: kullanıcının Üsküdar fotoğrafındaki taşlardan (`blender/foto_fon/uskudar_zemin.py`). `su_k.webp`: hesapla üretildi (`su_kis.py`).

## Fujin
- `urun_f-*.webp`, `doku_f-*.webp`, `marka_fujin.webp`: ürün fotoğrafları ve logo kullanıcıdan. Marka oyunun sahibine ait (kendi beyanı, 2026-12-27); herkese açık sürümde kullanılır.
- Açıktaki gemiler, yağmurluk ve montlar: kendi modellerimiz (`gemiler.js`, `blender/giyim.py`).

## Logo
- Uygulama simgesi: çizim kullanıcıdan (`blender/shorefisher/kaynak_cizim.png`), kullanım hakkı yayından önce doğrulanacak.
- `logo.webp`: açılış yazısı, `blender/shorefisher/altin_yazi.py`. Yazı tipi Yesteryear (Google Fonts, SIL OFL).
- `acilis.mp4`, `acilis_ilk.jpg`: açılış filmi, `oyun/acilis` içinde üretildi; lüfer kullanıcının verdiği resimden kesildi.

## Karaköy gecesi
- `kgece.webp`: kullanıcının 28 Aralık 2026'da kendi çektiği üç gece panoramasından (`blender/karakoy_gece.py`). Asıl fotoğraflar depoda yok. Marka tabelaları silinip uydurma adlar yazıldı, polis araçları ve yakındaki insanlar çıkarıldı. İskelenin yeri ve yönü, lambalar, banklar ve sarı şerit de bu fotoğraflardan.
- Sabah ve akşam cephesi hâlâ eski fotoğraflardan; aynı yerin gündüz panoraması gelince değişecek.

## Hobi odası (`oda_*`)
- Eşya modelleri ve duvar, zemin dokuları: Poly Haven, CC0. mid_century_lounge_chair, sofa_02, WoodenTable_01, WoodenTable_03, wooden_table_02, metal_office_desk, painted_wooden_table, round_wooden_table_01, modern_coffee_table_01, industrial_coffee_table, folding_wooden_stool, wooden_stool_01, wooden_crate_02, wine_barrel_01, barrel_stove, boombox, Lantern_01, tea_set_01, metal_toolbox, potted_plant_04, lifebuoy, wall_clock, hanging_picture_frame_03, hanging_industrial_lamp, fishermans_hat; dokular blue_painted_planks, dark_wooden_planks, painted_plaster_wall, old_wood_floor, herringbone_parquet. Küçültüldü (glTF Transform, meshopt).
- Balık, kedi, kova, bere, olta ve makine: oyunun kendi modellerinin hafif kopyası. Pencere manzarası: `pano_0-2.jpg` kesiti. Çerçevedeki resim: oyundan kare. Çıkartmalar kodla çizilir; Fujin logosu markanın kendisinden.
- `oda_isik_ac.mp3`, `oda_isik_kapa.mp3`: Freesound 423512, "Light Switch Click On and Off", SomeoneCool15, CC0; kesildi.
- `vapur.mp3` (motor döngüsü ve iz dalgası): BigSoundBank 0696 "Boat - Lower deck in rearward" ve 1445 "Small waves, rocks and beach", Joseph SARDIN, CC0, https://bigsoundbank.com
- `yol.mp3` (tramvay içi, kalkış ve kapı uyarısı, vapur güvertesi): BigSoundBank 3525, 3540, 3343 ve 0694, Joseph SARDIN, CC0. Durak anonsu VoxCPM2 (Apache-2.0) ile üretildi, gerçek bir kişinin sesi değildir.
- `abla.mp3`: kadın karaktere seslenen on beş laf ve kadın karakterin kendi 26 lafı, VoxCPM2 (Apache-2.0) ile oyundaki yapay seslere benzetilerek üretildi (`ses/abla.py`), gerçek kişi sesi değildir.
- `kar_kadin1.glb`, `kar_kadin2.glb` kıyafetleri: Microsoft Rocketbox Female_Adult_12, Sports_Female_02 ve Security_Female_01 (MIT), renkleri değişti, yazıları silindi (`blender/kadin_giysi.py`).
- `yuru_el.glb`: karakterlerin kendi Rocketbox modellerinin elleri (MIT), `blender/yuru_el.py` ile pozlandı.
- `sohbet_*.mp3`, `dost.mp3`: VoxCPM2 (Apache-2.0) ile tarif edilerek üretilen yapay sesler, gerçek kişi sesi değildir (`ses/sohbet.py`).
