<script>
import { onMount } from "svelte";
import { currentInstrumental, selectedInstrumantalImg, isPlayingStore, selectedInstrumental, selectedInstrumentalsStore } from "../store";
import MultiTrack from "./MultiTrack.svelte";
import ElementSelector from "./ElementSelector.svelte";
import { instrumentals } from "../lib/instrumentals";

export let instrumentalPlaying = false;
// export let isSelected = false;

let instrumantalsImgPath = '/images/instrumentals/';
let instrumantalsAudioPath = '/audio/instrumentals/';
let selectedBaseTrack;

function playBaseTrack() {
    $selectedInstrumentalsStore = selectedBaseTrack;
    instrumentalPlaying = true;
    console.log(selectedBaseTrack)

}

onMount(function(){
    console.log("selectedInstrumental", $selectedInstrumental);
    console.log("selectedInstrumantalImg", $selectedInstrumantalImg);
})


</script>

<div class="content-center grid grid-cols-1 content-center"><!-- Instrumental Selection --> 
   <div>      
      <button
        class="instrumental"
        on:click={() => playBaseTrack}
      >
        <img class="prod-image" src={instrumantalsImgPath  } alt="Producer Logo"/>
        <!-- {$selectedInstrumental === instrumental ? "✓" : ""} -->
        
      </button>
      <!-- <MultiTrack baseAudio={selectedBaseTrack} artistlogo={$selectedInstrumantalImg.logo} /> -->
    </div>
  
  </div>