// Converts the MIDI sources in scripts/midi/ into compact song data.
// Run with: node scripts/midi-to-song.mjs
import fs from 'node:fs';
import tonejsMidi from '@tonejs/midi';

const { Midi } = tonejsMidi;

/**
 * melody: which notes of the melody track the player performs.
 *   'all'     — every note (chords and octaves become Hard-mode chords).
 *   'gap'     — the top note of each onset, unless it sits inside a close chord voicing.
 *   'skyline' — the top note of each onset, unless a higher melody note is still sounding.
 * skip: melody-track notes (in source beats) that belong to the accompaniment, e.g. inner-voice figuration.
 * play: [from, to) source-beat sections played back to back, for repeats and cuts.
 * timing: 'seconds' keeps the MIDI's tempo changes (beats are measured at `bpm` from real time).
 * parts: instead of one melodyTrack, [{ track, from, to, melody }] source-beat spans stitched into the melody,
 *   e.g. a piano intro, the vocal line, then an instrumental solo.
 *   min: lowest MIDI note taken from that part (keeps bass notes of a picked guitar in the accompaniment).
 *   transpose: semitones added to that part's notes (e.g. lift a low male vocal an octave above the band).
 * accompTracks: only these tracks become accompaniment (leaves out drums, pads and strings of a band MIDI).
 */

/**
 * A band MIDI whose melody is the vocal track, with instrumental lines (intro, riff, solo) filling the
 * stretches where nobody sings. Vocal track = the one whose onsets line up with the karaoke lyrics.
 */
function band(id, file, bpm, vocal, fills, accompTracks, extra = {}) {
  const sorted = [...fills].sort((a, b) => a.from - b.from);
  const parts = [];
  let at = 0;
  for (const f of sorted) {
    if (f.from > at) parts.push({ track: vocal, from: at, to: f.from, transpose: extra.transpose });
    parts.push({ melody: 'skyline', min: 55, ...f });
    at = f.to;
  }
  if (at < Infinity) parts.push({ track: vocal, from: at, to: Infinity, transpose: extra.transpose });
  return { id, file, timing: 'seconds', bpm, parts, accompTracks, ...extra };
}

const SONGS = [
  // Band arrangement: piano (0), bass (1), vocal line (3), bridge e-piano (17); drums, pads and strings left out.
  {
    id: 'apaArtinyaCinta',
    file: 'apaartinyacinta.mid',
    parts: [
      { track: 0, from: 0, to: 43.5, melody: 'skyline' },
      { track: 3, from: 43.5, to: 234.5 },
      { track: 17, from: 234.5, to: 299.5, melody: 'skyline' },
      { track: 3, from: 299.5, to: 372 },
      { track: 0, from: 372, to: 392, melody: 'skyline' },
      { track: 3, from: 392, to: 434 },
      { track: 0, from: 434, to: Infinity, melody: 'skyline' },
    ],
    accompTracks: [0, 1, 17],
  },
  // Accompaniment keeps the piano-friendly parts (keys, clean/acoustic guitars, bass, harp), never drums or pads.
  band('mungkinNanti', 'PETERPAN/Peterpan-Mungkin nanti.mid', 116, 3, [
    { track: 5, from: 176.6, to: 216 }, // clean-guitar riff
    { track: 6, from: 360.6, to: 393.5 }, // guitar solo
    { track: 5, from: 483, to: Infinity }, // riff outro
  ], [0, 1, 4, 5]),
  band('kangen', 'DEWA 19/Dewa-kangen.mid', 60, 2, [
    { track: 0, from: 0, to: 21 }, // acoustic-guitar intro
    { track: 10, from: 112, to: 129 }, // synth-lead interlude
    { track: 5, from: 214, to: 255 }, // guitar solo
  ], [0, 1, 11]),
  // The vocal is written an octave low; lift it above the guitars.
  band('sephia', 'SELA ON 7/SheilaOn7-Sephia.mid', 95, 1, [], [0, 4, 9, 11], { transpose: 12 }),
  band('kasihTakSampai', 'PADI/Padi-Kasih tak sampai.mid', 144, 2, [
    { track: 0, from: 36, to: 68 }, // harp intro
    { track: 3, from: 451, to: 590 }, // choir hums the theme
  ], [0, 4, 5, 6, 12], { play: [[36, Infinity]] }),
  band('ruangRindu', 'LETTO/Letto-Ruang Rindu.mid', 80, 1, [
    { track: 3, from: 70.5, to: 88 }, // guitar fill
    { track: 3, from: 154, to: 211.5 }, // guitar interlude
    { track: 3, from: 246, to: Infinity }, // guitar outro
  ], [0, 2, 3]),
  band('januari', 'GLEN FREDLY/Glen fredly-Januari.mid', 120, 3, [
    { track: 6, from: 203, to: 252 }, // guitar solo
  ], [0, 2]),
  band('laskarPelangi', 'NIDJIE/Nidji-Laskar pelangi.mid', 90, 3, [], [0, 1, 2]),
  band('terciptaUntukku', 'UNGU/Ungu-Tercipta untukku.mid', 70, 1, [
    { track: 5, from: 0, to: 25.5 }, // guitar intro
    { track: 2, from: 122.5, to: 159.5 }, // nylon-guitar solo
    { track: 3, from: 257.7, to: Infinity }, // piano outro
  ], [0, 2, 3, 4, 5, 9]),
  band('cintaIniMembunuhku', "D'MASIV/D'masiv-Cinta Ini Membunuhku.mid", 146, 3, [
    { track: 20, from: 384, to: 433.7 }, // guitar solo
  ], [15, 17, 18, 22, 23]),
  band('terimaKasihCinta', 'AFGAN/Afgan-Terima Kasih Cinta.mid', 120, 3, [
    { track: 4, from: 318, to: 340.5 }, // bridge melody (nylon guitar)
    { track: 7, from: 340.5, to: 374 }, // guitar solo
    { track: 4, from: 462, to: Infinity }, // guitar outro motif
  ], [0, 1, 2, 4, 6, 8]),
];

