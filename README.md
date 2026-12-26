# Renstek Menu

Restoran ve kafeler için QR menü. Misafir masadaki kodu okutur; menü telefonun tarayıcısında açılır.
Ürünler ve fiyatlar **Renstek POS**'taki Ürünler sayfasından gelir, ayrıca girilmez.

| Sayfa | Adres |
|---|---|
| Menü (misafir) | `http://<sunucu>:3001/renstek-menu/` |
| Masa QR kodlarını yazdır (işletme) | `http://<sunucu>:3000/renstek-menu/qr.html` |

**Renstek Server**'ın `/api/menu` ucu gerekir. Misafir kapısı (3001) yalnızca menüyü verir. Misafir Wi-Fi'ından
sunucunun **3000** portunu kapatın, yalnızca **3001**'e izin verin: 3000'de işletme verileri vardır.

Sunucusuz açıldığında (GitHub Pages) örnek menü gösterilir. Derleme adımı yoktur.
QR kodları `vendor/qrcode.js` (Kazuhiko Arase, MIT) ile üretilir.
