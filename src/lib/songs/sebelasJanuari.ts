import data from './data/sebelasJanuari.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'sebelasJanuari',
    title: '11 Januari',
    artist: 'GIGI',
    year: '2007',
    tag: 'Pop',
    key: 'B major',
    bpm: 68,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 200,
    mood: 'Grateful · Acoustic',
    blurb: 'An anniversary song for a wedding day, simple and warm on acoustic guitar.',
    previewBeat: 147,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
