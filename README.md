# CineBook Tracker

Modern React Native + Expo + TypeScript portfolyo projesi. Uygulama; film/dizi içeriklerini ve kitapları API'den çeker, arama yapar, detay ekranı gösterir ve favorileri cihazda saklar.

## Özellikler

- Film/dizi keşfi: TVMaze API
- Kitap keşfi: Open Library Search API
- Anlık arama + debounce
- Detay ekranı
- Favorilere ekleme / çıkarma
- AsyncStorage ile kalıcı favoriler
- React Query ile cache ve loading/error yönetimi
- TypeScript typed navigation
- Dark, premium, neon-card UI
- API key gerektirmeden çalışır

## Kurulum

> Node.js 20.19+ önerilir. Expo SDK 55, React Native 0.83 ve React 19.2 hedeflenmiştir.

```bash
npm install
npx expo install --fix
npm run start
```

Sonra Expo Go ile QR kodu okut veya emülatörde aç:

```bash
npm run android
# veya
npm run ios
```

## Proje Yapısı

```txt
src/
  api/                  API client ve mapper katmanı
  components/           Tekrar kullanılabilir UI componentleri
  features/favorites/   Favori context + storage yönetimi
  hooks/                Query ve debounce hookları
  navigation/           Stack + tab navigasyon
  screens/              Home, Search, Favorites, Detail ekranları
  theme/                Renk, spacing, radius, typography tokenları
  types/                Media ve navigation tipleri
  utils/                Yardımcı fonksiyonlar
```

## Öğrenme Notları

Bu proje özellikle şu konuları göstermek için hazırlandı:

- React Native component mimarisi
- React Navigation stack + bottom tabs
- TanStack Query v5 object syntax
- AsyncStorage ile local persistence
- TypeScript union types ve route typing
- API response mapping
- Loading / error / empty state kalıpları
- GitHub için düzenli mimari ve README

## GitHub Commit Önerisi

```bash
git init
git add .
git commit -m "Initial Expo TypeScript setup"
git checkout -b feature/media-discovery
git add .
git commit -m "Add CineBook media discovery app"
```
