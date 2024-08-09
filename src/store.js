// store.js
import { writable } from 'svelte/store';
//import VideoPlayer from './components/VideoPlayer.svelte';

export const albumName = writable();
export const currentAlbum = writable();
export const currentTrack = writable();
export const trackIndex = writable();
export const currentAudioSource = writable();
export const selectedArtistsStore = writable();
export const currentAudioTime = writable();
export const selectedTrack = writable();
export const isPlayingStore = writable(false);
export const showPlayer = writable(false);

