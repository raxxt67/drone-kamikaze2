# Dead Zone FPV

Run: `npm run dev`, then open http://localhost:5173 (needs Python). Build: `npm run build`.
No npm packages to install. Three.js 0.160.0 and the font load from a CDN, so you need to be online.

Controls: left stick / W S A D = climb and turn. Right stick / arrows = fly forward, back, sideways.

GitHub: create an empty repo, then in this folder:
`git init && git add . && git commit -m "First version" && git branch -M main && git remote add origin YOUR_REPO_URL && git push -u origin main`

Vercel: Add New > Project, import the repo, keep the detected settings, Deploy.

Jeda: tombol Pause, Esc, atau P. Tekstur dapat dipotong ulang dengan `tools/extract.py` dan `tools/extract_soldier.py` (butuh Python + Pillow).

Struktur: `src/main.js` (alur, kontrol, UI), `src/world.js` (peta), `src/npc.js` (tentara), `src/audio.js`, `src/save.js`, `public/assets/` (tekstur). Model 3D dibuat oleh kode, jadi tidak ada file model.

Lihat `LAPORAN.md` untuk fitur, hasil uji, dan yang belum selesai.