const r3 = (x) => Math.round(x * 1000) / 1000;

function pickMelody(notes, mode) {
  if (mode === 'all') return { melody: notes, rest: [] };
  const groups = new Map();
  for (const n of notes) {
    const key = n.beat.toFixed(3);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(n);
  }
  const melody = [];
  const rest = [];
  for (const g of [...groups.values()].sort((a, b) => a[0].beat - b[0].beat)) {
    g.sort((a, b) => b.midi - a.midi);
    const top = g[0];
    const isMelody =
      mode === 'gap'
        ? g.length === 1 || top.midi - g[1].midi >= 7
        : !melody.some((m) => m.beat < top.beat && m.beat + m.beats > top.beat + 0.01 && m.midi > top.midi);
    if (isMelody) melody.push(top);
    rest.push(...(isMelody ? g.slice(1) : g));
  }
  return { melody, rest };
}

for (const song of SONGS) {
  const midi = new Midi(fs.readFileSync(new URL(`./midi/${song.file}`, import.meta.url)));
  const ppq = midi.header.ppq;
  const toBeat = song.timing === 'seconds' ? (sec) => (sec * song.bpm) / 60 : null;
  const sections = song.play ?? [[0, Infinity]];
  const melody = [];
  const accomp = [];
  midi.tracks.forEach((track, i) => {
    const notes = track.notes.map((n) =>
      toBeat
        ? { beat: toBeat(n.time), beats: toBeat(n.duration), midi: n.midi, vel: n.velocity }
        : { beat: n.ticks / ppq, beats: n.durationTicks / ppq, midi: n.midi, vel: n.velocity },
    );
    let melodyNotes = [];
    if (song.parts) {
      const taken = new Set();
      for (const part of song.parts.filter((p) => p.track === i)) {
        const span = notes.filter((n) => n.beat >= part.from && n.beat < part.to && n.midi >= (part.min ?? 0));
        const picked = pickMelody(span, part.melody ?? 'all').melody;
        melodyNotes.push(...picked.map((n) => ({ ...n, midi: n.midi + (part.transpose ?? 0) })));
        picked.forEach((n) => taken.add(n));
      }
      if (!song.accompTracks || song.accompTracks.includes(i)) {
        accomp.push(...place(notes.filter((n) => !taken.has(n)), sections, 0.5));
      }
    } else if (i === song.melodyTrack) {
      const kept = song.skip ? notes.filter((n) => !song.skip(n)) : notes;
      const picked = pickMelody(kept, song.melody);
      melodyNotes = picked.melody;
      const rest = [...picked.rest, ...notes.filter((n) => !kept.includes(n))];
      accomp.push(...place(rest, sections, song.melody === 'all' ? 0.5 : 0.45));
    } else if (!song.accompTracks || song.accompTracks.includes(i)) {
      accomp.push(...place(notes, sections, 0.5));
    }
    melody.push(...place(melodyNotes, sections, 0.78));
  });
  const pack = (list) =>
    list.sort((a, b) => a.beat - b.beat || b.midi - a.midi).map((n) => [r3(n.beat), r3(n.beats), n.midi, r3(n.vel)]);
  const out = { melody: pack(melody), accomp: pack(accomp) };
  fs.writeFileSync(new URL(`../src/lib/songs/data/${song.id}.json`, import.meta.url), JSON.stringify(out));
  console.log(`${song.id}: ${out.melody.length} melody, ${out.accomp.length} accomp, ${r3(out.melody.at(-1)[0])} beats`);
}

/** Lays the [from, to) sections end to end, scaling velocity. */
function place(notes, sections, velScale) {
  const out = [];
  let offset = 0;
  for (const [from, to] of sections) {
    for (const n of notes) {
      if (n.beat < from || n.beat >= to) continue;
      out.push({ ...n, beat: n.beat - from + offset, beats: Math.min(n.beats, to + 2 - n.beat), vel: n.vel * velScale });
    }
    offset += to - from;
  }
  return out;
}
