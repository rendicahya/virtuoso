import data from './data/cintaIniMembunuhku.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'cinta-ini-membunuhku',
    title: 'Cinta Ini Membunuhku',
    artist: 'D\'Masiv',
    year: '2008',
    tag: 'Pop',
    key: 'A minor',
    bpm: 146,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 0,
    mood: 'Intense · Pop Rock',
    blurb: 'Fast, driving pop rock about a love that hurts, with a punchy guitar solo.',
    previewBeat: 196,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
