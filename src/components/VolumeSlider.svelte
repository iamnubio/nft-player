<script>
    import Controls from "flowbite-svelte/Controls.svelte";
    import { currentTrack } from "../store";
    export let src = '';
    export let min;
    export let max;
    export let changeVolume;
    export let volume;
    export let volumeSliderValue;
 
 
</script> 


<div class="range-slider">
    <input type="range" min={min} max={max}  class="slider" bind:value={volumeSliderValue}
    on:input={() => changeVolume(volumeSliderValue)}/>

    <div class="progress" style="width: {volume * 100}%" />
        
    <div 
    class="progress" 
    style="width: {volume * 100}%"
></div>

</div>

<style>
    .volume-slider { 
        width: 0;
        /* Add your styles for the volume slider container */
    }
    .slider::-webkit-slider-thumb {
        width: 0;
    }
    
    .progress {
        width: 0; 
    }

</style>