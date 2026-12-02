// Kumanda Kimde? uygulama kodu. index.html bu dosyayı yükler.
'use strict';
if (window.top !== window.self) {
  // Başka bir sitenin içine gömülüp tıklama tuzağına çevrilmesin.
  document.documentElement.innerHTML = '<body style="font-family:sans-serif;padding:24px"><p>Kumanda Kimde? başka bir sayfanın içinde açılamaz.</p><p><a href="https://bgelegen.github.io/kumanda-kimde/" target="_blank" rel="noopener">Kendi sekmesinde aç</a></p></body>';
  throw new Error('çerçeve içinde açıldı');
}
'use strict';
// =====================================================================
// 1. Katalog: yayına çıkabilen HER şey burada. Kullanıcı yalnız bu listeden seçer.
// =====================================================================
const BOLGE = {
  ekran: { ad: 'Ekran', taban: 20, tur: 'tv', aciklama: 'Program oynarken radyo susar. Enerji 10’a kadar dolar; gerisini hızlı sorulardan topla.' },
  radyo: { ad: 'Radyo', taban: 2, tur: 'radyo', aciklama: 'Boşsa 2 token açar. Çalan istasyonu ezmek için ondan 1 fazla bas.' },
  afis: { ad: 'Dev afiş', taban: 10, tur: 'resim', sure: 600, aciklama: '10 dakika asılı kalır.' },
  c1: { ad: 'Sol köşe çıkartması', taban: 1, tur: 'resim', sure: 300, aciklama: '5 dakika yapışık kalır.' },
  c2: { ad: 'Sağ köşe çıkartması', taban: 1, tur: 'resim', sure: 300, aciklama: '5 dakika yapışık kalır.' },
  soz: { ad: 'Günün sözü', taban: 5, tur: 'soz', sure: 900, aciklama: '15 dakika panoda kalır.' },
  kenar: { ad: 'Kenar notu', taban: 1, tur: 'soz', sure: 300, aciklama: '5 dakika kalır.' },
};
const SAAT = 3600e3, ALTI_SAAT = 6 * SAAT, TR_FARK = 3 * SAAT;
const BASLANGIC = 10, TAVAN = 10, ODUL = 5, SORU_SAYISI = 5, SORU_SURE = 5;
const pencereNo = (t) => Math.floor((t + TR_FARK) / ALTI_SAAT);
const saatYaz = (t) => new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
// Hızlı sorular: her 6 saatte herkese aynı 5 soru. İlk seçenek doğru cevaptır, ekranda karıştırılır.
const SORULAR = [
  ['Türkiye’nin başkenti?', 'Ankara', 'İstanbul', 'İzmir', 'Bursa'],
  ['Bir günde kaç saat var?', '24', '12', '20', '36'],
  ['En büyük gezegen?', 'Jüpiter', 'Mars', 'Dünya', 'Venüs'],
  ['Kızıl gezegen hangisi?', 'Mars', 'Venüs', 'Merkür', 'Satürn'],
  ['Futbol takımı sahada kaç kişi?', '11', '9', '10', '12'],
  ['Satranç tahtasında kaç kare var?', '64', '36', '81', '100'],
  ['Türkiye’nin en yüksek dağı?', 'Ağrı Dağı', 'Erciyes', 'Uludağ', 'Palandöken'],
  ['H₂O nedir?', 'Su', 'Tuz', 'Oksijen', 'Şeker'],
  ['Mona Lisa’yı kim yaptı?', 'Da Vinci', 'Picasso', 'Van Gogh', 'Dalí'],
  ['İstiklal Marşı’nın şairi?', 'Mehmet Akif Ersoy', 'Yahya Kemal', 'Nazım Hikmet', 'Ziya Gökalp'],
  ['Cumhuriyet hangi yıl ilan edildi?', '1923', '1920', '1919', '1938'],
  ['Bir asır kaç yıl?', '100', '10', '50', '1000'],
  ['Dünya’nın uydusu?', 'Ay', 'Güneş', 'Mars', 'Venüs'],
  ['1 kilogram kaç gram?', '1000', '100', '10', '10000'],
  ['1 bayt kaç bit?', '8', '4', '16', '2'],
  ['Vücudun en büyük organı?', 'Deri', 'Karaciğer', 'Akciğer', 'Kalp'],
  ['Üçgenin iç açıları toplamı?', '180', '90', '360', '270'],
  ['En büyük okyanus?', 'Pasifik', 'Atlas', 'Hint', 'Arktik'],
  ['Simidin üstünde ne var?', 'Susam', 'Haşhaş', 'Çörek otu', 'Ceviz'],
  ['Karagöz’ün arkadaşı?', 'Hacivat', 'Keloğlan', 'Nasreddin', 'Temel'],
  ['Nasreddin Hoca neye biner?', 'Eşek', 'At', 'Deve', 'Katır'],
  ['1 saat kaç dakika?', '60', '100', '30', '90'],
  ['1 dakika kaç saniye?', '60', '100', '30', '120'],
  ['Ctrl + C ne yapar?', 'Kopyalar', 'Yapıştırır', 'Siler', 'Kaydeder'],
  ['Ctrl + V ne yapar?', 'Yapıştırır', 'Kopyalar', 'Siler', 'Kapatır'],
  ['Mavi + sarı boya = ?', 'Yeşil', 'Mor', 'Turuncu', 'Kahverengi'],
  ['Kırmızı + sarı boya = ?', 'Turuncu', 'Mor', 'Yeşil', 'Pembe'],
  ['Kırmızı + mavi boya = ?', 'Mor', 'Yeşil', 'Turuncu', 'Sarı'],
  ['Bir düzine kaç tane?', '12', '10', '20', '6'],
  ['Arılar ne üretir?', 'Bal', 'Süt', 'Peynir', 'Reçel'],
  ['Kâğıdı icat eden ülke?', 'Çin', 'Mısır', 'Yunanistan', 'Hindistan'],
  ['Bir yılda kaç ay var?', '12', '10', '13', '11'],
  ['Bir haftada kaç gün var?', '7', '5', '6', '8'],
  ['Su kaç derecede kaynar?', '100 °C', '90 °C', '80 °C', '120 °C'],
  ['Su kaç derecede donar?', '0 °C', '10 °C', '-10 °C', '4 °C'],
  ['Türk bayrağında ne var?', 'Ay ve yıldız', 'Güneş', 'Kartal', 'İki yıldız'],
  ['“Damlaya damlaya …”', 'göl olur', 'deniz olur', 'su olur', 'yağmur olur'],
  ['“Sakla samanı …”', 'gelir zamanı', 'gelir baharı', 'bulur sahibi', 'yer ineği'],
  ['“Ağaç yaşken …”', 'eğilir', 'büyür', 'kesilir', 'sulanır'],
  ['“Acele işe …”', 'şeytan karışır', 'iş karışır', 'su karışır', 'el karışır'],
  ['“Bin bilsen de …”', 'bir bilene danış', 'sus', 'yaz', 'söyleme'],
  ['Pi sayısı yaklaşık?', '3,14', '2,71', '1,61', '4,13'],
  ['Kış uykusuna yatan hayvan?', 'Ayı', 'Kedi', 'Tavuk', 'İnek'],
  ['En kalabalık kıta?', 'Asya', 'Afrika', 'Avrupa', 'Amerika'],
  ['Gökkuşağında kaç renk sayılır?', '7', '5', '6', '9'],
  ['Hangisi bir memeli?', 'Yunus', 'Köpekbalığı', 'Penguen', 'Kertenkele'],
  ['En hızlı kara hayvanı?', 'Çita', 'Aslan', 'At', 'Ceylan'],
  ['Penguenler çoğunlukla nerede yaşar?', 'Güney yarımküre', 'Kuzey kutbu', 'Çöl', 'Orman'],
  ['Hangisi bir sebze?', 'Ispanak', 'Elma', 'Muz', 'Kiraz'],
  ['Hangisi bir meyve?', 'Çilek', 'Pırasa', 'Lahana', 'Patates'],
  ['Hangisi bir gezegen değil?', 'Ay', 'Mars', 'Venüs', 'Satürn'],
  ['Kaç kıta var?', '7', '5', '6', '9'],
  ['Saatte en kısa ibre neyi gösterir?', 'Saati', 'Dakikayı', 'Saniyeyi', 'Günü'],
  ['Telefonda acil çağrı numarası?', '112', '155', '110', '911'],
  ['Kaplumbağanın evi nerede?', 'Sırtında', 'Ağaçta', 'Suda', 'Yerin altında'],
  ['Hangisi ince belli bardakta içilir?', 'Çay', 'Ayran', 'Boza', 'Limonata'],
  ['Mantının üstüne genelde ne konur?', 'Yoğurt', 'Bal', 'Reçel', 'Ketçap'],
  ['Hangisi bir müzik aleti?', 'Bağlama', 'Çekiç', 'Makas', 'Kepçe'],
  ['Klavyede boşluk tuşu nerede?', 'En altta', 'En üstte', 'Sağda', 'Solda'],
  ['Trafik lambasında “dur” rengi?', 'Kırmızı', 'Yeşil', 'Sarı', 'Mavi'],
  ['Bir üçgenin kaç kenarı var?', '3', '4', '5', '6'],
  ['Karenin kaç köşesi var?', '4', '3', '5', '6'],
  ['Altıgenin kaç kenarı var?', '6', '5', '7', '8'],
  ['Yarım saat kaç dakika?', '30', '15', '45', '50'],
  ['Çeyrek saat kaç dakika?', '15', '25', '30', '10'],
  ['Hangisi sıvı?', 'Süt', 'Taş', 'Ekmek', 'Tahta'],
  ['Gece gökyüzünde parlayan?', 'Yıldız', 'Güneş', 'Gökkuşağı', 'Bulut'],
];
// Hızlı, 5 saniyelik soru üreticileri: her turda herkese aynı sorular (tur numarasıyla tohumlanır)
const BASKENT = [['Fransa', 'Paris'], ['Almanya', 'Berlin'], ['İtalya', 'Roma'], ['İspanya', 'Madrid'], ['Japonya', 'Tokyo'], ['Mısır', 'Kahire'], ['Rusya', 'Moskova'], ['Yunanistan', 'Atina'], ['İngiltere', 'Londra'], ['Portekiz', 'Lizbon'], ['Hollanda', 'Amsterdam'], ['Avusturya', 'Viyana'], ['Macaristan', 'Budapeşte'], ['Polonya', 'Varşova'], ['Çin', 'Pekin'], ['Güney Kore', 'Seul'], ['Kanada', 'Ottawa'], ['Avustralya', 'Kanberra'], ['Azerbaycan', 'Bakü'], ['Gürcistan', 'Tiflis'], ['İran', 'Tahran'], ['Norveç', 'Oslo'], ['İsveç', 'Stockholm'], ['Finlandiya', 'Helsinki'], ['Danimarka', 'Kopenhag'], ['Belçika', 'Brüksel'], ['İrlanda', 'Dublin'], ['Kazakistan', 'Astana'], ['Özbekistan', 'Taşkent'], ['Bulgaristan', 'Sofya'], ['Romanya', 'Bükreş'], ['Sırbistan', 'Belgrad'], ['Ukrayna', 'Kiev'], ['Fas', 'Rabat'], ['Suudi Arabistan', 'Riyad'], ['Arjantin', 'Buenos Aires']];
const PLAKA = [['01', 'Adana'], ['06', 'Ankara'], ['07', 'Antalya'], ['10', 'Balıkesir'], ['16', 'Bursa'], ['20', 'Denizli'], ['21', 'Diyarbakır'], ['25', 'Erzurum'], ['26', 'Eskişehir'], ['27', 'Gaziantep'], ['33', 'Mersin'], ['34', 'İstanbul'], ['35', 'İzmir'], ['38', 'Kayseri'], ['41', 'Kocaeli'], ['42', 'Konya'], ['44', 'Malatya'], ['55', 'Samsun'], ['61', 'Trabzon'], ['65', 'Van']];
const ZIT = [['sıcak', 'soğuk'], ['uzun', 'kısa'], ['hızlı', 'yavaş'], ['gece', 'gündüz'], ['büyük', 'küçük'], ['açık', 'kapalı'], ['ağır', 'hafif'], ['yeni', 'eski'], ['dolu', 'boş'], ['ileri', 'geri'], ['kolay', 'zor'], ['ıslak', 'kuru'], ['erken', 'geç'], ['aşağı', 'yukarı'], ['sağ', 'sol'], ['ön', 'arka'], ['iç', 'dış'], ['kalın', 'ince'], ['güzel', 'çirkin'], ['yakın', 'uzak'], ['var', 'yok'], ['az', 'çok'], ['siyah', 'beyaz'], ['tatlı', 'acı']];
const RENKLI = [['Muz', 'sarı'], ['Domates', 'kırmızı'], ['Kar', 'beyaz'], ['Çimen', 'yeşil'], ['Kömür', 'siyah'], ['Portakal', 'turuncu'], ['Patlıcan', 'mor'], ['Limon', 'sarı'], ['Havuç', 'turuncu'], ['Kiraz', 'kırmızı'], ['Süt', 'beyaz'], ['Marul', 'yeşil']];
const RENKLER = ['sarı', 'kırmızı', 'beyaz', 'yeşil', 'siyah', 'turuncu', 'mor', 'mavi'];
const SESLER = [['Vak vak', 'Ördek'], ['Miyav', 'Kedi'], ['Hav hav', 'Köpek'], ['Möö', 'İnek'], ['Meee', 'Koyun'], ['Gak gak', 'Karga'], ['Vızzz', 'Arı'], ['Kukuriku', 'Horoz'], ['Vıraak', 'Kurbağa'], ['Hu hu', 'Baykuş']];
const BACAK = [['kedinin', '4'], ['tavuğun', '2'], ['örümceğin', '8'], ['karıncanın', '6'], ['yılanın', '0'], ['ördeğin', '2'], ['atın', '4'], ['arının', '6']];
const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GRUP = [['elma', 'armut', 'muz', 'kiraz', 'çilek', 'karpuz', 'üzüm'], ['kedi', 'köpek', 'aslan', 'tavşan', 'fil', 'zürafa', 'kaplan'], ['araba', 'otobüs', 'tren', 'uçak', 'gemi', 'bisiklet', 'tramvay'], ['kırmızı', 'mavi', 'yeşil', 'sarı', 'mor', 'turuncu', 'pembe'], ['bağlama', 'gitar', 'piyano', 'davul', 'keman', 'ney', 'ud'], ['masa', 'sandalye', 'dolap', 'kanepe', 'yatak', 'sehpa']];
function soruUret(r) {
  const sec = (a) => a[Math.floor(r() * a.length)];
  const karistir = (a) => a.map((x) => [r(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const farkli = (dogru, havuz) => karistir([...new Set(havuz.filter((x) => x !== dogru))]).slice(0, 3);
  const sayiYanlis = (c) => karistir([c + 1, c - 1, c + 2, c - 2, c + 10, c - 10].filter((x) => x >= 0 && x !== c)).slice(0, 3).map(String);
  const tur = sec(['bilgi', 'bilgi', 'bilgi', 'toplama', 'cikarma', 'carpma', 'buyuk', 'baskent', 'plaka', 'zit', 'renk', 'ses', 'bacak', 'gun', 'ay', 'farkli']);
  if (tur === 'toplama') { const a = 3 + Math.floor(r() * 27), b = 3 + Math.floor(r() * 27); return { soru: `${a} + ${b} = ?`, dogru: String(a + b), yanlis: sayiYanlis(a + b) }; }
  if (tur === 'cikarma') { const a = 15 + Math.floor(r() * 40), b = 2 + Math.floor(r() * 12); return { soru: `${a} − ${b} = ?`, dogru: String(a - b), yanlis: sayiYanlis(a - b) }; }
  if (tur === 'carpma') { const a = 2 + Math.floor(r() * 8), b = 2 + Math.floor(r() * 8); return { soru: `${a} × ${b} = ?`, dogru: String(a * b), yanlis: sayiYanlis(a * b) }; }
  if (tur === 'buyuk') { const n = karistir([...Array(90).keys()].map((x) => x + 10)).slice(0, 4); return { soru: 'Hangisi en büyük?', dogru: String(Math.max(...n)), yanlis: n.filter((x) => x !== Math.max(...n)).map(String) }; }
  if (tur === 'baskent') { const [ulke, sehir] = sec(BASKENT); return { soru: `${ulke}: başkenti neresi?`, dogru: sehir, yanlis: farkli(sehir, BASKENT.map((x) => x[1])) }; }
  if (tur === 'plaka') { const [kod, il] = sec(PLAKA); return { soru: `Plakası ${kod} olan il?`, dogru: il, yanlis: farkli(il, PLAKA.map((x) => x[1])) }; }
  if (tur === 'zit') { const [a, b] = sec(ZIT); const [k, z] = r() < .5 ? [a, b] : [b, a]; return { soru: `“${k}” kelimesinin zıttı?`, dogru: z, yanlis: farkli(z, ZIT.flat().filter((x) => x !== k)) }; }
  if (tur === 'renk') { const [ne, renk] = sec(RENKLI); return { soru: `${ne} ne renk?`, dogru: renk, yanlis: farkli(renk, RENKLER) }; }
  if (tur === 'ses') { const [ses, hayvan] = sec(SESLER); return { soru: `“${ses}” diyen hangisi?`, dogru: hayvan, yanlis: farkli(hayvan, SESLER.map((x) => x[1])) }; }
  if (tur === 'bacak') { const [kim, n] = sec(BACAK); return { soru: `Bir ${kim} kaç bacağı var?`, dogru: n, yanlis: farkli(n, ['0', '2', '4', '6', '8']) }; }
  if (tur === 'gun') { const i = Math.floor(r() * 7); return { soru: `${GUNLER[i]} gününden sonra hangi gün?`, dogru: GUNLER[(i + 1) % 7], yanlis: farkli(GUNLER[(i + 1) % 7], GUNLER.filter((g) => g !== GUNLER[i])) }; }
  if (tur === 'ay') { const i = Math.floor(r() * 12); return { soru: `${AYLAR[i]} ayından sonra hangi ay?`, dogru: AYLAR[(i + 1) % 12], yanlis: farkli(AYLAR[(i + 1) % 12], AYLAR.filter((a) => a !== AYLAR[i])) }; }
  if (tur === 'farkli') { const gi = Math.floor(r() * GRUP.length); let di = Math.floor(r() * (GRUP.length - 1)); if (di >= gi) di++; const uc = karistir(GRUP[gi]).slice(0, 3), tek = sec(GRUP[di]); return { soru: 'Hangisi diğerlerinden farklı?', dogru: tek, yanlis: uc }; }
  const [soru, dogru, ...yanlis] = sec(SORULAR);
  return { soru, dogru, yanlis };
}
BOLGE.efekt = { ad: 'Efekt makinesi', taban: 2, tur: 'efekt', sure: 7, aciklama: 'Herkesin ekranında 7 saniye patlar.' };
BOLGE.bant = { ad: 'Kayan bant', taban: 3, tur: 'bant', sure: 300, aciklama: 'Sayfanın tepesinde 5 dakika kayar.' };
BOLGE.tema = { ad: 'Sahne teması', taban: 4, tur: 'tema', sure: 300, aciklama: 'Bütün sayfanın ışıklarını 5 dakika değiştirir.' };
BOLGE.maskot = { ad: 'Maskot', taban: 6, tur: 'maskot', sure: 180, aciklama: '3 dakika boyunca sayfanın altında yürür.' };
const EFEKT = [
  { id: 'alkis', ad: 'Alkış tufanı', not: 'Kimse ne için olduğunu bilmez ama herkes alkışlar.' },
  { id: 'kahkaha', ad: 'Hazır kahkaha', not: 'Dizi sitcom’u gibi: espri olmasa da güleriz.' },
  { id: 'konfeti', ad: 'Konfeti yağmuru', not: 'Temizliği sonraki ay.' },
  { id: 'davul', ad: 'Davul geldi', not: 'Düm tek tek, mahalle ayağa kalkar.' },
  { id: 'kar', ad: 'Kar yağışı', not: 'Okullar tatil mi? Hayır.' },
  { id: 'gong', ad: 'Büyük gong', not: 'Önemli bir an ilan eder. Hangi an? Bilinmez.' },
  { id: 'kalp', ad: 'Kalp bombası', not: 'Ekran sevgiyle dolar.' },
];
const BANT = [
  { id: 'b1', metin: 'SON DAKİKA: Kantinde son tost satıldı. Sıradakiler sakin olsun, hayat devam ediyor.' },
  { id: 'b2', metin: 'FLAŞ: Wi-Fi şifresi yine değişti. Yeni şifre kimsede yok, eskisi herkeste.' },
  { id: 'b3', metin: 'SICAK GELİŞME: Kayıp kumanda koltuğun arasında bulundu. Yanından 3 lira ve bir çorap teki çıktı.' },
  { id: 'b4', metin: 'UYARI: 3. kattaki matkap sabah 8’de çalışacak. Bu bir tehdit değil, bilgilendirmedir.' },
  { id: 'b5', metin: 'MAHALLE BÜLTENİ: Apartman grubuna bugün 47 kez “günaydın” yazıldı. Rekor kırıldı.' },
  { id: 'b6', metin: 'SPOR: Top yine teyzenin bahçesine kaçtı. Müzakereler üçüncü gününde.' },
  { id: 'b7', metin: 'EKONOMİ: Simit fiyatı sabit kaldı. Susam sayısı ise azaldı, uzmanlar inceliyor.' },
  { id: 'b8', metin: 'HAVA: Yarın hava güneşli. Annelere göre yine de hırka al.' },
  { id: 'b9', metin: 'SON DAKİKA: Asansör yine 4. katta kaldı. İçerideki komşu moralinin iyi olduğunu bildirdi.' },
  { id: 'b10', metin: 'KÜLTÜR SANAT: Tekir yeni sergisi “Kutunun İçi”ni açtı. Giriş ücretsiz, mama getirmek serbest.' },
  { id: 'b11', metin: 'TEKNOLOJİ: Dedemiz ilk sesli mesajını attı. Dört dakika boyunca “duyuyor musun” dedi.' },
  { id: 'b12', metin: 'BİLİM: “Beş dakika daha” diye ertelenen alarmlar ortalama 47 dakika sürüyor.' },
  { id: 'b13', metin: 'TRAFİK: Dolmuş şoförü “arkadaki uzatsın” dedi. Arkada kimse yoktu. İnceleme sürüyor.' },
  { id: 'b14', metin: 'MAGAZİN: Bakkal yeni gözlük aldı. Veresiye defteri artık daha net okunuyor, dikkat.' },
  { id: 'b15', metin: 'ACİL: Çay ocağında demlik boşaldı. Herkes yerinde kalsın, takviye yolda.' },
  { id: 'b16', metin: 'RESMÎ AÇIKLAMA: “Kumanda kimde?” sorusuna yönetimden yanıt: “Biz de bilmiyoruz.”' },
  { id: 'b17', metin: 'DUYURU: Merdivenler yeni silindi. Lütfen uçarak geçiniz.' },
  { id: 'b18', metin: 'SON DAKİKA: Kapıcı Efendi anonsu denerken yanlışlıkla şarkı söyledi. Ayakta alkışlandı.' },
  { id: 'b19', metin: 'YAŞAM: Bir komşu “diyetteyim” deyip ikinci böreğe uzandı. Olay kayıtlara geçti.' },
  { id: 'b20', metin: 'GÜNDEM: Bugün mahallede kimse “ben demiştim” demedi. Tarihî bir gün.' },
];
const TEMA = [
  { id: 'disko', ad: 'Disko Gecesi', not: 'Duvarlar yanıp söner, ciddiyet söner.', renk: '#cf3f93' },
  { id: 'cay', ad: 'Çay Bahçesi', not: 'Yeşillik, gölgelik, bir de simit.', renk: '#3a9e55' },
  { id: 'kar', ad: 'Kar Tatili', not: 'Pencereden kar seyreden sayfa.', renk: '#22a9bd' },
  { id: 'plaj', ad: 'Plaj Modu', not: 'Kumda havlu, ekranda dalga.', renk: '#f2c230' },
  { id: 'atari', ad: 'Atari Salonu', not: 'Kare kare ızgara, jeton sesi.', renk: '#3550d6' },
  { id: 'pembe', ad: 'Pamuk Şeker', not: 'Lunapark kokusu gelir.', renk: '#f39ac4' },
];
const MASKOT = [
  { id: 'kedi', ad: 'Mahalle Kedisi', hiz: 110, soz: 'miyav', not: 'Sayfanın altından süzülür, kimseye bakmaz.' },
  { id: 'ordek', ad: 'Lastik Ördek', hiz: 80, soz: 'vak', not: 'Sekerek yürür, arada vaklar.' },
  { id: 'robot', ad: 'Paslı Robot', hiz: 60, soz: 'bip bop', not: 'Biraz gıcırdar, çok kararlıdır.' },
  { id: 'salyangoz', ad: 'Acelesiz Salyangoz', hiz: 12, soz: 'yavaş ol', not: '3 dakikada ancak biraz ilerler. Mesaj bu.' },
  { id: 'ufo', ad: 'Kayıp UFO', hiz: 170, soz: 'ışınla beni', not: 'Süzülür, döner, yine kaybolur.' },
];
BOLGE.piksel = { ad: 'Piksel duvarı', taban: 1, tur: 'piksel', ozel: true, aciklama: 'Bir kare, bir renk. Son boyayan kazanır.' };
BOLGE.anket = { ad: 'Mahalle anketi', taban: 3, tur: 'anket', sure: 300, aciklama: '5 dakika açık kalır; giriş yapan herkes bedavaya oy verir.' };
BOLGE.ithaf = { ad: 'Şarkı ithafı', taban: 2, tur: 'ithaf', sure: 120, aciklama: 'Radyoda 2 dakika boyunca herkes okur.' };
BOLGE.tac = { ad: 'Mahalle tacı', taban: 8, tur: 'tac', sure: 1800, aciklama: '30 dakika boyunca adının başında taç durur. Daha fazla basan tahtı alır.' };
const DUVAR_G = 16, DUVAR_Y = 10;
const RENK_PALET = [
  { id: 'murekkep', ad: 'Gece', hex: '#1d1a36' }, { id: 'beyaz', ad: 'Bulut', hex: '#ffffff' }, { id: 'sari', ad: 'Simit sarısı', hex: '#f2c230' },
  { id: 'kirmizi', ad: 'Domates', hex: '#df3e36' }, { id: 'pembe', ad: 'Pamuk şeker', hex: '#cf3f93' }, { id: 'mavi', ad: 'Nazar', hex: '#3550d6' },
  { id: 'camgobegi', ad: 'Deniz', hex: '#22a9bd' }, { id: 'yesil', ad: 'Maydanoz', hex: '#3a9e55' }, { id: 'turuncu', ad: 'Mandalina', hex: '#e8742a' }, { id: 'kahve', ad: 'Türk kahvesi', hex: '#6b3a1e' },
];
const ANKET = [
  { id: 'cay', ad: 'Çay mı kahve mi?', sec: ['Çay', 'Kahve', 'İkisi de', 'Ayran'] },
  { id: 'simit', ad: 'Sabah simidi neyle yenir?', sec: ['Peynirle', 'Çayla', 'Nutellayla', 'Kuru kuru'] },
  { id: 'kedi', ad: 'Kedi mi köpek mi?', sec: ['Kedi', 'Köpek', 'Balık', 'Kaktüs'] },
  { id: 'pizza', ad: 'Pizzaya ananas olur mu?', sec: ['Olur', 'Asla', 'Bir kere denedim'] },
  { id: 'manti', ad: 'Mantı nasıl yenir?', sec: ['Bol yoğurtlu', 'Sarımsaksız', 'Sade', 'Mantı nedir?'] },
  { id: 'tatil', ad: 'Tatil nerede yapılır?', sec: ['Deniz', 'Dağ', 'Kanepe', 'Köy'] },
  { id: 'uyku', ad: 'Sen hangisisin?', sec: ['Erken kalkan', 'Geç yatan', 'Hem geç yatıp hem erken kalkan'] },
  { id: 'kumanda', ad: 'Kumanda kimde olmalı?', sec: ['Bende', 'En zenginde', 'Muhtarda', 'Kedide'] },
  { id: 'menemen', ad: 'Menemene soğan konur mu?', sec: ['Konur', 'Konmaz', 'Tartışmam'] },
  { id: 'dizi', ad: 'Dizi kaç bölüm izlenir?', sec: ['Bir bölüm', 'Üç bölüm', 'Sezon bitene kadar'] },
];
const ITHAF = [
  { id: 'i1', metin: 'Bu şarkı tam sana göre.' }, { id: 'i2', metin: 'Moralin bozulmasın, çay benden.' }, { id: 'i3', metin: 'Kumandayı sana bırakmam ama bu şarkı senin.' },
  { id: 'i4', metin: 'Barışalım artık.' }, { id: 'i5', metin: 'Seni ezdiğim için özür dilerim. (Dilemiyorum.)' }, { id: 'i6', metin: 'Halay başı sensin.' },
  { id: 'i7', metin: 'Ders çalışırken bunu dinle.' }, { id: 'i8', metin: 'Bunu duyunca beni hatırla.' },
];
const TAC = [
  { id: 'muhtar', ad: 'Mahallenin Muhtarı', not: 'Resmî mühür yok, ama havası var.' },
  { id: 'cay', ad: 'Çay Ocağı Patronu', not: 'Bütün bardaklar senin emrinde.' },
  { id: 'kumanda', ad: 'Kumandanın Efendisi', not: 'Kanal değişince ilk sana sorulur.' },
  { id: 'yildiz', ad: 'Günün Yıldızı', not: 'Parıl parıl, alkış alkış.' },
  { id: 'gizemli', ad: 'Gizemli Zengin', not: 'Bu tokenlar nereden geldi? Kimse bilmiyor.' },
  { id: 'kanepe', ad: 'Kanepe İmparatoru', not: 'En rahat koltuk senin.' },
];
for (let i = 1; i <= 6; i++) BOLGE['p' + i] = { ad: `${['Zemin', 'Zemin', '1. kat', '1. kat', '2. kat', '2. kat'][i - 1]} ${i % 2 ? 'sol' : 'sağ'} pencere`, taban: 2, tur: 'pencere', sure: 1200, aciklama: 'Pencerede 20 dakika durur.' };
BOLGE.gok = { ad: 'Gökyüzü', taban: 3, tur: 'gok', sure: 600, aciklama: 'Apartmanın üstündeki gökyüzünü 10 dakika değiştirir.' };
BOLGE.anons = { ad: 'Kapıcı anonsu', taban: 3, tur: 'anons', sure: 12, aciklama: 'Herkesin ekranında 12 saniye, ding dong eşliğinde okunur.' };
BOLGE.cark = { ad: 'Çarkıfelek', taban: 2, tur: 'cark', ozel: true, aciklama: 'Çarkı çevirirsin; ne çıktığını bütün mahalle görür.' };
BOLGE.kumbara = { ad: 'Ortak kumbara', taban: 1, tur: 'kumbara', ozel: true, aciklama: 'Herkes birlikte doldurur; dolunca bütün mahallede şenlik başlar.' };
const KUMBARA_HEDEF = 30;
// Mahalle bahçesi
BOLGE.tekir = { ad: 'Mahalle kedisi Tekir', taban: 1, tur: 'tekir', ozel: true, aciklama: 'Tekir’in karnını ve keyfini birlikte doyururuz.' };
BOLGE.ucurtma = { ad: 'Uçurtma tepesi', taban: 2, tur: 'ucurtma', ozel: true, eylem: 'Uçur', aciklama: 'Uçurtman 15 dakika tepede, adınla birlikte uçar.' };
BOLGE.dilek = { ad: 'Dilek kuyusu', taban: 1, tur: 'dilek', ozel: true, eylem: 'Jeton at', aciklama: 'Kuyuya jeton atıp listeden bir dilek tutarsın; herkes görür.' };
// Sahne arkası ekleri
BOLGE.hava = { ad: 'Hava makinesi', taban: 3, tur: 'hava', sure: 180, aciklama: '3 dakika boyunca bütün sayfada uçuşur.' };
BOLGE.spot = { ad: 'Spot ışığı', taban: 4, tur: 'spot', sure: 45, aciklama: 'Sayfa kararır, 45 saniye boyunca spot ışığı gezinir.' };
BOLGE.filtre = { ad: 'Film filtresi', taban: 3, tur: 'filtre', sure: 60, aciklama: 'Bütün sayfa 1 dakika eski bir film gibi görünür.' };
// ---------- Mahalle sokağı ve köşe başı (10 yeni alan) + yan duvarlar ----------
BOLGE.grup = { ad: 'Apartman grubu', taban: 1, tur: 'grup', ozel: true, eylem: 'Gönder', aciklama: 'Listeden bir mesaj seçip apartman grubuna adınla yazarsın.' };
BOLGE.balkon = { ad: 'Balkon dedikodusu', taban: 2, tur: 'balkon', sure: 300, aciklama: 'İki teyze 5 dakika boyunca seçtiğin konuyu konuşur.' };
BOLGE.seyyar = { ad: 'Seyyar satıcı', taban: 2, tur: 'seyyar', sure: 180, aciklama: 'Satıcı 3 dakika sokakta bağırarak dolaşır.' };
BOLGE.rapor = { ad: 'Mahalle hava raporu', taban: 3, tur: 'rapor', sure: 600, aciklama: '10 dakika boyunca resmî (!) hava raporu yayında.' };
BOLGE.tabela = { ad: 'Esnaf tabelası', taban: 4, tur: 'tabela', sure: 900, aciklama: 'Köşedeki dükkânın neon tabelası 15 dakika senin seçtiğin isimle yanar.' };
BOLGE.fikra = { ad: 'Fıkra köşesi', taban: 3, tur: 'fikra', sure: 300, aciklama: 'Fıkra 5 dakika anlatılır; espri birkaç saniye sonra patlar.' };
BOLGE.kayip = { ad: 'Kayıp ilanı', taban: 3, tur: 'kayip', sure: 600, aciklama: 'Elektrik direğine 10 dakika ilan asılır.' };
BOLGE.dolmus = { ad: 'Dolmuş durağı', taban: 2, tur: 'dolmus', sure: 300, aciklama: 'Dolmuş 5 dakika boyunca seçtiğin hatta tur atar, şoför konuşur.' };
BOLGE.tavla = { ad: 'Tavla masası', taban: 1, tur: 'tavla', ozel: true, aciklama: 'Zar at; ne geleceğini kimse bilmez, herkes görür.' };
BOLGE.yaris = { ad: 'Salyangoz yarışı', taban: 1, tur: 'yaris', ozel: true, aciklama: 'Her token, seçtiğin salyangozu bir adım iter.' };
BOLGE.yanduvar = { ad: 'Çıkartma duvarı', taban: 1, tur: 'cikartma', ozel: true, eylem: 'Yapıştır', aciklama: 'Seçtiğin yere çıkartma yapıştırırsın; biri üstüne yapıştırana kadar durur.' };
BOLGE.mantar = { ad: 'Mantar pano', taban: 1, tur: 'not', ozel: true, eylem: 'Raptiyele', aciklama: 'Seçtiğin yere raptiyeyle not iliştirirsin; biri üstüne asana kadar kalır.' };
const YUVA_SAYI = 6;

const GRUP_MESAJ = [
  { id: 'g1', metin: 'Asansörde balık kokusu var. İtiraf eden affedilecek.' },
  { id: 'g2', metin: 'Otoparktaki beyaz araba kimin? Hepsi beyaz, biliyorum.' },
  { id: 'g3', metin: 'Kayıp: mavi terlik, tek. Diğeri bende, kavuşmaları lazım.' },
  { id: 'g4', metin: 'Günaydııın! Bol çaylı, bereketli, matkapsız sabahlar dilerim.' },
  { id: 'g5', metin: 'Kargocu yine bizim kapıya bırakmış. İçinden çorap çıktı, kimin?' },
  { id: 'g6', metin: 'Aidat ödemeyen üç daire var. İsim vermiyorum ama 2, 5 ve 7.' },
  { id: 'g7', metin: 'Çatıdaki anten yine döndü, dizinin finali yarım kaldı!!' },
  { id: 'g8', metin: 'Bu akşam bende mantı var. İsteyen kabını getirsin, kabı geri getirsin.' },
  { id: 'g9', metin: 'Arkadaşlar lütfen grupta tartışmayalım. (46 kişi yazıyor…)' },
  { id: 'g10', metin: 'Kedi yine paspasıma yattı. Paspası resmen kediye devrettim.' },
  { id: 'g11', metin: 'Su kesintisi 14.00’te. 13.59’da herkesin duşta olacağını biliyorum.' },
  { id: 'g12', metin: 'Toplantı perşembe akşamı. Lütfen “görüldü” atıp kaçmayalım.' },
  { id: 'g13', metin: 'Kim bu kadar sesli hapşırıyor? Çok yaşa diyecektik de kat bulamadık.' },
  { id: 'g14', metin: 'Bahçeye halı asmak yasak. Bayrak gibi dalgalanıyor, dikkat çekiyor.' },
  { id: 'g15', metin: 'Merdivende anahtar buldum, panoya astım. Arabası da olan varsa söylesin.' },
  { id: 'g16', metin: 'Gece 3’te piyano çalan komşu: güzel çalıyorsun ama neden?' },
];
const BALKON = [
  { id: 'b1', ad: 'Üniversite haberi', satir: ['Duydun mu, 3. kattaki çocuk üniversiteyi kazanmış!', 'Hangi bölüm?', 'Bilmem ama kazanmış işte, yeter.', 'Maşallah! Hemen bir börek açayım.'] },
  { id: 'b2', ad: 'Gitarlı kiracı', satir: ['Karşının yeni kiracısı her akşam gitar çalıyor.', 'Güzel mi bari?', 'Üç akor biliyor, üçü de aynı.', 'Aman, bizimki tek akorla evlendi.'] },
  { id: 'b3', ad: 'Pazar fiyatları', satir: ['Bugün domates kaç lira biliyor musun?', 'Söyleme, tansiyonum çıkar.', 'Peki, söylemiyorum.', 'Söyle söyle, merak ettim şimdi.'] },
  { id: 'b4', ad: 'Bilgisayar başındaki oğlan', satir: ['Senin oğlan hâlâ bilgisayarın başında mı?', '“Kumanda kimde” diye bir şey oynuyorlarmış.', 'Kumanda bizde, 1998’den beri.', 'Pilini değiştirdin mi bari?'] },
  { id: 'b5', ad: 'Kapıcının neşesi', satir: ['Kapıcı Efendi bugün çok neşeliydi.', 'Maaş yatmıştır.', 'Yok, kedi ona selam vermiş.', 'Haklı o zaman, bize hiç vermiyor.'] },
  { id: 'b6', ad: 'Çamaşır ve yağmur', satir: ['Çamaşırları astım, yağmur yağar mı dersin?', 'Sen astıysan kesin yağar.', 'Hah, toplayayım o zaman.', 'Toplarsan da güneş açar, bilmiş ol.'] },
  { id: 'b7', ad: 'Akşam yemeği', satir: ['Akşama ne pişiriyorsun?', 'Bilmem, sen ne pişiriyorsun?', 'Ben de sana bakıp karar verecektim.', 'O zaman ikimiz de makarna.'] },
  { id: 'b8', ad: 'Asansör efsanesi', satir: ['Yan bina asansör yaptırmış!', 'Bizim de vardı bir zamanlar.', 'Hâlâ var, sadece çalışmıyor.', 'Olsun, süs olarak güzel duruyor.'] },
];
const SEYYAR = [
  { id: 'eskici', ad: 'Eskici', renk: '#8a5a3a', bagir: 'Eskiciii! Eski kumanda, bozuk şarj aleti, yarım kalmış hobi alırııım!' },
  { id: 'simitci', ad: 'Simitçi', renk: '#c9792e', bagir: 'Taze simiiit! Susamı sayılı, sevgisi sayısız!' },
  { id: 'karpuzcu', ad: 'Karpuzcu', renk: '#3a9e55', bagir: 'Kesmece karpuuuz! Kırmızı çıkmazsa bir dahakine kesin çıkar!' },
  { id: 'tamirci', ad: 'Seyyar tamirci', renk: '#3550d6', bagir: 'Bozuk ne varsa yaparııız! Yapamazsak daha güzel bozarız!' },
  { id: 'pamuk', ad: 'Pamuk şekerci', renk: '#f39ac4', bagir: 'Pamuk şekeeer! Yiyen bulut olur, yemeyen dert eder!' },
  { id: 'bilgisayar', ad: 'Bilgisayar doktoru', renk: '#22a9bd', bagir: 'Kapatıp açıyoruuuz! İkinci açılış bedavaaa!' },
  { id: 'boza', ad: 'Bozacı', renk: '#e8742a', bagir: 'Booozaaa! Kışın içersen ısıtır, yazın içersen… yine boza!' },
  { id: 'misir', ad: 'Mısırcı', renk: '#f2c230', bagir: 'Mısıııır! Haşlama, közleme, kararsızlara karışııık!' },
];
const RAPOR = [
  { id: 'dedikodu', ad: 'Dedikodu sağanağı', ikon: 'yagmur', his: 'Çok bilmiş', metin: 'Sabah balkonlarda başlayan hafif dedikodu, öğleden sonra kuvvetli sağanağa dönecek. Şemsiyenizi kulaklarınıza açın.' },
  { id: 'cay', ad: 'Çay sisi', ikon: 'sis', his: 'Demli', metin: 'Çay ocağı çevresinde yoğun buhar bekleniyor. Görüş mesafesi bir ince belli bardak.' },
  { id: 'pazartesi', ad: 'Pazartesi fırtınası', ikon: 'firtina', his: '−5 moral', metin: 'Motivasyon rüzgârı saatte 2 kilometre. Yorganınızı sıkı tutun, alarmınızı uzaktan izleyin.' },
  { id: 'maas', ad: 'Maaş günü güneşi', ikon: 'gunes', his: 'Zengin (geçici)', metin: 'Ayın 15’inde pırıl pırıl güneş; 20’sinden sonra cüzdan bölgesinde parçalı bulutlar.' },
  { id: 'anne', ad: 'Anne soğuğu', ikon: 'kar', his: 'Hırkasız üşürsün', metin: 'Termometre 24 dereceyi gösterse de anneler için hava “hırka al” seviyesinde kalacak.' },
  { id: 'sinav', ad: 'Sınav haftası pusu', ikon: 'sis', his: 'Uykusuz', metin: 'Kütüphanelerde yoğun kahve buharı, beyinlerde parçalı bilgi. Akşama doğru ani kopya rüzgârı beklenmiyor, beklenmesin.' },
  { id: 'tatil', ad: 'Hafta sonu ayazı', ikon: 'kar', his: 'Mışıl mışıl', metin: 'Cumartesi sabahı alarm kurma isteği sıfırın altına düşecek. Kahvaltı öğlene kayabilir.' },
  { id: 'elektrik', ad: 'Kesinti esintisi', ikon: 'firtina', his: 'Mumlu', metin: 'Akşam dizinin en heyecanlı yerinde kısa süreli karanlık bekleniyor. Mumlar hazır, sabırlar hazır değil.' },
];
const TABELA = [
  { id: 'kafe', ad: 'Kafayı Yedim Kafe', renk: '#f39ac4', slogan: 'Kahvemiz sert, garsonumuz sakin.' },
  { id: 'tamir', ad: 'Tamirci Hüsnü', renk: '#22a9bd', slogan: 'Bozmadan duramayız, yapmadan bırakmayız.' },
  { id: 'firin', ad: 'Ebedi Ekmek Fırını', renk: '#f2c230', slogan: 'Dünden kalma değil, bugünden kalma.' },
  { id: 'lastik', ad: 'Lastikçi Ahmet', renk: '#3ad06a', slogan: 'Lafı uzatmayız, lastiği şişiririz.' },
  { id: 'kuru', ad: 'Unutkan Kuru Temizleme', renk: '#9b8cff', slogan: 'Ceketinizi bulamazsak size yenisini anlatırız.' },
  { id: 'emlak', ad: 'Hayal Emlak', renk: '#ff7a59', slogan: 'Deniz manzaralı daire (komşunun akvaryumu).' },
  { id: 'berber', ad: 'Sabırlı Berber', renk: '#5ec3e8', slogan: 'Sadece uçlarından alıyoruz. Söz.' },
  { id: 'bakkal', ad: 'Veresiye Bakkal', renk: '#ffd84a', slogan: 'Bugün peşin, yarın veresiye. Yarın hiç gelmez.' },
];
const FIKRA = [
  { id: 'f1', ad: 'Kayıp kumanda', giris: 'Adamın biri kumandayı kaybetmiş. Bütün evi aramış, bulamamış.', espri: 'Sonunda televizyonu kumandanın yanına taşımış.' },
  { id: 'f2', ad: 'En hızlı şey', giris: 'Öğretmen sormuş: “Ayşe, dünyada en hızlı ne gider?”', espri: '“Maaş öğretmenim. Gelir gelmez gider.”' },
  { id: 'f3', ad: 'Yürüyüş tavsiyesi', giris: 'Doktor: “Her gün düzenli yürüyüş yapın.”', espri: 'Hasta: “Yapıyorum doktor bey. Buzdolabıyla koltuk arası, günde kırk tur.”' },
  { id: 'f4', ad: 'Salyangoz yarışı', giris: 'İki salyangoz yarışıyormuş. Öndeki arkadakine bağırmış:', espri: '“Yavaş! İleride radar var!”' },
  { id: 'f5', ad: 'Dinlenen asansör', giris: 'Kapıcı Efendi’ye sormuşlar: “Asansör neden yine bozuk?”', espri: '“Bozuk değil, dinleniyor. O da insan.”' },
  { id: 'f6', ad: 'Tutarlı bakkal', giris: 'Bakkal: “Ekmek kalmadı.” Müşteri: “Dün de kalmamıştı!”', espri: 'Bakkal: “Ben de onu diyorum, tutarlıyız.”' },
  { id: 'f7', ad: 'Kutudaki kedi', giris: 'Kediye sormuşlar: “Neden hep kutuya giriyorsun?”', espri: '“Kutunun dışında düşünmekten yoruldum.”' },
  { id: 'f8', ad: 'Dolmuş parası', giris: 'Adam dolmuşa binmiş. Şoför: “Nereye abi?”', espri: 'Adam: “Bilmem, şu para kadar götür.”' },
  { id: 'f9', ad: 'Ödev ve köpek', giris: 'Öğretmen: “Ödevini yine köpek mi yedi?”', espri: 'Öğrenci: “Yok hocam, bu sefer ben yedim. Acıkmıştım.”' },
  { id: 'f10', ad: 'Yeni yıl kararı', giris: 'Komşu yılbaşında söz vermiş: “Bu yıl her şeyi zamanında yapacağım.”', espri: 'Sözü 14 Şubat’ta açıklamış.' },
];
const KAYIP = [
  { id: 'kumanda', ad: 'Kumanda', metin: 'Siyah, tuşları yorgun. En son koltuğun derinliklerinde görüldü. Bulan ekranı yönetebilir.', odul: '1 bardak çay' },
  { id: 'motivasyon', ad: 'Motivasyon', metin: 'Pazartesi sabahı kayboldu. Cuma akşamı kendiliğinden dönmesi bekleniyor.', odul: 'Hafta sonu' },
  { id: 'corap', ad: 'Tek çorap', metin: 'Desenli, sol ayak. Çamaşır makinesi tarafından kaçırıldığı düşünülüyor.', odul: 'Diğer teki' },
  { id: 'sarj', ad: 'Şarj aleti', metin: 'Herkesinki bizde duruyor, bizimki kimde duruyor?', odul: 'Yüzde yüz şarj' },
  { id: 'kedi', ad: 'Kedi (Tekir değil)', metin: 'Tekir’e çok benziyor ama o değil. Tekir bu konuda yorum yapmadı.', odul: 'Bir kap mama' },
  { id: 'wifi', ad: 'Wi-Fi sinyali', metin: 'Salonda tam çekiyordu, banyoda kayboldu. Görenler tek çizgi gördüğünü söylüyor.', odul: 'Şifre' },
  { id: 'kap', ad: 'Saklama kabı (annenin)', metin: 'Komşuya börekle gitti, bir daha dönmedi. Aile çok endişeli.', odul: 'Annenin affı' },
  { id: 'sabir', ad: 'Sabır', metin: 'Asansör beklerken kayboldu. Merdivenden indiği tahmin ediliyor.', odul: 'Çalışan asansör' },
];
const DOLMUS = [
  { id: 'belirsiz', ad: 'Mahalle – Belirsiz', soz: 'Arkadaki uzatsııın, arkadaki!' },
  { id: 'hafta', ad: 'Pazartesi – Cuma Ekspres', soz: 'Bu hat beş gün sürer. Sabırlı olun, mola yok.' },
  { id: 'ring', ad: 'Bakkal – Bakkal (Ring)', soz: 'İnen var mı? Yok mu? Tur baştan başlıyor.' },
  { id: 'alarm', ad: 'Uyku – Alarm Arası', soz: 'Duraklar ertelenebilir, yolculuk ertelenmez.' },
  { id: 'tatil', ad: 'Hayal Tatil Köyü', soz: 'Bavul bagaja, dertler arka koltuğa.' },
  { id: 'kucak', ad: 'Mahallenin Öbür Ucu', soz: 'Bir kişi daha alırız abla, kucak var.' },
  { id: 'sinav', ad: 'Sınav – Not Bekleme', soz: 'Kemerleri bağlayın, sonuçlar açıklanıyor.' },
  { id: 'cay', ad: 'Çay Ocağı – Kahvehane', soz: 'Bozuk yok mu? Üstünü simitle verelim.' },
];
const TAVLA = { zar: { ad: 'Zar at' } };
const ZAR_CIFT = { 1: 'Hep yek! Zar bugün seni sevmiyor.', 2: 'Dubara! Az ama öz.', 3: 'Dü se! Masada heyecan.', 4: 'Dört cihar! Karşı masa duydu.', 5: 'Pençe! Herkes bir adım geri çekildi.', 6: 'DÜŞEŞ! Çaylar bu masadan!' };
const ZAR_YORUM = ['Fena değil, oyun daha bitmedi.', 'Zarı üfleseydin.', 'Bir dahakine kesin tutar.', 'Karşı masa kıskançlıktan çayını döktü.', 'Bu zarla taş toplanmaz, gönül toplanır.', 'Kahvehane bir an sessizleşti.', 'Usta işi bir atış. Belki de değil.', 'Zar yerine niyet atsaydın.'];
const zarSonuc = (h) => { const r = seedRng('zar' + h.uid + h.h); return [1 + Math.floor(r() * 6), 1 + Math.floor(r() * 6), Math.floor(r() * ZAR_YORUM.length)]; };
const YARIS = {
  simsek: { ad: 'Sümüklü Şimşek', renk: '#f2c230' },
  dede: { ad: 'Dede Kabuk', renk: '#8a5a3a' },
  pirlanta: { ad: 'Pırlanta Hanım', renk: '#cf3f93' },
  turbo: { ad: 'Turbo Necmi', renk: '#22a9bd' },
};
const YARIS_SURE = 10 * 60000, YARIS_HEDEF = 15;
const yarisNo = (t) => Math.floor(t / YARIS_SURE);
const NOTLAR = [
  { id: 'n1', metin: 'Merdivenleri silen 2. kata teşekkürler. Silmeyen 4. kat, sizi görüyoruz.' },
  { id: 'n2', metin: 'Satılık: Az kullanılmış koşu bandı. Üzerinde yalnız çamaşır kurutuldu.' },
  { id: 'n3', metin: 'Bulundu: Anahtar. Anahtarlıkta “Bunu kaybetme” yazıyor.' },
  { id: 'n4', metin: 'Gece 12’den sonra çamaşır makinesi çalıştırmayın. Makine de uyumak istiyor.' },
  { id: 'n5', metin: 'Bahçedeki domatesler ortaktır. Hepsini toplayan kişi de ortaktır, biliyoruz.' },
  { id: 'n6', metin: 'Zile basıp kaçan çocuklar: zil bozuk, emeğinize yazık.' },
  { id: 'n7', metin: 'Aranıyor: Mahalle maçına kaleci. Tecrübe şart değil, korkusuzluk şart.' },
  { id: 'n8', metin: 'Kiralık: Güneş alan balkon. Güneş haftada iki gün uğruyor.' },
  { id: 'n9', metin: 'Bu panoya not asmak yasaktır. (Bu not hariç.) — Yönetim' },
  { id: 'n10', metin: 'Tekir’i besleyen herkese teşekkürler. Tekir şu an 6 evden yemek yiyor.' },
  { id: 'n11', metin: 'Ödünç verilen merdiven 3 yıldır dönmedi. Merdivenin ailesi bekliyor.' },
  { id: 'n12', metin: 'Çay toplanıyor: herkes bir paket getirsin, demlik bizden.' },
  { id: 'n13', metin: 'Kumanda bulunmuştur. Sahibi çıkana kadar ekranı ben yönetiyorum.' },
  { id: 'n14', metin: 'Asansöre köpeğinizle binebilirsiniz. Köpeğiniz yoksa siz de binebilirsiniz.' },
];
const NOT_RENK = ['#fff07a', '#ffb3d1', '#b8e4ff', '#c6f2b0', '#ffd2a1', '#e3d4ff'];

BOLGE.dans = { ad: 'Dans pisti', taban: 5, tur: 'dans', sure: 12, aciklama: 'Bütün kutular 12 saniye dans eder.' };
const TEKIR = {
  mama: { ad: 'Kuru mama', fiyat: 1, tok: 15, nes: 0 },
  konserve: { ad: 'Ton balıklı konserve', fiyat: 3, tok: 40, nes: 10 },
  oyuncak: { ad: 'Tüylü oyuncak', fiyat: 2, tok: 0, nes: 35 },
};
const UCURTMA = [
  { id: 'baklava', ad: 'Kırmızı baklava', r: ['#df3e36', '#f2c230'] }, { id: 'yildiz', ad: 'Lacivert yıldız', r: ['#3550d6', '#ffffff'] },
  { id: 'gokkusagi', ad: 'Gökkuşağı', r: ['#cf3f93', '#22a9bd'] }, { id: 'balik', ad: 'Japon balığı', r: ['#e8742a', '#fff6dc'] },
  { id: 'ejder', ad: 'Yeşil ejderha', r: ['#3a9e55', '#f2c230'] }, { id: 'kartal', ad: 'Kartal', r: ['#6b3a1e', '#e2c26a'] },
];
const DILEK = [
  { id: 'd1', metin: 'Sınavlar kolay geçsin.' }, { id: 'd2', metin: 'Kantinde tost hiç bitmesin.' }, { id: 'd3', metin: 'Wi-Fi hiç kopmasın.' },
  { id: 'd4', metin: 'Herkese bol kahkaha.' }, { id: 'd5', metin: 'Hafta sonu hiç bitmesin.' }, { id: 'd6', metin: 'Kumanda bende kalsın.' },
  { id: 'd7', metin: 'Mahallenin kedileri tok olsun.' }, { id: 'd8', metin: 'Bu ay aidat çıkmasın.' }, { id: 'd9', metin: 'Yarın yağmur yağmasın.' },
  { id: 'd10', metin: 'Herkes sağlıklı ve mutlu olsun.' },
];
const HAVA = [
  { id: 'yaprak', ad: 'Sonbahar yaprakları', not: 'Sayfa yapraklarla dolar.' }, { id: 'kabarcik', ad: 'Sabun köpükleri', not: 'Yavaşça yükselen köpükler.' },
  { id: 'yildiz', ad: 'Yıldız yağmuru', not: 'Kayan yıldızlar, dilek tutmayı unutma.' }, { id: 'kelebek', ad: 'Kelebekler', not: 'Renk renk kanat çırpar.' },
  { id: 'balon', ad: 'Uçan balonlar', not: 'Lunapark havası.' },
];
const SPOT = [
  { id: 'klasik', ad: 'Klasik spot', not: 'Tiyatro sahnesi gibi beyaz ışık.' }, { id: 'disko', ad: 'Disko spotu', not: 'Renkten renge geçer.' },
  { id: 'dedektif', ad: 'Dedektif feneri', not: 'Küçük, hızlı, meraklı.' },
];
const FILTRE = [
  { id: 'siyahbeyaz', ad: 'Siyah beyaz', not: 'Yeşilçam havası.' }, { id: 'sepya', ad: 'Sepya', not: 'Dedemin fotoğraf albümü.' },
  { id: 'gokkusagi', ad: 'Gökkuşağı', not: 'Renkler yavaşça döner.' }, { id: 'eski', ad: 'Eski kaset', not: 'Soluk, yüksek kontrast, biraz da cızırtılı.' },
];
const DANS = [
  { id: 'sallanma', ad: 'Sallanma', not: 'Kutular sağa sola sallanır.' }, { id: 'ziplama', ad: 'Zıplama', not: 'Kutular hoplar.' },
  { id: 'dalga', ad: 'Dalga', not: 'Stadyum dalgası gibi sırayla yükselir.' },
];
BOLGE.fal = { ad: 'Kahve falı', taban: 3, tur: 'fal', ozel: true, aciklama: 'Fincanı kapatırsın, falın bütün mahalleye okunur.' };
BOLGE.lig = { ad: 'Mahalle Ligi', taban: 1, tur: 'lig', ozel: true, aciklama: 'Her token, sahadaki takımına bir gol.' };
const LIG_TAKIM = {
  gs: { ad: 'Galatasaray', kisa: 'GS', r: ['#a90432', '#fdb912'] },
  fb: { ad: 'Fenerbahçe', kisa: 'FB', r: ['#0b2c6b', '#f7e01b'] },
  bjk: { ad: 'Beşiktaş', kisa: 'BJK', r: ['#111111', '#ffffff'] },
  ts: { ad: 'Trabzonspor', kisa: 'TS', r: ['#7a1c33', '#5aa3d8'] },
};
const MAC_SURE = 30 * 60 * 1000;
const FIKSTUR = [['gs', 'fb'], ['bjk', 'ts'], ['gs', 'bjk'], ['fb', 'ts'], ['ts', 'gs'], ['fb', 'bjk']];
const macNo = (t) => Math.floor(t / MAC_SURE);
const macTakim = (n) => { const [a, b] = FIKSTUR[((n % 6) + 6) % 6]; return Math.floor(n / 6) % 2 ? [b, a] : [a, b]; };
BOLGE.ikram = { ad: 'İkram', taban: 2, tur: 'ikram', sure: 10, aciklama: 'Bütün mahalleye ikram edersin; herkesin ekranına 10 saniye yağar.' };
const FAL = [
  'Fincanında bir yol görünüyor: kantine gideceksin.', 'Bir kuş var: yakında güzel bir mesaj alacaksın.', 'Üç vakte kadar kumanda senin ellerinde.',
  'Bir kalp görüyorum: biri sana çay ısmarlayacak.', 'Bir dağ var: önce sınav, sonra tatil.', 'Telvede bir balık: bereket geliyor.',
  'Bir anahtar: kapıcı seni arıyor.', 'Fincan tertemiz. Sen bu kahveyi içmedin galiba?', 'Bir yıldız: bugün anketlerde şanslısın.',
  'Kocaman bir T harfi görüyorum: tost.', 'Yolda bir kedi göreceksin, sevmeyi unutma.', 'Kısmetin açık ama Wi-Fi’ın kapalı.',
  'Bir göz var. Nazar değmesin.', 'Bir merdiven: asansör yine bozuk.', 'Bir saat: hızlı sorular yaklaşıyor.', 'Bir kumbara: mahalleye bir jeton atarsan şans gelir.',
];
const falSonuc = (h) => FAL[Math.floor(seedRng('fal' + h.uid + h.h)() * FAL.length)];
const TAKIM = { ust: { ad: 'Üst Mahalle', renk: '#3550d6' }, alt: { ad: 'Alt Mahalle', renk: '#df3e36' } };
const IKRAM = [
  { id: 'cay', ad: 'Çay', not: 'İnce belli bardakta, tavşan kanı.' }, { id: 'simit', ad: 'Simit', not: 'Susamı bol, sıcacık.' },
  { id: 'lokum', ad: 'Lokum', not: 'Güllü, fıstıklı; bir tane alınır, üç tane yenir.' }, { id: 'dondurma', ad: 'Dondurma', not: 'Maraş usulü, uzadıkça uzar.' },
  { id: 'kolonya', ad: 'Kolonya', not: 'Limon kolonyası; eller uzatılır.' }, { id: 'pismaniye', ad: 'Pişmaniye', not: 'Yiyen de pişman, yemeyen de.' },
];
const PENCERE = [
  { id: 'kedi', ad: 'Pencerede kedi', not: 'Kuyruğunu sallar, sokağı denetler.' },
  { id: 'saksi', ad: 'Sardunya saksısı', not: 'Teyzelerin gururu.' },
  { id: 'camasir', ad: 'Çamaşır ipi', not: 'Rengârenk çoraplar rüzgârda.' },
  { id: 'isik', ad: 'Işık yanıyor', not: 'Gece yarısı ders çalışan biri var.' },
  { id: 'perde', ad: 'Perde kapalı', not: 'Gizemli komşu. Kimse yüzünü görmedi.' },
  { id: 'teyze', ad: 'El sallayan teyze', not: '“Yavrum bir dakika yukarı çıksana.”' },
  { id: 'disko', ad: 'Disko topu', not: 'Bu dairede her akşam parti var.' },
  { id: 'uzayli', ad: 'Uzaylı kiracı', not: 'Kirayı hep zamanında öder.' },
  { id: 'akvaryum', ad: 'Akvaryum', not: 'Balık Nemo değil, adı Hamsi.' },
  { id: 'kus', ad: 'Muhabbet kuşu', not: 'Bütün gün “Kumanda kimde?” diye bağırır.' },
];
const GOK = [
  { id: 'gunes', ad: 'Güneşli öğle', not: 'Çamaşır kurutma havası.' },
  { id: 'gece', ad: 'Yıldızlı gece', not: 'Balkonda çay saati.' },
  { id: 'yagmur', ad: 'Sağanak yağmur', not: 'Şemsiyesini unutan herkes ıslanır.' },
  { id: 'kar', ad: 'Lapa lapa kar', not: 'Okullar tatil mi? Değil.' },
  { id: 'gokkusagi', ad: 'Gökkuşağı', not: 'Yağmurdan sonra mahalle güzelleşir.' },
  { id: 'kuyruklu', ad: 'Kuyruklu yıldız', not: 'Dilek tut, kumanda sende olsun.' },
  { id: 'fisek', ad: 'Havai fişek', not: 'Kimin düğünü belli değil.' },
];
const ANONS = [
  { id: 'a1', metin: 'Sayın komşular, kapıcı Remzi efendi çayı demlemiştir.' },
  { id: 'a2', metin: 'Asansör yine bozuk. Merdivenler sağlığa iyidir.' },
  { id: 'a3', metin: '3 numaranın kedisi kayıp değil, sadece saklanıyor.' },
  { id: 'a4', metin: 'Otoparka çift park eden araç sahibi: kalbimizi kırdınız.' },
  { id: 'a5', metin: 'Kapı önüne terlik bırakan komşu: artık terlik sergimiz var.' },
  { id: 'a6', metin: 'Akşam sekizde balkonda alkış provası yapılacaktır.' },
  { id: 'a7', metin: 'Kumanda kayıp değildir. Sadece başkasındadır.' },
  { id: 'a8', metin: 'Aidatlar ödenmiştir. Şaka şaka, ödenmemiştir.' },
  { id: 'a9', metin: 'Su kesintisi yoktur. Yine de bir bardak su için.' },
];
const CARK = [
  { ad: 'Bir bardak çay', renk: '#df3e36' }, { ad: 'Hiçbir şey (ama çok güzel döndü)', renk: '#3550d6' },
  { ad: 'Kapıcıdan selam', renk: '#f2c230' }, { ad: 'Teyzeden kolonya', renk: '#3a9e55' },
  { ad: 'Bugün şanslı günün', renk: '#cf3f93' }, { ad: 'Yarın şanslı günün', renk: '#22a9bd' },
  { ad: 'Simit hakkı', renk: '#e8742a' }, { ad: 'Mahallenin en iyi dansçısı', renk: '#6b5fb0' },
];
const carkSonuc = (h) => Math.floor(seedRng('cark' + h.uid + h.h)() * CARK.length);
const tacSvg = (renk = '#f2c230') => `<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M4 40 L8 12 L22 26 L32 6 L42 26 L56 12 L60 40 Z" fill="${renk}" stroke="#9b7208" stroke-width="3" stroke-linejoin="round"/><rect x="4" y="38" width="56" height="8" rx="3" fill="${renk}" stroke="#9b7208" stroke-width="3"/><circle cx="32" cy="6" r="4" fill="#df3e36"/><circle cx="8" cy="12" r="3.5" fill="#22a9bd"/><circle cx="56" cy="12" r="3.5" fill="#22a9bd"/></svg>`;
const LAKAP = [
  { id: 'kral', ad: 'Kumanda Kralı' }, { id: 'sultan', ad: 'Ekran Sultanı' }, { id: 'cayci', ad: 'Çaycı Başı' },
  { id: 'dj', ad: 'Mahalle DJ’i' }, { id: 'sessiz', ad: 'Sessiz Seyirci' }, { id: 'muhtar', ad: 'Muhtar Adayı' },
  { id: 'jetoncu', ad: 'Jeton Avcısı' }, { id: 'kanepe', ad: 'Kanepe Profesörü' },
];

const ISTASYON = [
  { id: 'cay', ad: 'Çay Ocağı Lo-Fi', fm: 88.2, renk: '#cf6b3a', sure: 96, bpm: 76, kok: 57, olcek: [0, 3, 5, 7, 10], dalga: 'triangle', kick: 'x.....x...x.....', trampet: '....x.......x...', zil: '..x...x...x...x.', bas: 'x.......x.......', ilerleme: [0, 3, 4, 2], yogun: .35, not: 'Demli ritimler, ince belli bardakta.' },
  { id: 'dolmus', ad: 'Dolmuş Disko', fm: 91.7, renk: '#cf3f93', sure: 90, bpm: 118, kok: 60, olcek: [0, 2, 4, 5, 7, 9, 11], dalga: 'sawtooth', kick: 'x...x...x...x...', trampet: '....x.......x...', zil: '..x...x...x...x.', bas: 'x.x...x.x.x...x.', ilerleme: [0, 5, 3, 4], yogun: .45, not: 'İnecek var! Ama önce bu şarkı bitsin.' },
  { id: 'asansor', ad: 'Asansör Caz Saati', fm: 95.3, renk: '#3550d6', sure: 90, bpm: 96, kok: 62, olcek: [0, 2, 3, 5, 7, 9, 10], dalga: 'sine', kick: 'x.......x.......', trampet: '........', zil: 'x..x..x.x..x..x.', bas: 'x...x...x...x...', ilerleme: [1, 4, 0, 5], yogun: .5, not: 'Kat arasında kalmanın en şık hâli.' },
  { id: 'pilav', ad: '8-Bit Pilav', fm: 99.9, renk: '#3a9e55', sure: 84, bpm: 140, kok: 64, olcek: [0, 2, 4, 7, 9], dalga: 'square', kick: 'x...x...x...x...', trampet: '....x..x....x...', zil: 'x.x.x.x.x.x.x.x.', bas: 'x.xx..x.x.xx..x.', ilerleme: [0, 0, 3, 4], yogun: .6, not: 'Tane tane piksel, tereyağlı arpej.' },
  { id: 'dugun', ad: 'Mahalle Düğünü (Hicaz)', fm: 102.4, renk: '#df3e36', sure: 96, bpm: 120, kok: 62, olcek: [0, 1, 4, 5, 7, 8, 10], dalga: 'sawtooth', kick: 'x..x..x.x..x..x.', trampet: '...x......x..x..', zil: '..x...x...x...x.', bas: 'x..x..x.x..x..x.', ilerleme: [0, 0, 3, 0], yogun: .55, not: 'Halay başı sensin. Mendil listede yok.' },
  { id: 'uyku', ad: 'Uyku Modu FM', fm: 106.1, renk: '#6b5fb0', sure: 100, bpm: 60, kok: 55, olcek: [0, 2, 4, 7, 9], dalga: 'sine', kick: '................', trampet: '................', zil: '........x.......', bas: 'x...............', ilerleme: [0, 4, 3, 4], yogun: .2, not: 'Ders çalışırken açma, kesin uyursun.' },
];

const PROGRAM = [
  { id: 'kedi', ad: 'Kedi Haberleri', renk: '#22a9bd', sure: 48, not: 'Spiker Pamuk, mahallenin en önemli gelişmelerini sunar.',
    muzik: { bpm: 104, kok: 60, olcek: [0, 2, 4, 7, 9], dalga: 'triangle', kick: 'x.......x.......', trampet: '....x.......x...', zil: 'x.x.x.x.x.x.x.x.', bas: 'x...x...x...x...', ilerleme: [0, 3, 4, 0], yogun: .25 } },
  { id: 'simit', ad: 'Uzayda Simit', renk: '#3550d6', sure: 45, not: 'Yörüngede susamlı bir belgesel.',
    muzik: { bpm: 70, kok: 52, olcek: [0, 2, 3, 7, 8], dalga: 'sine', kick: 'x...............', trampet: '................', zil: '....x.......x...', bas: 'x.......x.......', ilerleme: [0, 5, 3, 4], yogun: .3 } },
  { id: 'akvaryum', ad: 'Akvaryum TV', renk: '#3a9e55', sure: 50, not: 'Balıklar yüzer. Başka hiçbir şey olmaz. Harika.',
    muzik: { bpm: 84, kok: 64, olcek: [0, 2, 4, 7, 9], dalga: 'sine', kick: '................', trampet: '................', zil: 'x...x...x...x...', bas: 'x.......x.......', ilerleme: [0, 4, 5, 3], yogun: .35 } },
  { id: 'hava', ad: 'Absürt Hava Durumu', renk: '#f2c230', sure: 45, not: 'Yarın parçalı köfte yağışı bekleniyor.',
    muzik: { bpm: 112, kok: 65, olcek: [0, 2, 4, 5, 7, 9, 11], dalga: 'square', kick: 'x...x...x...x...', trampet: '....x.......x...', zil: '..x...x...x...x.', bas: 'x.x.x.x.x.x.x.x.', ilerleme: [0, 3, 4, 3], yogun: .3 } },
  { id: 'kaktus', ad: 'Dans Eden Kaktüs', renk: '#cf3f93', sure: 44, not: 'Disko topu altında dikenli bir performans.',
    muzik: { bpm: 124, kok: 57, olcek: [0, 3, 5, 7, 10], dalga: 'sawtooth', kick: 'x...x...x...x...', trampet: '....x.......x...', zil: '..x...x...x...x.', bas: 'x.xx..x.x.xx..x.', ilerleme: [0, 0, 5, 3], yogun: .5 } },
];

const RESIM = {
  simit: { ad: 'Simit', svg: `<circle cx="100" cy="100" r="70" fill="#c9792e"/><circle cx="100" cy="100" r="28" fill="#fff"/>${Array.from({ length: 22 }, (_, i) => { const a = i * 2.7, r = 48 + (i % 3) * 7; return `<ellipse cx="${100 + r * Math.cos(a)}" cy="${100 + r * Math.sin(a)}" rx="4" ry="2" fill="#f6e3b5" transform="rotate(${a * 57} ${100 + r * Math.cos(a)} ${100 + r * Math.sin(a)})"/>`; }).join('')}` },
  kedi: { ad: 'Çaycı Kedi', svg: `<path d="M50 150 Q50 70 100 70 Q150 70 150 150Z" fill="#f2a65a"/><path d="M58 92 L64 52 L88 74Z M142 92 L136 52 L112 74Z" fill="#f2a65a"/><circle cx="84" cy="104" r="7" fill="#1d1a36"/><circle cx="116" cy="104" r="7" fill="#1d1a36"/><path d="M94 118 h12 l-6 7z" fill="#cf3f93"/><path d="M128 150 h30 q-4 -26 -6 -34 h-18 q-2 8 -6 34z" fill="#df3e36" opacity=".85"/><path d="M132 112 q4 -10 0 -18 M142 112 q4 -10 0 -18" stroke="#615d7d" stroke-width="3" fill="none"/>` },
  uzayli: { ad: 'Uzaylı Turist', svg: `<ellipse cx="100" cy="120" rx="46" ry="50" fill="#3a9e55"/><ellipse cx="82" cy="108" rx="14" ry="18" fill="#1d1a36"/><ellipse cx="118" cy="108" rx="14" ry="18" fill="#1d1a36"/><circle cx="86" cy="102" r="4" fill="#fff"/><circle cx="122" cy="102" r="4" fill="#fff"/><path d="M84 142 q16 12 32 0" stroke="#1d1a36" stroke-width="5" fill="none"/><path d="M80 74 l-12 -34 M120 74 l12 -34" stroke="#3a9e55" stroke-width="6"/><circle cx="68" cy="38" r="8" fill="#f2c230"/><circle cx="132" cy="38" r="8" fill="#f2c230"/><rect x="62" y="160" width="76" height="16" rx="6" fill="#22a9bd"/>` },
  ordek: { ad: 'Lastik Ördek', svg: `<ellipse cx="96" cy="132" rx="62" ry="40" fill="#f2c230"/><circle cx="128" cy="84" r="32" fill="#f2c230"/><path d="M156 86 q24 2 26 12 q-14 8 -30 2z" fill="#e8742a"/><circle cx="136" cy="76" r="6" fill="#1d1a36"/><path d="M60 126 q26 22 52 4" stroke="#e0ad16" stroke-width="6" fill="none"/><path d="M20 170 q30 -12 60 0 t60 0 t60 0" stroke="#22a9bd" stroke-width="8" fill="none"/>` },
  kaktus: { ad: 'Selam Veren Kaktüs', svg: `<rect x="80" y="40" width="40" height="120" rx="20" fill="#3a9e55"/><path d="M80 110 h-24 a14 14 0 0 1 -14 -14 v-30" stroke="#3a9e55" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M120 96 h22 a12 12 0 0 0 12 -12 v-34" stroke="#3a9e55" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M62 156 h76 l-10 34 h-56z" fill="#df3e36"/><circle cx="92" cy="80" r="4" fill="#1d1a36"/><circle cx="108" cy="80" r="4" fill="#1d1a36"/><path d="M92 94 q8 8 16 0" stroke="#1d1a36" stroke-width="3" fill="none"/><circle cx="100" cy="36" r="9" fill="#cf3f93"/>` },
  roket: { ad: 'Roket', svg: `<path d="M100 22 q40 40 30 120 h-60 q-10 -80 30 -120z" fill="#eceaf5" stroke="#1d1a36" stroke-width="4"/><circle cx="100" cy="80" r="16" fill="#22a9bd" stroke="#1d1a36" stroke-width="4"/><path d="M70 120 l-24 30 h28z M130 120 l24 30 h-28z" fill="#df3e36"/><path d="M84 144 q16 50 32 0z" fill="#f2c230"/><path d="M92 146 q8 28 16 0z" fill="#e8742a"/>` },
  nazar: { ad: 'Nazar', svg: `<circle cx="100" cy="100" r="76" fill="#1f3fbf"/><circle cx="100" cy="100" r="54" fill="#fff"/><circle cx="100" cy="100" r="34" fill="#5ec3e8"/><circle cx="100" cy="100" r="16" fill="#1d1a36"/><circle cx="90" cy="88" r="6" fill="#fff" opacity=".8"/>` },
  pizza: { ad: 'Pizza Dilimi', svg: `<path d="M40 50 Q100 20 160 50 L100 178Z" fill="#f2c230" stroke="#c9792e" stroke-width="10" stroke-linejoin="round"/><circle cx="84" cy="74" r="12" fill="#df3e36"/><circle cx="118" cy="82" r="11" fill="#df3e36"/><circle cx="100" cy="116" r="10" fill="#df3e36"/><circle cx="104" cy="58" r="4" fill="#3a9e55"/><circle cx="92" cy="98" r="4" fill="#3a9e55"/>` },
  karpuz: { ad: 'Karpuz', svg: `<path d="M24 80 a76 76 0 0 0 152 0z" fill="#3a9e55"/><path d="M34 80 a66 66 0 0 0 132 0z" fill="#e6f2c8"/><path d="M42 80 a58 58 0 0 0 116 0z" fill="#df3e36"/>${[60, 80, 100, 120, 140, 74, 106, 128].map((x, i) => `<ellipse cx="${x}" cy="${96 + (i % 3) * 14}" rx="3.5" ry="6" fill="#1d1a36"/>`).join('')}` },
  dag: { ad: 'Gökkuşağı Dağı', svg: `<rect width="200" height="200" fill="#bfe6f0"/><circle cx="150" cy="54" r="20" fill="#f2c230"/><path d="M0 170 L70 70 L120 140 L150 100 L200 170Z" fill="#6b5fb0"/><path d="M58 88 L70 70 L84 90 L74 84 L66 92Z" fill="#fff"/><path d="M0 170 h200 v30 h-200z" fill="#3a9e55"/>` },
};

const SOZ = [
  { id: 's1', metin: 'Kumanda kimdeyse, haklı odur.', kaynak: 'Mahalle anayasası, madde 1' },
  { id: 's2', metin: 'Erken kalkan yol alır; geç kalkan kahvaltıyı hazır bulur.', kaynak: 'Ev halkı gözlemi' },
  { id: 's3', metin: 'Damlaya damlaya göl olur. O yüzden musluğu sıkı kapat.', kaynak: 'Su faturası' },
  { id: 's4', metin: 'Hayat çay bardağı gibidir: ince belli, sıcak ve hep yanlış yerinden tutulur.', kaynak: 'Çaycı Remzi' },
  { id: 's5', metin: 'Bugünün işini yarına bırakma; öbür güne bırak, belki unuturlar.', kaynak: 'Erteleme Derneği (kuruluşu ertelendi)' },
  { id: 's6', metin: 'Şarjın yüzde 1’e indiğinde hayatının en önemli mesajı gelir.', kaynak: 'Şarj aleti felsefesi' },
  { id: 's7', metin: 'Asansör bozulunca bütün apartman sporcu olur.', kaynak: 'Apartman yönetimi' },
  { id: 's8', metin: 'Hiçbir şey bilmiyorum; ama Wi-Fi şifresini biliyorum.', kaynak: 'Mahallenin en sevilen genci' },
  { id: 's9', metin: 'Mutluluk paylaştıkça çoğalır; simit paylaştıkça azalır.', kaynak: 'Simitçi felsefesi' },
  { id: 's10', metin: '“Beş dakikaya oradayım” yarım saattir. Bilimsel olarak.', kaynak: 'Mahalle zaman birimi' },
  { id: 's11', metin: 'Bir pazartesiyi atlatan her şeyi atlatır.', kaynak: 'Hafta sonu komitesi' },
  { id: 's12', metin: 'Uykunun en güzeli “beş dakika daha”dır.', kaynak: 'Yorgan tüzüğü' },
  { id: 's13', metin: 'Kimse mükemmel değildir; ama kumandayı tutan biraz daha yakındır.', kaynak: 'Kumanda yönetmeliği' },
  { id: 's14', metin: 'Dertler bir gün biter; aile grubundaki “hayırlı sabahlar” asla.', kaynak: 'Aile grubu arşivi' },
  { id: 's15', metin: 'Diyet pazartesi başlar. Hangi pazartesi olduğu belirtilmemiştir.', kaynak: 'Mutfak tutanakları' },
  { id: 's16', metin: 'Bilgi güçtür; şarj aleti ise süper güç.', kaynak: 'Teknoloji çağı' },
  { id: 's17', metin: 'Ayağını yorganına göre uzat. Yorgan kısaysa çorap giy.', kaynak: 'Kış tedbirleri' },
  { id: 's18', metin: 'Şemsiyeyi aldığın gün yağmur yağmaz. Bu bir doğa kanunudur.', kaynak: 'Hava durumu yasası' },
  { id: 's19', metin: 'Kedinin dokuz canı vardır; bizimkinin dokuz mama kabı.', kaynak: 'Tekir’in avukatı' },
  { id: 's20', metin: 'Çay sıcakken konuşulan sohbettir; soğuyunca dedikodu.', kaynak: 'Kahvehane tüzüğü' },
  { id: 's21', metin: 'Ne kadar büyürsen büyü, annen için hırkasız dışarı çıkamazsın.', kaynak: 'Anneler Birliği' },
  { id: 's22', metin: 'Bakkal açıksa umut vardır.', kaynak: 'Gece yarısı gözlemcisi' },
  { id: 's23', metin: 'Sessizlik altındır; ama komşunun matkabı bunu bilmez.', kaynak: 'Üst kat mağdurları' },
  { id: 's24', metin: 'Akıllı telefon, akılsız sahibini her sabah 7’de uyandırır.', kaynak: 'Emekli bir çalar saat' },
];
const KATALOG = {
  tv: Object.fromEntries(PROGRAM.map((p) => [p.id, p])),
  radyo: Object.fromEntries(ISTASYON.map((s) => [s.id, s])),
  resim: RESIM,
  soz: Object.fromEntries(SOZ.map((s) => [s.id, s])),
  efekt: Object.fromEntries(EFEKT.map((s) => [s.id, s])),
  bant: Object.fromEntries(BANT.map((s) => [s.id, s])),
  tema: Object.fromEntries(TEMA.map((s) => [s.id, s])),
  maskot: Object.fromEntries(MASKOT.map((s) => [s.id, s])),
  piksel: Object.fromEntries(RENK_PALET.map((s) => [s.id, s])),
  anket: Object.fromEntries(ANKET.map((s) => [s.id, s])),
  ithaf: Object.fromEntries(ITHAF.map((s) => [s.id, s])),
  tac: Object.fromEntries(TAC.map((s) => [s.id, s])),
  pencere: Object.fromEntries(PENCERE.map((s) => [s.id, s])),
  gok: Object.fromEntries(GOK.map((s) => [s.id, s])),
  anons: Object.fromEntries(ANONS.map((s) => [s.id, s])),
  cark: { cevir: { ad: 'Çarkı çevir' } },
  kumbara: { at: { ad: 'Kumbaraya at' } },
  fal: { fincan: { ad: 'Fincanı kapat' } },
  lig: LIG_TAKIM,
  tekir: TEKIR,
  ucurtma: Object.fromEntries(UCURTMA.map((s) => [s.id, s])),
  dilek: Object.fromEntries(DILEK.map((s) => [s.id, s])),
  hava: Object.fromEntries(HAVA.map((s) => [s.id, s])),
  spot: Object.fromEntries(SPOT.map((s) => [s.id, s])),
  dans: Object.fromEntries(DANS.map((s) => [s.id, s])),
  filtre: Object.fromEntries(FILTRE.map((s) => [s.id, s])),
  grup: Object.fromEntries(GRUP_MESAJ.map((s) => [s.id, s])),
  balkon: Object.fromEntries(BALKON.map((s) => [s.id, s])),
  seyyar: Object.fromEntries(SEYYAR.map((s) => [s.id, s])),
  rapor: Object.fromEntries(RAPOR.map((s) => [s.id, s])),
  tabela: Object.fromEntries(TABELA.map((s) => [s.id, s])),
  fikra: Object.fromEntries(FIKRA.map((s) => [s.id, s])),
  kayip: Object.fromEntries(KAYIP.map((s) => [s.id, s])),
  dolmus: Object.fromEntries(DOLMUS.map((s) => [s.id, s])),
  tavla: TAVLA,
  yaris: YARIS,
  cikartma: RESIM,
  not: Object.fromEntries(NOTLAR.map((s) => [s.id, s])),
  ikram: Object.fromEntries(IKRAM.map((s) => [s.id, s])),
};
const LAKAP_AD = Object.fromEntries(LAKAP.map((l) => [l.id, l.ad]));
const ogeler = (b) => KATALOG[BOLGE[b].tur];
const ogeSure = (b, k) => (BOLGE[b].sure || ogeler(b)[k].sure) * 1000;
const resimSvg = (k) => `<svg viewBox="0 0 200 200" role="img" aria-label="${RESIM[k].ad}">${RESIM[k].svg}</svg>`;

// =====================================================================
// 2. Durum hesabı: herkes aynı hamle listesinden aynı yayını hesaplar.
//    Sunucu yok; her izleyici aynı kurallarla aynı sonuca varır.
// =====================================================================
const GUN2 = 48 * 3600 * 1000;
// Saat farkı: sunucunun saatine göre çalışırız; herkes aynı saniyeyi görür.
let saatFarki = 0, hedefFark = null;
function suan() { return Date.now() - saatFarki; }
// Ölçülen fark yavaşça uygulanır: saat hiçbir zaman geri gitmez, ileri de sıçramaz.
function farkOlcum(yeni) { if (hedefFark === null) saatFarki = yeni; hedefFark = yeni; }
setInterval(() => {
  if (hedefFark === null) return;
  const d = hedefFark - saatFarki;
  if (Math.abs(d) < 3) return;
  if (Math.abs(d) > 20000) { saatFarki = hedefFark; return; }
  saatFarki += Math.sign(d) * Math.min(Math.abs(d), 20);
}, 100);
const bekleyenZaman = {};
const bekleyenHamle = new Map();   // sunucudan dönmemiş kendi hamlelerim
function hamleBirlestir(liste) {
  const var_ = new Set(liste.map((h) => h.h));
  for (const [id, h] of bekleyenHamle) { if (var_.has(id)) bekleyenHamle.delete(id); else liste.push(h); }
  return liste;
}

// Hamleler sunucuda kurallarla doğrulanır (bakiye, zaman, sahiplik). Burada yalnız listede olmayanları eleriz.
let hamleListesi = [], cuzdanlar = {}, oylarListesi = [];
function gecerliHamleler(simdi) {
  const out = [];
  for (const h of hamleListesi) {
    if (typeof h.z !== 'string' || !Object.hasOwn(BOLGE, h.z) || typeof h.uid !== 'string') continue;
    const b = BOLGE[h.z];
    if (typeof h.k !== 'string' || !ogeler(h.z) || !Object.hasOwn(ogeler(h.z), h.k)) continue; // listede yoksa yok
    if (!Number.isInteger(h.m) || h.m < b.taban || h.m > 100) continue;
    if (typeof h.t !== 'number' || !Number.isFinite(h.t) || h.t < simdi - GUN2 || h.t > simdi + 10000) continue;
    if ((b.tur === 'cikartma' || b.tur === 'not') && !(Number.isInteger(h.x) && h.x >= 0 && h.x < YUVA_SAYI && h.y === 0)) continue;
    if (b.tur === 'piksel' && !(Number.isInteger(h.x) && Number.isInteger(h.y) && h.x >= 0 && h.y >= 0 && h.x < DUVAR_G && h.y < DUVAR_Y)) continue;
    if (b.tur === 'ithaf' && (typeof h.hedef !== 'string' || h.hedef === h.uid || !Object.hasOwn(cuzdanlar, h.hedef))) continue;
    out.push(h);
  }
  return out.sort((a, b) => a.t - b.t || (a.h < b.h ? -1 : 1));
}

function yayinHesapla(simdi) {
  const hamleler = gecerliHamleler(simdi);
  const bolgeler = {};
  const olaylar = [];
  for (const z of Object.keys(BOLGE)) bolgeler[z] = { su: null, sira: [] };
  const ilerlet = (st, z, t) => {
    while (st.su && st.su.bitis <= t) {
      const onceki = st.su.bitis;
      const s = st.sira.shift();
      st.su = s ? { ...s, baslangic: onceki, bitis: onceki + ogeSure(z, s.k) } : null;
    }
  };
  const duvar = {}, carklar = [], kumbara = [], fallar = [], lig = [], tekir = [], ucurtma = [], dilek = [];
  const grup = [], tavla = [], yaris = [], yanduvar = [], mantar = [];
  const ozelListe = { grup, tavla, yaris, cikartma: yanduvar, not: mantar };
  for (const h of hamleler) {
    if (BOLGE[h.z].ozel) {
      const tur = BOLGE[h.z].tur;
      if (tur === 'piksel') duvar[h.y * DUVAR_G + h.x] = h;
      else if (tur === 'cark') { carklar.push(h); olaylar.push({ ...h, sonuc: 'yayin', not: CARK[carkSonuc(h)].ad }); }
      else if (ozelListe[tur]) { ozelListe[tur].push(h); olaylar.push({ ...h, sonuc: 'yayin' }); }
      else if (tur === 'tekir') { if (h.m >= TEKIR[h.k].fiyat) { tekir.push(h); olaylar.push({ ...h, sonuc: 'yayin' }); } }
      else if (tur === 'ucurtma') { ucurtma.push(h); olaylar.push({ ...h, sonuc: 'yayin' }); }
      else if (tur === 'dilek') { dilek.push(h); olaylar.push({ ...h, sonuc: 'yayin' }); }
      else if (tur === 'fal') { fallar.push(h); olaylar.push({ ...h, sonuc: 'yayin', not: falSonuc(h) }); }
      else if (tur === 'lig') { if (macTakim(macNo(h.t)).includes(h.k)) { lig.push(h); olaylar.push({ ...h, sonuc: 'yayin' }); } }
      else if (tur === 'kumbara') { if (pencereNo(h.t) === pencereNo(simdi)) kumbara.push(h); olaylar.push({ ...h, sonuc: 'yayin' }); }
      continue;
    }
    const st = bolgeler[h.z];
    ilerlet(st, h.z, h.t);
    let sonuc;
    if (!st.su) { st.su = { ...h, baslangic: h.t, bitis: h.t + ogeSure(h.z, h.k) }; sonuc = 'yayin'; }
    else if (h.m > st.su.m) { olaylar.push({ ...h, sonuc: 'ezdi', ezilen: st.su.uid }); st.su = { ...h, baslangic: h.t, bitis: h.t + ogeSure(h.z, h.k) }; continue; }
    else { st.sira.push(h); sonuc = 'sira'; }
    olaylar.push({ ...h, sonuc });
  }
  for (const [z, st] of Object.entries(bolgeler)) ilerlet(st, z, simdi);
  // bugünün sıralaması (Türkiye saatiyle gün)
  const gun = Math.floor((simdi + TR_FARK) / 86400000);
  const lider = { comert: {}, ezen: {}, ressam: {} };
  for (const h of hamleler) if (Math.floor((h.t + TR_FARK) / 86400000) === gun) { lider.comert[h.uid] = (lider.comert[h.uid] || 0) + h.m; if (h.z === 'piksel') lider.ressam[h.uid] = (lider.ressam[h.uid] || 0) + 1; }
  for (const o of olaylar) if (o.sonuc === 'ezdi' && Math.floor((o.t + TR_FARK) / 86400000) === gun) lider.ezen[o.uid] = (lider.ezen[o.uid] || 0) + 1;
  return { bolgeler, olaylar: olaylar.reverse().slice(0, 40), duvar, carklar, kumbara, fallar, lig, tekir, ucurtma, dilek, grup, tavla, yaris, yanduvar, mantar, lider };
}

// =====================================================================
// 3. Sunucu (Firebase ya da demo), kimlik, kim burada
// =====================================================================
let S = null, oda = null, benimId = null, yazabilir = false, yetkili = false, ben = null, mod = 'izleyici';
let yayin = yayinHesapla(suan());
const $ = (s) => document.querySelector(s);
const ESC = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function duyuru(metin) { const d = $('#duyuru'); d.textContent = metin || ''; d.hidden = !metin; }
let tostZ;
function tost(m, sure = 3200) { const t = $('#tost'); t.textContent = m; t.hidden = false; clearTimeout(tostZ); tostZ = setTimeout(() => (t.hidden = true), sure); }
const eskiOyuncu = () => !!(benimId && cuzdanlar[benimId]);
const isim = (uid) => {
  const tc = yayin && yayin.bolgeler.tac && yayin.bolgeler.tac.su;
  const ad = isimYalin(uid);
  return tc && tc.uid === uid ? `♛ ${ad}` : ad;
};
const isimYalin = (uid) => {
  if (uid === benimId) return 'Sen';
  return String((cuzdanlar[uid] || {}).ad || '').slice(0, 24) || 'Biri';
};

const FB_SURUM = '10.12.2';
const YONETICI_EPOSTA = 'batuhangelegen44@gmail.com';
const TEST_BAKIYE = 300;
let altyapi = 'demo', HESAP = 'Google hesabınla', fb = null;
const kisaAd = (ad) => { const p = String(ad || '').trim().split(/\s+/).filter(Boolean); return p.length ? (p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0]).slice(0, 24) : 'Komşu'; };
const avatarYap = (ad, renk = '#cf3f93') => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="${renk}"/><text x="20" y="27" font-family="Arial" font-size="18" font-weight="700" fill="#fff" text-anchor="middle">${String(ad || '?')[0].toUpperCase().replace(/[<&]/g, '')}</text></svg>`);
const zamanMs = (v) => (v && typeof v.toMillis === 'function' ? v.toMillis() : typeof v === 'number' ? v : NaN);

// ---------- Firebase ----------
async function firebaseKur(cfg) {
  const kok = `https://www.gstatic.com/firebasejs/${FB_SURUM}`;
  const [U, A, F] = await Promise.all([import(`${kok}/firebase-app.js`), import(`${kok}/firebase-auth.js`), import(`${kok}/firebase-firestore.js`)]);
  const app = U.initializeApp(cfg);
  const auth = A.getAuth(app);
  const fs = F.initializeFirestore(app, { ignoreUndefinedProperties: true });
  fb = { A, F, auth, fs };
  await new Promise((tamam) => { const birak = A.onAuthStateChanged(auth, () => { birak(); tamam(); }); });
  if (!auth.currentUser) { try { await A.signInAnonymously(auth); } catch { /* anonim kapalıysa yalnız izler */ } }
  // kim burada: herkes kendi satırını sunucu saatiyle yazar; buradan saat farkını da öğreniriz
  let rol = 'izleyici', esler = [], nabizNo = 0;
  const dinleyen = [];
  const ornekler = [];
  const saatOrnegi = async (u) => {
    const ref = F.doc(fs, 'cevrimici', u.uid);
    const gonderim = Date.now();
    await F.setDoc(ref, { rol, t: F.serverTimestamp() });
    const donus = Date.now();
    if (nabizNo > 4 && nabizNo % 5) return;
    const d = await F.getDocFromServer(ref);
    const t = zamanMs(d.data().t);
    if (!Number.isFinite(t) || donus - gonderim > 4000) return;
    ornekler.push({ fark: (gonderim + donus) / 2 - t, gd: donus - gonderim });
    if (ornekler.length > 8) ornekler.shift();
    farkOlcum(ornekler.reduce((x, y) => (y.gd < x.gd ? y : x)).fark);
  };
  const say = async () => {
    const sinir = F.Timestamp.fromMillis(suan() - 150000);
    const [hepsi, oyn] = await Promise.all(['cevrimici', 'oyuncu'].map((k) => F.getCountFromServer(F.query(F.collection(fs, k), F.where('t', '>', sinir)))));
    const top = hepsi.data().count, oy = Math.min(top, oyn.data().count);
    esler = [...Array(oy).fill({ presence: { rol: 'oyuncu' } }), ...Array(top - oy).fill({ presence: { rol: 'izleyici' } })];
    dinleyen.forEach((f) => f(esler));
  };
  const nabiz = async () => {
    const u = auth.currentUser; if (!u || (document.hidden && nabizNo > 3)) return;
    nabizNo++;
    try {
      await saatOrnegi(u);
      const oRef = F.doc(fs, 'oyuncu', u.uid);
      if (rol === 'oyuncu' && !u.isAnonymous) await F.setDoc(oRef, { t: F.serverTimestamp() }); else if (!u.isAnonymous) await F.deleteDoc(oRef).catch(() => {});
      await say();
    } catch { /* bağlantı yoksa sonraki nabızda */ }
  };
  setInterval(nabiz, 60000);
  [1500, 5000, 12000].forEach((ms) => setTimeout(nabiz, ms));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) nabiz(); });
  addEventListener('pagehide', () => { const u = auth.currentUser; if (u) { F.deleteDoc(F.doc(fs, 'cevrimici', u.uid)).catch(() => {}); if (!u.isAnonymous) F.deleteDoc(F.doc(fs, 'oyuncu', u.uid)).catch(() => {}); } });
  oda = { presence: async (p) => { const yeni = p && p.rol === 'oyuncu' ? 'oyuncu' : 'izleyici'; if (yeni !== rol) { rol = yeni; nabiz(); } }, peers: () => esler, onPeers: (f) => { dinleyen.push(f); return () => {}; } };
  S = firebaseSunucu();
}
function fbKimlik() {
  const u = fb && fb.auth.currentUser;
  if (!u || u.isAnonymous) return null;
  const ad = kisaAd(u.displayName);
  return { id: u.uid, name: ad, avatarUrl: u.photoURL || avatarYap(ad), eposta: u.email || '' };
}
function firebaseSunucu() {
  const { F, fs } = fb;
  let denemeBirak = null;
  const cuzdanRef = () => F.doc(fs, 'cuzdan', benimId);
  return {
    dinle(degisti, hata) {
      F.onSnapshot(F.query(F.collection(fs, 'hamle'), F.where('t', '>', F.Timestamp.fromMillis(Date.now() - GUN2)), F.orderBy('t')), (snap) => {
        hamleListesi = hamleBirlestir(snap.docs.map((d) => { const x = d.data({ serverTimestamps: 'none' }); const t = zamanMs(x.t); return { h: d.id, uid: x.uid, z: x.z, k: x.k, m: x.m, t: Number.isFinite(t) ? t : (bekleyenZaman[d.id] || suan()), x: x.x, y: x.y, hedef: x.hedef }; }));
        degisti(snap.metadata.fromCache);
      }, hata);
      F.onSnapshot(F.collection(fs, 'cuzdan'), (snap) => {
        cuzdanlar = Object.fromEntries(snap.docs.map((d) => { const x = d.data({ serverTimestamps: 'estimate' }); return [d.id, { ad: String(x.ad || '').slice(0, 24), bakiye: Number.isInteger(x.bakiye) ? x.bakiye : 0, dolum: zamanMs(x.dolum) }]; }));
        degisti(snap.metadata.fromCache);
      }, hata);
      F.onSnapshot(F.query(F.collection(fs, 'oy'), F.where('t', '>', F.Timestamp.fromMillis(Date.now() - 6 * SAAT))), (snap) => {
        oylarListesi = snap.docs.map((d) => { const x = d.data({ serverTimestamps: 'estimate' }); return { uid: x.uid, a: x.a, s: x.s, t: zamanMs(x.t) }; });
        degisti(snap.metadata.fromCache);
      }, () => {});
    },
    benimleDinle(uid) {
      if (denemeBirak) { denemeBirak(); denemeBirak = null; }
      sonDeneme = null;
      if (uid) denemeBirak = F.onSnapshot(F.doc(fs, 'deneme', uid), (d) => { sonDeneme = d.exists() ? zamanMs(d.data({ serverTimestamps: 'estimate' }).t) : null; ciz(true); }, () => {});
    },
    async cuzdanHazirla(ad) {
      const v = await F.getDoc(cuzdanRef());
      if (!v.exists()) await F.setDoc(cuzdanRef(), { ad, bakiye: BASLANGIC, dolum: F.serverTimestamp() });
      else if (v.data().ad !== ad && !this.yoneticiMi()) await this.dolum(ad);
      if (this.yoneticiMi()) await F.updateDoc(cuzdanRef(), { ad, bakiye: TEST_BAKIYE });
    },
    async dolum(ad) {
      let sonuc = (cuzdanlar[benimId] || {}).bakiye || 0;
      await F.runTransaction(fs, async (tx) => {
        const v = await tx.get(cuzdanRef()); if (!v.exists()) return;
        const c = v.data(), b = c.bakiye, d = zamanMs(c.dolum);
        const saat = Math.floor((suan() - 90000) / SAAT) - Math.floor(d / SAAT);
        const yeni = b < TAVAN && saat > 0 ? Math.min(TAVAN, b + saat) : b;
        sonuc = yeni;
        if (yeni === b && (!ad || ad === c.ad)) return;
        tx.update(cuzdanRef(), { bakiye: yeni, dolum: F.serverTimestamp(), ...(ad ? { ad } : {}) });
      });
      return sonuc;
    },
    // Saat başı dolum: işlem (transaction) beklemeden tek yazma; sunucu kuralı fazlasını reddeder.
    dolumYaz() {
      const c = cuzdanlar[benimId]; if (!c) return 0;
      const saat = Math.floor((suan() - 90000) / SAAT) - Math.floor(c.dolum / SAAT);
      if (!(c.bakiye < TAVAN && saat > 0) || !Number.isFinite(c.dolum)) return c.bakiye;
      const yeni = Math.min(TAVAN, c.bakiye + saat);
      F.updateDoc(cuzdanRef(), { bakiye: yeni, dolum: F.serverTimestamp() }).catch(() => {});
      return yeni;
    },
    async harca(h) {
      // Gecikmesiz: toplu yazma, sonuç sunucudan beklenmeden ekrana yansır; kurallar sunucuda doğrular.
      const yonetici = this.yoneticiMi();
      let c = cuzdanlar[benimId];
      if (!c) throw Object.assign(new Error('cüzdan yok'), { code: 'cuzdan-yok' });
      let b = c.bakiye;
      if (!yonetici) b = this.dolumYaz();          // saatlik dolum beklemeden, sıraya girerek yazılır
      if (!yonetici && b < h.m) throw Object.assign(new Error('yetersiz'), { code: 'yetersiz' });
      const hRef = F.doc(F.collection(fs, 'hamle'));
      const ek = { ...(Number.isInteger(h.x) ? { x: h.x, y: h.y } : {}), ...(h.hedef ? { hedef: h.hedef } : {}) };
      const yerel = { h: hRef.id, uid: benimId, z: h.z, k: h.k, m: h.m, t: suan(), ...ek };
      bekleyenZaman[hRef.id] = yerel.t;
      bekleyenHamle.set(hRef.id, yerel); hamleListesi.push(yerel);
      const yb = F.writeBatch(fs);
      yb.set(hRef, { uid: benimId, z: h.z, k: h.k, m: h.m, t: F.serverTimestamp(), ...ek });
      yb.update(cuzdanRef(), { bakiye: yonetici ? TEST_BAKIYE : b - h.m, son: hRef.id, ...(!yonetici && b >= TAVAN ? { dolum: F.serverTimestamp() } : {}) });
      ciz(true);
      return yb.commit().catch((e) => {
        bekleyenHamle.delete(hRef.id); hamleListesi = hamleListesi.filter((x) => x.h !== hRef.id); ciz(true);
        throw e;
      });
    },
    async quizBaslat(p) {
      const q = await F.getDoc(F.doc(fs, 'sorular', String(p)));
      if (!q.exists()) return { durum: 'yok' };
      try { await F.setDoc(F.doc(fs, 'deneme', benimId), { p, t: F.serverTimestamp() }); }
      catch { return { durum: 'kullanildi' }; }
      sonDeneme = suan();
      return { durum: 'tamam', sorular: q.data().sorular };
    },
    async quizBitir(p, cevaplar) {
      const oRef = F.doc(fs, 'odul', `${benimId}_${p}`);
      try { await F.setDoc(F.doc(fs, 'cevap', `${benimId}_${p}`), { uid: benimId, p, cevaplar, t: F.serverTimestamp() }); }
      catch (e) { if (e && e.code === 'permission-denied') return false; throw e; }
      try {
        await F.runTransaction(fs, async (tx) => {
          const v = await tx.get(cuzdanRef()); const b = v.data().bakiye;
          tx.set(oRef, { uid: benimId, p, cevaplar, t: F.serverTimestamp() });
          tx.update(cuzdanRef(), { bakiye: b + ODUL, odul: oRef.id, ...(b >= TAVAN ? { dolum: F.serverTimestamp() } : {}) });
        });
        return true;
      } catch (e) { if (e && e.code === 'permission-denied') return false; throw e; }
    },
    async oyVer(a, sec) { await F.setDoc(F.doc(fs, 'oy', `${a}_${benimId}`), { uid: benimId, a, s: sec, t: F.serverTimestamp() }); },
    yoneticiMi() { return !!(ben && ben.eposta && ben.eposta.toLowerCase() === YONETICI_EPOSTA); },
    async sonHazirTur() {
      const q = await F.getDocs(F.query(F.collection(fs, 'sorular'), F.orderBy(F.documentId(), 'desc'), F.limit(1)));
      return q.empty ? null : +q.docs[0].id;
    },
    async sorulariHazirla(gun) {
      const r = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
      let p0 = pencereNo(suan());
      if ((await F.getDoc(F.doc(fs, 'sorular', String(p0)))).exists()) p0++;
      const turlar = [];
      for (let p = p0; p < pencereNo(suan()) + gun * 4 + 1; p++) turlar.push(p);
      for (let i = 0; i < turlar.length; i += 200) {
        const b = F.writeBatch(fs);
        for (const p of turlar.slice(i, i + 200)) {
          const set = soruSeti(r);
          b.set(F.doc(fs, 'sorular', String(p)), { sorular: set.map((q) => ({ soru: q.soru, sec: q.sec })) });
          b.set(F.doc(fs, 'anahtar', String(p)), { cevaplar: set.map((q) => q.dogru) });
        }
        await b.commit();
      }
      return turlar.length;
    },
  };
}

