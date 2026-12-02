"""Sahte verili yerel deneme sayfası üretir.

test/mock.js, Claude sayfa altyapısını taklit eden üç sahte oyuncu koyar. Bu betik, index.html'e o
taklidi ekleyen test/test.html dosyasını üretir. (Hiç ayar yapmadan index.html'i açmak da olur:
o zaman site kendi demo modunda açılır.)

  python3 test/olustur.py
  python3 -m http.server 8000    # sonra: http://localhost:8000/test/test.html
"""
from pathlib import Path

kok = Path(__file__).resolve().parent.parent
sayfa = (kok / "index.html").read_text(encoding="utf-8")
sayfa = sayfa.replace('<script src="firebase-config.js"></script>', '<script src="mock.js"></script>', 1)
(kok / "test" / "test.html").write_text(sayfa, encoding="utf-8")
print("test/test.html yazıldı")
