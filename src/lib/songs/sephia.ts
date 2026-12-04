import data from './data/sephia.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'sephia',
    title: 'Sephia',
    artist: 'Sheila on 7',
    year: '2000',
    tag: 'Pop',
    key: 'F major',
    bpm: 95,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 286,
    mood: 'Bittersweet · Pop',
    blurb: 'A tender farewell to a secret love, sung over warm strummed guitars and sweeping strings.',
    previewBeat: 156,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