// ---------- Demo: sahte komşular, her şey bu tarayıcıda ----------
function demoKur() {
  const KOMSU = [{ id: 'd_remzi', ad: 'Çaycı Remzi' }, { id: 'd_pamuk', ad: 'Pamuk Teyze' }, { id: 'd_sinan', ad: 'Bilgisayarcı Sinan' }];
  const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* özel pencere */ } };
  for (const k of KOMSU) cuzdanlar[k.id] = { ad: k.ad, bakiye: 9999, dolum: suan() };
  const benimki = oku('kk-demo-cuzdan', null);
  if (benimki) cuzdanlar.d_sen = benimki;
  sonDeneme = oku('kk-demo-sondeneme', null);
  let degisti = () => {};
  const kimlik = () => Math.random().toString(36).slice(2, 12);
  const kaydet = () => { yaz('kk-demo-cuzdan', cuzdanlar.d_sen); yaz('kk-demo-sondeneme', sonDeneme); };
  const acik = {};
  S = {
    dinle(f) { degisti = f; setTimeout(() => f(false), 0); },
    benimleDinle() {},
    async cuzdanHazirla(ad) { if (!cuzdanlar.d_sen) { cuzdanlar.d_sen = { ad, bakiye: BASLANGIC, dolum: suan() }; kaydet(); degisti(false); } },
    async dolum() { const c = cuzdanlar.d_sen; if (!c) return; const saat = Math.floor(suan() / SAAT) - Math.floor(c.dolum / SAAT); if (c.bakiye < TAVAN && saat > 0) { c.bakiye = Math.min(TAVAN, c.bakiye + saat); c.dolum = suan(); } },
    async harca(h) {
      await this.dolum(); const c = cuzdanlar.d_sen;
      if (!c || c.bakiye < h.m) throw Object.assign(new Error('yetersiz'), { code: 'yetersiz' });
      if (c.bakiye >= TAVAN) c.dolum = suan();
      c.bakiye -= h.m;
      hamleListesi.push({ h: kimlik(), uid: 'd_sen', ...h, t: suan() });
      kaydet(); degisti(false);
    },
    async quizBaslat(p) {
      if (!quizHakki()) return { durum: 'kullanildi' };
      sonDeneme = suan(); kaydet();
      const set = soruSeti(seedRng('tur' + p));
      acik[p] = set.map((q) => q.dogru);
      return { durum: 'tamam', sorular: set.map((q) => ({ soru: q.soru, sec: q.sec })) };
    },
    async quizBitir(p, cevaplar) {
      const ok = JSON.stringify(acik[p]) === JSON.stringify(cevaplar);
      if (ok) { const c = cuzdanlar.d_sen; if (c.bakiye >= TAVAN) c.dolum = suan(); c.bakiye += ODUL; kaydet(); degisti(false); }
      return ok;
    },
    async oyVer(a, sec) { oylarListesi = oylarListesi.filter((v) => !(v.a === a && v.uid === 'd_sen')); oylarListesi.push({ uid: 'd_sen', a, s: sec, t: suan() }); degisti(false); },
    yoneticiMi() { return false; },
  };
  oda = { presence: async () => {}, peers: () => [1, 2, 3, 4].map((i) => ({ presence: { rol: i < 4 ? 'oyuncu' : 'izleyici' } })), onPeers: () => () => {} };
  const BOLGELER = ['grup', 'grup', 'balkon', 'seyyar', 'rapor', 'tabela', 'fikra', 'kayip', 'dolmus', 'tavla', 'tavla', 'yaris', 'yaris', 'yaris', 'yanduvar', 'yanduvar', 'mantar', 'mantar', 'filtre', 'tekir', 'tekir', 'ucurtma', 'ucurtma', 'dilek', 'hava', 'spot', 'dans', 'fal', 'lig', 'lig', 'lig', 'ikram', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'gok', 'anons', 'cark', 'kumbara', 'kumbara', 'radyo', 'radyo', 'c1', 'c2', 'kenar', 'efekt', 'bant', 'tema', 'soz', 'piksel', 'piksel', 'piksel', 'anket', 'maskot', 'afis', 'ekran', 'tac', 'ithaf'];
  const hamle = () => {
    const k = KOMSU[Math.floor(Math.random() * KOMSU.length)];
    const z = BOLGELER[Math.floor(Math.random() * BOLGELER.length)];
    const sec = z === 'lig' ? macTakim(macNo(suan())) : Object.keys(ogeler(z));
    const f = fiyatlar(z);
    const ek = {};
    if (z === 'yanduvar' || z === 'mantar') { ek.x = Math.floor(Math.random() * YUVA_SAYI); ek.y = 0; }
    if (z === 'piksel') { ek.x = Math.floor(Math.random() * DUVAR_G); ek.y = Math.floor(Math.random() * DUVAR_Y); }
    if (z === 'ithaf') { const kim = Object.keys(cuzdanlar).filter((u) => u !== k.id); ek.hedef = kim[Math.floor(Math.random() * kim.length)]; }
    if (z === 'ekran' && yayin.bolgeler.ekran.su) return;
    const kk = z === 'tekir' ? ['mama', 'konserve', 'oyuncak'][Math.floor(Math.random() * 3)] : null;
    const m = kk ? TEKIR[kk].fiyat : z === 'piksel' || z === 'cark' || z === 'fal' || z === 'ucurtma' || z === 'dilek' || BOLGE[z].ozel ? BOLGE[z].taban : z === 'lig' ? [1, 1, 2][Math.floor(Math.random() * 3)] : z === 'kumbara' ? [1, 3, 5][Math.floor(Math.random() * 3)] : (f.sira && Math.random() < .7 ? f.sira : f.hemen);
    hamleListesi.push({ h: kimlik(), uid: k.id, z, k: kk || sec[Math.floor(Math.random() * sec.length)], m, t: suan(), ...ek });
    degisti(false);
  };
  [600, 1200, 1800, 2400, 3000, 3600, 4200].forEach((t) => setTimeout(hamle, t));
  (function dongu() { setTimeout(() => { hamle(); dongu(); }, 12000 + Math.random() * 20000); })();
}

