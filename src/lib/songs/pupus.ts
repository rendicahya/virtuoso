import data from './data/pupus.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'pupus',
    title: 'Pupus',
    artist: 'Dewa 19',
    year: '2002',
    tag: 'Pop',
    key: 'G major',
    bpm: 134,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 215,
    mood: 'Heartbroken · Rock ballad',
    blurb: 'An unrequited love laid bare, rising from strings to a soaring guitar-solo finale.',
    previewBeat: 135,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
