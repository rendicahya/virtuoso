import data from './data/kasihTakSampai.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'kasih-tak-sampai',
    title: 'Kasih Tak Sampai',
    artist: 'Padi',
    year: '2001',
    tag: 'Pop',
    key: 'D major',
    bpm: 144,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 190,
    mood: 'Yearning · Ballad',
    blurb: 'Love that never arrives: a harp-lit ballad that ends with a choir humming the theme.',
    previewBeat: 184,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
