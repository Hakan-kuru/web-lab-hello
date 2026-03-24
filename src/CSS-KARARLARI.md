## 1. Breakpoint Seçimi
- **640px ve 1024px neden seçildi?**  
  Mobil → Tablet → Masaüstü geçişlerini en iyi temsil eden yaygın değerlerdir.
- **Bu noktalarda ne değişiyor?**  
  - 640px altı: Tek sütun (alt alta)
  - 640px üstü: Elemanlar yan yana gelmeye başlar
  - 1024px üstü: İçerik genişliği sabitlenir (çok yayılmaz)

---

## 2. Layout Tercihleri
- **Header → Flexbox:**  
  Yatay hizalama ve boşluk kontrolü kolaydır.
- **Kartlar → Grid:**  
  Satır + sütun düzeni için daha güçlüdür.
- **auto-fit kullanımı:**  
  Az kart varsa boşluk bırakmaz, kartları genişletir → daha iyi görünüm.

---

## 3. Design Tokens
- **Renkler:**  
  Koyu ve parlak mavi → güvenilir ve profesyonel görünüm
- **Spacing (boşluk sistemi):**  
  4px tabanlı (4, 8, 16, 32...) → düzenli ve dengeli tasarım
- **Typography (yazı boyutu):**  
  `clamp()` ile mobilde küçük, büyük ekranda dinamik büyüyen başlıklar

---

## 4. Responsive Strateji
- **Mobile-first yaklaşım:**  
  Önce mobil için yazıldı, sonra büyük ekranlar eklendi
- **Değişen şeyler:**  
  - Menü hizası  
  - Kart sayısı (1 → 2 → 3 sütun)  
  - Sayfa boşlukları
- **Görseller:**  
  - Taşmayı önlemek: `max-width: 100%`
  - Oranı korumak: `object-fit: cover`