async function kimlikYenile() {
  if (altyapi === 'firebase') { ben = fbKimlik(); benimId = ben ? ben.id : null; yetkili = !!ben; }
  else { benimId = 'd_sen'; yetkili = true; ben = { id: 'd_sen', name: 'Sen', avatarUrl: avatarYap('S') }; }
  if (S) S.benimleDinle(benimId);
  $('#yonetim-ac').hidden = !(S && S.yoneticiMi && S.yoneticiMi());
}
const girisMumkun = () => true;
async function hesapGiris() {
  if (altyapi !== 'firebase' || fbKimlik()) return true;
  const { A, auth } = fb;
  const saglayici = new A.GoogleAuthProvider();
  try { await A.signInWithPopup(auth, saglayici); }
  catch (e) {
    if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) { modKaydet('oyuncu'); await A.signInWithRedirect(auth, saglayici); return false; }
    if (e && e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') tost('Google ile giriş yapılamadı. Biraz sonra yeniden dene.');
    return false;
  }
  await kimlikYenile();
  return !!benimId;
}
async function hesapCikis() {
  if (altyapi !== 'firebase') return;
  try { await fb.A.signOut(fb.auth); await fb.A.signInAnonymously(fb.auth); } catch { /* yalnız izler */ }
  await kimlikYenile();
}

