<script>
  import { artists } from "../lib/artists";
  import { instrumentals } from "../lib/instrumentals";
  import ElementsPlayer from "./ElementsPlayer.svelte";


  export let selectedArtists = [];
  export let selectedInstrumental = null;
  export let songConfiguration = [];

 export function toggleArtistSelection(artist) {
    const index = selectedArtists.findIndex((a) => a.id === artist.id);
    if (index !== -1) {
      selectedArtists.splice(index, 1);
    } else if (selectedArtists.length < 3) {
      selectedArtists = [...selectedArtists, artist];
    }
  }
  export function selectInstrumental(instrumental) {
    selectedInstrumental = instrumental;
  }

  function randomizeSelection() {
    const shuffledArtists = [...artists].sort(() => 0.5 - Math.random());
    selectedArtists = shuffledArtists.slice(0, Math.floor(Math.random() * 3) + 1); // Select 1 to 3 artists randomly

    selectedArtists = [...selectedArtists];


    const randomInstrumentalIndex = Math.floor(Math.random() * instrumentals.length);
    selectedInstrumental = instrumentals[randomInstrumentalIndex];
  }

  function updateSongConfiguration() {
    songConfiguration = selectedArtists.map(artist => {
      // Assign verses based on the rules provided
      const verses = artist.verses.slice(0, selectedArtists.length === 1 ? 2 : 1);
      return { artist: artist, verses: verses };
    });
  }

  

  // Call updateSongConfiguration whenever selectedArtists or selectedInstrumental changes
  $: if (selectedArtists.length > 0 || selectedInstrumental) {
    updateSongConfiguration();
  }


</script>


										
										
                      <button on:click={randomizeSelection}>Randomize</button>
                    
                      <!-- <Switch bind:value={switchValue} label="{element1[0].ElementName}" design="inner" /> -->
                     
                    
                        <!-- Artist Selection -->
                          <h2>Select Artists (up to 3)</h2>
                          {#each artists as artist}
                            <button class="elementsBtn" on:click={() => toggleArtistSelection(artist)}>
                              {artist.name}
                              {selectedArtists.find((a) => a.id === artist.id) ? "✓" : ""}
                            </button>
                          {/each}
                    
                       <!-- Instrumental Selection -->
                          <h2>Select an Instrumental</h2>
                          {#each instrumentals as instrumental}
                            <button class="elementsBtn" on:click={() => selectInstrumental(instrumental)}>
                              {instrumental.name}
                              {selectedInstrumental === instrumental ? "✓" : ""}
                            </button>
                          {/each}
                      
                         
                        
                      <!-- Display Selection with Grid of Circular Images -->
                          <h2>Your Song</h2>
                          {#if selectedArtists.length > 0 && selectedInstrumental}
                            <div class="song-image-container" style="background-image: url({selectedInstrumental.baseImage});">
            
                              {#each selectedArtists as artist}
                                <div class="artist-image" style="background-image: url({artist.logo});"></div>
                              {/each}
                            </div>
                            <p><strong>Artists:</strong> {selectedArtists.map(a => a.name).join(', ')}</p>
                            <p><strong>Instrumental:</strong> {selectedInstrumental.name} </p>
                            
                       
                            
                          {/if}
                     
                    
                      <!-- Display the song configuration -->
                    <h2>Song Configuration</h2>
                    {#if songConfiguration.length > 0 && selectedInstrumental}
                      <div>
                        <h3>Instrumental:{selectedInstrumental.baseAudio}</h3>
                        <p>{selectedInstrumental.name}</p>
                        <h3>Artists:Verse</h3>
                        <ul>
                          {#each songConfiguration as { artist, verses }}
                            <li>
                              {artist.name}: {verses}
                            </li>
                          {/each}
                        </ul>
                      </div>
                    {/if}
              
                    

										
										
									
		


<style>
  .elements {
    /* display: flex; */
    background-color: black;
    opacity: 80%;
    color: #ccc;

  }
  .elementscard {
		display: flex;
		height: auto;
		width: 100%;
	}
  .elementsBtn {

  width: auto;
  /* border-radius: 1px; */
  border: 1px solid none;
  /* padding: 0.6em 1.2em; */
  /* font-size: 1em; */
  /* font-weight: 500; */
  /* font-family: inherit; */
  background-color: #d4d4d466;
  cursor: pointer;
  transition: border-color 0.25s;
	letter-spacing: 3px;
	color:  rgb(255, 239, 95);
	/* background-color: #18181565; */
	/* align-self: left; */
	/* background: none; */
	

  }
  .song-image-container {
    position: relative;
    /* width: 300px;
    height: 300px; */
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