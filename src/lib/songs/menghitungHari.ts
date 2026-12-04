import data from './data/menghitungHari.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'menghitungHari',
    title: 'Menghitung Hari',
    artist: 'Krisdayanti',
    year: '1998',
    tag: 'Pop',
    key: 'G major',
    bpm: 62,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 300,
    mood: 'Lonely · Ballad',
    blurb: 'Counting the days until a loved one returns, in a classic diva ballad.',
    previewBeat: 99,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
