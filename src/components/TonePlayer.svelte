<script>
import { onMount } from "svelte";
import { samplerrImage, samplerrTrack, samplerrTrackURL } from "../store";
import * as Tone from "tone";
import VolumeSlider from './VolumeSlider.svelte';
import TimelineSlider from "./TimelineSlider.svelte";

function playTone() {
    const player = new Tone.Player(
	"http://localhost/public/assets/Dragon Intro Money Ras Kane/Booman Beat 1_Money_Ras_Kane_Need Dragon Intro.mp3"
).toDestination();
Tone.loaded().then(() => {
	player.start();
});

}

</script>

<div>

<button on:click={playTone}>playTone</button>

    
</div>