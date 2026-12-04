import data from './data/terlaluCinta.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'terlaluCinta',
    title: 'Terlalu Cinta',
    artist: 'Rossa',
    year: '2006',
    tag: 'Pop',
    key: 'A♭ major',
    bpm: 115,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 330,
    mood: 'Aching · Ballad',
    blurb: 'A piano-led confession of loving someone far too much to let go.',
    previewBeat: 105,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
