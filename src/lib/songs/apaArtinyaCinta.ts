import data from './data/apaArtinyaCinta.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'apa-artinya-cinta',
    title: 'Apa Artinya Cinta',
    artist: 'Melly Goeslaw & Ari Lasso',
    year: '2005',
    tag: 'Pop',
    key: 'C minor',
    bpm: 109.9,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 350,
    mood: 'Romantic · Duet',
    blurb: 'An Indonesian love-ballad duet: a wistful piano intro, a soaring two-voice chorus and a sparkling e-piano bridge.',
    previewBeat: 44,
  },
  // Full song from a user-supplied band MIDI: the vocal line is the melody, piano, e-piano and bass accompany.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
