import data from './data/dan.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'dan',
    title: 'Dan…',
    artist: 'Sheila on 7',
    year: '1999',
    tag: 'Pop',
    key: 'G major',
    bpm: 120,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 32,
    mood: 'Wistful · Pop rock',
    blurb: 'A gentle goodbye to a love that ended too soon, carried by chiming jazz guitars.',
    previewBeat: 238,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
