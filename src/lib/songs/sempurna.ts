import data from './data/sempurna.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'sempurna',
    title: 'Sempurna',
    artist: 'Andra and the Backbone',
    year: '2007',
    tag: 'Pop',
    key: 'E major',
    bpm: 95,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 175,
    mood: 'Adoring · Pop rock',
    blurb: 'A heartfelt ode to a perfect partner over rolling acoustic guitars.',
    previewBeat: 122,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
