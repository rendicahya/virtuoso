import data from './data/temanTapiMesra.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'temanTapiMesra',
    title: 'Teman Tapi Mesra',
    artist: 'Ratu',
    year: '2005',
    tag: 'Pop',
    key: 'F major',
    bpm: 125,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 318,
    mood: 'Playful · Pop',
    blurb: 'The cheeky, catchy anthem of being more than friends — but not quite lovers.',
    previewBeat: 120,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
