// store.js
import { writable } from 'svelte/store';

export const albumName = writable();
export const currentAlbum = writable();
export const currentTrack = writable();

export const randomAlbum = writable();
export const randomTrack = writable();
export const randomAlbumIndex = writable();
export const randomTrackIndex = writable();
export const samplerrImage = writable();
export const samplerrTrack = writable();
export const samplerrTrackURL  = writable();
export const trackIndex = writable();


export const currentAudioSource = writable();
export const selectedArtistsStore = writable();
export const currentAudioTime = writable();
export const currentInstrumental = writable();
export const selectedInstrumental = writable();
export const selectedTrack = writable();
export const selectedInstrumantalImg = writable();
export const isPlayingStore = writable(false);
export const showPlayer = writable(false);
export const showProfile = writable(false);
export const showSamplerr = writable();
export const showElements = writable();
export const currentPage = writable("");