async function baglan() {
  const cfg = window.FIREBASE_CONFIG;
  if (cfg && cfg.apiKey && cfg.projectId) {
    altyapi = 'firebase'; HESAP = 'Google hesabınla';
    try { await firebaseKur(cfg); } catch { altyapi = 'demo'; duyuru('Canlı mahalleye bağlanılamadı; demo modunda açıldı.'); }
  } else altyapi = 'demo';
  if (altyapi === 'demo') { HESAP = 'bu tarayıcıda'; demoKur(); }
  await kimlikYenile();
  let kayitli = null;
  try { kayitli = localStorage.getItem('kk-mod'); } catch { /* özel pencere */ }
  modUygula(kayitli === 'oyuncu' && yetkili ? 'oyuncu' : 'izleyici');
  if (yetkili && ben && altyapi === 'firebase') S.cuzdanHazirla(ben.name).catch(() => {});
  if (!kayitli) girisAc();
  const zaman = setTimeout(() => duyuru('Yayına bağlanılamadı; gördüğün durum eski olabilir.'), 10000);
  S.dinle((onbellek) => { if (!onbellek) clearTimeout(zaman); ciz(true); }, () => { clearTimeout(zaman); duyuru('Yayın akışı kesildi. Sayfayı daha sonra yeniden aç.'); });
  if (oda) {
    oda.presence({ rol: mod }).catch(() => {});
    const say = () => {
      const ps = oda.peers();
      const oy = ps.filter((x) => x.presence && x.presence.rol === 'oyuncu').length;
      $('#izleyen').textContent = ps.length > 1 ? `Canlı · ${oy} oyuncu · ${ps.length - oy} izleyici` : 'Canlı';
    };
    oda.onPeers(say); say();
  }
}

// Giriş ve anonim izleme
function modUygula(m) {
  mod = m === 'oyuncu' && yetkili ? 'oyuncu' : 'izleyici';
  yazabilir = mod === 'oyuncu';
  document.body.classList.toggle('izleyici', !yazabilir);
  $('#cuzdan').hidden = !yazabilir;
  $('#quiz-ac').hidden = !yazabilir;
  $('#giris-ac').hidden = yazabilir;
  if (yazabilir && ben) $('#avatar').src = ben.avatarUrl;
  const demo = altyapi === 'demo' ? 'Demo modu: sahte komşularla oynuyorsun, tokenların yalnız bu tarayıcıda saklanır. ' : '';
  duyuru(!yazabilir ? demo + (eskiOyuncu() && yetkili ? 'Anonim izliyorsun. Hesabın ve tokenların duruyor; kaldığın yerden devam etmek için sağ üstteki “Giriş yap” düğmesine bas.' : `Anonim izliyorsun: yayını canlı görürsün, kumandaya dokunamazsın. Oynamak için sağ üstteki “Giriş yap” düğmesine bas; şifre yok, ${HESAP} girersin.`) : demo);
  if (oda) oda.presence({ rol: mod }).catch(() => {});
  ciz(true);
}
function modKaydet(m) { try { localStorage.setItem('kk-mod', m); } catch { /* özel pencere */ } }
function girisAc() {
  const d = $('#giris');
  const geri = eskiOyuncu();
  d.innerHTML = `<div class="giris-ic"><h2 id="giris-baslik">${geri ? `Tekrar hoş geldin${ben && ben.name && ben.name !== 'Sen' ? ', ' + ESC(ben.name) : ''}` : 'Kumandaya geçiyor musun?'}</h2>
    <p>${geri ? `Cüzdanında ${bakiye()} token seni bekliyor. Kaldığın yerden devam etmek için aşağıdaki düğmeye bas.` : 'Giriş yapan token atar, yayını değiştirir. Anonim izleyen her şeyi canlı görür ama kumandaya dokunamaz.'}</p>
    <p class="kucuk">${altyapi === 'demo' ? 'Demo modu: giriş bu tarayıcıda tutulur, komşular sahtedir.' : `Şifre yok: giriş ${HESAP} yapılır. Mahallede Google hesabındaki adınla görünürsün (adın ve soyadının baş harfi). Aynı hesapla hangi cihazdan girersen gir, tokenların seninle gelir. “Çıkış” hiçbir şeyini silmez.`}</p>
    ${ben ? `<div class="kimlik"><img alt="" src="${ESC(ben.avatarUrl || '')}"><div><b id="g-ad"></b><div class="kucuk">${altyapi === 'demo' ? 'Demo oyuncusu' : `${HESAP} giriş yapacaksın.`}</div></div></div>` : ''}
    <div class="giris-eylem"><button class="g-oyna" id="g-oyna">${geri ? 'Kaldığım yerden devam et' : altyapi === 'firebase' && !ben ? 'Google ile giriş yap ve oyna' : 'Giriş yap ve oyna'}</button><button class="g-izle" id="g-izle">Anonim izle</button></div></div>`;
  const ad = d.querySelector('#g-ad'); if (ad) ad.textContent = (ben && ben.name) || 'Hesabın';
  d.querySelector('#g-izle').onclick = () => { modKaydet('izleyici'); modUygula('izleyici'); d.close(); };
  d.querySelector('#g-oyna').onclick = async () => {
    const btn = d.querySelector('#g-oyna'); btn.disabled = true;
    if (!(await hesapGiris())) { btn.disabled = false; return; }
    try { await S.cuzdanHazirla(ben.name); }
    catch { tost('Cüzdanın açılamadı, biraz sonra yeniden dene.'); btn.disabled = false; return; }
    modKaydet('oyuncu'); modUygula('oyuncu');
    d.close(); tost(`Hoş geldin${ben && ben.name && ben.name !== 'Sen' ? ', ' + ben.name : ''}. Cüzdanında ${bakiye()} token var.`);
  };
  if (!d.open) d.showModal();
}
$('#giris-ac').onclick = girisAc;
document.querySelector('.tac-ikon').innerHTML = tacSvg();
document.querySelector('.tac-buyuk').innerHTML = tacSvg();
$('#cikis').onclick = async () => { modKaydet('izleyici'); await hesapCikis(); modUygula('izleyici'); tost('Çıkış yaptın. Hesabın ve tokenların duruyor; geri dönmek için sağ üstteki “Giriş yap”a bas.', 7000); };

// Yönetim: hızlı soruları sunucuda hazırlar (cevaplar yalnız sunucuda durur)
$('#yonetim-ac').onclick = async () => {
  const d = $('#quiz');
  d.innerHTML = `<div class="giris-ic"><h2 id="quiz-baslik">Yönetim</h2><p id="y-durum">Hazır turlar kontrol ediliyor…</p>
    <p class="kucuk">Yönetici hesabında test cüzdanı açıktır: bakiye hep ${TEST_BAKIYE} token kalır.</p><p class="kucuk">Hızlı soruların cevapları yalnız sunucuda saklanır; oyuncular sayfanın kodundan göremez. Her tur için yeni sorular rastgele üretilir.</p>
    <div class="giris-eylem"><button class="g-oyna" id="y-30">30 günlük soruları hazırla</button><button class="g-izle" id="y-kapat">Kapat</button></div></div>`;
  d.querySelector('#y-kapat').onclick = () => d.close();
  const durum = d.querySelector('#y-durum');
  const goster = async () => { try { const son = await S.sonHazirTur(); durum.textContent = son != null && son >= pencereNo(suan()) ? `Sorular ${new Date(son * ALTI_SAAT - TR_FARK).toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul' })} ${saatYaz(son * ALTI_SAAT - TR_FARK)} turuna kadar hazır.` : 'Şu an hazır soru yok; oyuncular hızlı soruları açamaz.'; } catch { durum.textContent = 'Durum okunamadı.'; } };
  d.querySelector('#y-30').onclick = async (e) => { e.target.disabled = true; durum.textContent = 'Hazırlanıyor…'; try { const n = await S.sorulariHazirla(30); tost(`${n} tur hazırlandı.`); } catch { tost('Hazırlanamadı. Yönetici hesabıyla girdiğinden emin ol.'); } await goster(); e.target.disabled = false; };
  d.showModal(); goster();
};

// =====================================================================
// 4. Jeton atma
// =====================================================================
function bakiye() {
  const c = cuzdanlar[benimId];
  if (!c) return BASLANGIC;
  let b = c.bakiye;
  if (b < TAVAN && Number.isFinite(c.dolum)) b = Math.min(TAVAN, b + Math.max(0, Math.floor((suan() - 90000) / SAAT) - Math.floor(c.dolum / SAAT)));
  return b;
}
const sonrakiDolum = () => Math.ceil((suan() + 1) / SAAT) * SAAT;
const sonrakiTur = () => (pencereNo(suan()) + 1) * ALTI_SAAT - TR_FARK;
let sonDeneme = null;
const quizYenilenme = () => (sonDeneme ? sonDeneme + ALTI_SAAT : suan());
const quizHakki = () => !sonDeneme || suan() >= sonDeneme + ALTI_SAAT;
let yaziyor = false;
function fiyatlar(z) {
  const su = yayin.bolgeler[z].su;
  const taban = BOLGE[z].taban;
  return { sira: su ? taban : null, hemen: su ? Math.max(taban, su.m + 1) : taban };
}
async function jetonAt(z, k, m, ek = {}) {
  if (!yazabilir || yaziyor) return;
  if (m > bakiye()) { yetmiyor(m); return; }
  yaziyor = true;
  try {
    const is = S.harca({ z, k, m, ...ek });
    $('#kumanda').close(); ses.jeton(); tost(`${m} token atıldı.`);
    yaziyor = false;
    await is;
  } catch (e) {
    tost(e && e.code === 'yetersiz' ? 'Cüzdanın yetmiyor.' : e && e.code === 'permission-denied' ? 'Sunucu bu hamleyi kabul etmedi. Sayfayı yenileyip tekrar dene.' : 'Jeton atılamadı, birazdan yeniden dene.');
  } finally { yaziyor = false; }
}

// =====================================================================
// 5. Kumanda penceresi
// =====================================================================
function onizleme(z, k) {
  const tur = BOLGE[z].tur;
  if (tur === 'resim') return resimSvg(k);
  const o = ogeler(z)[k];
  if (tur === 'soz' || tur === 'bant') return `<span style="background:var(--sari);color:#2a1d00;width:100%;height:100%;display:grid;place-items:center">“</span>`;
  if (tur === 'maskot') return maskotSvg(k, 0);
  if (tur === 'cikartma') return resimSvg(k);
  const YENI_ON = { grup: ['#3a9e55', '“…”'], balkon: ['#f39ac4', '☕'], seyyar: [o && o.renk, '!'], tabela: ['#1d1a36', '<b style="color:' + (o && o.renk) + ';text-shadow:0 0 6px ' + (o && o.renk) + '">A</b>'], fikra: ['#f2c230', 'HA'], kayip: ['#fff', '<b style="color:#df3e36">?</b>'], dolmus: ['#f2c230', 'D'], not: ['#fff07a', '✎'] };
  if (tur === 'rapor') return `<svg viewBox="0 0 100 100" style="width:100%;height:100%;background:#cfe7f3">${raporIkon(o.ikon, 0)}</svg>`;
  if (YENI_ON[tur]) return `<span style="background:${YENI_ON[tur][0]};width:100%;height:100%;display:grid;place-items:center;font-weight:800;color:#1d1a36">${YENI_ON[tur][1]}</span>`;
  if (tur === 'ucurtma') return `<svg viewBox="-40 -50 80 100" style="width:100%;height:100%;background:#cfe7f3">${ucurtmaSvg(k)}</svg>`;
  if (tur === 'dilek') return `<span style="background:#3550d6;width:100%;height:100%;display:grid;place-items:center;color:#f2c230">★</span>`;
  if (tur === 'hava') return `<span style="background:#22a9bd;width:100%;height:100%;display:grid;place-items:center">${{ yaprak: '🍂', kabarcik: '○', yildiz: '★', kelebek: '❀', balon: '●' }[k].replace('🍂', '❧')}</span>`;
  if (tur === 'spot') return `<span style="background:radial-gradient(circle,#fff6c8 0 30%,#1d1a36 32%);width:100%;height:100%;display:block"></span>`;
  if (tur === 'filtre') return `<span style="background:linear-gradient(90deg,#cf3f93,#f2c230,#22a9bd);width:100%;height:100%;display:block;filter:${{ siyahbeyaz: 'grayscale(1)', sepya: 'sepia(1)', gokkusagi: 'none', eski: 'sepia(.6) contrast(1.4) saturate(.6)' }[k]}"></span>`;
  if (tur === 'dans') return `<span style="background:var(--pembe);width:100%;height:100%;display:grid;place-items:center">♫</span>`;
  if (tur === 'ikram') return `<svg viewBox="-30 -30 60 60" style="width:100%;height:100%;background:#fff6dc">${ikramSvg(k)}</svg>`;
  if (tur === 'pencere') return `<svg viewBox="0 0 120 100" style="width:100%;height:100%;background:#cfe7f3">${pencereSvg(k, 0)}</svg>`;
  if (tur === 'gok') return `<svg viewBox="0 0 120 100" style="width:100%;height:100%">${gokSvg(k, 120, 100, 0)}</svg>`;
  if (tur === 'anons') return `<span style="background:var(--sari);color:#2a1d00;width:100%;height:100%;display:grid;place-items:center">!</span>`;
  if (tur === 'tac') return `<span style="background:var(--kasa);width:100%;height:100%;display:grid;place-items:center;padding:10px">${tacSvg()}</span>`;
  if (tur === 'anket') return `<span style="background:var(--camgobegi);width:100%;height:100%;display:grid;place-items:center">?</span>`;
  if (tur === 'ithaf') return `<span style="background:var(--pembe);width:100%;height:100%;display:grid;place-items:center">♥</span>`;
  if (tur === 'efekt') return `<span style="background:var(--kasa);width:100%;height:100%;display:grid;place-items:center;font-size:15px">${{ alkis: 'ALKIŞ', kahkaha: 'HAHA', konfeti: '✦✦', davul: 'DÜM', kar: '❄', gong: 'GONG', kalp: '♥' }[k]}</span>`;
  return `<span style="background:${o.renk};width:100%;height:100%;display:grid;place-items:center">${tur === 'tv' ? '▶' : tur === 'tema' ? '☼' : '♪'}</span>`;
}
function ogeAd(z, k) { const o = ogeler(z)[k]; return o ? (o.ad || o.metin) : '?'; }
function kumandaAc(z) {
  const d = $('#kumanda');
  const b = BOLGE[z];
  const f = fiyatlar(z);
  const para = bakiye();
  const su = yayin.bolgeler[z].su;
  const sira = yayin.bolgeler[z].sira.length;
  const durum = su ? `Şu an: ${ogeAd(z, su.k)} (${isim(su.uid)}, ${su.m} token). Sırada ${sira} hamle var.` : 'Şu an boş: ilk basan yayına girer.';
  d.innerHTML = `<div class="kmd-bas"><div><h2 id="kmd-baslik">${ESC(b.ad)}</h2><p>${ESC(durum)}</p><p>${ESC(b.aciklama)} Cüzdanında ${para} token var.</p></div><button class="kapat" aria-label="Kapat">×</button></div>
    <ul class="secenekler">${Object.entries(ogeler(z)).map(([k, o]) => `<li class="secenek"><div class="on" aria-hidden="true">${onizleme(z, k)}</div>
      <div><h3>${ESC(o.ad || o.metin)}</h3><p>${ESC(o.not || o.kaynak || '')}</p></div>
      <div class="eylem">
        <button class="b-hemen" data-k="${k}" data-m="${f.hemen}" ${f.hemen > para ? 'data-yetmez="1"' : ''}><span class="jtn">${f.hemen}</span>${su ? 'Ez, hemen yayına al' : 'Yayına al'}</button>
        ${f.sira ? `<button class="b-sira" data-k="${k}" data-m="${f.sira}" ${f.sira > para ? 'data-yetmez="1"' : ''}><span class="jtn">${f.sira}</span>Sıraya gir</button>` : ''}
      </div></li>`).join('')}</ul>
    <p class="kmd-not">Atılan token geri dönmez. Senden fazla basan seni ezer; ezilen yayın düşer.</p>`;
  d.querySelector('.kapat').onclick = () => d.close();
  d.querySelectorAll('.eylem button').forEach((btn) => btn.onclick = () => jetonAt(z, btn.dataset.k, +btn.dataset.m));
  d.showModal();
}
function yetmiyor(gereken) {
  const d = $('#kumanda');
  const bal = bakiye();
  const hak = quizHakki();
  d.innerHTML = `<div class="patron"><h2 id="kmd-baslik">${bal > 0 ? 'Cüzdan yetmiyor' : 'Cüzdan boş'}</h2>
    <p>Bu hamle için ${gereken} token lazım, cüzdanında ${bal} var.</p>
    <p>${bal < TAVAN ? `Her saat başı herkese +1 token gelir, ${TAVAN}’a kadar dolar. Sıradaki dolum ${saatYaz(sonrakiDolum())}’de.` : `Enerjin dolu (${TAVAN}). Daha fazlası için hızlı soruları bil.`}</p>
    <p>${hak ? `Hızlı sorulardaki ${SORU_SAYISI} soruyu da bilirsen +${ODUL} token kazanırsın.` : `Hızlı soru hakkını kullandın. Yeni hakkın ${saatYaz(quizYenilenme())}’de.`}</p>
    <div class="giris-eylem">${hak ? '<button class="g-oyna" id="quiz-git">Hızlı sorulara geç</button>' : ''}<button class="g-izle" id="vazgec">Kapat</button></div></div>`;
  d.querySelector('#vazgec').onclick = () => d.close();
  const q = d.querySelector('#quiz-git'); if (q) q.onclick = () => { d.close(); quizAc(); };
  if (!d.open) d.showModal();
}

