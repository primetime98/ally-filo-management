# Ally Filo Management — Masaüstü Uygulama (Windows .exe)

Yenerer / Panzercrom Filo & Sigorta Takip uygulamasının Electron ile paketlenmiş
masaüstü sürümü. Uygulama Supabase'e bağlanır; çalışmak için internet gerekir
(yalnızca `*.supabase.co` erişimi yeterlidir — ofis ağında çalışır).

Giriş: **admin / yenerer123**

---

## 1) Hazırlık (tek seferlik)

Bilgisayarda **Node.js 18+** kurulu olmalı (https://nodejs.org).

Bu klasörde:

```bash
npm install
```

## 2) .exe oluştur (yerel)

```bash
npm run dist
```

Kurulum dosyası şurada oluşur:

```
dist\AllyFiloManagement-Setup.exe
```

Bu dosyayı çift tıklayan herkes uygulamayı kurar; masaüstünde ve başlat
menüsünde "Ally Filo Management" simgesi oluşur.

## 3) GitHub'a yükle + indirme linki

1. GitHub'da bir repo aç: `ally-filo-management` (özel/private olabilir ama
   indirme linkinin herkese çalışması için **public** önerilir).
2. `package.json` içindeki `build.publish.owner` alanını **GitHub kullanıcı adınla** değiştir.
3. Repoyu pushla:
   ```bash
   git init
   git add .
   git commit -m "v1.0.0"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADIN/ally-filo-management.git
   git push -u origin main
   ```

### Yayınlama — iki yol

**A) Otomatik (önerilen, otomatik güncelleme de çalışır):**
GitHub'da bir kişisel erişim jetonu (token) oluştur (repo izni). Sonra:
```bash
set GH_TOKEN=ghp_xxxxxxxxxxxxxxxx   # Windows CMD
npm run publish
```
Bu, `.exe` + `latest.yml` dosyalarını otomatik olarak yeni bir **Release**'e yükler.
`latest.yml` sayesinde kurulu uygulamalar **kendiliğinden güncellenir**.

**B) Elle:**
`npm run dist` ile ürettiğin `dist\AllyFiloManagement-Setup.exe` dosyasını
GitHub'da **Releases → Draft a new release** ile yükle. (Otomatik güncelleme
için `dist\latest.yml` dosyasını da aynı release'e ekle.)

### Maile gömülecek sabit indirme linki

```
https://github.com/KULLANICI_ADIN/ally-filo-management/releases/latest/download/AllyFiloManagement-Setup.exe
```

Bu adres **her zaman en son sürümü** indirir (dosya adı sabit). Bu linki
uygulamadaki **Ayarlar → "Uygulamayı indir / aç" bağlantısı** alanına yapıştır;
mailde indirme butonu olarak çıkar.

## 4) Yeni sürüm çıkarma

`package.json` içindeki `version`'ı artır (örn. 1.0.1) → `npm run publish`.
Kurulu uygulamalar açılışta yeni sürümü indirir, kapanışta kurar.

---

## Notlar
- İmzasız .exe olduğu için Windows SmartScreen ilk açılışta uyarı verebilir:
  "Daha fazla bilgi → Yine de çalıştır" ile geçilir. (Kod imzalama sertifikası
  alınırsa bu uyarı kalkar — opsiyonel.)
- Simge eklemek için: `build/icon.ico` (256x256) koy ve `package.json`
  `build.win.icon` alanına yolunu yaz.
- İndirme linkinin ofiste çalışması için ağın `github.com` ve
  `objects.githubusercontent.com` adreslerine izin vermesi gerekir.
