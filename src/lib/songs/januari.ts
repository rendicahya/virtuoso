import data from './data/januari.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'januari',
    title: 'Januari',
    artist: 'Glenn Fredly',
    year: '2002',
    tag: 'Pop',
    key: 'C minor',
    bpm: 120,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 205,
    mood: 'Heartbroken · Soul Pop',
    blurb: 'A soulful break-up ballad that remembers how it all ended in January.',
    previewBeat: 172,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
