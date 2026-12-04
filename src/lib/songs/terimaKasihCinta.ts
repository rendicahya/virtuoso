import data from './data/terimaKasihCinta.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'terima-kasih-cinta',
    title: 'Terima Kasih Cinta',
    artist: 'Afgan',
    year: '2008',
    tag: 'Pop',
    key: 'C major',
    bpm: 120,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 320,
    mood: 'Grateful · Pop Ballad',
    blurb: 'A smooth, heartfelt thank-you to love, with a soaring bridge and guitar solo.',
    previewBeat: 272,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