// Hızlı sorular: 6 saatte bir tur, 5 soru, soru başına 10 saniye, hepsi doğruysa +5
function soruSeti(r) {
  const cikti = [], gorulen = new Set();
  while (cikti.length < SORU_SAYISI) {
    const q = soruUret(r);
    if (gorulen.has(q.soru) || q.yanlis.length < 3 || new Set([q.dogru, ...q.yanlis]).size < 4) continue;
    gorulen.add(q.soru);
    cikti.push({ soru: q.soru, dogru: q.dogru, sec: [q.dogru, ...q.yanlis.slice(0, 3)].map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) });
  }
  return cikti;
}
let quizZaman = null;
function quizMesaj(baslik, metin, dugme = 'Kapat') {
  const d = $('#quiz');
  d.innerHTML = `<div class="giris-ic"><h2 id="quiz-baslik"></h2><p id="q-metin"></p><div class="giris-eylem"><button class="g-izle" id="q-kapat"></button></div></div>`;
  d.querySelector('#quiz-baslik').textContent = baslik; d.querySelector('#q-metin').textContent = metin; d.querySelector('#q-kapat').textContent = dugme;
  d.querySelector('#q-kapat').onclick = () => d.close();
  if (!d.open) d.showModal();
}
function quizAc() {
  if (!yazabilir) return;
  const d = $('#quiz');
  const p = pencereNo(suan());
  clearInterval(quizZaman);
  if (!quizHakki()) { quizMesaj('Bu tur bitti', `Hızlı soru hakkını kullandın. Yeni hakkın ${saatYaz(quizYenilenme())}’de gelir (her 6 saatte bir).`); return; }
  d.innerHTML = `<div class="giris-ic"><h2 id="quiz-baslik">Hızlı sorular</h2>
    <p>${SORU_SAYISI} hızlı soru, her biri için yalnız ${SORU_SURE} saniye. Hepsini doğru bilirsen cüzdanına <b>+${ODUL} token</b> eklenir.</p>
    <p class="kucuk">Hızlı soru hakkın 6 saatte bir yenilenir. Cevapları sunucu kontrol eder; sonucu en sonda öğrenirsin. Başladıktan sonra pencereyi kapatırsan bu turu kaybedersin.</p>
    <div class="giris-eylem"><button class="g-oyna" id="q-basla">Başla</button><button class="g-izle" id="q-kapat">Sonra</button></div></div>`;
  d.querySelector('#q-kapat').onclick = () => d.close();
  d.querySelector('#q-basla').onclick = async () => {
    const btn = d.querySelector('#q-basla'); btn.disabled = true;
    let r;
    try { r = await S.quizBaslat(p); } catch { r = { durum: 'hata' }; }
    if (r.durum === 'yok') { quizMesaj('Sorular hazır değil', 'Bu turun soruları henüz hazırlanmadı. Biraz sonra yeniden dene.'); return; }
    if (r.durum === 'kullanildi') { quizMesaj('Bu tur bitti', `Hızlı soru hakkını kullandın. Yeni hakkın ${saatYaz(quizYenilenme())}’de gelir (her 6 saatte bir).`); return; }
    if (r.durum !== 'tamam') { quizMesaj('Bağlantı sorunu', 'Sorular alınamadı. Biraz sonra yeniden dene.'); return; }
    ciz(true);
    soruGoster(r.sorular, 0, p, []);
  };
  if (!d.open) d.showModal();
}
function soruGoster(sorular, i, p, cevaplar) {
  const d = $('#quiz');
  if (!d.open) return;
  const q = sorular[i];
  d.innerHTML = `<div class="giris-ic"><div class="q-ust"><span class="kucuk">Soru ${i + 1} / ${sorular.length}</span><span class="q-sn sayi" id="q-sn">${SORU_SURE}</span></div>
    <div class="q-sure"><i id="q-cubuk"></i></div>
    <h2 id="quiz-baslik" class="q-soru"></h2>
    <div class="q-secenek">${q.sec.map((x, j) => `<button data-j="${j}"></button>`).join('')}</div></div>`;
  d.querySelector('.q-soru').textContent = q.soru;
  d.querySelectorAll('.q-secenek button').forEach((b, j) => { b.textContent = q.sec[j]; });
  const bas = performance.now();
  let bitti = false;
  const sec = (secim, dugme) => {
    if (bitti) return; bitti = true; clearInterval(quizZaman);
    d.querySelectorAll('.q-secenek button').forEach((b) => { b.disabled = true; });
    if (secim == null) { quizMesaj('Süre doldu', `5 saniyede cevap vermen gerekiyordu. Bu hak kaçtı; yeni hakkın ${saatYaz(quizYenilenme())}’de.`); return; }
    if (dugme) dugme.classList.add('q-secili');
    const yeni = [...cevaplar, secim];
    if (i + 1 < sorular.length) { setTimeout(() => soruGoster(sorular, i + 1, p, yeni), 350); return; }
    setTimeout(async () => {
      quizMesaj('Cevapların kontrol ediliyor…', 'Bir saniye.');
      let ok = false;
      try { ok = await S.quizBitir(p, yeni); } catch { quizMesaj('Bağlantı sorunu', 'Cevapların gönderilemedi.'); return; }
      if (ok) { quizMesaj(`Hepsi doğru! +${ODUL} token`, `Cüzdanında artık ${bakiye() + (altyapi === 'firebase' ? ODUL : 0)} token var. Git bir şeyler ez.`, 'Harika'); ses.jeton(); ses.efekt('kalp'); }
      else quizMesaj('Olmadı', `En az bir cevabın yanlıştı. Yeni hakkın ${saatYaz(quizYenilenme())}’de gelir.`);
    }, 350);
  };
  d.querySelectorAll('.q-secenek button').forEach((b) => { b.onclick = () => sec(b.textContent, b); });
  quizZaman = setInterval(() => {
    const kalanSn = SORU_SURE - (performance.now() - bas) / 1000;
    const c = d.querySelector('#q-cubuk'), n = d.querySelector('#q-sn');
    if (c) c.style.width = `${Math.max(0, kalanSn / SORU_SURE) * 100}%`;
    if (n) n.textContent = Math.max(0, Math.ceil(kalanSn));
    if (kalanSn <= 0) sec(null);
  }, 100);
}
$('#quiz-ac').onclick = quizAc;
$('#quiz').addEventListener('close', () => clearInterval(quizZaman));
function pikselAc(x, y) {
  const d = $('#kumanda');
  const su = yayin.duvar[y * DUVAR_G + x];
  const bal = bakiye();
  if (bal < 1) { yetmiyor(1); return; }
  d.innerHTML = `<div class="kmd-bas"><div><h2 id="kmd-baslik">Kare ${x + 1} × ${y + 1}</h2><p>${su ? `Şu an ${ESC(RENK_PALET.find((r) => r.id === su.k).ad)}, ${ESC(isim(su.uid))} boyadı.` : 'Boş kare.'} Her boya 1 token; cüzdanında ${bal} var.</p></div><button class="kapat" aria-label="Kapat">×</button></div>
    <div class="palet">${RENK_PALET.map((r) => `<button data-k="${r.id}" style="--r:${r.hex}"><i></i>${ESC(r.ad)}</button>`).join('')}</div>`;
  d.querySelector('.kapat').onclick = () => d.close();
  d.querySelectorAll('.palet button').forEach((b) => b.onclick = () => jetonAt('piksel', b.dataset.k, 1, { x, y }));
  d.showModal();
}
function secimAc(z, ek = {}) {
  const d = $('#kumanda'), b = BOLGE[z], bal = bakiye();
  d.innerHTML = `<div class="kmd-bas"><div><h2 id="kmd-baslik">${ESC(b.ad)}</h2><p>${ESC(b.aciklama)} Cüzdanında ${bal} token var.</p></div><button class="kapat" aria-label="Kapat">×</button></div>
    <ul class="secenekler">${Object.entries(ogeler(z)).map(([k, o]) => `<li class="secenek"><div class="on" aria-hidden="true">${onizleme(z, k)}</div><div><h3>${ESC(o.ad || o.metin)}</h3><p>${ESC(o.not || '')}</p></div>
      <div class="eylem"><button class="b-hemen" data-k="${k}" data-m="${b.taban}" ${b.taban > bal ? 'data-yetmez="1"' : ''}><span class="jtn">${b.taban}</span>${ESC(b.eylem || 'Seç')}</button></div></li>`).join('')}</ul>`;
  d.querySelector('.kapat').onclick = () => d.close();
  d.querySelectorAll('.eylem button').forEach((btn) => btn.onclick = () => jetonAt(z, btn.dataset.k, +btn.dataset.m, ek));
  d.showModal();
}
function ithafAc() {
  const d = $('#kumanda');
  const f = fiyatlar('ithaf'), bal = bakiye();
  const kisiler = Object.keys(cuzdanlar).filter((u) => u !== benimId);
  const su = yayin.bolgeler.ithaf.su;
  d.innerHTML = `<div class="kmd-bas"><div><h2 id="kmd-baslik">Şarkı ithafı</h2><p>${su ? `Şu an ${ESC(isim(su.uid))}, ${ESC(isim(su.hedef))} için okunuyor (${su.m} token).` : 'Şu an ithaf yok.'} Cüzdanında ${bal} token var.</p></div><button class="kapat" aria-label="Kapat">×</button></div>
    ${kisiler.length ? `<fieldset class="kisiler"><legend class="kucuk">Kime gönderiyorsun?</legend>${kisiler.map((u, i) => `<label><input type="radio" name="hedef" value="${ESC(u)}" ${i ? '' : 'checked'}><span></span></label>`).join('')}</fieldset>
    <ul class="secenekler">${ITHAF.map((it) => `<li class="secenek"><div class="on" aria-hidden="true">${onizleme('ithaf', it.id)}</div><div><h3>${ESC(it.metin)}</h3></div><div class="eylem">
      <button class="b-hemen" data-k="${it.id}" data-m="${f.hemen}" ${f.hemen > bal ? 'data-yetmez="1"' : ''}><span class="jtn">${f.hemen}</span>${su ? 'Ez, hemen okut' : 'Okut'}</button>
      ${f.sira ? `<button class="b-sira" data-k="${it.id}" data-m="${f.sira}" ${f.sira > bal ? 'data-yetmez="1"' : ''}><span class="jtn">${f.sira}</span>Sıraya gir</button>` : ''}</div></li>`).join('')}</ul>`
      : '<p class="kmd-not" style="padding-top:16px">Mahallede senden başka oyuncu yok. Biri giriş yapınca ona şarkı gönderebilirsin.</p>'}`;
  d.querySelectorAll('.kisiler label span').forEach((sp, i) => { sp.textContent = isimYalin(kisiler[i]); });
  d.querySelector('.kapat').onclick = () => d.close();
  d.querySelectorAll('.eylem button').forEach((btn) => btn.onclick = () => {
    const hedef = (d.querySelector('input[name=hedef]:checked') || {}).value;
    if (hedef) jetonAt('ithaf', btn.dataset.k, +btn.dataset.m, { hedef });
  });
  d.showModal();
}
async function oyVer(i) {
  const su = yayin.bolgeler.anket.su;
  if (!su || !yazabilir) return;
  try { await S.oyVer(su.h, i); tost('Oyun sayıldı.'); } catch { tost('Oy verilemedi, biraz sonra yeniden dene.'); }
}
document.addEventListener('click', (e) => {
  const pk = e.target.closest('.duvar button');
  if (pk && yazabilir) { pikselAc(+pk.dataset.x, +pk.dataset.y); return; }
  const ov = e.target.closest('.anket-sec button');
  if (ov) { oyVer(+ov.dataset.i); return; }
  const yv = e.target.closest('.yuva');
  if (yv) { if (!yazabilir) { tost('Çıkartma yapıştırmak ve not asmak için giriş yap.'); return; } if (bakiye() < 1) yetmiyor(1); else secimAc(yv.dataset.bolge, { x: +yv.dataset.x, y: 0 }); return; }
  const b = e.target.closest('.kap'); if (!b || !yazabilir) return;
  if (!b.dataset.m && BOLGE[b.dataset.bolge] && BOLGE[b.dataset.bolge].ozel) { if (bakiye() < BOLGE[b.dataset.bolge].taban) yetmiyor(BOLGE[b.dataset.bolge].taban); else secimAc(b.dataset.bolge); return; }
  if (b.dataset.m) { const m = +b.dataset.m; if (m > bakiye()) yetmiyor(m); else jetonAt(b.dataset.bolge, b.dataset.k, m); return; }
  if (b.dataset.bolge === 'ithaf') { if (bakiye() < BOLGE.ithaf.taban) yetmiyor(BOLGE.ithaf.taban); else ithafAc(); return; }
  if (bakiye() < BOLGE[b.dataset.bolge].taban) { yetmiyor(BOLGE[b.dataset.bolge].taban); return; }
  kumandaAc(b.dataset.bolge);
});
$('#kumanda').addEventListener('click', (e) => { const b = e.target.closest('[data-yetmez]'); if (b) { e.stopImmediatePropagation(); yetmiyor(+b.dataset.m); } }, true);

// =====================================================================
// 6. Ekrana çizim
// =====================================================================
const kalan = (su, simdi) => { const s = Math.max(0, Math.ceil((su.bitis - simdi) / 1000)); return s >= 60 ? `${Math.floor(s / 60)} dk ${s % 60} sn` : `${s} sn`; };
function kimYaz(id, z, su, simdi) {
  const el = $(id);
  if (!su) { el.textContent = 'Boş. İlk basan yayına girer.'; return; }
  const sira = yayin.bolgeler[z].sira.length;
  el.innerHTML = `Kumanda: <b>${ESC(isim(su.uid))}</b> · ${su.m} token · ${kalan(su, simdi)} kaldı${sira ? ` · sırada ${sira}` : ''}`;
}
let sonCizim = '';
function ciz(zorla) {
  const simdi = suan();
  yayin = yayinHesapla(simdi);
  const B = yayin.bolgeler;
  // ekran
  const tv = B.ekran.su;
  $('#kim-ekran').innerHTML = tv ? `<b>${ESC(PROGRAM.find((p) => p.id === tv.k).ad)}</b> · ${ESC(isim(tv.uid))} açtı · ${tv.m} token · ${kalan(tv, simdi)} kaldı` : (B.radyo.su ? 'Ekranda radyo yayını var. Program için 20 token.' : 'Yayın yok. Kumandayı ilk kapan ekranı yönetir.');
  // radyo
  const r = B.radyo.su;
  const ist = r && ISTASYON.find((s) => s.id === r.k);
  $('#calan').textContent = ist ? ist.ad : 'Sessiz';
  $('#frekans').textContent = ist ? `FM ${ist.fm.toFixed(1)}` : 'FM —';
  $('#ibre').style.left = ist ? `calc(8px + (100% - 19px) * ${(ist.fm - 87.5) / 20.5})` : '8px';
  $('#ibre').style.opacity = ist ? 1 : 0;
  kimYaz('#kim-radyo', 'radyo', r, simdi);
  if (r && tv) $('#kim-radyo').innerHTML += ' · <b>ekran yüzünden susturuldu</b>';
  // afiş & çıkartmalar
  for (const [z, el] of [['afis', '#afis'], ['c1', '#c1'], ['c2', '#c2']]) {
    const su = B[z].su;
    const k = su ? su.k : '';
    if ($(el).dataset.k !== k) { $(el).dataset.k = k; $(el).innerHTML = su ? resimSvg(k) : `<svg viewBox="0 0 200 200" aria-label="Boş yer"><text x="100" y="108" text-anchor="middle" font-family="Bungee, sans-serif" font-size="${z === 'afis' ? 22 : 30}" fill="#a9a4c4">${z === 'afis' ? 'AFİŞ YERİ' : 'BOŞ'}</text></svg>`; }
    $(el).classList.toggle('bos-yer', !su);
    kimYaz(`#kim-${z}`, z, su, simdi);
  }
  // söz
  const s = B.soz.su;
  $('#soz').textContent = s ? KATALOG.soz[s.k].metin : 'Pano boş. Bir söz asmak 5 token.';
  $('#soz-kaynak').textContent = s ? KATALOG.soz[s.k].kaynak : '';
  kimYaz('#kim-soz', 'soz', s, simdi);
  const kn = B.kenar.su;
  $('#kenar').textContent = kn ? KATALOG.soz[kn.k].metin : 'Kenar boş.';
  kimYaz('#kim-kenar', 'kenar', kn, simdi);
  // sahne arkası
  const ef = B.efekt.su, bn = B.bant.su, tm = B.tema.su, mk = B.maskot.su;
  $('#su-efekt').textContent = ef ? EFEKT.find((x) => x.id === ef.k).ad + '!' : 'Sessiz.';
  kimYaz('#kim-efekt', 'efekt', ef, simdi);
  $('#su-bant').textContent = bn ? BANT.find((x) => x.id === bn.k).metin : 'Boş.';
  kimYaz('#kim-bant', 'bant', bn, simdi);
  const bantMetin = bn ? BANT.find((x) => x.id === bn.k).metin : 'Kayan bant boş. 3 token atan buraya mahallenin manşetini koyar.';
  if ($('#bant-ic').dataset.m !== bantMetin) { $('#bant-ic').dataset.m = bantMetin; $('#bant-ic').textContent = (bantMetin + '      ★      ').repeat(2); }
  $('#su-tema').textContent = tm ? TEMA.find((x) => x.id === tm.k).ad : 'Stüdyo ışığı.';
  kimYaz('#kim-tema', 'tema', tm, simdi);
  const temaId = tm ? tm.k : '';
  if ((document.body.dataset.tema || '') !== temaId) { if (temaId) document.body.dataset.tema = temaId; else delete document.body.dataset.tema; }
  $('#su-maskot').textContent = mk ? MASKOT.find((x) => x.id === mk.k).ad : 'Kimse yürümüyor.';
  kimYaz('#kim-maskot', 'maskot', mk, simdi);
  apartmanPanel(simdi);
  kahvePanel(simdi);
  ligPanel(simdi);
  bahcePanel(simdi);
  sokakPanel(simdi);
  kosePanel(simdi);
  rayPanel(simdi);
  for (const [z, bos, ad] of [['hava', 'Hava sakin.', (k) => KATALOG.hava[k].ad], ['spot', 'Işıklar açık.', (k) => KATALOG.spot[k].ad], ['filtre', 'Renkler yerinde.', (k) => KATALOG.filtre[k].ad], ['dans', 'Herkes oturuyor.', (k) => KATALOG.dans[k].ad]]) {
    const su = B[z].su; $(`#su-${z}`).textContent = su ? ad(su.k) : bos; kimYaz(`#kim-${z}`, z, su, simdi);
  }
  // şarkı ithafı
  const it = B.ithaf.su;
  const itEl = $('#ithaf');
  itEl.hidden = !it;
  if (it) itEl.innerHTML = `<b>${ESC(isim(it.uid))}</b> → <b>${ESC(isim(it.hedef))}</b>: “${ESC(KATALOG.ithaf[it.k].metin)}” <span class="kucuk">${kalan(it, simdi)}</span>`;
  // taç
  const tc = B.tac.su;
  $('#tac-serit').hidden = !tc;
  if (tc) $('#tac-yazi').innerHTML = `${ESC(KATALOG.tac[tc.k].ad)}: <b>${ESC(isimYalin(tc.uid))}</b> <span>${tc.m} token · ${kalan(tc, simdi)} kaldı</span>`;
  $('#tac-su').textContent = tc ? `${KATALOG.tac[tc.k].ad}: ${isimYalin(tc.uid)}` : 'Taht boş.';
  kimYaz('#kim-tac', 'tac', tc, simdi);
  // anket
  const an = B.anket.su;
  if (an) {
    const soru = KATALOG.anket[an.k];
    const sayi = soru.sec.map(() => 0);
    let benim = -1;
    const kisiOyu = {};
    for (const v of oylarListesi) if (v && v.a === an.h && Number.isInteger(v.s) && v.s >= 0 && v.s < sayi.length && v.t >= an.baslangic - 5000 && v.t <= an.bitis + 5000) kisiOyu[v.uid] = v;
    for (const [uid, v] of Object.entries(kisiOyu)) { sayi[v.s]++; if (uid === benimId) benim = v.s; }
    const top = sayi.reduce((x, y) => x + y, 0);
    $('#anket-soru').textContent = soru.ad;
    const html = soru.sec.map((m, i) => { const yz = top ? Math.round(sayi[i] / top * 100) : 0; return `<button data-i="${i}" ${yazabilir ? '' : 'disabled'} class="${benim === i ? 'secili' : ''}" style="--y:${yz}%"><span>${ESC(m)}</span><b class="sayi">${sayi[i]}</b></button>`; }).join('');
    if ($('#anket-sec').dataset.h !== html) { $('#anket-sec').dataset.h = html; $('#anket-sec').innerHTML = html; }
    $('#anket-alt').textContent = `${top} oy${yazabilir ? (benim >= 0 ? ' · oyunu değiştirebilirsin' : ' · oy vermek bedava') : ''}`;
  } else {
    $('#anket-soru').textContent = 'Meydan sessiz.';
    if ($('#anket-sec').dataset.h !== '') { $('#anket-sec').dataset.h = ''; $('#anket-sec').innerHTML = ''; }
    $('#anket-alt').textContent = '3 token atan mahalleye soru sorar, herkes bedavaya oy verir.';
  }
  kimYaz('#kim-anket', 'anket', an, simdi);
  // piksel duvarı
  const dv = $('#duvar');
  if (!dv.childElementCount) {
    let h = '';
    for (let y = 0; y < DUVAR_Y; y++) for (let x = 0; x < DUVAR_G; x++) h += `<button data-x="${x}" data-y="${y}" aria-label="Kare ${x + 1}, ${y + 1}"></button>`;
    dv.innerHTML = h;
  }
  const hucre = dv.children;
  let boyali = 0;
  for (let i = 0; i < DUVAR_G * DUVAR_Y; i++) {
    const px = yayin.duvar[i];
    const renk = px ? RENK_PALET.find((r) => r.id === px.k).hex : '';
    if (hucre[i].dataset.r !== renk) { hucre[i].dataset.r = renk; hucre[i].style.background = renk; }
    if (px) boyali++;
  }
  $('#duvar-alt').textContent = `${boyali} / ${DUVAR_G * DUVAR_Y} kare boyalı. Son boyayan kazanır; boya 48 saatte silinir.`;
  // giriş düğmesi: dönen oyuncuya bekleyen tokenını göster
  if (!yazabilir && yetkili) { const gy = eskiOyuncu() ? `Giriş yap · ${bakiye()} token seni bekliyor` : 'Giriş yap'; if ($('#giris-ac').textContent !== gy) $('#giris-ac').textContent = gy; }
  // cüzdan
  if (yazabilir) {
    $('#bakiye').textContent = bakiye();
    const bal = bakiye();
    $('#plan').textContent = bal < TAVAN ? `+1 token ${saatYaz(sonrakiDolum())}’de` : 'Enerji dolu';
    const hak = quizHakki();
    const qb = $('#quiz-ac');
    const ipucu = hak ? `Hızlı soruları bil, +${ODUL} token kazan` : `Hızlı sorular hakkın ${saatYaz(quizYenilenme())}’de yenilenecek`;
    if (qb.dataset.durum !== String(hak)) {
      qb.dataset.durum = String(hak);
      qb.innerHTML = hak ? `+${ODUL} token` : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 19.5h6l-3-2.5z" fill="currentColor"/></svg>';
      qb.classList.toggle('q-bekle', !hak);
    }
    qb.dataset.ipucu = ipucu; qb.setAttribute('aria-label', ipucu); qb.removeAttribute('title');
  }
  // kumanda fiyatları
  document.querySelectorAll('.kap:not([data-m])').forEach((b) => { b.querySelector('.jtn').textContent = fiyatlar(b.dataset.bolge).hemen; });
  // defter
  if (zorla) {
    const ol = $('#defter');
    const fiil = { balkon: 'açtı', seyyar: 'çağırdı', rapor: 'okuttu', tabela: 'astı', fikra: 'anlattı', kayip: 'astı', dolmus: 'kaldırdı', filtre: 'taktı', hava: 'açtı', spot: 'yaktı', dans: 'başlattı', ikram: 'ısmarladı', pencere: 'koydu', gok: 'yaptı', anons: 'okuttu', cark: 'çevirdi', kumbara: 'attı', tv: 'açtı', radyo: 'açtı', resim: 'yapıştırdı', soz: 'astı', efekt: 'patlattı', bant: 'geçti', tema: 'yaktı', maskot: 'yolladı', anket: 'sordu', ithaf: 'gönderdi', tac: 'taktı' };
    const saatBasi = Math.floor(simdi / SAAT) * SAAT;
    const html = yayin.olaylar.filter((o) => o.t >= saatBasi).map((o) => {
      const b = BOLGE[o.z];
      const et = o.sonuc === 'ezdi' ? `<span class="etiket e-ezdi">${ESC(isim(o.ezilen))} ezildi</span>` : o.sonuc === 'sira' ? '<span class="etiket e-sira">sırada</span>' : '<span class="etiket e-yayin">yayında</span>';
      const sa = saatYaz(o.t);
      const ne = b.tur === 'grup' ? `apartman grubuna yazdı: “${KATALOG.grup[o.k].metin}”` : b.tur === 'tavla' ? (() => { const [x, y] = zarSonuc(o); return `zar attı: ${x}-${y}${x === y ? ', çift geldi!' : ''}`; })() : b.tur === 'yaris' ? `${YARIS[o.k].ad} adlı salyangozu ${o.m} adım itti` : b.tur === 'cikartma' ? `çıkartma duvarına ${RESIM[o.k].ad.toLowerCase()} yapıştırdı` : b.tur === 'not' ? 'mantar panoya raptiyeyle not iliştirdi' : b.tur === 'tekir' ? `Tekir’e ${TEKIR[o.k].ad.toLowerCase()} verdi` : b.tur === 'ucurtma' ? `${KATALOG.ucurtma[o.k].ad.toLowerCase()} uçurtmasını uçurdu` : b.tur === 'dilek' ? `kuyuya jeton attı: “${KATALOG.dilek[o.k].metin}”` : b.tur === 'fal' ? `fincanı kapattı: “${o.not}”` : b.tur === 'lig' ? `${LIG_TAKIM[o.k].ad} için ${o.m} gol attı` : b.tur === 'ikram' ? `bütün mahalleye ${ogeAd(o.z, o.k).toLowerCase()} ısmarladı` : b.tur === 'cark' ? `çarkı çevirdi, “${o.not}” çıktı` : b.tur === 'kumbara' ? `ortak kumbaraya ${o.m} token attı` : `${b.ad.toLowerCase()}: ${ogeAd(o.z, o.k)} ${fiil[b.tur]}`;
      return `<li><span class="jtn">${o.m}</span><span><b>${ESC(isim(o.uid))}</b> ${ESC(ne)}${b.ozel ? '' : et}</span><time>${sa}</time></li>`;
    }).join('') || `<li class="bos">Bu saat henüz kimse jeton atmadı. Defter her saat başı temizlenir; sıradaki temizlik ${saatYaz(saatBasi + SAAT)}’de.</li>`;
    if (html !== sonCizim) { ol.innerHTML = html; sonCizim = html; }
  }
  sesGuncelle();
}
setInterval(() => ciz(false), 1000);

