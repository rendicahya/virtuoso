import data from './data/kauMasihKekasihku.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'kauMasihKekasihku',
    title: 'Kau Masih Kekasihku',
    artist: 'Naff',
    year: '2006',
    tag: 'Pop',
    key: 'G major',
    bpm: 70,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 235,
    mood: 'Faithful · Ballad',
    blurb: 'Still my love after all this time — a slow-burning ballad with a guitar solo.',
    previewBeat: 112,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
