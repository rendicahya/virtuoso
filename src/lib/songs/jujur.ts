import data from './data/jujur.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'jujur',
    title: 'Jujur',
    artist: 'Radja',
    year: '2005',
    tag: 'Pop',
    key: 'A minor',
    bpm: 152,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 0,
    mood: 'Pleading · Pop rock',
    blurb: 'A plea for honesty in love, driven by soaring strings and a brisk band groove.',
    previewBeat: 266,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
