<script>
    import { onMount } from "svelte";
    import { currentAudioSource, selectedArtistsStore, selectedInstrumantalImg } from '../store'
    import MultiTrack from "./MultiTrack.svelte";
    import "@fontsource/material-symbols-outlined";
    import { artists } from "../lib/artists";
    import { instrumentals } from "../lib/instrumentals";
    export let audioSrc = '';


  currentAudioSource.subscribe(value => {
    audioSrc = value;
    
  });

  onMount(() => {
    //   console.log($selectedArtistsStore)
  });
</script>

<div id="player" class="player">
    <MultiTrack artistlogo={$selectedInstrumantalImg} baseAudio={audioSrc} />

</div>

<style>
    .player {
        margin: auto;
        text-align: center;
        /* padding: 1em; */
        color: #eee;
        
    }
</style>
