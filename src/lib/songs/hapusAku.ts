import data from './data/hapusAku.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'hapusAku',
    title: 'Hapus Aku',
    artist: 'Nidji',
    year: '2006',
    tag: 'Pop',
    key: 'G major',
    bpm: 65,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 185,
    mood: 'Melancholy · Alt rock',
    blurb: 'A painful request to be erased from memory, rising to an anthemic chorus.',
    previewBeat: 120,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