// =====================================================================
// 7. Televizyon: programlar canlı çizilir; herkes aynı saniyeyi görür
// =====================================================================
const cv = $('#tv'), cx = cv.getContext('2d');
const W = 1280, H = 720;
function seedRng(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const yaz = (m, x, y, b, c, a = 'center', f = 'Bungee') => { cx.font = `${b}px ${f}, sans-serif`; cx.fillStyle = c; cx.textAlign = a; cx.fillText(m, x, y); };
const daire = (x, y, r, c) => { cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = c; cx.fill(); };
function testKarti(t, alt) {
  const renk = ['#c9c9c9', '#f2c230', '#22a9bd', '#3a9e55', '#cf3f93', '#df3e36', '#3550d6'];
  renk.forEach((c, i) => { cx.fillStyle = c; cx.fillRect(i * W / 7, 0, W / 7 + 1, H * .68); });
  for (let i = 0; i < 7; i++) { cx.fillStyle = i % 2 ? '#1d1a36' : renk[6 - i]; cx.fillRect(i * W / 7, H * .68, W / 7 + 1, H * .08); }
  cx.fillStyle = '#1d1a36'; cx.fillRect(0, H * .76, W, H * .24);
  cx.fillStyle = 'rgba(29,26,54,.85)'; cx.fillRect(W / 2 - 330, H * .3, 660, 150);
  yaz('YAYIN YOK', W / 2, H * .3 + 78, 64, '#fff');
  yaz(alt, W / 2, H * .3 + 122, 24, '#f2c230', 'center', 'Rubik');
  yaz(new Date(suan()).toLocaleTimeString('tr-TR', { timeZone: 'Europe/Istanbul' }), W / 2, H * .9, 36, '#fff');
}
function radyoEkrani(ist, pos) {
  cx.fillStyle = '#0e1a2b'; cx.fillRect(0, 0, W, H);
  const vurus = 60 / ist.bpm, faz = (pos % vurus) / vurus, bar = Math.floor(pos / vurus);
  const rng = seedRng(ist.id + bar);
  for (let i = 0; i < 32; i++) {
    const h = (0.25 + 0.75 * rng()) * (1 - faz * .7) * 300;
    cx.fillStyle = ist.renk; cx.globalAlpha = .35 + .65 * (i % 4 === bar % 4 ? 1 : .5);
    cx.fillRect(140 + i * 31, 520 - h, 22, h);
  }
  cx.globalAlpha = 1;
  yaz('RADYO YAYINI', W / 2, 120, 30, '#8fa0c7');
  yaz(ist.ad, W / 2, 190, 60, '#fff');
  yaz(`FM ${ist.fm.toFixed(1)}  ·  ${Math.floor(pos / 60)}:${String(Math.floor(pos % 60)).padStart(2, '0')}`, W / 2, 610, 30, ist.renk);
}
const CIZ = {
  kedi(t) {
    cx.fillStyle = '#123a5c'; cx.fillRect(0, 0, W, H);
    cx.fillStyle = '#1b5582'; for (let i = 0; i < 8; i++) cx.fillRect(i * 170 + ((t * 20) % 170) - 170, 60, 120, 300);
    yaz('KEDİ HABERLERİ', 300, 110, 48, '#f2c230');
    // spiker
    const sallan = Math.sin(t * 2) * 4;
    cx.fillStyle = '#f2a65a'; cx.beginPath(); cx.ellipse(W / 2 + 160, 360 + sallan, 120, 130, 0, 0, 7); cx.fill();
    cx.beginPath(); cx.moveTo(W / 2 + 60, 280); cx.lineTo(W / 2 + 70, 190); cx.lineTo(W / 2 + 130, 250); cx.fill();
    cx.beginPath(); cx.moveTo(W / 2 + 260, 280); cx.lineTo(W / 2 + 250, 190); cx.lineTo(W / 2 + 190, 250); cx.fill();
    const goz = (t % 3.5) > 3.35 ? 2 : 14;
    cx.fillStyle = '#1d1a36'; cx.beginPath(); cx.ellipse(W / 2 + 115, 340 + sallan, 12, goz, 0, 0, 7); cx.ellipse(W / 2 + 205, 340 + sallan, 12, goz, 0, 0, 7); cx.fill();
    const agiz = Math.abs(Math.sin(t * 9)) * 14;
    cx.fillStyle = '#7a1e3a'; cx.beginPath(); cx.ellipse(W / 2 + 160, 392 + sallan, 18, 4 + agiz, 0, 0, 7); cx.fill();
    cx.fillStyle = '#e8e6f3'; cx.fillRect(0, 470, W, 250);
    cx.fillStyle = '#2b2645'; cx.fillRect(0, 470, W, 18);
    // manşet
    const MANSET = ['SON DAKİKA: Kutu kapalı, içeri girilemedi', 'Yağmur yağdı, kimse dışarı çıkmadı', 'Mama kabı yarı dolu mu, yarı boş mu? Uzmanlar tartışıyor', 'Mahallede kuş görüldü, alarm verildi', 'Kanepe çizildi, sorumlu bulunamadı'];
    const m = MANSET[Math.floor(t / 9) % MANSET.length];
    cx.fillStyle = '#df3e36'; cx.fillRect(0, 560, W, 90);
    yaz(m, 40, 620, 34, '#fff', 'left', 'Rubik');
    cx.fillStyle = '#1d1a36'; cx.fillRect(0, 650, W, 70);
    const ser = 'MAMA BORSASI: TON BALIĞI ▲ %3   ·   KUŞ GÖZLEM ENDEKSİ ▼ %12   ·   KUTU DOLULUK ORANI %100   ·   ';
    cx.font = '26px Rubik, sans-serif'; cx.fillStyle = '#f2c230'; cx.textAlign = 'left';
    const sw = cx.measureText(ser).width; const x = -((t * 140) % sw);
    cx.fillText(ser + ser + ser, x, 695);
  },
  simit(t) {
    cx.fillStyle = '#0b0f2e'; cx.fillRect(0, 0, W, H);
    const r = seedRng('yildiz'); for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H; daire(x, y, r() * 2 + .5, `rgba(255,255,255,${.4 + .6 * Math.abs(Math.sin(t + i))})`); }
    daire(W / 2, H / 2, 90, '#3550d6'); daire(W / 2 - 30, H / 2 - 20, 30, '#3a9e55'); daire(W / 2 + 35, H / 2 + 30, 22, '#3a9e55');
    const a = t * .8; const sx = W / 2 + Math.cos(a) * 330, sy = H / 2 + Math.sin(a) * 160;
    cx.save(); cx.translate(sx, sy); cx.rotate(t * 2);
    daire(0, 0, 60, '#c9792e'); daire(0, 0, 24, '#0b0f2e');
    const rr = seedRng('susam'); for (let i = 0; i < 24; i++) { const aa = rr() * 6.28, d = 32 + rr() * 22; cx.fillStyle = '#f6e3b5'; cx.fillRect(Math.cos(aa) * d, Math.sin(aa) * d, 6, 3); }
    cx.restore();
    yaz('UZAYDA SİMİT', W / 2, 90, 46, '#f2c230');
    yaz(['Yörünge: susamlı', 'Hız: çay soğumadan', 'Hedef: kahvaltı sofrası'][Math.floor(t / 6) % 3], W / 2, H - 60, 30, '#cdd6ff', 'center', 'Rubik');
  },
  akvaryum(t) {
    const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1f7fa3'); g.addColorStop(1, '#0b3550'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.fillStyle = '#d9c38c'; cx.beginPath(); cx.moveTo(0, H); for (let x = 0; x <= W; x += 40) cx.lineTo(x, H - 60 - 14 * Math.sin(x * .02)); cx.lineTo(W, H); cx.fill();
    for (let i = 0; i < 6; i++) { cx.strokeStyle = '#3a9e55'; cx.lineWidth = 10; cx.beginPath(); const bx = 100 + i * 210; cx.moveTo(bx, H - 50); cx.quadraticCurveTo(bx + 30 * Math.sin(t + i), H - 160, bx + 10 * Math.sin(t * 1.3 + i), H - 260); cx.stroke(); }
    const r = seedRng('balik');
    for (let i = 0; i < 7; i++) {
      const hiz = 40 + r() * 80, y = 120 + r() * 380, yon = r() > .5 ? 1 : -1, renk = ['#f2c230', '#df3e36', '#cf3f93', '#f2a65a'][i % 4];
      let x = (r() * W + t * hiz * yon) % (W + 200); if (x < -100) x += W + 200; x -= 100;
      cx.save(); cx.translate(x, y + 12 * Math.sin(t * 2 + i)); cx.scale(yon, 1);
      cx.fillStyle = renk; cx.beginPath(); cx.ellipse(0, 0, 46, 26, 0, 0, 7); cx.fill();
      cx.beginPath(); cx.moveTo(-40, 0); cx.lineTo(-74, -22); cx.lineTo(-74, 22); cx.fill();
      daire(22, -6, 6, '#fff'); daire(24, -6, 3, '#1d1a36'); cx.restore();
    }
    for (let i = 0; i < 18; i++) { const y = H - ((t * 60 + i * 47) % H); daire(200 + (i * 97) % 900 + 8 * Math.sin(t + i), y, 5 + (i % 3) * 2, 'rgba(255,255,255,.35)'); }
    yaz('AKVARYUM TV', 40, 70, 34, 'rgba(255,255,255,.8)', 'left');
  },
  hava(t) {
    cx.fillStyle = '#d7ecf6'; cx.fillRect(0, 0, W, H);
    cx.fillStyle = '#9fd18a'; cx.beginPath(); cx.moveTo(140, 300); cx.bezierCurveTo(300, 180, 700, 160, 1000, 230); cx.bezierCurveTo(1150, 260, 1160, 420, 1000, 470); cx.bezierCurveTo(700, 560, 300, 540, 160, 460); cx.closePath(); cx.fill();
    const IKON = [[320, 330, 'köfte'], [600, 290, 'güneş'], [860, 360, 'simit'], [480, 430, 'bulut']];
    for (const [x, y, tur] of IKON) {
      if (tur === 'güneş') { daire(x, y, 46 + 4 * Math.sin(t * 3), '#f2c230'); continue; }
      daire(x - 30, y, 30, '#fff'); daire(x + 10, y - 16, 38, '#fff'); daire(x + 50, y, 28, '#fff');
      if (tur !== 'bulut') for (let i = 0; i < 4; i++) { const yy = y + 40 + ((t * 120 + i * 40) % 120); if (tur === 'köfte') { cx.fillStyle = '#8a4b2a'; cx.beginPath(); cx.ellipse(x - 30 + i * 22, yy, 12, 8, 0, 0, 7); cx.fill(); } else { daire(x - 30 + i * 22, yy, 10, '#c9792e'); daire(x - 30 + i * 22, yy, 4, '#fff'); } }
    }
    cx.fillStyle = '#3550d6'; cx.fillRect(0, 0, W, 90);
    yaz('ABSÜRT HAVA DURUMU', 40, 62, 40, '#fff', 'left');
    cx.fillStyle = '#fff'; cx.fillRect(0, H - 100, W, 100);
    yaz(['Yarın parçalı köfte yağışı bekleniyor.', 'Doğuda simit fırtınası, şemsiye yetmez.', 'Öğleden sonra hafif çay buharı.'][Math.floor(t / 8) % 3], 40, H - 40, 34, '#1d1a36', 'left', 'Rubik');
  },
  kaktus(t) {
    cx.fillStyle = '#241640'; cx.fillRect(0, 0, W, H);
    const isik = ['#cf3f93', '#22a9bd', '#f2c230', '#3a9e55'];
    for (let i = 0; i < 4; i++) { cx.fillStyle = isik[(i + Math.floor(t * 2)) % 4]; cx.globalAlpha = .22; cx.beginPath(); cx.moveTo(W / 2, 0); const a = Math.sin(t * 1.5 + i * 1.6) * .6; cx.lineTo(W / 2 + Math.sin(a) * 900 - 120, H); cx.lineTo(W / 2 + Math.sin(a) * 900 + 120, H); cx.fill(); }
    cx.globalAlpha = 1;
    daire(W / 2, 70, 44, '#c9c9d9'); for (let i = 0; i < 8; i++) { cx.fillStyle = '#fff'; cx.fillRect(W / 2 - 36 + (i % 4) * 20, 46 + Math.floor(i / 4) * 24, 12, 12); }
    const v = Math.sin(t * 124 / 60 * Math.PI);
    cx.save(); cx.translate(W / 2, 600); cx.rotate(v * .12);
    cx.fillStyle = '#3a9e55'; cx.fillRect(-45, -330, 90, 330); daire(0, -330, 45, '#3a9e55');
    cx.lineWidth = 44; cx.strokeStyle = '#3a9e55'; cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(-45, -180); cx.lineTo(-110, -180); cx.lineTo(-110, -260 - 40 * v); cx.stroke();
    cx.beginPath(); cx.moveTo(45, -150); cx.lineTo(110, -150); cx.lineTo(110, -230 + 40 * v); cx.stroke();
    daire(-16, -300, 7, '#1d1a36'); daire(16, -300, 7, '#1d1a36');
    cx.lineWidth = 5; cx.strokeStyle = '#1d1a36'; cx.beginPath(); cx.arc(0, -280, 14, .2, 2.9); cx.stroke();
    cx.restore();
    cx.fillStyle = '#df3e36'; cx.fillRect(W / 2 - 90, 600, 180, 90);
    yaz('DANS EDEN KAKTÜS', W / 2, H - 6, 30, '#f2c230');
  },
};
function tvKare() {
  requestAnimationFrame(tvKare);
  if (gorunur.tv === false) return;
  const simdi = suan();
  const tv = yayin.bolgeler.ekran.su;
  const r = yayin.bolgeler.radyo.su;
  cx.save();
  try {
    if (tv) {
      const p = PROGRAM.find((x) => x.id === tv.k);
      const t = (simdi - tv.baslangic) / 1000;
      CIZ[p.id](t);
      cx.fillStyle = 'rgba(0,0,0,.45)'; cx.fillRect(W - 250, 24, 226, 44);
      yaz(`● ${Math.max(0, Math.ceil(p.sure - t))} sn`, W - 137, 56, 24, '#fff');
    } else if (r) {
      radyoEkrani(ISTASYON.find((x) => x.id === r.k), (simdi - r.baslangic) / 1000);
    } else testKarti(simdi / 1000, 'Kumandayı kap, ekranı sen yönet.');
  } finally { cx.restore(); }
}
requestAnimationFrame(tvKare);

