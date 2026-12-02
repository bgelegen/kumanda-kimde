// Firebase bağlantı ayarı.
// Boş (null) kalırsa site "demo modu"nda açılır: sahte komşularla tek kişilik oyun.
// Firebase konsolundaki "Proje ayarları → Uygulamalarınız → Web" bölümündeki firebaseConfig nesnesini
// buraya yapıştırınca site canlı, ortak mahalleye bağlanır. Bu değerler gizli değildir; erişimi
// firestore.rules dosyasındaki kurallar korur.
window.FIREBASE_CONFIG = null;
/* Örnek:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "kumanda-kimde.firebaseapp.com",
  projectId: "kumanda-kimde",
  storageBucket: "kumanda-kimde.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/
