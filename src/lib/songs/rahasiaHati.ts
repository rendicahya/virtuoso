import data from './data/rahasiaHati.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'rahasiaHati',
    title: 'Rahasia Hati',
    artist: 'Element',
    year: '2002',
    tag: 'Pop',
    key: 'A major',
    bpm: 72,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 270,
    mood: 'Secret · Pop',
    blurb: 'A hidden crush finally confessed, over bright acoustic piano.',
    previewBeat: 135,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
