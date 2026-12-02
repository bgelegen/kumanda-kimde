# Kumanda Kimde?

**Bu mahallede jeton konuşur.**

Herkesin aynı anda aynı yayını izlediği ortak bir mahalle kanalı. Giriş yapanlar jeton atıp ekranı, radyoyu,
afişi, günün sözünü, efektleri, temayı ve daha fazlasını ele geçirir. Anonim izleyenler her değişikliği anında
görür ama kumandaya dokunamaz. Kimse kendi yazısını, resmini ya da videosunu koyamaz: yayına çıkan her şey
hazır listelerden seçilir.

![Masaüstü görünümü](docs/masaustu.png)

## Nasıl oynanır?

1. Sayfayı aç. Anonim izlemek ya da Google hesabınla giriş yapıp oynamak arasında seçim yap.
2. Mahallede Google hesabındaki adınla (adın ve soyadının baş harfi) görünürsün.
3. Bir alanın düğmesine bas, listeden bir şey seç ve jetonu at.
   - Alan boşsa hemen yayına girersin.
   - Doluysa ya en düşük fiyatla **sıraya girersin** ya da çalanın fiyatından 1 fazla basıp onu **ezersin**.
4. Atılan jeton geri dönmez. Her hamle, herkesin gördüğü **hamle defterine** yazılır.

## Alanlar

| Alan | Fiyat | Ne yapar? |
|---|---:|---|
| Ekran | 20 | Canlı çizilen TV programları: Kedi Haberleri, Uzayda Simit, Akvaryum TV, Absürt Hava Durumu, Dans Eden Kaktüs. Program oynarken radyo susar. |
| Radyo | 2 | Tarayıcıda anlık bestelenen 6 istasyon: Çay Ocağı Lo-Fi, Dolmuş Disko, Mahalle Düğünü (Hicaz)… Herkes aynı saniyede aynı notayı duyar. |
| Şarkı ithafı | 2 | Başka bir oyuncuya listeden bir mesaj gönderir; radyonun altında 2 dakika okunur. |
| Dev afiş | 10 | 10 dakika asılı kalan büyük çizim. |
| Çıkartmalar | 1 | İki köşeye 5 dakikalık çıkartma. |
| Günün sözü | 5 | Panoya 15 dakikalık söz (atasözleri ve mahalle bilgelikleri). |
| Kenar notu | 1 | 5 dakikalık küçük not. |
| Piksel duvarı | 1 / kare | 16×10 ortak duvar, 10 renk. Son boyayan kazanır; boya 48 saatte silinir. |
| Mahalle anketi | 3 | Listeden bir soru sorar; 5 dakika boyunca giriş yapan herkes bedavaya oy verir. |
| Mahalle tacı | 8 | 30 dakika boyunca bir unvan ve adının başında ♛. Daha fazla basan tahtı alır. |
| Efekt makinesi | 2 | Herkesin ekranında 7 saniye: alkış, kahkaha, konfeti, davul, kar, gong, kalp. |
| Kayan bant | 3 | Sayfanın tepesinde 5 dakika kayan manşet. |
| Sahne teması | 4 | Bütün sayfanın ışıklarını 5 dakika değiştirir: Disko Gecesi, Çay Bahçesi, Atari Salonu… |
| Maskot | 6 | 3 dakika boyunca sayfanın altında yürüyen karakter: kedi, ördek, robot, salyangoz, UFO. |
| Pencereler (Kumanda Apartmanı) | 2 | 6 pencereye 20 dakikalığına kedi, sardunya, çamaşır ipi, el sallayan teyze, disko topu, uzaylı kiracı… |
| Gökyüzü | 3 | Apartmanın üstündeki gökyüzü 10 dakika: yıldızlı gece, sağanak, kar, gökkuşağı, kuyruklu yıldız, havai fişek. |
| Kapıcı anonsu | 3 | Herkesin ekranının tepesinde 12 saniye, ding dong eşliğinde mahalle anonsu. |
| Çarkıfelek | 2 | Çarkı çevirirsin; ne çıktığını bütün mahalle görür. Sonuç hamleden hesaplanır, herkeste aynıdır. |
| Ortak kumbara | 1 / 3 / 5 | Herkes birlikte doldurur. 6 saat içinde 30 token dolarsa bütün mahallede 20 saniyelik şenlik başlar. |
| Kahve falı | 3 | Fincanı kapatırsın; falın (hamleden hesaplanır) bütün mahalleye okunur. |
| Mahalle derbisi | 1 / gol | Üst Mahalle ile Alt Mahalle; her token takımına bir gol. Maç 6 saat sürer, gol anında herkesin ekranında “GOOOL!”. |
| İkram | 2 | Bütün mahalleye çay, simit, lokum, dondurma, kolonya ya da pişmaniye ısmarlarsın; 10 saniye herkesin ekranına yağar. |
| Bugünün mahallelisi | — | Günün en cömerti, ezme ustası ve piksel ressamı sıralaması. |

