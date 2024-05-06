// store.js
import { writable } from 'svelte/store';

export const albumName = writable('');
export const elementName = writable('');
export const currentAudioSource = writable('');
export const selectedArtistsStore = writable();
export const currentAudioTime = writable();
export let selectedInstrumental = writable();
export let selectedTracks = writable();
export let trackIndex = writable();
export const selectedInstrumantalImg = writable();
export const isPlayingStore = writable(false);
