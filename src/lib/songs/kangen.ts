import data from './data/kangen.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'kangen',
    title: 'Kangen',
    artist: 'Dewa 19',
    year: '1992',
    tag: 'Pop',
    key: 'D major',
    bpm: 60,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 212,
    mood: 'Longing · Rock Ballad',
    blurb: 'The classic Indonesian rock ballad of missing someone: gentle acoustic picking that builds to a crying guitar solo.',
    previewBeat: 129,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
