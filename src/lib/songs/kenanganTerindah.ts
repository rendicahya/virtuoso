import data from './data/kenanganTerindah.json' with { type: 'json' };
import { defineSong, unpack } from './define.ts';

export default defineSong(
  {
    id: 'kenanganTerindah',
    title: 'Kenangan Terindah',
    artist: 'Samsons',
    year: '2006',
    tag: 'Pop',
    key: 'E♭ major',
    bpm: 125,
    beatsPerBar: 4,
    barOffset: 0,
    hue: 260,
    mood: 'Tender · Pop ballad',
    blurb: 'Letting go with gratitude — the sweetest memory, sung over piano and strings.',
    previewBeat: 170,
  },
  // Converted from a band MIDI in scripts/midi/: the vocal line is the melody; instrumental fills cover the solos.
  () => ({ melody: unpack(data.melody), accomp: unpack(data.accomp) }),
);
