<script>
    import { onMount } from "svelte";
    import { currentInstrumental, selectedInstrumantalImg } from '../store'
    import MultiTrack from "./MultiTrack.svelte";
    import "@fontsource/material-symbols-outlined";
    export let audioSrc = '';


  currentInstrumental.subscribe(value => {
    audioSrc = value;
    
  });

  onMount(() => {
    //   console.log($selectedArtistsStore)
  });
</script>

<div id="player" class="player">
   

</div>

<style>
    .player {
        margin: auto;
        text-align: center;
        /* padding: 1em; */
        color: #eee;
        
    }
</style>
