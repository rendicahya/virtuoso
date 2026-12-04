import type { Song } from '../types.ts';
import moonlightPromise from './moonlightPromise.ts';
import untilTheLastRain from './untilTheLastRain.ts';
import entertainer from './entertainer.ts';
import neonSkyline from './neonSkyline.ts';
import paperHearts from './paperHearts.ts';
import cityLights85 from './cityLights85.ts';
import goldenHour from './goldenHour.ts';
import mapleLeafRag from './mapleLeafRag.ts';
import apaArtinyaCinta from './apaArtinyaCinta.ts';

/** Built-in setlist, roughly ordered from gentlest to most demanding. */
export const BUILTIN_SONGS: Song[] = [
  moonlightPromise,
  paperHearts,
  untilTheLastRain,
  goldenHour,
  cityLights85,
  apaArtinyaCinta,
  entertainer,
  neonSkyline,
  mapleLeafRag,
];
