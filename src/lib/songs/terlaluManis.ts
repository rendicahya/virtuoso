import data from './data/terlaluManis.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'terlaluManis',
    title: 'Terlalu Manis',
    artist: 'Slank',
    year: '1991',
    tag: 'Pop',
    key: 'G major',
    bpm: 65,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 28,
    mood: 'Bittersweet · Rock',
    blurb: 'A memory too sweet to forget, with harmonica and laid-back guitars.',
    previewBeat: 118,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
