<script>
  import { onMount } from "svelte";
  import { currentAudioSource, selectedArtistsStore, selectedInstrumantalImg, isPlayingStore, selectedInstrumental } from "../store";
  import { artists } from "../lib/artists";
  import { instrumentals } from "../lib/instrumentals";
  import MultiTrack from "./MultiTrack.svelte";
  import "@fontsource/material-symbols-outlined";
  import Visualizer from "./Visualizer.svelte";
  import { Card } from "flowbite-svelte";
  let trackPlaying = false;
  let versesPath = '/audio/verses/';
  let artistlogoPath = '/images/logos/';
  let instrumantalsImgPath = '/images/instrumentals/';
  let instrumantalsAudioPath = '/audio/instrumentals/';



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
    const index = selectedArtists.findIndex((a) => a.id === instrumental.id);
    $selectedInstrumental = instrumental;
    currentAudioSource.set($selectedInstrumental);
    trackPlaying = false;
  }

  function selectRandomInstrumentalbaseAudio() {
  // Select a random instrumental
  const randomInstrumentalIndex = Math.floor(Math.random() * instrumentals.length);
  const randomInstrumental = instrumentals[randomInstrumentalIndex];

  let randombaseAudio;

  // Check if there are more than one track in the baseAudio
  if (randomInstrumental.baseAudio.length > 1) {
    // Select a random track from the selected instrumental's baseAudio
    const randomTrackIndex = Math.floor(Math.random() * randomInstrumental.baseAudio.length);
    randombaseAudio = randomInstrumental.baseAudio[randomTrackIndex].trim();
  } else {
    // If there's only one track, select it
    randombaseAudio = randomInstrumental.baseAudio[0].trim();
  }
  
  console.log(randomInstrumental, randombaseAudio)
  selectedInstrumantalImg.set(instrumantalsImgPath + $selectedInstrumental.logo);
  return {
    instrumental: randomInstrumental,
    track: randombaseAudio
  };
}  

  function randomizeSelection() {

    const shuffledArtists = [...artists].sort(() => 0.5 - Math.random());    
    selectedArtists = shuffledArtists.slice(0, Math.floor(Math.random() * 3) + 1);  
    selectedArtists = [...selectedArtists];
    $selectedArtistsStore = selectedArtists;

    const randomInstrumentalIndex = Math.floor(Math.random() * instrumentals.length);
    const baseAudio = instrumentals[randomInstrumentalIndex].baseAudio;

    selectRandomInstrumentalbaseAudio()
    if (baseAudio.length > 1 ) {
      const randombaseAudioIndex= Math.floor(Math.random() * baseAudio.length); 
      const randombaseAudio = baseAudio[randombaseAudioIndex];
    
      // selectedInstrumental.set(randombaseAudio);
      // currentAudioSource.set(instrumantalsAudioPath + randombaseAudio);

      // console.log("__________________________________")
      // console.log("baseAudio: " + baseAudio[randombaseAudioIndex])
      // console.log("there is more than one baseAudio")
      // console.log(instrumantalsAudioPath + randombaseAudio) 
      // console.log("randombaseAudioIndex: " + randombaseAudioIndex, randombaseAudio)
      // console.log("baseAudio selected")
      // console.log("__________________________________")

      
    } else {
      selectedInstrumental.set(instrumentals[randomInstrumentalIndex]);
      currentAudioSource.set(instrumantalsAudioPath + $selectedInstrumental.baseAudio);
     
      // console.log("__________________________________")
      // console.log("there is only one baseAudio")
      // console.log(instrumantalsAudioPath + $selectedInstrumental.baseAudio) 
      // console.log("__________________________________")

      
    }

    selectedInstrumantalImg.set(instrumantalsImgPath + $selectedInstrumental.logo);

    
  }
  
  function updateSongConfiguration() {
    songConfiguration = selectedArtists.map((artist) => {
      const verses = artist.verses.slice(
        0,
        selectedArtists.length === 1 ? 2 : 1,
      );
      return { artist: artist, verses: versesPath + verses };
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
          
          console.log("trackPlaying = ", trackPlaying) 
      } else { 
          trackPlaying = false; 
          console.log("trackPlaying =" , trackPlaying) 
      } 
  }

  onMount(async () => {
    trackPlaying = false;
    randomizeSelection();
  });

</script>
 
<div class="elements flex grid auto-cols-max gap-8 content-center md:columns-1" >
  <div class="content-center grid grid-cols-1 content-center"><!-- Instrumental Selection --> 
    <!-- <h2>Select an Instrumental</h2> -->
    {#each instrumentals as instrumental}
   <div>
      
      <button
        class="instrumental"
        on:click={() => selectInstrumental(instrumental)}
      >
        {instrumental.name}
        <img class="prod-image" src={instrumantalsImgPath + instrumental.logo} alt="Producer Logo"/>
        {$selectedInstrumental === instrumental ? "✓" : ""}
        
      </button>
    </div>
    {/each}
  </div>

  <div class="content-center"><!-- Display Selection with Grid of Circular Images -->
       
          <div class="grid grid-cols-2 ">
            
            <button id="playAllBtn" class="randomBtn elementsBtn" on:click={toggleAllTracks}>
            <span class="material-symbols-outlined">{trackPlaying ? "pause" : "play_arrow"}
            </span>
            </button>
            <button class="randomBtn elementsBtn" on:click={randomizeSelection}>Randomize</button>
    
           </div>

    {#if selectedArtists.length > 0 && selectedInstrumental}
      <div class="song-image-container" style="background-image: url({instrumantalsImgPath + $selectedInstrumental.baseImage});" >
        {#each selectedArtists as artist}
          <div
            class="artist-image"
            style="background-image: url({artistlogoPath + artist.logo});"
          ></div>
        {/each}     
      </div>
      <div class="w-full content-center"> <!-- Artist Selection --> 
        <!-- <h2>Select Artists (up to 3)</h2> -->
        {#each artists as artist}
          <button class="elementsBtn" on:click={() => toggleArtistSelection(artist)} >
            {artist.name}
            {selectedArtists.find((a) => a.id === artist.id) ? "✓" : ""}
          </button>
        {/each}
      </div>
    {/if}
  </div>

  <div class="trackelements grid grid-cols-1 content-center "><!-- Display the song configuration -->
    {#if songConfiguration.length > 0 && $selectedInstrumental}
      <div>
          {#each songConfiguration as { artist, verses }}
              <MultiTrack artistlogo={ artistlogoPath + artist.logo} bind:baseAudio={verses} />
            <br />
          {/each}
      </div>
    {/if}
    <hr> 
     <!-- <h2>{$selectedInstrumental.baseAudio}</h2> -->
              <MultiTrack artistlogo={$selectedInstrumantalImg} baseAudio={$currentAudioSource} />

 
  </div>

</div>

<style>

  .elements {
    top: 0; right: 0; bottom: 0; left: 0;
    display: flex;
    opacity: 85%;
    color: #ccc;
    justify-content: center;
  }

  #elementsBtn {
    padding: 10px;
    margin: 0px;
    font-size: 0.65em;
    border-radius: 8px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: 1px 1px 20px 12px rgba(0, 0, 0, 0.76);

    
  }
 
  .elementsBtn {   
    padding: 10px;
    margin: 0px;      
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: 1px 4px 10px 4px rgba(0, 0, 0, 0.76);
    width: auto;
    border-radius: 4px;
    border: none;    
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
    border-radius: 15px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: 1px 1px 20px 20px rgba(0, 0, 0, 0.76);
  }
  .instrumental {
    padding: 10px;
    margin: 0px;
    font-size: 0.65em;
    border-radius: 16px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: 1px 1px 20px 10px rgba(0, 0, 0, 0.76);
  }
  .artist-image {
    width: 90px; 
    height: 90px; 
    border-radius: 50%;
    margin: 5px;
    background-size: cover;
    border: 2px solid white; 
  }
  .prod-image {
    width: 60px; 
    border-radius: 50%;
    margin: 5px;
    background-size: cover;
    border: 2px solid white;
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
