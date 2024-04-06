// store.js
import { writable } from 'svelte/store';

export const albumName = writable('');
export const elementName = writable('');
export const currentInstrumental = writable('');
export const selectedArtistsStore = writable();
export const currentAudioTime = writable();
export const selectedInstrumental = writable();
export const selectedInstrumentalsStore = writable();
export const selectedInstrumantalImg = writable();
export const isPlayingStore = writable(false);
