import data from './data/laskarPelangi.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'laskar-pelangi',
    title: 'Laskar Pelangi',
    artist: 'Nidji',
    year: '2008',
    tag: 'Pop',
    key: 'A♭ major',
    bpm: 90,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 48,
    mood: 'Uplifting · Anthem',
    blurb: 'A joyful anthem about chasing your dreams, driven by a bright banjo riff.',
    previewBeat: 180,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
