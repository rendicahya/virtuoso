import data from './data/ruangRindu.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'ruang-rindu',
    title: 'Ruang Rindu',
    artist: 'Letto',
    year: '2006',
    tag: 'Pop',
    key: 'D major',
    bpm: 80,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 160,
    mood: 'Gentle · Acoustic',
    blurb: 'A soft, flowing love song carried by piano and nylon-string guitar.',
    previewBeat: 136,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