// Kumanda Apartmanı: pencereler ve gökyüzü
function pencereSvg(k, t) {
  const S = {
    kedi: `<rect width="120" height="100" fill="#ffe7b3"/><g transform="translate(60 78)"><ellipse cx="0" cy="0" rx="30" ry="18" fill="#f2a65a"/><circle cx="0" cy="-26" r="18" fill="#f2a65a"/><path d="M-14 -38 l2 -14 l10 9z M14 -38 l-2 -14 l-10 9z" fill="#f2a65a"/><circle cx="-6" cy="-28" r="2.6" fill="#1d1a36"/><circle cx="6" cy="-28" r="2.6" fill="#1d1a36"/><path d="M28 -4 q${14 + 8 * Math.sin(t * 3)} -16 ${6 + 6 * Math.sin(t * 3)} -34" stroke="#f2a65a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
    saksi: `<rect width="120" height="100" fill="#ffe7b3"/><path d="M38 72 h44 l-6 24 h-32z" fill="#c4602b"/>${[[48, 52], [60, 44], [72, 54], [56, 60], [66, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#df3e36"/><circle cx="${x}" cy="${y}" r="3" fill="#f2c230"/>`).join('')}<path d="M60 72 v-14 M50 72 q-4 -10 2 -16 M70 72 q4 -10 -2 -16" stroke="#3a9e55" stroke-width="4" fill="none"/>`,
    camasir: `<rect width="120" height="100" fill="#cfe7f3"/><path d="M4 22 q56 14 112 0" stroke="#615d7d" stroke-width="2" fill="none"/>${[['#df3e36', 14], ['#3550d6', 40], ['#f2c230', 66], ['#3a9e55', 92]].map(([c, x], i) => `<g transform="rotate(${6 * Math.sin(t * 2 + i)} ${x + 7} 26)"><path d="M${x} 26 h14 v26 l-4 10 h-6 v-10z" fill="${c}"/></g>`).join('')}`,
    isik: `<rect width="120" height="100" fill="#ffd95a"/><rect x="0" y="0" width="120" height="100" fill="url(#isik-g)"/><path d="M60 0 v22" stroke="#1d1a36" stroke-width="2"/><path d="M48 22 h24 l-6 12 h-12z" fill="#1d1a36"/><circle cx="60" cy="38" r="6" fill="#fff8d6"/><rect x="30" y="70" width="60" height="6" fill="#8a5a3a"/><rect x="42" y="58" width="24" height="12" fill="#fff" transform="rotate(-6 54 64)"/>`,
    perde: `<rect width="120" height="100" fill="#ffe7b3"/><path d="M0 0 h62 q-8 50 0 100 h-62z" fill="#cf3f93"/><path d="M120 0 h-62 q8 50 0 100 h62z" fill="#b33580"/>${t % 6 > 5.2 ? '<circle cx="61" cy="40" r="3" fill="#1d1a36"/><circle cx="58" cy="40" r="3" fill="#1d1a36"/>' : ''}`,
    teyze: `<rect width="120" height="100" fill="#ffe7b3"/><circle cx="60" cy="50" r="20" fill="#f2c9a0"/><path d="M38 46 q22 -34 44 0 q-6 -12 -22 -12 q-16 0 -22 12z" fill="#9a9ab0"/><path d="M42 40 q18 -22 36 0" fill="#cf3f93"/><circle cx="53" cy="52" r="2.5" fill="#1d1a36"/><circle cx="67" cy="52" r="2.5" fill="#1d1a36"/><path d="M53 60 q7 6 14 0" stroke="#1d1a36" stroke-width="2.5" fill="none"/><path d="M32 100 q0 -30 28 -30 q28 0 28 30z" fill="#3a9e55"/><g transform="rotate(${25 * Math.sin(t * 6)} 92 78)"><path d="M88 80 l12 -26" stroke="#f2c9a0" stroke-width="9" stroke-linecap="round"/></g>`,
    disko: `<rect width="120" height="100" fill="#24123f"/>${[0, 1, 2, 3].map((i) => `<path d="M60 20 L${20 + i * 28 + 10 * Math.sin(t * 2 + i)} 100 h14z" fill="${['#cf3f93', '#22a9bd', '#f2c230', '#3a9e55'][(i + Math.floor(t * 2)) % 4]}" opacity=".35"/>`).join('')}<path d="M60 0 v8" stroke="#c9c9d9" stroke-width="2"/><circle cx="60" cy="20" r="12" fill="#c9c9d9"/><path d="M50 16 h20 M49 22 h22 M60 8 v24" stroke="#fff" stroke-width="1.5"/>`,
    uzayli: `<rect width="120" height="100" fill="#123a5c"/><ellipse cx="60" cy="68" rx="22" ry="28" fill="#3a9e55"/><ellipse cx="52" cy="62" rx="7" ry="9" fill="#1d1a36"/><ellipse cx="68" cy="62" rx="7" ry="9" fill="#1d1a36"/><path d="M50 34 l-6 -16 M70 34 l6 -16" stroke="#3a9e55" stroke-width="3"/><circle cx="44" cy="17" r="4" fill="${Math.sin(t * 5) > 0 ? '#f2c230' : '#df3e36'}"/><circle cx="76" cy="17" r="4" fill="#f2c230"/>`,
    akvaryum: `<rect width="120" height="100" fill="#ffe7b3"/><rect x="18" y="34" width="84" height="56" rx="6" fill="#5ec3e8" opacity=".85"/><path d="M18 80 h84 v10 h-84z" fill="#d9c38c"/><g transform="translate(${60 + 22 * Math.sin(t * 1.2)} 58) scale(${Math.cos(t * 1.2) > 0 ? 1 : -1} 1)"><ellipse cx="0" cy="0" rx="12" ry="7" fill="#e8742a"/><path d="M-10 0 l-8 -6 v12z" fill="#e8742a"/><circle cx="6" cy="-2" r="1.6" fill="#1d1a36"/></g>`,
    kus: `<rect width="120" height="100" fill="#ffe7b3"/><path d="M40 20 q20 -14 40 0 v70 h-40z" fill="none" stroke="#b08a2e" stroke-width="2"/>${[48, 56, 64, 72].map((x) => `<path d="M${x} 14 v76" stroke="#b08a2e" stroke-width="1.2"/>`).join('')}<path d="M40 72 h40" stroke="#8a5a3a" stroke-width="3"/><g transform="translate(60 ${60 - 3 * Math.abs(Math.sin(t * 4))})"><ellipse cx="0" cy="0" rx="9" ry="11" fill="#3a9e55"/><circle cx="0" cy="-12" r="7" fill="#f2c230"/><path d="M5 -12 l5 2 l-5 2z" fill="#e8742a"/><circle cx="2" cy="-14" r="1.5" fill="#1d1a36"/></g>`,
  };
  return S[k] || '';
}
function gokSvg(k, w, h, t) {
  const r = seedRng('gok' + k);
  if (k === 'gece' || k === 'kuyruklu' || k === 'fisek') {
    let s = `<rect width="${w}" height="${h}" fill="#151b45"/>` + Array.from({ length: 40 }, () => `<circle cx="${r() * w}" cy="${r() * h * .7}" r="${r() * 1.6 + .4}" fill="#fff" opacity="${.4 + r() * .6}"/>`).join('') + `<circle cx="${w * .82}" cy="${h * .16}" r="${w * .04}" fill="#f6e6a6"/>`;
    if (k === 'kuyruklu') { const x = ((t * 60) % (w + 200)) - 100; s += `<path d="M${x} ${h * .12 + x * .12} l-${w * .18} -${w * .05}" stroke="#bfe6ff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="${x}" cy="${h * .12 + x * .12}" r="5" fill="#fff"/>`; }
    if (k === 'fisek') for (let i = 0; i < 3; i++) { const f = ((t * .6) + i / 3) % 1; const cx = w * (.2 + .3 * i), cy = h * (.18 + .08 * (i % 2)); const renk = ['#f2c230', '#cf3f93', '#22a9bd'][i]; s += Array.from({ length: 12 }, (_, j) => { const a = j / 12 * 6.283; return `<circle cx="${cx + Math.cos(a) * 60 * f}" cy="${cy + Math.sin(a) * 60 * f + 20 * f * f}" r="3" fill="${renk}" opacity="${1 - f}"/>`; }).join(''); }
    return s;
  }
  let s = `<rect width="${w}" height="${h}" fill="${k === 'yagmur' ? '#8b97ab' : k === 'kar' ? '#d6e4f0' : '#8fd0ee'}"/>`;
  if (k === 'gunes' || k === 'gokkusagi' || !k) s += `<circle cx="${w * .15}" cy="${h * .16}" r="${w * .06}" fill="#f2c230"/>`;
  const bulut = (x, y, o) => `<g transform="translate(${x} ${y})" opacity="${o}"><circle cx="0" cy="0" r="22" fill="#fff"/><circle cx="26" cy="-10" r="28" fill="#fff"/><circle cx="54" cy="0" r="20" fill="#fff"/><rect x="0" y="0" width="54" height="20" fill="#fff"/></g>`;
  s += bulut(w * .5 + 20 * Math.sin(t / 5), h * .12, k === 'yagmur' ? .7 : .9) + bulut(w * .75, h * .22, .8);
  if (k === 'gokkusagi') s += ['#df3e36', '#e8742a', '#f2c230', '#3a9e55', '#3550d6', '#6b5fb0'].map((c, i) => `<path d="M${w * .05} ${h * .7} A ${w * .45 - i * 9} ${w * .45 - i * 9} 0 0 1 ${w * .95} ${h * .7}" stroke="${c}" stroke-width="9" fill="none" opacity=".8"/>`).join('');
  if (k === 'yagmur') for (let i = 0; i < 50; i++) { const x = r() * w, y = ((r() * h + t * 240) % h); s += `<path d="M${x} ${y} l-3 12" stroke="#dbe8ff" stroke-width="2" opacity=".8"/>`; }
  if (k === 'kar') for (let i = 0; i < 50; i++) { const x = r() * w + 8 * Math.sin(t + i), y = ((r() * h + t * 40) % h); s += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff"/>`; }
  return s;
}
const PENCERE_YER = [[150, 475], [370, 475], [150, 345], [370, 345], [150, 215], [370, 215]];
let aptSon = 0;
const gorunur = {};
const gozcu = new IntersectionObserver((ks) => { for (const k of ks) gorunur[k.target.id] = k.isIntersecting; }, { rootMargin: '100px' });
function apartmanCiz(simdi) {
  if ((aptSon && !gorunur.apt) || simdi - aptSon < 120) return; aptSon = simdi;
  const t = simdi / 1000;
  const svg = $('#apt'); if (!svg) return;
  const g = yayin.bolgeler.gok.su;
  const gece = g && ['gece', 'kuyruklu', 'fisek'].includes(g.k);
  let s = `<defs><radialGradient id="isik-g"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#ffd95a" stop-opacity="0"/></radialGradient></defs>${gokSvg(g ? g.k : '', 640, 520, t)}`;
  s += `<rect x="0" y="490" width="640" height="30" fill="#8a8aa0"/><rect x="100" y="110" width="440" height="390" fill="#e9c9a8" stroke="#5a3a28" stroke-width="4"/>`;
  s += `<path d="M84 112 L320 40 L556 112 Z" fill="#b5512a" stroke="#5a3a28" stroke-width="4" stroke-linejoin="round"/><rect x="420" y="50" width="26" height="46" fill="#8a4b2a"/>`;
  s += `<rect x="250" y="62" width="140" height="30" rx="6" fill="#2b2645"/><text x="320" y="83" text-anchor="middle" font-family="Bungee, sans-serif" font-size="13" fill="#f2c230">KUMANDA APT.</text>`;
  for (let f = 0; f < 2; f++) s += `<rect x="102" y="${244 + f * 130}" width="436" height="6" fill="#d4ae8a"/>`;
  s += `<rect x="285" y="408" width="70" height="90" rx="4" fill="#5a3a28"/><circle cx="342" cy="456" r="4" fill="#f2c230"/><rect x="278" y="394" width="84" height="14" rx="3" fill="#b5512a"/>`;
  s += `<g transform="translate(320 ${486 + Math.abs(Math.sin(t * 2)) * -2})"><circle cx="0" cy="-30" r="12" fill="#f2c9a0"/><path d="M-10 -38 q10 -10 20 0" fill="#1d1a36"/><rect x="-12" y="-18" width="24" height="34" rx="6" fill="#3550d6"/><rect x="10" y="-14" width="10" height="12" rx="2" fill="#fff"/></g>`;
  for (let i = 0; i < 6; i++) {
    const z = 'p' + (i + 1), su = yayin.bolgeler[z].su;
    const [x, y] = PENCERE_YER[i];
    const ic = su ? pencereSvg(su.k, t) : `<rect width="120" height="100" fill="${gece ? '#1e2a55' : '#a9d3ea'}"/><path d="M10 90 L60 10" stroke="#fff" stroke-width="6" opacity=".35"/>`;
    s += `<g class="apt-pencere" data-bolge="${z}" aria-label="${ESC(BOLGE[z].ad)}${su ? ': ' + ESC(ogeAd(z, su.k)) : ''}"><svg x="${x}" y="${y - 90}" width="120" height="100" viewBox="0 0 120 100">${ic}</svg><rect class="cerceve" x="${x}" y="${y - 90}" width="120" height="100" fill="none" stroke="#5a3a28" stroke-width="5"/><path d="M${x + 60} ${y - 90} v100 M${x} ${y - 40} h120" stroke="#5a3a28" stroke-width="3" opacity=".6"/><rect x="${x - 8}" y="${y + 10}" width="136" height="8" rx="2" fill="#b5512a"/>${su ? `<text x="${x + 60}" y="${y + 31}" text-anchor="middle" font-size="12" font-weight="700" fill="#5a3a28" font-family="Rubik, sans-serif">${ESC(isimYalin(su.uid))}</text>` : ''}</g>`;
  }
  svg.innerHTML = s;
}
let sonAnons = '', sonSenlik = '';
function apartmanPanel(simdi) {
  const B = yayin.bolgeler;
  const g = B.gok.su;
  $('#su-gok').textContent = g ? KATALOG.gok[g.k].ad : 'Bulutlu, sıradan bir gün.';
  kimYaz('#kim-gok', 'gok', g, simdi);
  const an = B.anons.su;
  $('#su-anons').textContent = an ? KATALOG.anons[an.k].metin : 'Hoparlör sessiz.';
  kimYaz('#kim-anons', 'anons', an, simdi);
  $('#anons-kutu').hidden = !an;
  if (an) {
    $('#anons-yazi').textContent = KATALOG.anons[an.k].metin;
    const a = an.uid + an.h;
    if (a !== sonAnons) { sonAnons = a; if (simdi - an.baslangic < 4000) ses.dingdong(); }
  }
  // kumbara
  const top = yayin.kumbara.reduce((x, h) => x + h.m, 0);
  $('#kumbara-dolu').style.width = `${Math.min(100, top / KUMBARA_HEDEF * 100)}%`;
  let birikim = 0, dolan = null;
  for (const h of yayin.kumbara) { birikim += h.m; if (!dolan && birikim >= KUMBARA_HEDEF) dolan = h; }
  $('#su-kumbara').textContent = dolan ? `${top} / ${KUMBARA_HEDEF} · şenlik yapıldı!` : `${top} / ${KUMBARA_HEDEF}`;
  $('#kim-kumbara').textContent = dolan ? `${isimYalin(dolan.uid)} son jetonu attı. Yeni kumbara ${saatYaz(sonrakiTur())}’de.` : `Dolunca bütün mahallede şenlik başlar. Kumbara ${saatYaz(sonrakiTur())}’de sıfırlanır.`;
  senlik = dolan && simdi - dolan.t < 20000 ? dolan : null;
  if (senlik && senlik.uid + senlik.h !== sonSenlik) { sonSenlik = senlik.uid + senlik.h; ses.efekt('gong'); setTimeout(() => ses.efekt('davul'), 900); }
  // çark
  const ck = yayin.carklar.slice(-5).reverse();
  const son = ck[0];
  const html = ck.map((h) => `<li><b>${ESC(isimYalin(h.uid))}</b>: ${ESC(CARK[carkSonuc(h)].ad)}</li>`).join('');
  if ($('#cark-son').dataset.h !== html) { $('#cark-son').dataset.h = html; $('#cark-son').innerHTML = html; }
  const donuyor = son && simdi - son.t < 3500;
  $('#su-cark').textContent = son ? (donuyor ? 'Dönüyor…' : `${isimYalin(son.uid)}: ${CARK[carkSonuc(son)].ad}`) : 'Çark seni bekliyor.';
  carkCiz(simdi, true);
}
let carkAci = null;
function carkCiz(simdi, zorla) {
  const son = yayin.carklar[yayin.carklar.length - 1];
  const dilim = 360 / CARK.length;
  const hedef = son ? 360 * 5 - (carkSonuc(son) * dilim + dilim / 2) : 0;
  const k = son ? Math.min(1, (simdi - son.t) / 3500) : 1;
  const aci = Math.round(hedef * (1 - Math.pow(1 - k, 3)) * 10) / 10;
  if (aci === carkAci && !zorla) return;
  const el = $('#cark');
  if (!el.firstChild) el.innerHTML = `<g id="cark-g">${CARK.map((c, i) => { const a0 = (i * dilim - 90) * Math.PI / 180, a1 = ((i + 1) * dilim - 90) * Math.PI / 180; return `<path d="M0 0 L${100 * Math.cos(a0)} ${100 * Math.sin(a0)} A100 100 0 0 1 ${100 * Math.cos(a1)} ${100 * Math.sin(a1)} Z" fill="${c.renk}" stroke="#fff" stroke-width="3"/>`; }).join('')}</g><circle r="14" fill="#fff" stroke="#1d1a36" stroke-width="3"/><path d="M0 -112 l-10 -0 l10 22 l10 -22z" fill="#1d1a36"/>`;
  el.firstChild.setAttribute('transform', `rotate(${aci})`);
  carkAci = aci;
}
let senlik = null;
function ikramSvg(k) {
  const S = {
    cay: '<path d="M-10 -16 h20 q-2 10 -6 14 q-3 4 -1 10 h-6 q2 -6 -1 -10 q-4 -4 -6 -14z" fill="#c84a1e" stroke="#1d1a36" stroke-width="2"/><ellipse cx="0" cy="9" rx="13" ry="3" fill="#e2c26a" stroke="#1d1a36" stroke-width="2"/>',
    simit: '<circle r="16" fill="#c9792e"/><circle r="6" fill="#fff6dc"/><circle cx="-8" cy="-6" r="1.5" fill="#f6e3b5"/><circle cx="9" cy="-4" r="1.5" fill="#f6e3b5"/><circle cx="2" cy="10" r="1.5" fill="#f6e3b5"/>',
    lokum: '<rect x="-12" y="-10" width="24" height="20" rx="4" fill="#f39ac4"/><circle cx="-5" cy="-3" r="1.4" fill="#fff"/><circle cx="4" cy="3" r="1.4" fill="#fff"/><circle cx="6" cy="-5" r="1.4" fill="#fff"/>',
    dondurma: '<path d="M-9 -2 L0 18 L9 -2z" fill="#d9a35b"/><circle cx="0" cy="-8" r="10" fill="#fff"/><circle cx="-4" cy="-14" r="6" fill="#f39ac4"/>',
    kolonya: '<rect x="-8" y="-8" width="16" height="22" rx="4" fill="#bfe6a8" stroke="#1d1a36" stroke-width="2"/><rect x="-4" y="-16" width="8" height="8" rx="2" fill="#f2c230"/>',
    pismaniye: '<path d="M-12 6 q-2 -18 12 -18 q14 0 12 18z" fill="#f6ecd2"/><path d="M-8 2 q8 -8 16 0 M-6 -4 q6 -6 12 0" stroke="#e2d3a8" stroke-width="1.5" fill="none"/>',
  };
  return S[k] || '';
}
const armaCss = (k) => `linear-gradient(90deg, ${LIG_TAKIM[k].r[0]} 50%, ${LIG_TAKIM[k].r[1]} 50%)`;
let ligSonGol = '', ligDugmeMac = -1;
function ligPanel(simdi) {
  const n = macNo(simdi), [ev, dep] = macTakim(n);
  const skor = { [ev]: 0, [dep]: 0 };
  let sonGol = null;
  const tablo = Object.fromEntries(Object.keys(LIG_TAKIM).map((k) => [k, { o: 0, g: 0, b: 0, m: 0, at: 0, ye: 0, p: 0 }]));
  const maclar = {};
  for (const h of yayin.lig) { const mn = macNo(h.t); (maclar[mn] ||= {})[h.k] = ((maclar[mn] || {})[h.k] || 0) + h.m; if (mn === n) { skor[h.k] += h.m; sonGol = h; } }
  for (const [mn, gol] of Object.entries(maclar)) {
    if (+mn >= n) continue;
    const [a, b] = macTakim(+mn), ga = gol[a] || 0, gb = gol[b] || 0;
    for (const [x, gx, gy] of [[a, ga, gb], [b, gb, ga]]) { const t = tablo[x]; t.o++; t.at += gx; t.ye += gy; if (gx > gy) { t.g++; t.p += 3; } else if (gx === gy) { t.b++; t.p += 1; } else t.m++; }
  }
  const kalanMs = (n + 1) * MAC_SURE - simdi;
  $('#mac-dk').textContent = `${Math.min(90, Math.floor((simdi - n * MAC_SURE) / MAC_SURE * 90) + 1)}′`;
  $('#mac-bilgi').textContent = `Maç ${saatYaz((n + 1) * MAC_SURE)}’de biter`;
  for (const [yer, k] of [['ev', ev], ['dep', dep]]) {
    $(`#${yer}-arma`).style.background = armaCss(k);
    $(`#${yer}-ad`).textContent = LIG_TAKIM[k].ad;
    $(`#${yer}-gol`).textContent = skor[k];
  }
  const golVar = sonGol && simdi - sonGol.t < 3500;
  $('#lig-gol').hidden = !golVar;
  if (sonGol && sonGol.uid + sonGol.h !== ligSonGol) { ligSonGol = sonGol.uid + sonGol.h; if (golVar) ses.efekt('alkis'); }
  $('#kim-lig').textContent = sonGol ? `Son golü ${isimYalin(sonGol.uid)} attı (${LIG_TAKIM[sonGol.k].ad}).` : 'Henüz gol yok. İlk golü sen at!';
  if (ligDugmeMac !== n) {
    ligDugmeMac = n;
    $('#lig-dugme').innerHTML = [ev, dep].map((k) => `<button class="kap" data-bolge="lig" data-k="${k}" data-m="1" style="background:${LIG_TAKIM[k].r[0]}"><span class="jtn">1</span>${LIG_TAKIM[k].kisa} için gol</button>`).join('');
  }
  const [sev, sdep] = macTakim(n + 1);
  $('#sonraki-mac').textContent = `Sıradaki maç: ${LIG_TAKIM[sev].ad} – ${LIG_TAKIM[sdep].ad}, ${saatYaz((n + 1) * MAC_SURE)}. Maçlar 30 dakika sürer; galibiyet 3, beraberlik 1 puan.`;
  const sira = Object.entries(tablo).sort((a, b) => b[1].p - a[1].p || (b[1].at - b[1].ye) - (a[1].at - a[1].ye) || b[1].at - a[1].at);
  const html = sira.map(([k, t], i) => `<tr class="${i === 0 && t.p > 0 ? 'lider-satir' : ''}"><td><span class="takim-ad"><i class="arma" style="background:${armaCss(k)}"></i>${LIG_TAKIM[k].ad}</span></td><td>${t.o}</td><td>${t.g}</td><td>${t.b}</td><td>${t.m}</td><td>${t.at - t.ye > 0 ? '+' : ''}${t.at - t.ye}</td><td>${t.p}</td></tr>`).join('');
  if ($('#tablo').dataset.h !== html) { $('#tablo').dataset.h = html; $('#tablo').innerHTML = html; }
}
// ---------- Mahalle sokağı, köşe başı ve yan duvarlar: çizim ----------
const tazeSes = {};
function yeniMi(anahtar, h, simdi, ms = 4000) {
  const a = h ? h.uid + h.h : '';
  if (tazeSes[anahtar] === a) return false;
  tazeSes[anahtar] = a;
  return !!h && simdi - (h.baslangic || h.t) < ms;
}
function htmlYaz(sec, html) { const el = $(sec); if (el && el.dataset.h !== html) { el.dataset.h = html; el.innerHTML = html; } }
function teyzeSvg(x, renk, konusuyor, t) {
  const sal = konusuyor ? Math.sin(t * 9) * 2 : 0;
  return `<g transform="translate(${x} ${62 + sal})"><path d="M-26 40 q26 -34 52 0z" fill="${renk}"/><circle r="17" cy="10" fill="#f5c9a0"/><path d="M-20 8 q20 -34 40 0 q-4 -14 -20 -14 q-16 0 -20 14z" fill="${renk}"/>
    <circle cx="-6" cy="11" r="2" fill="#1d1a36"/><circle cx="6" cy="11" r="2" fill="#1d1a36"/><path d="M-5 ${konusuyor && Math.sin(t * 14) > 0 ? '19 q5 6 10 0' : '19 h10'}" stroke="#1d1a36" stroke-width="2" fill="${konusuyor ? '#7a2a2a' : 'none'}"/></g>`;
}
function raporIkon(tur, t) {
  const bulut = (x, y, r = 1, c = '#d8dbe8') => `<g transform="translate(${x} ${y}) scale(${r})" fill="${c}"><circle cx="0" cy="0" r="16"/><circle cx="18" cy="-8" r="20"/><circle cx="38" cy="2" r="15"/><rect x="-4" y="0" width="46" height="15" rx="7"/></g>`;
  if (tur === 'gunes') return `<g transform="translate(50 46)"><g transform="rotate(${(t * 20) % 360})">${Array.from({ length: 10 }, (_, i) => `<rect x="-3" y="-40" width="6" height="14" rx="3" fill="#f2c230" transform="rotate(${i * 36})"/>`).join('')}</g><circle r="22" fill="#f2c230"/><circle cx="-7" cy="-3" r="2.5" fill="#1d1a36"/><circle cx="7" cy="-3" r="2.5" fill="#1d1a36"/><path d="M-8 6 q8 8 16 0" stroke="#1d1a36" stroke-width="2.5" fill="none"/></g>`;
  if (tur === 'yagmur') return `${bulut(26, 36, 1, '#9aa3c4')}${Array.from({ length: 7 }, (_, i) => { const y = 60 + ((t * 60 + i * 13) % 30); return `<path d="M${30 + i * 8} ${y} l-3 8" stroke="#3550d6" stroke-width="3" stroke-linecap="round"/>`; }).join('')}`;
  if (tur === 'sis') return `${bulut(26, 40, 1)}${[0, 1, 2].map((i) => `<path d="M${14 + Math.sin(t + i) * 6} ${66 + i * 9} h${66}" stroke="#c4c8d8" stroke-width="5" stroke-linecap="round"/>`).join('')}`;
  if (tur === 'firtina') return `${bulut(26, 36, 1, '#6b6f8a')}${Math.sin(t * 3) > .6 ? '<path d="M52 56 l-10 16 h9 l-7 18 l18 -24 h-9 l7 -10z" fill="#f2c230"/>' : ''}${Array.from({ length: 5 }, (_, i) => `<path d="M${28 + i * 12} ${64 + ((t * 70 + i * 17) % 24)} l-6 8" stroke="#6b7fd6" stroke-width="3" stroke-linecap="round"/>`).join('')}`;
  return `${bulut(26, 38, 1)}${Array.from({ length: 6 }, (_, i) => { const y = 60 + ((t * 25 + i * 11) % 32), x = 30 + i * 9 + Math.sin(t + i) * 3; return `<text x="${x}" y="${y}" font-size="12" fill="#5ec3e8">✻</text>`; }).join('')}`;
}
function seyyarSvg(o, t) {
  const tek = (t * 3) % 6.28;
  return `<g><rect x="20" y="58" width="96" height="42" rx="6" fill="${o.renk}" stroke="#1d1a36" stroke-width="3"/><path d="M14 58 h108 l-10 -22 h-88z" fill="#fff6dc" stroke="#1d1a36" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${24 + i * 20} 36 l-6 22" stroke="${o.renk}" stroke-width="7"/>`).join('')}
    <g transform="translate(44 106) rotate(${tek * 57})"><circle r="12" fill="#1d1a36"/><path d="M-10 0 h20 M0 -10 v20" stroke="#fff" stroke-width="2"/></g><g transform="translate(96 106) rotate(${tek * 57})"><circle r="12" fill="#1d1a36"/><path d="M-10 0 h20 M0 -10 v20" stroke="#fff" stroke-width="2"/></g>
    <g transform="translate(150 ${50 + Math.abs(Math.sin(t * 4)) * -3})"><circle r="15" fill="#f5c9a0"/><path d="M-15 -4 q15 -18 30 0z" fill="#1d1a36"/><circle cx="-5" cy="1" r="2" fill="#1d1a36"/><circle cx="5" cy="1" r="2" fill="#1d1a36"/><ellipse cx="0" cy="9" rx="5" ry="${3 + Math.abs(Math.sin(t * 8)) * 3}" fill="#7a2a2a"/><path d="M-16 18 q16 -10 32 0 v40 h-32z" fill="${o.renk}"/><path d="M14 4 l22 -8 v20z" fill="#df3e36" stroke="#1d1a36" stroke-width="2"/></g></g>`;
}
function dolmusSvg(t, su) {
  const x = su ? ((t * 70) % 1000) - 200 : 300;
  const tek = (t * 6) % 6.28;
  return `<rect width="800" height="160" fill="#cfe7f3"/><rect y="104" width="800" height="56" fill="#4a4560"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${((i * 90 - (su ? t * 70 : 0)) % 900 + 900) % 900 - 50}" y="128" width="46" height="6" rx="3" fill="#f2c230"/>`).join('')}
    <rect x="610" y="40" width="8" height="66" fill="#6b6f8a"/><rect x="584" y="18" width="60" height="28" rx="6" fill="#3550d6"/><text x="614" y="37" text-anchor="middle" font-family="Bungee, sans-serif" font-size="14" fill="#fff">D</text>
    <g transform="translate(${x} 46)"><rect x="0" y="10" width="170" height="64" rx="16" fill="${su ? '#f2c230' : '#c9c4b8'}" stroke="#1d1a36" stroke-width="3"/><rect x="132" y="22" width="32" height="26" rx="6" fill="#bfe6ff" stroke="#1d1a36" stroke-width="2"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${12 + i * 30}" y="22" width="24" height="22" rx="4" fill="#bfe6ff" stroke="#1d1a36" stroke-width="2"/>`).join('')}
    <rect x="6" y="-8" width="150" height="20" rx="4" fill="#1d1a36"/><text x="81" y="7" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="700" font-size="12" fill="#ffd84a">${su ? ESC(KATALOG.dolmus[su.k].ad) : 'GARAJDA'}</text>
    <circle cx="150" cy="40" r="7" fill="#f5c9a0"/>
    ${[36, 132].map((cx) => `<g transform="translate(${cx} 74) rotate(${tek * 57})"><circle r="14" fill="#1d1a36"/><circle r="6" fill="#bbb"/><path d="M-12 0 h24" stroke="#555" stroke-width="2"/></g>`).join('')}</g>`;
}
function zarSvg(n, x, renk = '#fff') {
  const nok = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n];
  return `<g transform="translate(${x} 50)"><rect x="-34" y="-34" width="68" height="68" rx="14" fill="${renk}" stroke="#1d1a36" stroke-width="4"/>${nok.map(([a, b]) => `<circle cx="${a * 18}" cy="${b * 18}" r="7" fill="#1d1a36"/>`).join('')}</g>`;
}
function salyangozSvg(renk, t, i) {
  const k = Math.sin(t * 5 + i) * 2;
  return `<path d="M-30 10 q30 ${6 + k} 44 0 l6 -6 l-4 -4 q-16 4 -46 6z" fill="#b9c96a" stroke="#1d1a36" stroke-width="2"/><path d="M10 -2 l6 -16 M14 -2 l12 -12" stroke="#1d1a36" stroke-width="2"/><circle cx="16" cy="-18" r="3" fill="#1d1a36"/><circle cx="26" cy="-14" r="3" fill="#1d1a36"/>
    <circle cx="-10" cy="-6" r="15" fill="${renk}" stroke="#1d1a36" stroke-width="2.5"/><path d="M-10 -6 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 5 -5" stroke="#1d1a36" stroke-width="2" fill="none"/>`;
}
function yarisDurum(simdi) {
  const no = yarisNo(simdi), adim = Object.fromEntries(Object.keys(YARIS).map((k) => [k, 0]));
  let kazanan = null, bitis = null;
  const sonuclar = {};
  for (const h of yayin.yaris) {
    const n = yarisNo(h.t);
    sonuclar[n] = sonuclar[n] || { adim: Object.fromEntries(Object.keys(YARIS).map((k) => [k, 0])), kazanan: null, itici: {} };
    const s = sonuclar[n];
    if (s.kazanan) continue;
    s.adim[h.k] += h.m; s.itici[h.k] = h.uid;
    if (s.adim[h.k] >= YARIS_HEDEF) { s.kazanan = h.k; s.bitis = h.t; }
  }
  const bu = sonuclar[no];
  if (bu) { Object.assign(adim, bu.adim); kazanan = bu.kazanan; bitis = bu.bitis; }
  // önceki yarışın kazananı: hedefe ilk varan, yoksa en öndeki (eşitlikte kimse)
  let once = null;
  const on = sonuclar[no - 1];
  if (on) {
    if (on.kazanan) once = on.kazanan;
    else { const sira = Object.entries(on.adim).sort((a, b) => b[1] - a[1]); if (sira[0][1] > 0 && sira[0][1] !== sira[1][1]) once = sira[0][0]; }
  }
  return { no, adim, kazanan, bitis, once, itici: bu ? bu.itici : {} };
}
function sokakPanel(simdi) {
  const B = yayin.bolgeler, t = simdi / 1000;
  // apartman grubu
  const msj = yayin.grup.filter((h) => simdi - h.t < 12 * SAAT).slice(-7);
  htmlYaz('#grup-akis', msj.length ? msj.map((h) => `<li class="${h.uid === benimId ? 'ben' : ''}"><b>${ESC(isimYalin(h.uid))}</b><span>${ESC(KATALOG.grup[h.k].metin)}</span><time>${saatYaz(h.t)}</time></li>`).join('') : '<li class="bos">Grup sessiz. Bu çok şüpheli.</li>');
  const sg = yayin.grup[yayin.grup.length - 1];
  if (yeniMi('grup', sg, simdi)) { ses.plop(); const a = $('#grup-akis'); if (a) a.scrollTop = a.scrollHeight; }
  // balkon
  const bk = B.balkon.su;
  const gecen = bk ? (simdi - bk.baslangic) / 1000 : 0;
  const dlg = bk ? KATALOG.balkon[bk.k].satir : null;
  const kac = bk ? Math.min(dlg.length, 1 + Math.floor(gecen / 4)) : 0;
  const konusan = bk ? (kac - 1) % 2 : -1;
  htmlYaz('#balkon-sohbet', bk ? dlg.slice(0, kac).map((s, i) => `<li class="${i % 2 ? 'sag' : 'sol'}"><b>${i % 2 ? 'Saadet Teyze' : 'Nermin Teyze'}</b>${ESC(s)}</li>`).join('') : '<li class="bos">Balkonlar boş. Teyzeler konu bekliyor.</li>');
  kimYaz('#kim-balkon', 'balkon', bk, simdi);
  // kayıp ilanı
  const ky = B.kayip.su;
  htmlYaz('#kayip-ilan', ky ? `<p class="ilan-bas">KAYIP</p><p class="ilan-ne">${ESC(KATALOG.kayip[ky.k].ad)}</p><p class="ilan-metin">${ESC(KATALOG.kayip[ky.k].metin)}</p><p class="ilan-odul">Ödül: ${ESC(KATALOG.kayip[ky.k].odul)}</p><div class="ilan-fis">${Array.from({ length: 6 }, () => '<span>Kapıcı Efendi’ye haber ver</span>').join('')}</div>`
    : '<p class="ilan-bas">İLAN YERİ</p><p class="ilan-metin">Direk boş. Kaybettiğin bir şey varsa (ya da yoksa) buraya as.</p>');
  kimYaz('#kim-kayip', 'kayip', ky, simdi);
  // esnaf tabelası
  const tb = B.tabela.su;
  const tbo = tb ? KATALOG.tabela[tb.k] : null;
  const titre = tb && !azHareket && Math.sin(t * 2.3) > .97;
  htmlYaz('#tabela', tbo ? `<p class="neon${titre ? ' titre' : ''}" style="--neon:${tbo.renk}">${ESC(tbo.ad)}</p><p class="tabela-alt">${ESC(tbo.slogan)}</p>` : '<p class="neon sonuk">KİRALIK TABELA</p><p class="tabela-alt">Işıklar kapalı. Dükkân sahibi aranıyor.</p>');
  kimYaz('#kim-tabela', 'tabela', tb, simdi);
  // hava raporu
  const rp = B.rapor.su;
  const rpo = rp ? KATALOG.rapor[rp.k] : null;
  htmlYaz('#rapor-yazi', rpo ? `<p class="rapor-ad">${ESC(rpo.ad)}</p><p class="rapor-his">Hissedilen: <b>${ESC(rpo.his)}</b></p><p>${ESC(rpo.metin)}</p>` : '<p class="rapor-ad">Rapor yok</p><p>Spiker çay molasında. Hava bildiğin gibi.</p>');
  kimYaz('#kim-rapor', 'rapor', rp, simdi);
  // dolmuş
  const dm = B.dolmus.su;
  $('#dolmus-soz').textContent = dm ? `Şoför: “${KATALOG.dolmus[dm.k].soz}”` : 'Dolmuş garajda. Şoför çayını bitirmeden kalkmaz.';
  if (yeniMi('dolmus', dm, simdi)) ses.korna();
  kimYaz('#kim-dolmus', 'dolmus', dm, simdi);
}
function kosePanel(simdi) {
  const B = yayin.bolgeler, t = simdi / 1000;
  // salyangoz yarışı
  const y = yarisDurum(simdi);
  const kalanDk = Math.max(0, Math.ceil(((y.no + 1) * YARIS_SURE - simdi) / 60000));
  $('#yaris-durum').textContent = y.kazanan ? `${YARIS[y.kazanan].ad} kazandı! Yeni yarış ${kalanDk} dakika sonra.` : `Yarış sürüyor: ilk ${YARIS_HEDEF} adıma varan kazanır. Bitime ${kalanDk} dakika.`;
  $('#yaris-once').textContent = y.once ? `Önceki yarışın kazananı: ${YARIS[y.once].ad}.` : 'Önceki yarışta kazanan çıkmadı; salyangozlar uyuyakaldı.';
  const syr = yayin.yaris[yayin.yaris.length - 1];
  if (yeniMi('yaris', syr, simdi)) ses.plop();
  if (y.kazanan) { const a = y.no + y.kazanan; if (tazeSes.yarisBitis !== a) { tazeSes.yarisBitis = a; if (simdi - y.bitis < 5000) ses.efekt('alkis'); } }
  document.querySelectorAll('#yaris-dugme .kap').forEach((b) => { b.disabled = !!y.kazanan; });
  // tavla
  const zarlar = yayin.tavla.slice(-5).reverse(), sz = zarlar[0];
  const atiliyor = sz && simdi - sz.t < 1200;
  const [a, b2, yi] = sz ? zarSonuc(sz) : [6, 6, 0];
  $('#zar-yorum').textContent = sz ? (atiliyor ? 'Zarlar yuvarlanıyor…' : `${isimYalin(sz.uid)}: ${a}-${b2}. ${a === b2 ? ZAR_CIFT[a] : ZAR_YORUM[yi]}`) : 'Masa boş. Zarlar seni bekliyor.';
  htmlYaz('#zar-gecmis', zarlar.slice(1).map((h) => { const [x, z] = zarSonuc(h); return `<li><b>${ESC(isimYalin(h.uid))}</b> ${x}-${z}</li>`; }).join(''));
  if (yeniMi('tavla', sz, simdi)) ses.zar();
  // fıkra
  const fk = B.fikra.su;
  const fko = fk ? KATALOG.fikra[fk.k] : null;
  const patladi = fk && simdi - fk.baslangic > 7000;
  htmlYaz('#fikra', fko ? `<p class="fikra-giris">${ESC(fko.giris)}</p><p class="fikra-espri${patladi ? '' : ' gizli'}">${patladi ? ESC(fko.espri) : '…'}</p>${patladi ? '<p class="badum">ba-dum-tıss!</p>' : ''}` : '<p class="fikra-giris">Mikrofon boş. Sahneye bir fıkra lazım.</p>');
  if (patladi && yeniMi('fikra', fk, simdi - 7000, 3000)) ses.badumts();
  kimYaz('#kim-fikra', 'fikra', fk, simdi);
  // seyyar satıcı
  const sy = B.seyyar.su;
  const syo = sy ? KATALOG.seyyar[sy.k] : null;
  $('#seyyar-bagir').textContent = syo ? `${syo.ad}: “${syo.bagir}”` : 'Sokak sakin. Ne eskici var ne simitçi.';
  if (yeniMi('seyyar', sy, simdi)) ses.bagir();
  kimYaz('#kim-seyyar', 'seyyar', sy, simdi);
}
function rayPanel(simdi) {
  const duvar = {}, pano = {};
  for (const h of yayin.yanduvar) duvar[h.x] = h;
  for (const h of yayin.mantar) pano[h.x] = h;
  htmlYaz('#yan-duvar', Array.from({ length: YUVA_SAYI }, (_, i) => {
    const h = duvar[i], aci = h ? (seedRng('cd' + h.h)() - .5) * 24 : 0;
    return `<button class="yuva" data-bolge="yanduvar" data-x="${i}" aria-label="${h ? `${ESC(RESIM[h.k].ad)} çıkartması, ${ESC(isimYalin(h.uid))} yapıştırdı. Üstüne yapıştır` : 'Boş yer, çıkartma yapıştır'}">${h ? `<span class="cikartma" style="transform:rotate(${aci.toFixed(1)}deg)">${resimSvg(h.k)}</span><small>${ESC(isimYalin(h.uid))}</small>` : '<span class="bos-yuva">+</span>'}</button>`;
  }).join(''));
  htmlYaz('#mantar-pano', Array.from({ length: YUVA_SAYI }, (_, i) => {
    const h = pano[i], aci = h ? (seedRng('np' + h.h)() - .5) * 8 : 0;
    return `<button class="yuva not-yuva" data-bolge="mantar" data-x="${i}" aria-label="${h ? 'Not, üstüne yeni not as' : 'Boş yer, not as'}">${h ? `<span class="kagit" style="background:${NOT_RENK[i % NOT_RENK.length]};transform:rotate(${aci.toFixed(1)}deg)"><i class="raptiye"></i>${ESC(KATALOG.not[h.k].metin)}<small>— ${ESC(isimYalin(h.uid))}</small></span>` : '<span class="bos-yuva">📌</span>'}</button>`;
  }).join(''));
}
// Hareketli çizimler: ekranda görünürken saniyede ~25 kare
let canliSon = 0;
function canliKare(simdi) {
  if (simdi - canliSon < 40) return; canliSon = simdi;
  const B = yayin.bolgeler, t = simdi / 1000, gor = (id) => gorunur[id] !== false;
  if (gor('balkon-svg')) {
    const bk = B.balkon.su, gecen = bk ? (simdi - bk.baslangic) / 1000 : 0, dlg = bk ? KATALOG.balkon[bk.k].satir : null;
    const kac = bk ? Math.min(dlg.length, 1 + Math.floor(gecen / 4)) : 0, konusan = bk && gecen < dlg.length * 4 + 2 ? (kac - 1) % 2 : -1;
    $('#balkon-svg').innerHTML = `<rect width="320" height="130" fill="#f6dcc0"/>${[[20, '#cf3f93'], [200, '#3550d6']].map(([x], i) => `<rect x="${x}" y="20" width="100" height="70" rx="4" fill="#bfe6ff" stroke="#8a5a3a" stroke-width="4"/>`).join('')}
    ${teyzeSvg(70, '#cf3f93', konusan === 0, t)}${teyzeSvg(250, '#3a9e55', konusan === 1, t)}
    ${[10, 190].map((x) => `<rect x="${x}" y="96" width="120" height="8" fill="#6b3a1e"/>${Array.from({ length: 9 }, (_, j) => `<rect x="${x + 6 + j * 13}" y="104" width="4" height="22" fill="#6b3a1e"/>`).join('')}<rect x="${x}" y="124" width="120" height="6" fill="#6b3a1e"/>`).join('')}
    <path d="M140 60 q20 ${-8 + Math.sin(t) * 3} 40 0" stroke="#9a8f86" stroke-width="2" fill="none"/>${[148, 160, 172].map((x, i) => `<rect x="${x}" y="${58 + Math.sin(t + i) * 2}" width="8" height="12" fill="${['#f2c230', '#df3e36', '#22a9bd'][i]}"/>`).join('')}`;
  }
  if (gor('rapor-ikon')) { const rp = B.rapor.su; $('#rapor-ikon').innerHTML = raporIkon(rp ? KATALOG.rapor[rp.k].ikon : 'gunes', t); }
  if (gor('dolmus-svg')) $('#dolmus-svg').innerHTML = dolmusSvg(t, B.dolmus.su);
  if (gor('seyyar-svg')) { const sy = B.seyyar.su, syo = sy ? KATALOG.seyyar[sy.k] : null;
  $('#seyyar-svg').innerHTML = `<rect width="520" height="130" fill="#f3efe4"/><rect y="118" width="520" height="12" fill="#bdb5a6"/>${[60, 200, 340, 470].map((x) => `<rect x="${x}" y="28" width="44" height="60" rx="4" fill="#e3dccb"/>`).join('')}<g transform="translate(${syo ? 20 + ((Math.sin(t * .35) + 1) / 2) * 290 : 170} 6)">${seyyarSvg(syo || { renk: '#c9c4b8' }, syo ? t : 0)}</g>`;
  }
  if (gor('yaris-svg')) { const y = yarisDurum(simdi);
  $('#yaris-svg').innerHTML = `<rect width="600" height="210" fill="#7cbf6a"/>${Object.keys(YARIS).map((k, i) => `<rect x="0" y="${12 + i * 48}" width="600" height="40" fill="${i % 2 ? '#8fcb7c' : '#9ad587'}"/>`).join('')}
    <rect x="536" y="8" width="10" height="196" fill="#fff"/>${Array.from({ length: 12 }, (_, j) => `<rect x="${536 + (j % 2) * 5}" y="${8 + j * 16.3}" width="5" height="8" fill="#1d1a36"/>`).join('')}
    ${Object.entries(YARIS).map(([k, o], i) => { const x = 50 + Math.min(1, y.adim[k] / YARIS_HEDEF) * 470; return `<g transform="translate(${x} ${40 + i * 48})">${salyangozSvg(o.renk, t, i)}</g><text x="8" y="${30 + i * 48}" font-family="Rubik, sans-serif" font-size="11" font-weight="700" fill="#1d3a1a">${y.adim[k]}</text>`; }).join('')}`;
  }
  if (gor('zar-svg')) { const sz = yayin.tavla[yayin.tavla.length - 1], atiliyor = sz && simdi - sz.t < 1200, [a, b2] = sz ? zarSonuc(sz) : [6, 6];
    $('#zar-svg').innerHTML = atiliyor ? `${zarSvg(1 + Math.floor(t * 17) % 6, 60)}${zarSvg(1 + Math.floor(t * 13 + 3) % 6, 150)}` : `${zarSvg(a, 60, sz ? '#fff' : '#eee')}${zarSvg(b2, 150, sz ? '#fff' : '#eee')}`; }
}

// ---------- Mahalle bahçesi ----------
function ucurtmaSvg(k) {
  const u = KATALOG.ucurtma[k] || UCURTMA[0];
  return `<path d="M0 -40 L28 -4 L0 30 L-28 -4Z" fill="${u.r[0]}" stroke="#1d1a36" stroke-width="2.5"/><path d="M0 -40 L0 30 M-28 -4 L28 -4" stroke="${u.r[1]}" stroke-width="3"/><path d="M0 30 q-8 10 0 18 q8 8 0 16" stroke="#1d1a36" stroke-width="2" fill="none"/>${[0, 1, 2].map((i) => `<path d="M${-5 + i * 0} ${38 + i * 9} l5 -3 l5 3 l-5 3z" fill="${u.r[i % 2]}"/>`).join('')}`;
}
let tekirSon = '', dilekSon = '';
function tekirDurum(simdi) {
  let tok = 60, nes = 60, t0 = simdi - GUN2;
  const azal = (t) => { const s = (t - t0) / SAAT; tok = Math.max(0, tok - s * 8); nes = Math.max(0, nes - s * 12); t0 = t; };
  for (const h of yayin.tekir) { azal(h.t); const o = TEKIR[h.k]; tok = Math.min(100, tok + o.tok); nes = Math.min(100, nes + o.nes); }
  azal(simdi);
  const ruh = tok < 25 ? 'ac' : nes > 65 ? 'oyun' : tok > 80 && nes < 40 ? 'uyku' : 'mutlu';
  return { tok, nes, ruh };
}
function tekirSvg(ruh, t) {
  const kuyruk = ruh === 'uyku' ? 0 : Math.sin(t * (ruh === 'oyun' ? 8 : 3)) * 14;
  const goz = ruh === 'uyku' ? '<path d="M66 48 q6 4 12 0 M86 48 q6 4 12 0" stroke="#1d1a36" stroke-width="3" fill="none"/>' : ruh === 'ac' ? '<circle cx="72" cy="48" r="5" fill="#1d1a36"/><circle cx="92" cy="48" r="5" fill="#1d1a36"/><circle cx="73" cy="46" r="1.6" fill="#fff"/><circle cx="93" cy="46" r="1.6" fill="#fff"/>' : '<path d="M66 50 q6 -6 12 0 M86 50 q6 -6 12 0" stroke="#1d1a36" stroke-width="3" fill="none"/>';
  const agiz = ruh === 'ac' ? '<path d="M76 62 q6 -5 12 0" stroke="#1d1a36" stroke-width="2.5" fill="none"/>' : '<path d="M76 60 q3 4 6 0 q3 4 6 0" stroke="#1d1a36" stroke-width="2.5" fill="none"/>';
  const ek = ruh === 'oyun' ? `<circle cx="${130 + Math.sin(t * 4) * 8}" cy="${96 - Math.abs(Math.sin(t * 4)) * 14}" r="9" fill="#cf3f93"/><path d="M${124 + Math.sin(t * 4) * 8} 92 l12 8" stroke="#fff" stroke-width="2"/>`
    : ruh === 'uyku' ? `<text x="112" y="${30 - (t % 2) * 6}" font-family="Bungee, sans-serif" font-size="14" fill="#6b5fb0">z</text><text x="124" y="${20 - (t % 2) * 6}" font-family="Bungee, sans-serif" font-size="18" fill="#6b5fb0">Z</text>`
    : ruh === 'ac' ? '<ellipse cx="128" cy="104" rx="18" ry="6" fill="#c9c9d9"/><text x="128" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#df3e36" font-family="Rubik, sans-serif">boş!</text>' : '';
  return `<ellipse cx="80" cy="110" rx="56" ry="6" fill="#1d1a36" opacity=".12"/>
    <path d="M40 92 q${-20 + kuyruk} -30 ${-6 + kuyruk} -54" stroke="#e8a04f" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse cx="62" cy="88" rx="34" ry="22" fill="#f2a65a"/>${[0, 1, 2].map((i) => `<path d="M${46 + i * 12} 68 l4 14" stroke="#c97b2f" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <circle cx="82" cy="54" r="26" fill="#f2a65a"/><path d="M60 40 l2 -24 l16 16z M104 40 l-2 -24 l-16 16z" fill="#f2a65a"/><path d="M64 34 l1 -12 l8 8z M100 34 l-1 -12 l-8 8z" fill="#f39ac4"/>
    ${goz}<path d="M79 55 h6 l-3 4z" fill="#cf3f93"/>${agiz}<path d="M62 58 h-16 M62 62 h-14 M102 58 h16 M102 62 h14" stroke="#1d1a36" stroke-width="1.2"/>${ek}`;
}
function bahcePanel(simdi) {
  const td = tekirDurum(simdi);
  $('#tekir-tok').style.width = `${td.tok}%`; $('#tekir-nes').style.width = `${td.nes}%`;
  $('#tekir-ruh').textContent = { ac: 'Miyaav! Karnım aç.', oyun: 'Tekir top peşinde, keyfi yerinde.', uyku: 'Karnı tok, mışıl mışıl uyuyor.', mutlu: 'Mırr mırr, Tekir mutlu.' }[td.ruh];
  $('#tekir').innerHTML = tekirSvg(td.ruh, simdi / 1000);
  const st = yayin.tekir[yayin.tekir.length - 1];
  $('#kim-tekir').textContent = st ? `Son olarak ${isimYalin(st.uid)} ${TEKIR[st.k].ad.toLowerCase()} verdi. Tekir acıkınca herkes görür.` : 'Kimse beslemedi. Tekir saatte biraz acıkır, keyfi kaçar.';
  if (st && st.uid + st.h !== tekirSon) { tekirSon = st.uid + st.h; if (simdi - st.t < 4000) ses.miyav(); }
  const aktif = yayin.ucurtma.filter((h) => simdi - h.t < 15 * 60000);
  $('#kim-ucurtma').textContent = aktif.length ? `Şu an ${aktif.length} uçurtma uçuyor. Her uçurtma 15 dakika kalır.` : 'Gökyüzü boş. İlk uçurtmayı sen uçur!';
  // dilek kuyusu
  const gun = Math.floor((simdi + TR_FARK) / 86400000);
  const bugun = yayin.dilek.filter((h) => Math.floor((h.t + TR_FARK) / 86400000) === gun);
  $('#dilek-sayi').textContent = bugun.length ? `Bugün kuyuya ${bugun.length} jeton atıldı.` : 'Kuyu sessiz. İlk dileği sen tut.';
  const sd = yayin.dilek.slice(-5).reverse();
  const html = sd.map((h) => `<li><b>${ESC(isimYalin(h.uid))}</b>: ${ESC(KATALOG.dilek[h.k].metin)}</li>`).join('');
  if ($('#dilek-son').dataset.h !== html) { $('#dilek-son').dataset.h = html; $('#dilek-son').innerHTML = html; }
  const son = sd[0], dalga = son ? Math.max(0, 1 - (simdi - son.t) / 3000) : 0;
  if (son && son.uid + son.h !== dilekSon) { dilekSon = son.uid + son.h; if (dalga > .3) ses.plop(); }
  $('#kuyu').innerHTML = `<ellipse cx="60" cy="40" rx="44" ry="14" fill="#2a4c8a"/>${dalga ? [0, 1, 2].map((i) => `<ellipse cx="60" cy="40" rx="${10 + (1 - dalga) * 30 + i * 8}" ry="${3 + (1 - dalga) * 9 + i * 2}" fill="none" stroke="#bfe6ff" stroke-width="2" opacity="${dalga}"/>`).join('') : ''}<path d="M16 40 v46 q44 22 88 0 v-46 q-44 22 -88 0z" fill="#9a8f86"/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${20 + c * 21 + (r % 2) * 10}" y="${50 + r * 12}" width="18" height="9" rx="2" fill="#b3a89d"/>`).join('')).join('')}<path d="M10 14 h100" stroke="#6b3a1e" stroke-width="6" stroke-linecap="round"/><path d="M20 14 v26 M100 14 v26" stroke="#6b3a1e" stroke-width="5"/><path d="M60 14 v14" stroke="#1d1a36" stroke-width="2"/><rect x="52" y="26" width="16" height="10" rx="2" fill="#8a5a3a"/>${dalga > .6 ? `<circle cx="60" cy="${10 + (1 - dalga) * 70}" r="5" fill="#f2c230" stroke="#9b7208" stroke-width="2"/>` : ''}`;
}
const UC = $('#ucurtma'), ucx = UC.getContext('2d');
let ucSon = 0;
function ucurtmaCiz(simdi) {
  if (gorunur.ucurtma === false || simdi - ucSon < 40) return; ucSon = simdi;
  const W = 720, H = 300, t = simdi / 1000, olcek = W / Math.max(240, UC.clientWidth || W);
  const g = ucx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fd0ee'); g.addColorStop(1, '#d9f0f7'); ucx.fillStyle = g; ucx.fillRect(0, 0, W, H);
  ucx.fillStyle = '#fff'; for (const [bx, by] of [[120, 50], [430, 36], [610, 70]]) { const x = (bx + t * 6) % (W + 120) - 60; ucx.beginPath(); ucx.arc(x, by, 18, 0, 7); ucx.arc(x + 22, by - 8, 22, 0, 7); ucx.arc(x + 46, by, 16, 0, 7); ucx.fill(); }
  ucx.fillStyle = '#5bb06a'; ucx.beginPath(); ucx.moveTo(0, H); ucx.quadraticCurveTo(W * .3, H - 90, W * .55, H - 50); ucx.quadraticCurveTo(W * .8, H - 20, W, H - 60); ucx.lineTo(W, H); ucx.fill();
  const aktif = yayin.ucurtma.filter((h) => simdi - h.t < 15 * 60000).slice(-14);
  aktif.forEach((h, i) => {
    const r = seedRng('uc' + h.uid + h.h), u = KATALOG.ucurtma[h.k];
    const ax = 40 + r() * (W - 80), ay = H - 30 - (ax > W * .4 && ax < W * .7 ? 30 : 10);
    const yuks = Math.min(1, (simdi - h.t) / 6000);
    const kx = ax + Math.sin(t * .7 + r() * 6) * 30 + (r() - .5) * 120, ky = ay - (90 + r() * 110) * yuks + Math.sin(t * 1.3 + i) * 10;
    ucx.strokeStyle = 'rgba(29,26,54,.55)'; ucx.lineWidth = 1.2; ucx.beginPath(); ucx.moveTo(ax, ay - 14); ucx.quadraticCurveTo((ax + kx) / 2, Math.max(ay, ky) - 10, kx, ky + 16); ucx.stroke();
    ucx.fillStyle = '#1d1a36'; ucx.beginPath(); ucx.arc(ax, ay - 20, 5, 0, 7); ucx.fill(); ucx.fillRect(ax - 3, ay - 15, 6, 12);
    ucx.save(); ucx.translate(kx, ky); ucx.rotate(Math.sin(t * 1.7 + i) * .18);
    ucx.fillStyle = u.r[0]; ucx.strokeStyle = '#1d1a36'; ucx.lineWidth = 2; ucx.beginPath(); ucx.moveTo(0, -22); ucx.lineTo(16, -2); ucx.lineTo(0, 18); ucx.lineTo(-16, -2); ucx.closePath(); ucx.fill(); ucx.stroke();
    ucx.strokeStyle = u.r[1]; ucx.lineWidth = 2.5; ucx.beginPath(); ucx.moveTo(0, -22); ucx.lineTo(0, 18); ucx.moveTo(-16, -2); ucx.lineTo(16, -2); ucx.stroke();
    ucx.strokeStyle = u.r[0]; ucx.lineWidth = 2; ucx.beginPath(); ucx.moveTo(0, 18); for (let j = 1; j <= 4; j++) ucx.lineTo(Math.sin(t * 4 + j) * 6, 18 + j * 9); ucx.stroke();
    ucx.restore();
    ucx.font = `700 ${Math.round(12 * olcek)}px Rubik, sans-serif`; ucx.textAlign = 'center'; ucx.fillStyle = '#1d1a36'; ucx.fillText(isimYalin(h.uid), kx, ky - 28);
  });
  if (!aktif.length) { ucx.font = `700 ${Math.round(15 * olcek)}px Rubik, sans-serif`; ucx.textAlign = 'center'; ucx.fillStyle = 'rgba(29,26,54,.55)'; ucx.fillText('Rüzgâr esiyor, gökyüzü uçurtma bekliyor.', W / 2, H / 2 - 10); }
}
// ---------- Sahne arkası: dans pisti ----------
let filtreAnahtar = '';
const PANO = document.getElementById('pano');
function filtreKare(simdi) {
  const f = yayin.bolgeler.filtre.su;
  if (f && f.k === 'gokkusagi') PANO.style.setProperty('--ton', `${((simdi - f.baslangic) / 1000 * 24) % 360}deg`);
  const a = f ? f.uid + f.h : '';
  if (a === filtreAnahtar) return;
  filtreAnahtar = a;
  if (f) PANO.dataset.filtre = f.k; else delete PANO.dataset.filtre;
}
let dansAnahtar = '';
function dansKare(simdi) {
  const d = yayin.bolgeler.dans.su;
  const a = d ? d.uid + d.h : '';
  if (a === dansAnahtar) return;
  dansAnahtar = a;
  if (d) { document.body.style.setProperty('--dans-gecikme', `${-(((simdi - d.baslangic) / 1000) % .7)}s`); document.body.dataset.dans = d.k; }
  else delete document.body.dataset.dans;
}
function kahvePanel(simdi) {
  // fal
  const fl = yayin.fallar[yayin.fallar.length - 1];
  const taze = fl && simdi - fl.t < 2500;
  $('#fal-yazi').textContent = fl ? (taze ? 'Fincan soğuyor, telve iniyor…' : `${isimYalin(fl.uid)}: ${falSonuc(fl)}`) : 'Fincanlar temiz, kimse fal baktırmadı.';
  $('#kim-fal').textContent = fl ? `${yayin.fallar.length} fincan kapandı (son 48 saat).` : 'Fal herkese açık okunur.';
  const egim = taze ? 180 * Math.min(1, (simdi - fl.t) / 1200) : fl ? 180 : 0;
  $('#fincan').innerHTML = `<ellipse cx="60" cy="88" rx="46" ry="8" fill="#e2d3a8"/><g transform="rotate(${egim} 60 55)"><path d="M30 34 h60 q-4 40 -30 40 q-26 0 -30 -40z" fill="#fff" stroke="#1d1a36" stroke-width="3"/><path d="M88 42 q14 2 10 16 q-4 8 -14 6" fill="none" stroke="#1d1a36" stroke-width="3"/><path d="M34 34 h52" stroke="#6b3a1e" stroke-width="5"/><path d="M40 52 q10 -6 20 0 t20 0" stroke="#cf3f93" stroke-width="2" fill="none"/></g>`;
  // ikram
  const ik = yayin.bolgeler.ikram.su;
  $('#su-ikram').textContent = ik ? `${isimYalin(ik.uid)} herkese ${KATALOG.ikram[ik.k].ad.toLowerCase()} ısmarladı!` : 'Tepsi boş.';
  kimYaz('#kim-ikram', 'ikram', ik, simdi);
  if (ik && ik.uid + ik.h !== sonIkram) { sonIkram = ik.uid + ik.h; if (simdi - ik.baslangic < 3000) ses.dingdong(); }
  // liderlik
  const L = yayin.lider;
  const liste = (o, birim) => { const s = Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 3); return s.length ? `<ol>${s.map(([u, n], i) => `<li><span>${['♛', '2.', '3.'][i]} ${ESC(isimYalin(u))}</span><b>${n} ${birim}</b></li>`).join('')}</ol>` : '<ol><li><span>Henüz kimse yok</span></li></ol>'; };
  const html = `<h4>En cömert</h4>${liste(L.comert, 'token')}<h4>Ezme ustası</h4>${liste(L.ezen, 'kez')}<h4>Piksel ressamı</h4>${liste(L.ressam, 'kare')}`;
  if ($('#lider').dataset.h !== html) { $('#lider').dataset.h = html; $('#lider').innerHTML = html; }
}
let sonGolAnahtar = '', sonIkram = '';
// Apartman 90 ms'de bir yeniden çizildiği için tıklama yerine basma anını dinle
$('#apt').addEventListener('pointerdown', (e) => {
  const pc = e.target.closest('.apt-pencere');
  if (!pc || !yazabilir) return;
  e.preventDefault();
  if (bakiye() < 2) yetmiyor(2); else kumandaAc(pc.dataset.bolge);
});

// Maskot: sayfanın altında, herkeste aynı yerde yürür
function maskotSvg(k, t) {
  const z = Math.abs(Math.sin(t * 6)) * 6;
  const G = {
    kedi: `<g transform="translate(0 ${-z / 2})"><ellipse cx="50" cy="64" rx="34" ry="20" fill="#f2a65a"/><circle cx="82" cy="46" r="18" fill="#f2a65a"/><path d="M70 34 l2 -16 l10 12z M92 34 l-2 -16 l-8 12z" fill="#f2a65a"/><circle cx="78" cy="44" r="3" fill="#1d1a36"/><circle cx="88" cy="44" r="3" fill="#1d1a36"/><path d="M18 60 q-16 -10 -10 -30" stroke="#f2a65a" stroke-width="7" fill="none" stroke-linecap="round"/>${[28, 42, 58, 72].map((x, i) => `<rect x="${x}" y="78" width="7" height="${14 + (i % 2 ? z : -z) / 2}" rx="3" fill="#e0904a"/>`).join('')}</g>`,
    ordek: `<g transform="translate(0 ${-z})"><ellipse cx="46" cy="66" rx="34" ry="22" fill="#f2c230"/><circle cx="72" cy="40" r="18" fill="#f2c230"/><path d="M88 42 q14 0 14 6 q-8 4 -16 1z" fill="#e8742a"/><circle cx="76" cy="36" r="3.5" fill="#1d1a36"/><path d="M30 64 q14 12 28 2" stroke="#e0ad16" stroke-width="4" fill="none"/></g><path d="M36 88 h10 M56 88 h10" stroke="#e8742a" stroke-width="5" stroke-linecap="round"/>`,
    robot: `<g transform="rotate(${Math.sin(t * 5) * 3} 50 90)"><rect x="26" y="34" width="48" height="44" rx="8" fill="#9aa3c7"/><rect x="34" y="12" width="32" height="24" rx="6" fill="#b9c0dd"/><circle cx="44" cy="24" r="4" fill="${Math.sin(t * 8) > 0 ? '#df3e36' : '#1d1a36'}"/><circle cx="58" cy="24" r="4" fill="#1d1a36"/><path d="M50 12 v-8" stroke="#615d7d" stroke-width="3"/><circle cx="50" cy="4" r="3" fill="#df3e36"/><rect x="36" y="78" width="8" height="${14 + z}" fill="#615d7d"/><rect x="56" y="78" width="8" height="${14 + 6 - z}" fill="#615d7d"/><rect x="38" y="46" width="24" height="10" rx="3" fill="#f2c230"/></g>`,
    salyangoz: `<path d="M10 88 q40 ${-4 - z / 3} 80 0 z" fill="#b9d98a"/><circle cx="52" cy="62" r="26" fill="#c9792e"/><path d="M52 62 m-14 0 a14 14 0 1 1 14 14 a8 8 0 1 1 -6 -10" stroke="#8a4b2a" stroke-width="4" fill="none"/><path d="M84 86 q4 -30 -4 -40 M90 84 q8 -26 2 -38" stroke="#b9d98a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="80" cy="44" r="4" fill="#1d1a36"/><circle cx="92" cy="44" r="4" fill="#1d1a36"/>`,
    ufo: `<g transform="translate(0 ${Math.sin(t * 3) * 10 - 20}) rotate(${Math.sin(t * 2) * 8} 50 50)"><path d="M30 60 l-16 34 h72 l-16 -34z" fill="#f2c230" opacity=".35"/><ellipse cx="50" cy="56" rx="44" ry="12" fill="#9aa3c7"/><path d="M28 54 q22 -40 44 0z" fill="#22a9bd" opacity=".85"/>${[20, 38, 56, 74].map((x, i) => `<circle cx="${x + 3}" cy="60" r="3.5" fill="${(Math.floor(t * 6) + i) % 2 ? '#f2c230' : '#df3e36'}"/>`).join('')}</g>`,
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${G[k] || ''}</svg>`;
}
const MASKOT_EL = $('#maskot');
const BANT_IC = $('#bant-ic');
let maskotAnahtar = '';
function maskotKare(simdi) {
  const mk = yayin.bolgeler.maskot.su;
  if (!mk) { if (maskotAnahtar) { MASKOT_EL.style.display = 'none'; maskotAnahtar = ''; } return; }
  const m = MASKOT.find((x) => x.id === mk.k);
  const t = (simdi - mk.baslangic) / 1000;
  const ilerleme = ((t * m.hiz) / 1600) % 1;   // 1600 piksellik sanal yol: her ekranda aynı oran
  const x = ilerleme * (innerWidth + 200) - 100;
  MASKOT_EL.style.display = 'block';
  MASKOT_EL.style.transform = `translateX(${x}px)`;
  const soyle = Math.floor(t) % 6 < 2;
  MASKOT_EL.innerHTML = maskotSvg(mk.k, t) + (soyle ? `<span class="balon">${ESC(m.soz)}</span>` : '');
  maskotAnahtar = mk.uid + mk.h;
}
const ikramResimleri = {};
function ikramResim(k) {
  if (!ikramResimleri[k]) { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -30 60 60">${ikramSvg(k)}</svg>`); ikramResimleri[k] = im; }
  const im = ikramResimleri[k];
  return im.complete && im.naturalWidth ? im : null;
}
// Efekt: bütün sayfanın üstünde 7 saniye
const ET = $('#efekt-tuval'), ex = ET.getContext('2d');
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
let sonEfekt = '', efektKirli = false;
function havaCiz(hv, simdi, w, h) {
  const t = (simdi - hv.baslangic) / 1000, r = seedRng('hava' + hv.uid + hv.h);
  ex.globalAlpha = Math.max(0, Math.min(1, t / 2, (180 - t) / 3));
  const renk = ['#f2c230', '#e8742a', '#df3e36', '#cf3f93', '#22a9bd', '#3a9e55', '#3550d6'];
  for (let i = 0; i < 36; i++) {
    const x0 = r(), hiz = .04 + r() * .06, faz = r() * 7, boy = 8 + r() * 10;
    let x, y;
    if (hv.k === 'kabarcik' || hv.k === 'balon') { y = h - (((t * hiz + faz) % 1.2) * (h + 120)) + 60; x = x0 * w + Math.sin(t + faz) * 30; }
    else if (hv.k === 'yildiz') { const f = (t * hiz * 3 + faz) % 1.4; x = (x0 * 1.4 - .2) * w + f * w * .4; y = f * h * .7 - 40; }
    else { y = ((t * hiz + faz) % 1.2) * (h + 80) - 40; x = x0 * w + Math.sin(t * 1.4 + faz) * 50; }
    ex.save(); ex.translate(x, y);
    if (hv.k === 'yaprak') { ex.rotate(Math.sin(t * 2 + faz) * 1.2); ex.fillStyle = ['#e8742a', '#c4602b', '#f2c230', '#9a4322'][i % 4]; ex.beginPath(); ex.ellipse(0, 0, boy, boy * .5, 0, 0, 7); ex.fill(); ex.strokeStyle = 'rgba(0,0,0,.25)'; ex.beginPath(); ex.moveTo(-boy, 0); ex.lineTo(boy, 0); ex.stroke(); }
    else if (hv.k === 'kabarcik') { ex.strokeStyle = 'rgba(80,160,220,.7)'; ex.lineWidth = 2; ex.fillStyle = 'rgba(255,255,255,.25)'; ex.beginPath(); ex.arc(0, 0, boy * 1.4, 0, 7); ex.fill(); ex.stroke(); ex.fillStyle = 'rgba(255,255,255,.8)'; ex.beginPath(); ex.arc(-boy * .5, -boy * .5, boy * .3, 0, 7); ex.fill(); }
    else if (hv.k === 'yildiz') { ex.strokeStyle = 'rgba(242,194,48,.5)'; ex.lineWidth = 2; ex.beginPath(); ex.moveTo(0, 0); ex.lineTo(-40, -28); ex.stroke(); ex.fillStyle = '#f2c230'; ex.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5, rr = j % 2 ? 4 : 9; ex.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ex.fill(); }
    else if (hv.k === 'kelebek') { const k = Math.abs(Math.sin(t * 10 + faz)); ex.fillStyle = renk[i % 7]; ex.beginPath(); ex.ellipse(-6 * k, 0, 8 * k + 1, 10, -.4, 0, 7); ex.ellipse(6 * k, 0, 8 * k + 1, 10, .4, 0, 7); ex.fill(); ex.fillStyle = '#1d1a36'; ex.fillRect(-1, -8, 2, 16); }
    else { ex.fillStyle = renk[i % 7]; ex.beginPath(); ex.ellipse(0, 0, boy, boy * 1.2, 0, 0, 7); ex.fill(); ex.strokeStyle = 'rgba(29,26,54,.4)'; ex.beginPath(); ex.moveTo(0, boy * 1.2); ex.lineTo(Math.sin(t + faz) * 4, boy * 1.2 + 26); ex.stroke(); }
    ex.restore();
  }
  ex.globalAlpha = 1;
}
function spotCiz(sp, simdi, w, h) {
  const t = (simdi - sp.baslangic) / 1000;
  const g = Math.max(0, Math.min(1, t / 1.5, (45 - t) / 2));
  const hiz = sp.k === 'dedektif' ? 1.8 : 0.6, yar = sp.k === 'dedektif' ? 90 : 190;
  const x = w / 2 + Math.sin(t * hiz) * w * .38, y = h / 2 + Math.sin(t * hiz * 1.3 + 1) * h * .32;
  ex.save();
  ex.fillStyle = `rgba(10, 8, 30, ${.72 * g})`; ex.fillRect(0, 0, w, h);
  ex.globalCompositeOperation = 'destination-out';
  const rg = ex.createRadialGradient(x, y, yar * .6, x, y, yar); rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ex.fillStyle = rg; ex.beginPath(); ex.arc(x, y, yar, 0, 7); ex.fill();
  ex.globalCompositeOperation = 'source-over';
  if (sp.k === 'disko') { ex.fillStyle = `hsla(${(t * 90) % 360}, 90%, 60%, ${.25 * g})`; ex.beginPath(); ex.arc(x, y, yar, 0, 7); ex.fill(); }
  ex.globalAlpha = g; ex.font = '700 16px Rubik, sans-serif'; ex.textAlign = 'center'; ex.fillStyle = '#fff'; ex.fillText(`Spot ışığı: ${isimYalin(sp.uid)}`, w / 2, 40); ex.globalAlpha = 1;
  ex.restore();
}
function efektKare(simdi) {
  const ef = yayin.bolgeler.efekt.su;
  const w = innerWidth, h = innerHeight;
  const ikVar = yayin.bolgeler.ikram.su, hv = yayin.bolgeler.hava.su, sp = yayin.bolgeler.spot.su;
  if (!ef && !senlik && !ikVar && !hv && !sp) { if (efektKirli) { ex.clearRect(0, 0, ET.width, ET.height); efektKirli = false; } return; }
  efektKirli = true;
  if (ET.width !== w || ET.height !== h) { ET.width = w; ET.height = h; }
  ex.clearRect(0, 0, w, h);
  if (hv && !azHareket) havaCiz(hv, simdi, w, h);
  if (sp) spotCiz(sp, simdi, w, h);
  if (!ef && senlik && !azHareket) {
    const t = (simdi - senlik.t) / 1000;
    ex.globalAlpha = Math.max(0, Math.min(1, (20 - t) / 2));
    for (let i = 0; i < 6; i++) {
      const f = ((t * .7) + i / 6) % 1, r = seedRng('senlik' + i + Math.floor(t * .7 + i / 6));
      const cx = w * (.1 + .8 * r()), cy = h * (.15 + .35 * r()), renk = ['#f2c230', '#cf3f93', '#22a9bd', '#3a9e55', '#df3e36', '#ffffff'][i];
      for (let j = 0; j < 18; j++) { const a = j / 18 * 6.283; ex.fillStyle = renk; ex.beginPath(); ex.arc(cx + Math.cos(a) * 140 * f, cy + Math.sin(a) * 140 * f + 60 * f * f, 4, 0, 7); ex.fill(); }
    }
    ex.font = '64px Bungee, Impact, sans-serif'; ex.textAlign = 'center'; ex.lineWidth = 8; ex.strokeStyle = '#1d1a36'; ex.strokeText('MAHALLE ŞENLİĞİ!', w / 2, h * .45); ex.fillStyle = '#f2c230'; ex.fillText('MAHALLE ŞENLİĞİ!', w / 2, h * .45);
    ex.globalAlpha = 1; return;
  }
  const ik = yayin.bolgeler.ikram.su;
  if (!ef && ik && !azHareket) {
    const t = (simdi - ik.baslangic) / 1000, r = seedRng('ikram' + ik.uid + ik.h);
    ex.globalAlpha = Math.max(0, Math.min(1, (10 - t) / 1.5));
    for (let i = 0; i < 40; i++) {
      const x = r() * w, hiz = 70 + r() * 120, gec = r() * 4, y = (t - gec) * hiz - 30;
      if (y < -30 || y > h + 30) continue;
      const img = ikramResim(ik.k);
      if (img) ex.drawImage(img, x - 22 + Math.sin(t * 2 + i) * 14, y - 22, 44, 44);
    }
    ex.font = '30px Bungee, Impact, sans-serif'; ex.textAlign = 'center'; ex.lineWidth = 6; ex.strokeStyle = '#1d1a36';
    const yazi = `${isimYalin(ik.uid)} herkese ${KATALOG.ikram[ik.k].ad.toLowerCase()} ısmarladı!`;
    ex.strokeText(yazi, w / 2, h - 60); ex.fillStyle = '#f2c230'; ex.fillText(yazi, w / 2, h - 60);
    ex.globalAlpha = 1; return;
  }
  if (!ef) { sonEfekt = ''; return; }
  const t = (simdi - ef.baslangic) / 1000;
  const anahtar = ef.uid + ef.h;
  if (anahtar !== sonEfekt) { sonEfekt = anahtar; if (t < 3) ses.efekt(ef.k); }
  const r = seedRng(anahtar);
  const son = Math.max(0, Math.min(1, (7 - t) / 1));
  ex.globalAlpha = son;
  const metin = (m, x, y, b, c) => { ex.font = `${b}px Bungee, Impact, sans-serif`; ex.textAlign = 'center'; ex.lineWidth = 6; ex.strokeStyle = '#1d1a36'; ex.strokeText(m, x, y); ex.fillStyle = c; ex.fillText(m, x, y); };
  if (azHareket) { metin(EFEKT.find((x) => x.id === ef.k).ad, w / 2, h / 2, 48, '#f2c230'); ex.globalAlpha = 1; return; }
  const renk = ['#f2c230', '#22a9bd', '#3a9e55', '#cf3f93', '#df3e36', '#3550d6'];
  if (ef.k === 'konfeti' || ef.k === 'kar' || ef.k === 'kalp') {
    for (let i = 0; i < 140; i++) {
      const x0 = r() * w, hiz = 80 + r() * 160, gec = r() * 2, faz = r() * 6;
      const y = (t - gec) * hiz - 20; if (y < -20 || y > h + 20) continue;
      const x = x0 + Math.sin(t * 2 + faz) * 30;
      if (ef.k === 'kar') { ex.fillStyle = 'rgba(255,255,255,.95)'; ex.beginPath(); ex.arc(x, y, 3 + (i % 4), 0, 7); ex.fill(); ex.strokeStyle = 'rgba(53,80,214,.35)'; ex.lineWidth = 1; ex.stroke(); }
      else if (ef.k === 'kalp') { ex.fillStyle = renk[i % 2 ? 3 : 4]; ex.save(); ex.translate(x, y); ex.scale(.5 + (i % 3) * .25, .5 + (i % 3) * .25); ex.beginPath(); ex.moveTo(0, 12); ex.bezierCurveTo(-22, -2, -14, -24, 0, -12); ex.bezierCurveTo(14, -24, 22, -2, 0, 12); ex.fill(); ex.restore(); }
      else { ex.save(); ex.translate(x, y); ex.rotate(t * 4 + faz); ex.fillStyle = renk[i % 6]; ex.fillRect(-5, -3, 10, 6); ex.restore(); }
    }
  } else if (ef.k === 'gong') {
    for (let i = 0; i < 4; i++) { const rr = ((t * 260) + i * 140) % (Math.max(w, h)); ex.strokeStyle = `rgba(232,179,34,${.6 * (1 - rr / Math.max(w, h))})`; ex.lineWidth = 10; ex.beginPath(); ex.arc(w / 2, h / 2, rr, 0, 7); ex.stroke(); }
    metin('GONG!', w / 2, h / 2 + 20, 90 + 10 * Math.sin(t * 10) * Math.max(0, 1 - t), '#f2c230');
  } else {
    const yazi = { alkis: 'ALKIŞ!', kahkaha: 'HA HA HA', davul: 'DÜM TEK' }[ef.k];
    for (let i = 0; i < 12; i++) {
      const gec = r() * 5, x = 60 + r() * (w - 120), k = (t - gec) / 2.2;
      if (k < 0 || k > 1) continue;
      metin(yazi, x, h - k * (h * .8), 28 + r() * 34, renk[i % 6]);
    }
  }
  ex.globalAlpha = 1;
}
(function sayfaKare() {
  requestAnimationFrame(sayfaKare);
  const simdi = suan();
  maskotKare(simdi); efektKare(simdi); apartmanCiz(simdi); ucurtmaCiz(simdi); dansKare(simdi); filtreKare(simdi); canliKare(simdi);
  if (!azHareket) BANT_IC.style.transform = `translateX(${-((simdi / 1000) % 26) / 26 * 100}%)`;
  const sc = yayin.carklar[yayin.carklar.length - 1];
  if (sc && simdi - sc.t < 3600) carkCiz(simdi);
})();

