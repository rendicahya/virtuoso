import data from './data/kisahCintaku.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'kisahCintaku',
    title: 'Kisah Cintaku',
    artist: 'Chrisye',
    year: '1988',
    tag: 'Pop',
    key: 'C major',
    bpm: 72,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 48,
    mood: 'Nostalgic · Pop',
    blurb: 'A warm, unhurried love story told over electric piano and soft percussion.',
    previewBeat: 106,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
