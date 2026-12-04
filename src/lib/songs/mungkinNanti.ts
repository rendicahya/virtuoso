import data from './data/mungkinNanti.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'mungkin-nanti',
    title: 'Mungkin Nanti',
    artist: 'Peterpan',
    year: '2003',
    tag: 'Pop',
    key: 'A major',
    bpm: 116,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 28,
    mood: 'Wistful · Pop Rock',
    blurb: 'A bittersweet goodbye over a chiming guitar riff, with a soaring chorus and a fiery guitar solo.',
    previewBeat: 116,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
