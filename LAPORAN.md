# Laporan pembaruan

## Diterapkan
- Tentara 3D (10/16/24/32 sesuai grafis) dengan tekstur atlas: seragam, celana, rompi, ransel, helm, balaklava, sarung tangan, sepatu, pelindung lutut.
- Jaga, patroli, mengobrol, duduk, melihat sekitar. Bereaksi pada drone: menoleh, radio, alarm, berlindung. Suara langkah dan radio.
- Peta 500 x 500 m: hutan instanced, semak, rumput, batu, bukit di area luar, sungai, jalan tanah, perkemahan, pos jaga, gudang, angin.
- Siang-malam, kabut, exposure, suara burung.
- FPV: baling-baling kiri-kanan berputar sesuai throttle, modul sensor nonaktif, vignette.
- Drone jatuh lalu NO SIGNAL (tabrakan, baterai, gangguan teknis). Menu jeda, Low/Medium/High/Ultra, joystick terlihat.

## Bug diperbaiki
- Intro crash karena selisih waktu negatif (kesalahan versi pertama; sudah diperbaiki di ZIP Anda, dipertahankan).
- Saat meninjau kode baru: replay intro dari jeda membeku; preset Low bisa menyisakan tabrakan pohon tak terlihat.

## Hasil uji
- `node --check` dan `npm run build`: lolos.
- Uji asap di Node dengan Three.js dan DOM tiruan (intro, terbang, jeda, NO SIGNAL, menu): tanpa error.
- BELUM diuji di browser atau Android asli. Tampilan, FPS, dan rasa kontrol belum terverifikasi.

## Belum selesai
- Foto wajah dari atlas tidak dipasang: terlihat seperti orang sungguhan, dan saya tidak menempelkannya pada karakter berseragam militer. Wajah digambar oleh kode memakai tekstur kulit atlas.
- Karakter memakai sendi bertingkat, bukan skinned mesh realistis.
- Fisheye dan motion blur asli, LOD model bertingkat, pathfinding NPC, dan tabrakan drone dengan tentara.
