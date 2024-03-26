<script>
  import { onMount } from "svelte";
  import { albumName, selectedArtistsStore, currentAudioTime, isPlayingStore,selectedInstrumental } from '../store'
  import TimelineSlider from "./TimelineSlider.svelte";
  import VolumeSlider from "./VolumeSlider.svelte";
  import album2 from "../element2.json";
  import "@fontsource/material-symbols-outlined";
  import { Card, Button, Toggle } from 'flowbite-svelte';
  import { instrumentals } from '../lib/instrumentals.js';


   $selectedInstrumental = instrumentals[0]; 
  let hCard = false;
  let albums = [album2];
  let albums_index = 0;
  let selectedalbum = albums[albums_index][albums_index]
  let albumname = selectedalbum.Album;
  let selectedAlbum = albumname;
  let tracks = albums[albums_index] ;
  let trackPlaying = false;    
  let volumemuted = false;
  let volume = 0.5;
  let volumeSliderValue = 0;
  let maxVolume = 100;
  let audioPlayer;
  let timeline = 0;
  let sliderValue = 0;
  let duration;
  let trackLoaded = false;
  let audioSrc;
  let trackindex;
  let title = "";
  let artist = "";
  let album = "";
  let lyrics;
  let lyricsURL;
  let image;
  

  export let baseAudio;
  export let artistlogo;

  $: if (selectedAlbum) {
  albumName.set(selectedalbum.Album);
 
}
$:  {if (audioPlayer) {
  audioPlayer.src = baseAudio;
  audioPlayer.load();} // Reload the audio player to apply the new source    

}


