// store.js
import { writable } from 'svelte/store';
import VideoPlayer from './components/VideoPlayer.svelte';

export const albumName = writable('Agesless Ashes');
export const currentAlbum = writable('default-album');
export const currentTrack = writable('default-track.mp3');
export const trackIndex = writable();
export const currentAudioSource = writable();
export const selectedArtistsStore = writable();
export const currentAudioTime = writable();
export const selectedTrack = writable();
export const isPlayingStore = writable(false);
export const showPlayer = writable(false);

