<script>
    export let start;
    export let end;
    export let timelineLeft;
    export let timelineRight;
    export let trackLoaded;
    export let duration;
    export let getPercentage;
    export let timeChange;
    export let sliderValueLeft;
    export let sliderValueRight;
    export let thumbsliderImage ;

    
</script>

<div class="range-slider">
    <input type="range" min={start} max={trackLoaded && duration} class="slider"
    bind:value={sliderValueLeft} on:input={() => timeChange(sliderValueLeft)}/>
    <img src={thumbsliderImage} alt="left" class="slider-thumb"
    style="left: calc({getPercentage(timelineLeft)} - 0.5em);">
    <div class="progress"
    style="left: calc({getPercentage(timelineLeft)} - 0.5em);">
    </div> 

    <input type="range" min={end} max={trackLoaded && duration} class="slider"
    bind:value={sliderValueRight} on:input={() => timeChange(sliderValueRight)}/>   
    <img src={thumbsliderImage} alt="right" class="slider-thumb"
    style="right: calc({getPercentage(timelineRight)} + 0.5em);">
    <div class="progress"
    style="right: calc({getPercentage(timelineRight)} + 0.5em);">
    </div> 

</div>

<style>
    .slider::-webkit-slider-thumb {
        width: 0;
    }
    .slider-thumb {
        position: absolute;
        width: 2em;
        height: 2em;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: -0.5em;
        transform: translateY(-50%);
        z-index: 2;
        pointer-events: none;
        opacity: 90%;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
    }

</style>