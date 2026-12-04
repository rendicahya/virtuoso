import data from './data/manusiaBodoh.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'manusiaBodoh',
    title: 'Manusia Bodoh',
    artist: 'ADA Band',
    year: '2004',
    tag: 'Pop',
    key: 'E major',
    bpm: 120,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 196,
    mood: 'Yearning · Pop',
    blurb: 'A lover admits his foolishness in a sweeping, soulful pop ballad.',
    previewBeat: 244,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
