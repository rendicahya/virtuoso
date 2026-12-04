import data from './data/puisi.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'puisi',
    title: 'Puisi',
    artist: 'Jikustik',
    year: '2006',
    tag: 'Pop',
    key: 'B major',
    bpm: 85,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 22,
    mood: 'Poetic · Pop',
    blurb: 'A love letter turned into song, framed by piano, woodwinds and strings.',
    previewBeat: 269,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
