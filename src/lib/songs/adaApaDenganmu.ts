import data from './data/adaApaDenganmu.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'adaApaDenganmu',
    title: 'Ada Apa Denganmu',
    artist: 'Peterpan',
    year: '2004',
    tag: 'Pop',
    key: 'D major',
    bpm: 110,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 8,
    mood: 'Restless · Pop rock',
    blurb: 'Driving guitar riffs and a question that will not let go — what happened to you?',
    previewBeat: 107,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
