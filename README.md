# 🏨 Otel Hafızası

> *"Her odanın bir sırrı, her yılın bir sesi var."*

**Otel Hafızası**, Pera Palas Oteli'nin 1892–1984 yılları arasındaki tarihini interaktif bir deneyime dönüştüren, müze ile dijital oyunun sınırında duran bir web uygulamasıdır. Kullanıcı otelin kat planı üzerinde gezinir, bir yıl seçer ve o dönemde hangi odada kimin kaldığını, o kişinin bıraktığı izleri ve İstanbul'da o an yaşananları keşfeder.

---

## Ekran Görüntüleri

> *Prototip ekran görüntüleri eklenecek*

---

## Özellikler

- **Zaman çizelgesi navigasyonu** — 1892'den 1984'e yedi kilit dönem arasında geçiş
- **İnteraktif kat planı** — her oda tıklanabilir, oda durumuna göre renklenir (boş / dolu / tarihi konuk)
- **Kişi kartları** — her konuk için kimlik, alıntı, arşiv belgesi listesi ve dönem bağlamı
- **AI destekli sohbet** — kullanıcı bir konuk veya dönem hakkında daha derin bilgi almak istediğinde Claude API devreye girer
- **Arşiv bağlantıları** — gerçek belgeler, fotoğraflar ve diplomatik yazışmalar

---

## Teknik Yığın

| Katman | Teknoloji |
|---|---|
| Frontend | Vanilla JS / React (TBD) |
| Görsel plan | SVG (otelin orijinal kat planından üretilecek) |
| AI asistan | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| Arşiv verisi | JSON / statik dosyalar (ileride Supabase) |
| Stil | CSS Variables, dark mode uyumlu |

---

## Mimari

```
otel-hafizasi/
├── public/
│   └── assets/           # Fotoğraflar, taranmış belgeler
├── src/
│   ├── data/
│   │   ├── rooms.json    # Oda × yıl × kişi matrisi
│   │   ├── persons.json  # Konuk profilleri ve alıntılar
│   │   └── events.json   # Dönem olayları (İstanbul tarihi)
│   ├── components/
│   │   ├── FloorPlan.jsx # SVG kat planı, tıklanabilir odalar
│   │   ├── Timeline.jsx  # Yıl seçici
│   │   ├── PersonCard.jsx
│   │   └── ChatPanel.jsx # Claude API entegrasyonu
│   └── api/
│       └── claude.js     # Anthropic API sarmalayıcı
├── README.md
└── package.json
```

---

## Veri Modeli

Her oda kaydı şu yapıyı takip eder:

```json
{
  "roomId": "401",
  "year": 1923,
  "state": "famous",
  "person": {
    "name": "Mustafa Kemal Atatürk",
    "role": "Türkiye'nin ilk Cumhurbaşkanı",
    "initials": "MK",
    "quote": "İstanbul'a her gelişimde bu otelde geceledim.",
    "documents": ["Ziyaret kayıtları", "Arşiv fotoğrafı", "Mektup taslakları"]
  },
  "context": "Lozan Antlaşması 24 Temmuz'da imzalandı. Cumhuriyet ilanı 29 Ekim'de gerçekleşecek."
}
```

---

## AI Asistan Kullanımı

Claude API, kürasyonlu veri üzerinde çalışır — tamamen serbest sohbet değil:

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    system: `Sen Pera Palas Oteli'nin tarihini anlatan bir rehbersin. 
Sadece gerçek tarihi bilgilere dayandır. Spekülatif bilgileri 
"söylentiye göre" diye işaretle. Türkçe yanıt ver.`,
    messages: [
      { role: "user", content: userQuestion }
    ]
  })
});
```

---

## Kurulum

```bash
git clone https://github.com/kullanici/otel-hafizasi.git
cd otel-hafizasi
npm install

# .env dosyası oluştur
cp .env.example .env
# ANTHROPIC_API_KEY=sk-...

npm run dev
```

---

## Yol Haritası

- [x] Prototip: zaman çizelgesi + oda grid + kişi kartı
- [ ] Gerçek SVG kat planı entegrasyonu
- [ ] Arşiv belgesi görüntüleyici (İBB / İSAM kaynaklı)
- [ ] Claude API sohbet paneli
- [ ] Çoklu kat navigasyonu (bodrum, lobi, 1–6. katlar)
- [ ] İngilizce / Türkçe dil desteği
- [ ] Sesli rehber modu (TTS entegrasyonu)
- [ ] Mobil uyum

---

## Veri Kaynakları

Arşiv verisi için başvurulabilecek kurumlar:

- **Pera Palas Arşivi** — Jumeirah Group bünyesinde, yazışma gerektirir
- **İstanbul Araştırmaları Enstitüsü (İSAM)** — dijital arşiv erişimi mevcut
- **Atatürk Kitaplığı** — fotoğraf arşivi, telif durumu araştırılmalı
- **Beyoğlu Belediyesi Arşivi**
- **Wikimedia Commons** — telif süresi dolmuş görseller için

> Kullanılacak tüm arşiv materyali için telif ve kullanım hakları araştırılacaktır.

---

## Katkıda Bulunmak

Tarih araştırmacıları, arşiv uzmanları ve frontend geliştiriciler katkıya davetlidir.

1. Repo'yu fork et
2. Feature branch aç: `git checkout -b feature/yeni-donem`
3. Değişikliklerini commit et
4. Pull request aç

Veri eklemek istiyorsan `src/data/rooms.json` formatına bak ve PR gönder.

---

## Lisans

MIT — kod serbesttir. Arşiv materyalleri için ilgili kurumların lisans şartları geçerlidir.

---

*Bu proje, dijital miras ve interaktif tarih anlatımı üzerine bir denemedir. Pera Palas'ın hafızasını yaşatmak amacıyla geliştirilmektedir.*