![Mahalle meydanı: piksel duvarı, anket ve taç](docs/meydan.png)

## Token nereden gelir?

- **Başlangıç:** Herkes 10 tokenla başlar.
- **Saat başı enerji:** Her saat başı herkese +1 token gelir, siteye girmese bile. Cüzdan en fazla 10'a kadar dolar.
- **Hızlı sorular:** Profil fotoğrafının altındaki yeşil **+5 token** düğmesi. Günde 4 tur, 6 saatte bir (00:00, 06:00, 12:00, 18:00, Türkiye saati). Herkese aynı 5 hızlı soru
  (işlem, başkent, plaka, zıt anlam, hayvan sesleri, atasözü, genel kültür…), her biri 5 saniye. Hepsini doğru bilen +5 token alır. Her tur için tek hak vardır. Soru ödülü 10 sınırına
  takılmaz; ekranı (20 token) kapmanın yolu budur.

Token oyun parasıdır; satın alınamaz, gerçek ödeme yoktur.

## Nasıl çalışır?

- **Tek sayfa:** Bütün site `index.html` içinde; dış kütüphane olarak yalnız Google Fonts ve (canlı modda) Firebase kullanılır.
- **Üç mod:**
  - **Canlı (Firebase):** `firebase-config.js` doldurulunca site ortak mahalleye bağlanır. Giriş Google hesabıyla
    yapılır; giriş yapmayan herkes yayını canlı izler.
  - **Demo:** Ayar yoksa site sahte komşularla (Çaycı Remzi, Pamuk Teyze, Bilgisayarcı Sinan) tek kişilik oynanır;
    tokenlar yalnız o tarayıcıda saklanır.
  - **Claude sayfası:** Aynı dosya Claude'un yayınlanmış sayfa altyapısında da çalışır.
- **Ortak durum:** Her oyuncunun hamleleri kendi kaydına yazılır (`oyuncu/<kimlik>`); kimse başkasının kaydını
  değiştiremez (`firestore.rules`). Yayın durumu bir sunucuda tutulmaz: her izleyici bütün kayıtlardan aynı
  kurallarla aynı yayını hesaplar (sıra, ezme, süre dolumu).
- **Doğrulama:** Listede olmayan bir öğe, bakiyeyi aşan bir hamle ya da geçersiz bir kare yok sayılır. Bakiye
  yazılmaz, kayıtlardan hesaplanır.
- **Senkron:** TV programları canvas üzerinde, istasyonlar WebAudio ile, yayının başlangıç anından hesaplanarak
  çizilir ve çalınır. Bu yüzden herkes aynı saniyeyi görür ve duyar.
- **Gizlilik:** Diğer oyuncular yalnız adını ve soyadının baş harfini görür (ör. "Batuhan G.").

## Canlıya alma (Firebase + GitHub Pages)

1. Firebase'de bir proje aç; **Authentication**'da **Google** ve **Anonymous** girişini etkinleştir,
   **Authorized domains**'e `bgelegen.github.io` ekle.
2. **Firestore Database** oluştur (production mode) ve **Rules** sekmesine `firestore.rules` dosyasını yapıştır.
3. **Project settings → Your apps → Web** ile bir web uygulaması kaydet; verilen `firebaseConfig` nesnesini
   `firebase-config.js` içine yaz. Bu değerler gizli değildir; erişimi kurallar korur.
4. GitHub'da **Settings → Pages → Deploy from a branch → main / (root)**.

### Bilinen sınırlar

- Kurallar istemcide hesaplanır. Kimse başkası adına hamle yapamaz ve bakiyesini aşan hamle sayılmaz, ama hızlı
  soruların cevapları sayfanın içindedir; meraklı biri en fazla 6 saatte bir 5 token kazanabilir.
- Kendi YouTube videonu ya da radyo yayınını gömmek yerine programlar ve istasyonlar sayfanın içinde çiziliyor ve
  besteleniyor; böylece her şey listeden seçilmiş ve kontrollü kalıyor.

## Yerelde deneme

```bash
python3 test/olustur.py         # sahte oyunculu test/test.html üretir
python3 -m http.server 8000     # http://localhost:8000/test/test.html
```

`test/mock.js` üç sahte oyuncu ve hamle koyar; ekran görüntüleri bununla alındı. Hiç ayar yapmadan
`index.html`'i açmak da olur: o zaman site demo modunda açılır.

<p align="center"><img src="docs/telefon.png" width="300" alt="Telefon görünümü"></p>
