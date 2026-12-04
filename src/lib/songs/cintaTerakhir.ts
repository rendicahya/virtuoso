import data from './data/cintaTerakhir.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'cintaTerakhir',
    title: 'Cinta Terakhir',
    artist: 'Ari Lasso',
    year: '2006',
    tag: 'Pop',
    key: 'C major',
    bpm: 70,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 340,
    mood: 'Devoted · Ballad',
    blurb: 'A vow of a last and only love, from a quiet piano intro to a fiery guitar solo.',
    previewBeat: 55,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
