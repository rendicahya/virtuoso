# Virtuoso 🎹

A 3D piano rhythm game for the browser, inspired by classic piano performance games. Notes fall down a glowing highway. Hit them in time and *you* play the melody on a real grand piano while the orchestra plays along. Notes you miss stay silent.

Built with **Svelte 5**, **three.js** (bloom, particles, stage lights), and **Tone.js** (sampled Salamander Grand Piano). It's frontend-only and deploys to GitHub Pages.

## Play

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
```

| Difficulty | Keys | What you play |
|---|---|---|
| Easy | `D F J K` | The main melody notes |
| Normal | `S D F J K L` | The full melody |
| Hard | `A S D F J K L ;` | Melody + harmony chords + the bass on each downbeat |

Lanes follow pitch from low (left) to high (right), like a keyboard. Long notes are holds. `Esc` pauses. Touch works on mobile: tap the lanes.

Every difficulty sounds like the complete song. Notes the chart leaves out are played automatically.

Virtuoso is a PWA: install it from the browser ("Install app" / "Add to Home Screen"), and after the first visit it plays fully offline. The app, songs and piano samples are all precached. Icons in `public/` are generated from `public/icon.svg` with `npx @vite-pwa/assets-generator@1.0.2`.

## Setlist

| # | Song | Composer | Levels (E/N/H) |
|---|---|---|---|
| 1 | Moonlight Promise | Virtuoso Original | 2 / 3 / 4 |
| 2 | Paper Hearts | Virtuoso Original | 2 / 3 / 4 |
| 3 | Until the Last Rain | Virtuoso Original | 2 / 3 / 4 |
| 4 | Laskar Pelangi | Nidji | 2 / 3 / 5 |
| 5 | Menghitung Hari | Krisdayanti | 2 / 3 / 5 |
| 6 | Tercipta Untukku | Ungu | 3 / 3 / 6 |
| 7 | Cinta Ini Membunuhku | D'Masiv | 3 / 4 / 5 |
| 8 | Dan… | Sheila on 7 | 3 / 4 / 5 |
| 9 | Januari | Glenn Fredly | 2 / 4 / 5 |
| 10 | Kasih Tak Sampai | Padi | 2 / 4 / 5 |
| 11 | Kau Masih Kekasihku | Naff | 2 / 4 / 5 |
| 12 | Kisah Cintaku | Chrisye | 3 / 4 / 5 |
| 13 | Manusia Bodoh | ADA Band | 2 / 4 / 5 |
| 14 | Puisi | Jikustik | 2 / 4 / 5 |
| 15 | Pupus | Dewa 19 | 2 / 4 / 5 |
| 16 | Rahasia Hati | Element | 2 / 4 / 5 |
| 17 | Terlalu Cinta | Rossa | 2 / 4 / 5 |
| 18 | Golden Hour | Virtuoso Original | 3 / 4 / 6 |
| 19 | Kenangan Terindah | Samsons | 3 / 4 / 6 |
| 20 | Matahariku | Agnes Monica | 3 / 4 / 6 |
| 21 | Mungkin Nanti | Peterpan | 2 / 4 / 6 |
| 22 | Sephia | Sheila on 7 | 2 / 4 / 6 |
| 23 | Terima Kasih Cinta | Afgan | 2 / 4 / 6 |
| 24 | Cinta Terakhir | Ari Lasso | 2 / 4 / 7 |
| 25 | Sempurna | Andra and the Backbone | 2 / 4 / 7 |
| 26 | Terlalu Manis | Slank | 3 / 4 / 7 |
| 27 | City Lights '85 | Virtuoso Original | 3 / 5 / 6 |
| 28 | Hapus Aku | Nidji | 3 / 5 / 6 |
| 29 | Sandaran Hati | Letto | 2 / 5 / 6 |
| 30 | 11 Januari | GIGI | 3 / 5 / 6 |
| 31 | Ada Apa Denganmu | Peterpan | 3 / 5 / 7 |
| 32 | Apa Artinya Cinta | Melly Goeslaw & Ari Lasso | 2 / 5 / 7 |
| 33 | Kangen | Dewa 19 | 3 / 5 / 7 |
| 34 | Teman Tapi Mesra | Ratu | 3 / 5 / 7 |
| 35 | Ruang Rindu | Letto | 2 / 5 / 8 |
| 36 | Jujur | Radja | 2 / 6 / 7 |
| 37 | Neon Skyline | Virtuoso Original | 3 / 7 / 12 |

### Adding your own songs

- **In the game:** use **Import MIDI** on the song-select screen. Pick the melody track; the other tracks become the accompaniment. Turn on "top voice" for single-track piano MIDIs. Imports are saved in the browser's localStorage.
- **From a MIDI file, built in:** put the file in `scripts/midi/`, add an entry to `SONGS` in `scripts/midi-to-song.mjs`, run `node scripts/midi-to-song.mjs`, then add a small song file like `src/lib/songs/sephia.ts`. For a band MIDI, the `band()` helper takes the vocal track (the one whose notes line up with the karaoke lyrics) plus instrumental fills for intros and solos; leave out the accompaniment tracks and it picks the piano-friendly parts (keys, clean guitars, bass) on its own.
- **In code:** add a file in `src/lib/songs/` using the compact notation in `src/lib/notation.ts`, then register it in `src/lib/songs/index.ts`.

```ts
seq('E5:1 D#5 E5 B4 D5 C5 | A4:2 r:1 C4:1 E4 A4 |', { unit: 0.25, bar: 1.5 })
```

`:n` is the duration in units (it carries over to following notes). `r` is a rest, `+` builds a chord, and `|` is a bar line. Bar lines are checked, so a miscounted bar throws an error.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Credits

- Piano samples: [Salamander Grand Piano](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, CC-BY 3.0, via [Tone.js](https://github.com/Tonejs/audio).
- The Indonesian pop songs are converted from band MIDI arrangements in `scripts/midi/`. The songs' rights belong to their writers and publishers.
- "Moonlight Promise", "Paper Hearts", "Until the Last Rain", "Golden Hour", "City Lights '85" and "Neon Skyline" are original compositions for this project.
