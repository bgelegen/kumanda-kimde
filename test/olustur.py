"""Sahte verili yerel deneme sayfası üretir.

index.html, Claude'un ortak veri / kimlik / oda altyapısında çalışır. Bu betik, o altyapının
yerine test/mock.js içindeki sahte oyuncuları koyan bir test/test.html üretir.

  python3 test/olustur.py
  python3 -m http.server 8000    # sonra: http://localhost:8000/test/test.html
"""
from pathlib import Path

kok = Path(__file__).resolve().parent.parent
sayfa = (kok / "index.html").read_text(encoding="utf-8")
(kok / "test" / "test.html").write_text(
    '<!doctype html><html lang="tr"><head><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width,initial-scale=1">'
    "<style>[hidden]{display:none!important}</style>"
    '<script src="mock.js"></script></head><body>' + sayfa + "</body></html>",
    encoding="utf-8",
)
print("test/test.html yazıldı")
