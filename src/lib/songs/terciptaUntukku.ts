import data from './data/terciptaUntukku.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'tercipta-untukku',
    title: 'Tercipta Untukku',
    artist: 'Ungu',
    year: '2000s',
    tag: 'Pop',
    key: 'E major',
    bpm: 70,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 268,
    mood: 'Devoted · Power Ballad',
    blurb: 'A devoted power ballad with a lyrical nylon-guitar solo and a quiet piano ending.',
    previewBeat: 80,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