isPlayingStore.subscribe(value => {
  if (audioPlayer) {
    value ? audioPlayer.play() : audioPlayer.pause();
  }
});
  
  export function playPause() {
      if (trackPlaying === false) {
          trackPlaying = true;
          audioPlayer.play();
          navigator.mediaSession.playbackState ="playing";

      } else {
          audioPlayer.pause();
          trackPlaying = false;
          navigator.mediaSession.playbackState = "paused";

      }
  }

  function loadTrack() {      
      audioPlayer.load();
      timeline = 0;

      getLyrics();
      switchTrack();
      // handleLoadedAudio();

      if ("mediaSession" in navigator) {
          navigator.mediaSession.metadata = new MediaMetadata({
          title: "Title",
          artist: "Artist",
          album: "Album",
          artwork: [
          {
              src: "imgURL",                
              type: "image/jpg",
          }
          ],
        });
        navigator.mediaSession.setActionHandler("play", () => {
        playPause();
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        playPause();
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => {
      prevTrack();
      });
      navigator.mediaSession.setActionHandler("nexttrack", () => {
        nextTrack();
      });
      navigator.mediaSession.setActionHandler("seekbackward", () => {
        timeChange(audioPlayer.currentTime - 5);
      });
      navigator.mediaSession.setActionHandler("seekforward", () => {
        timeChange(audioPlayer.currentTime + 5);
      });
            }    
      }


  onMount(() => {
    if ($isPlayingStore) {
    playPause();
  }
      loadTrack();
  });

 
  function format(seconds) {
      const minutes = Math.floor(seconds / 60);
      seconds = Math.floor(seconds % 60);
      if (seconds < 10) {
          seconds = "0" + seconds;
      }
      return `${minutes}:${seconds}`;
  }
  function getPercentage(currentTime) {
      const percentage = (Math.floor(currentTime) / duration) * 100 + "%";
      return percentage;
  }
  function timeChange(sliderValue) {
      timeline = sliderValue;
      $currentAudioTime = timeline

  }
  function switchTrack() {
      if (trackPlaying === true) {
          audioPlayer.play();
      }
  }
   function prevTrack() {
      if (trackindex > 0) {
          trackindex--;
      } else {
          trackindex = tracks.length - 1;
      }
      loadTrack();
      switchTrack();
  }
   function nextTrack() {
      if (trackindex < tracks.length - 1) {
          trackindex++;
      } else {
          trackindex = 0;
      }
      loadTrack();
      switchTrack();
  }
  function changeVolume(volumeSliderValue) {
      volume = volumeSliderValue / 100;
      if (volume === 0) {
          volumemuted = true;
      } else {
          volumemuted = false;
      }
  }
  function muteUnmute() {
      if (volumemuted === true) {
          volumemuted = false;
          volume = 0.5;
      } else {
          volumemuted = true;
          volume = 0;
      }
  }
  async function getLyrics() {
      const l = document.getElementById("lyrics");
      const response = await fetch(lyricsURL);
      const text = await response.text();
      l.innerHTML = text;
  }
  
</script>
  <div id="player" class="player">
   <div class="controls">
      <div id="timeline" class="timeline-slider">
          <div class="timeline">
              <small class="time">{format(timeline)}</small>
              <small class="fulltime">{format(duration)}</small>
          </div>
          <TimelineSlider
              min={0}
              {timeline}
              {trackLoaded}
              {duration}
              {getPercentage}
              {timeChange}
              {sliderValue}
              thumbsliderImage = {artistlogo}
          />
      </div>
      <div id="volume" class="volume-slider">
          <!-- svelte-ignore a11y-no-static-element-interactions -->
          <div class="volume-icon" on:click={muteUnmute} on:keydown={muteUnmute}>
              {#if volume > 0.5}
                  <span class="material-symbols-outlined"> volume_up </span>
              {:else if volume === 0}
                  <span class="material-symbols-outlined"> volume_off </span>
              {:else}
                  <span class="material-symbols-outlined"> volume_down </span>
              {/if}
          </div>
          <VolumeSlider
              min={0}
              max={maxVolume}
              {volume}
              {volumeSliderValue}
              {changeVolume}
          />
      </div>  
      </div>
  </div>

<audio
  id="audioPlayer"
  bind:this={audioPlayer}
  bind:duration
  bind:currentTime={timeline}
  on:ended={nextTrack}
  bind:volume
  hidden
  on:play={() => isPlayingStore.set(true)}
  on:pause={() => isPlayingStore.set(false)}
  
>
  <source src={baseAudio} />
</audio>

<style>
  
  .artist-name {
      margin: 0;
  }
      .btn {
      margin: 1em;
      background: linear-gradient(-60deg, #a7a73df2, #d8c63d);
      border: none;
      box-shadow: 1px 3px 20px 6px rgb(0, 0, 0);
      width: 4em;
      height: 4em;
      border: 0.2em #1c2023 solid;
      border-radius: 50%;
      cursor: pointer;
      color: #eee;
  }
  .prevbtn {
      margin: 1em;
      background: none;
      border: none;
      box-shadow: 1px 3px 20px 6px rgb(0, 0, 0);
      width: 4em;
      height: 4em;
      border: 0.2em #1c2023 solid;
      border-radius: 50%;
  }
  .nextbtn {
      margin: 1em;
      background: none;
      border: none;
      box-shadow: 1px 3px 20px 6px rgb(0, 0, 0);
      width: 4em;
      height: 4em;
      border: 0.2em #1c2023 solid;
      border-radius: 50%;
  }

  .btn:hover {
      box-shadow: 0 0 4px rgb(204, 204, 204);
      background: linear-gradient(60deg, #c79611, #ffff01);

  }

  .btn-main {
      background: none;
  }
  .btn-main:hover {
      background: linear-gradient(60deg, #c79611, #ffff01);
  }
  .btn-main span {
      color: #fff;
  }

  .player {
      margin: auto;
      text-align: center;
      /* padding: 1em; */
      color: #eee;
      /* background-color: rgba(255, 255, 255, 0.447); */
      
  }

  .coverimage {
      max-width: 13em;
      border-radius: 50%;
      box-shadow: 10px 5px 5px rgb(0, 0, 0);
      
  }
  
  .timeline-slider {
      margin: 0em auto;
      max-width: 20em;
  }

  .timeline {
      display: flex;
      justify-content: space-between;
      align-items: center;
  }

  .volume-slider {
      margin: 0 1.5em;
      cursor: pointer;
  }

  .volume-icon {
      margin: 0 0.5em;
      cursor: pointer;
  }

  .volume-icon span {
      font-size: 1.25em;
      padding-top: 0%;
  }

  .dropdown {
      margin: 0 0.5em;
      cursor: pointer;
      appearance: none;
      outline: 0;
      background: #eeeeee00;
      background-image: none;
      color: rgb(218, 218, 218);
      cursor: pointer;
      border: none;
      /* border: 1px solid black;
      border-radius: 3px; */
      width: 80%;
      text-align: center;
      font-size: 1.6em;
      text-transform: uppercase;
  }

  .dropdown:hover {
      box-shadow: 0 0 4px rgb(204, 204, 204);
  }
  .dropdown:active {
      background-color: #00000036;
  }

  .controls {
    border: #1c2023;
      font-family: "Material Symbols Outlined";

      padding: 10px;
      margin: 0px;
      font-size: 0.65em;
      border-radius: 8px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: inset 1px 1px 8px rgba(0, 0, 0, 0.76);
  }



</style>
