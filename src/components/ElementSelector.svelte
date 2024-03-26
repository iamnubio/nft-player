<script>
  import { onMount } from "svelte";
  import { currentAudioSource, selectedArtistsStore, selectedInstrumantalImg, isPlayingStore, selectedInstrumental } from "../store";
  import { artists } from "../lib/artists";
  import { instrumentals } from "../lib/instrumentals";
  import MultiTrack from "./MultiTrack.svelte";
  import "@fontsource/material-symbols-outlined";
  import Visualizer from "./Visualizer.svelte";
  let trackPlaying = false;

  export let selectedArtists = [];
  export let songConfiguration = [];
  $selectedArtistsStore = selectedArtists;
  $isPlayingStore = trackPlaying;

  export function toggleArtistSelection(artist) {
    const index = selectedArtists.findIndex((a) => a.id === artist.id);
    if (index !== -1) {
      selectedArtists.splice(index, 1);
    } else if (selectedArtists.length < 3) {
      selectedArtists = [...selectedArtists, artist];
    }
  }
  export function selectInstrumental(instrumental) {
    $selectedInstrumental = instrumental;
    currentAudioSource.set(instrumental);
    trackPlaying = false;

  }

  function randomizeSelection() {
    const shuffledArtists = [...artists].sort(() => 0.5 - Math.random());
    selectedArtists = shuffledArtists.slice(
      0,
      Math.floor(Math.random() * 3) + 1,
    ); // Select 1 to 3 artists randomly

    selectedArtists = [...selectedArtists];
    $selectedArtistsStore = selectedArtists;

    const randomInstrumentalIndex = Math.floor(
      Math.random() * instrumentals.length,
    );
    selectedInstrumental.set(instrumentals[randomInstrumentalIndex]);
    currentAudioSource.set($selectedInstrumental.baseAudio);
    selectedInstrumantalImg.set($selectedInstrumental.baseImage);
    trackPlaying = false;
    
  }

  function updateSongConfiguration() {
    songConfiguration = selectedArtists.map((artist) => {
      const verses = artist.verses.slice(
        0,
        selectedArtists.length === 1 ? 2 : 1,
      );
      return { artist: artist, verses: verses };
    });
  }

  $: if (selectedArtists.length > 0 || $selectedInstrumental) {
    updateSongConfiguration();
  }
  $: if ($selectedInstrumental) {
    updateSongConfiguration()
  }

  function toggleAllTracks() {
    isPlayingStore.update((state) => !state);
    if (trackPlaying === false) {
          trackPlaying = true; 
      } else { 
          trackPlaying = false; 
      } 
  }

  onMount(async () => {

    randomizeSelection();
  });

</script>
 
<div class="elements" >
 
  <div class=""> <!-- Artist Selection --> 
    <h2>Select Artists (up to 3)</h2>
    {#each artists as artist}
      <button class="elementsBtn" on:click={() => toggleArtistSelection(artist)} >
        {artist.name}
        {selectedArtists.find((a) => a.id === artist.id) ? "✓" : ""}
      </button>
    {/each}
  </div>

  <div class=""><!-- Instrumental Selection --> 
    <h2>Select an Instrumental</h2>
    {#each instrumentals as instrumental}
      <button
        class="elementsBtn"
        on:click={() => selectInstrumental(instrumental)}
      >
        {instrumental.name}
        {$selectedInstrumental === instrumental ? "✓" : ""}
      </button>
    {/each}
  </div>

  <div class=""><!-- Display Selection with Grid of Circular Images -->
        <div class="grid grid-cols-4 ">
          <div class="grid grid-cols-3 ">
            
          <button id="playAllBtn" class="randomBtn" on:click={toggleAllTracks}>
          <span class="material-symbols-outlined">{trackPlaying ? "pause" : "play_arrow"}
          </span>
        </button>
        <button class="randomBtn" on:click={randomizeSelection}>Randomize</button>
      </div>
  </div>
    {#if selectedArtists.length > 0 && selectedInstrumental}
      <div class="song-image-container" style="background-image: url({$selectedInstrumental.baseImage});" >
        {#each selectedArtists as artist}
          <div
            class="artist-image"
            style="background-image: url({artist.logo});"
          ></div>
        {/each}     
      </div>
    {/if}
  </div>

  <div class="trackelements grid grid-cols-1"><!-- Display the song configuration -->
    {#if songConfiguration.length > 0 && $selectedInstrumental}
      <div>
          {#each songConfiguration as { artist, verses }}
              <MultiTrack artistlogo={artist.logo} bind:baseAudio={verses} />
            <br />
          {/each}
      </div>
    {/if}
              <MultiTrack artistlogo={$selectedInstrumantalImg} baseAudio={$currentAudioSource} />

 
  </div>

</div>
{#if $currentAudioSource}
 <div>
    <Visualizer audioPlayer={$currentAudioSource} />
  </div>
  {/if}
<style>

  .elements {
    width: 900px;
    display: flex;
    background-color: black;
    opacity: 85%;
    color: #ccc;
  }
 
  .elementsBtn {
    width: auto;
    border-radius: 1px;
    border: none;
    padding: 0.6em 1.2em;
    font-size: 0.8em;
    font-family: inherit;
    /* background-color: #d4d4d466; */
    cursor: pointer;
    color: rgb(255, 239, 95);
  }
  .trackelements {
    min-width: fit-content;
  }
  .randomBtn {
    font-family: "Material Symbols Outlined";
    font-size: medium;
  }
  .song-image-container {
    margin: 10px;
    position: relative;
    /* width: 400px; */
    height: 400px;
    background-size: cover;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }
  .artist-image {
    width: 90px; /* Adjust size as needed */
    height: 90px; /* Adjust size as needed */
    border-radius: 50%;
    margin: 5px;
    background-size: cover;
    border: 2px solid white; /* Optional: adds a border around the circular images */
  }
  /* Do an horizontal flip on button click */
  .flip-it {
    transform: rotateY(180deg);
  }
  /* Position the front and back side */
  .flip-elements-front,
  .flip-elements-back {
    position: absolute;
    -webkit-backface-visibility: hidden; /* Safari */
    backface-visibility: hidden;
  }

  /* Style the front side */
  .flip-elements-front {
    color: black;
    display: flex;
    justify-content: center;
  }

  @keyframes revealTextSlowly {
    to {
      color: white;
    }
  }

  .conceal-answer {
    animation: revealTextSlowly 0.3s forwards;
  }

  /* Style the back side */
  .flip-elements-back {
    color: white;
    transform: rotateY(180deg);
    height: 560px;
    overflow: visible;
  }
</style>