// =====================================================================
// 8. Ses: istasyonlar WebAudio ile anlık bestelenir; aynı saniyede herkes aynı notayı duyar
// =====================================================================
const ses = (() => {
  let ac = null, ana = null, gurultu = null, acik = false;
  let calan = null, sonAdim = -1;
  function kur() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    ana = ac.createGain(); ana.gain.value = .5; ana.connect(ac.destination);
    const n = ac.sampleRate; gurultu = ac.createBuffer(1, n, n); const d = gurultu.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function nota(m, t, sure, dalga, vol) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = dalga; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0008, t + sure);
    o.connect(g).connect(ana); o.start(t); o.stop(t + sure + .05);
  }
  function davul(tur, t) {
    if (tur === 'kick') { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + .18); g.gain.setValueAtTime(.7, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g).connect(ana); o.start(t); o.stop(t + .3); return; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = gurultu; f.type = tur === 'zil' ? 'highpass' : 'bandpass'; f.frequency.value = tur === 'zil' ? 7000 : 1800;
    const sure = tur === 'zil' ? .05 : .16; g.gain.setValueAtTime(tur === 'zil' ? .12 : .35, t); g.gain.exponentialRampToValueAtTime(.001, t + sure);
    s.connect(f).connect(g).connect(ana); s.start(t, Math.random() * .5, sure + .02);
  }
  function adim(sp, tohum, s, t) {
    const st = s % 16, bar = Math.floor(s / 16), adimSure = 60 / sp.bpm / 4;
    const der = sp.ilerleme[bar % sp.ilerleme.length], ol = sp.olcek, L = ol.length;
    const kok = sp.kok + ol[der % L] + 12 * Math.floor(der / L);
    if (sp.kick[st] === 'x') davul('kick', t);
    if (sp.trampet[st] === 'x') davul('trampet', t);
    if (sp.zil[st] === 'x') davul('zil', t);
    if (sp.bas[st] === 'x') nota(kok - 12, t, adimSure * 1.8, 'triangle', .22);
    if (st === 0) for (const k of [0, 2, 4]) nota(sp.kok + ol[(der + k) % L] + 12 * Math.floor((der + k) / L), t, adimSure * 15, 'sine', .045);
    const r = seedRng(tohum + ':' + s)();
    if (st % 2 === 0 && r < sp.yogun) { const i = Math.floor(seedRng(tohum + '/' + s)() * L * 2); nota(sp.kok + 12 + ol[i % L] + 12 * Math.floor(i / L), t, adimSure * (r < sp.yogun / 3 ? 3 : 1.5), sp.dalga, .07); }
  }
  function zamanla() {
    if (!acik || !ac) return;
    const simdi = suan();
    const tv = yayin.bolgeler.ekran.su, r = yayin.bolgeler.radyo.su;
    let kaynak = null;
    if (tv) { const p = PROGRAM.find((x) => x.id === tv.k); kaynak = { anahtar: 'tv' + tv.uid + tv.h, sp: p.muzik, bas: tv.baslangic, bit: tv.bitis }; }
    else if (r) { const i = ISTASYON.find((x) => x.id === r.k); kaynak = { anahtar: 'r' + r.uid + r.h, sp: i, bas: r.baslangic, bit: r.bitis }; }
    if (!kaynak) { calan = null; return; }
    if (!calan || calan.anahtar !== kaynak.anahtar) { calan = kaynak; sonAdim = -1; }
    const adimSure = 60 / kaynak.sp.bpm / 4;
    const pos = (simdi - kaynak.bas) / 1000, son = Math.min((kaynak.bit - kaynak.bas) / 1000, pos + .35);
    let s = Math.max(sonAdim + 1, Math.ceil(pos / adimSure));
    const cikisGecikme = Math.min(.3, (ac.outputLatency || 0) + (ac.baseLatency || 0));
    for (; s * adimSure < son; s++) { const an = ac.currentTime + (s * adimSure - pos) + .02 - cikisGecikme; if (an >= ac.currentTime) adim(kaynak.sp, kaynak.anahtar, s, an); }
    sonAdim = s - 1;
  }
  setInterval(zamanla, 80);
  return {
    get acik() { return acik; },
    async ac() { if (!ac) kur(); acik = true; ana.gain.setTargetAtTime(.5, ac.currentTime, .05); await ac.resume(); },
    get calisiyor() { return !!ac && ac.state === 'running'; },
    kapat() { acik = false; calan = null; if (ana) ana.gain.setTargetAtTime(0, ac.currentTime, .05); },
    jeton() { if (!acik) return; const t = ac.currentTime; nota(95, t, .25, 'triangle', .12); nota(100, t + .06, .3, 'triangle', .08); },
    miyav() { if (!acik || !ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(880, t + .18); o.frequency.linearRampToValueAtTime(460, t + .55); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .05); g.gain.exponentialRampToValueAtTime(.001, t + .6); o.connect(g).connect(ana); o.start(t); o.stop(t + .65); },
    plop() { if (!acik || !ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(180, t + .15); g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(ana); o.start(t); o.stop(t + .25); },
    korna() { if (!acik || !ac) return; const t = ac.currentTime; nota(64, t, .18, 'square', .06); nota(68, t, .18, 'square', .05); nota(64, t + .25, .35, 'square', .06); nota(68, t + .25, .35, 'square', .05); },
    bagir() { if (!acik || !ac) return; const t = ac.currentTime; [67, 72, 71, 67].forEach((m, i) => nota(m, t + i * .16, .22, 'sawtooth', .04)); },
    zar() { if (!acik || !ac) return; const t = ac.currentTime; for (let i = 0; i < 6; i++) davul('zil', t + i * .07 + Math.random() * .03); davul('trampet', t + .48); },
    badumts() { if (!acik || !ac) return; const t = ac.currentTime; davul('trampet', t); davul('kick', t + .16); davul('trampet', t + .36); for (let i = 0; i < 4; i++) davul('zil', t + .38 + i * .03); },
    dingdong() { if (!acik || !ac) return; const t = ac.currentTime; nota(76, t, 1.2, 'sine', .14); nota(72, t + .45, 1.6, 'sine', .14); },
    efekt(k) {
      if (!acik || !ac) return;
      const t = ac.currentTime;
      if (k === 'alkis') for (let i = 0; i < 60; i++) davul('trampet', t + i * .05 + Math.random() * .04);
      else if (k === 'kahkaha') for (let i = 0; i < 6; i++) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(320 - i * 12, t + i * .18); o.frequency.exponentialRampToValueAtTime(220, t + i * .18 + .14); g.gain.setValueAtTime(0, t + i * .18); g.gain.linearRampToValueAtTime(.1, t + i * .18 + .02); g.gain.exponentialRampToValueAtTime(.001, t + i * .18 + .15); o.connect(g).connect(ana); o.start(t + i * .18); o.stop(t + i * .18 + .2); }
      else if (k === 'davul') [0, .3, .45, .75, 1.05, 1.2, 1.5].forEach((d, i) => davul(i % 3 === 0 ? 'kick' : 'trampet', t + d));
      else if (k === 'gong') { [55, 82, 110, 167].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * 1.5; g.gain.setValueAtTime(.25 / (i + 1), t); g.gain.exponentialRampToValueAtTime(.001, t + 5); o.connect(g).connect(ana); o.start(t); o.stop(t + 5); }); }
      else if (k === 'kar') [84, 88, 91, 96].forEach((m, i) => nota(m, t + i * .25, 1.2, 'sine', .06));
      else if (k === 'kalp') [72, 76, 79, 84].forEach((m, i) => nota(m, t + i * .12, .6, 'triangle', .08));
      else { for (let i = 0; i < 10; i++) davul('zil', t + i * .07); nota(91, t + .7, .8, 'triangle', .1); }
    },
  };
})();
function sesGuncelle() {}
// Ses varsayılan olarak açıktır. Tarayıcılar sesi ilk dokunuşa kadar beklettiği için ilk tıklamada kendiliğinden başlar.
let sesTercih = true;
try { sesTercih = localStorage.getItem('kk-ses') !== 'kapali'; } catch { /* özel pencere */ }
function sesDugme() { const b = $('#ses'); b.setAttribute('aria-pressed', String(sesTercih)); b.textContent = sesTercih ? 'Sesi kapat' : 'Sesi aç'; }
sesDugme();
const ilkDokunus = () => { if (sesTercih && !ses.calisiyor) ses.ac().catch(() => {}); };
addEventListener('pointerdown', ilkDokunus, { capture: true });
addEventListener('keydown', ilkDokunus, { capture: true });
if (sesTercih) { ses.ac().catch(() => {}); }
$('#ses').onclick = async () => {
  sesTercih = !sesTercih;
  try { localStorage.setItem('kk-ses', sesTercih ? 'acik' : 'kapali'); } catch { /* özel pencere */ }
  if (sesTercih) { try { await ses.ac(); } catch { tost('Tarayıcı sesi açmaya izin vermedi.'); } } else ses.kapat();
  sesDugme();
};

for (const id of ['apt', 'tv', 'ucurtma', 'balkon-svg', 'rapor-ikon', 'dolmus-svg', 'seyyar-svg', 'yaris-svg', 'zar-svg']) gozcu.observe(document.getElementById(id));
ciz(true);
baglan().catch(() => duyuru('Yayına bağlanılamadı.'));
