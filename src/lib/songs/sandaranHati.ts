import data from './data/sandaranHati.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'sandaranHati',
    title: 'Sandaran Hati',
    artist: 'Letto',
    year: '2005',
    tag: 'Pop',
    key: 'B♭ major',
    bpm: 80,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 150,
    mood: 'Serene · Pop',
    blurb: 'A calm, devoted song about finding a place to rest your heart.',
    previewBeat: 171,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
