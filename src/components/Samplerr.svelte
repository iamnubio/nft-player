<script>
import { onMount } from "svelte";
import { samplerrImage, samplerrTrack, samplerrTrackURL } from "../store";
import * as Tone from "tone";
import VolumeSlider from './VolumeSlider.svelte';
import TimelineSlider from "./TimelineSlider.svelte";

let sampleGrid;
let durationSlider ;
let durationDisplay;
let loopToggle;
let bpmSlider;
let bpmDisplay;
let loopLengthSlider;
let loopLengthLabel;
const numSamples = 16;
let trackUrl = $samplerrTrack;
let imageUrl = $samplerrImage; 

let player;
let selectedSampleIndex = -1;
let baseSampleDuration = 0;
let defaultBPM = 120;
let loopLengths = new Array(numSamples).fill(1.0); 
let volumemuted = false;
let volume = 0.5;
let bpmSliderValue = defaultBPM;
let maxVolume = 100;
let clearCanvas;

let timeline;
let sampleDuration;
let trackLoaded = false;
let sliderValue = 0;

$: if($samplerrTrack) {
        loadSoundAndImage($samplerrTrack, $samplerrImage);
        console.log("from:Samplerrr ", $samplerrTrackURL, $samplerrImage)
    }

function loadSoundAndImage(url, imageUrl) {
      player = new Tone.Player({
        url: $samplerrTrackURL,
        loop: false
    }).toDestination();
    loadAndDrawImage(imageUrl);
    console.log("loadSoundAndImage", url);
    Tone.loaded().then(() => {
        const duration = player.buffer.duration;
        console.log("Duration", duration)
        baseSampleDuration = duration / numSamples;

    });
}
function loadAndDrawImage(imageUrl) {
    const img = new Image();
    img.src = imageUrl;    
    img.onload = function() {
        fillGridWithImage(img);
    };
}

function fillGridWithImage(img) {
    document.getElementById("sampleGrid").innerHTML = "";

    const numCols = 4;
    const numRows = 4;
    const canvasWidth = 100; // Match the CSS size
    const canvasHeight = 100; // Match the CSS size
    const imageAspectRatio = img.width / img.height;
    const gridAspectRatio = numCols * canvasWidth / (numRows * canvasHeight);
    let sx, sy, sWidth, sHeight;

    if (imageAspectRatio > gridAspectRatio) {
        // Image is wider than the grid
        sHeight = img.height;
        sWidth = img.height * gridAspectRatio;
        sx = (img.width - sWidth) / 2;
        sy = 0;
    } else {
        // Image is taller than the grid
        sWidth = img.width;
        sHeight = img.width / gridAspectRatio;
        sx = 0;
        sy = (img.height - sHeight) / 2;
    }

    for (let i = 0; i < numCols * numRows; i++) {
        const canvas = document.createElement('canvas');
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        canvas.id = i.toString();
        canvas.className = "pad";
        const ctx = canvas.getContext('2d');
        const col = i % numCols;
        const row = Math.floor(i / numCols);
        const dx = col * canvasWidth;
        const dy = row * canvasHeight;

        ctx.drawImage(img, sx + (col * sWidth / numCols), sy + (row * sHeight / numRows), sWidth / numCols, sHeight / numRows, 0, 0, canvasWidth, canvasHeight);
        sampleGrid.appendChild(canvas);
        canvas.addEventListener('click', () => selectSample(i));

    }
}

function selectSample(index) {
   
    if (selectedSampleIndex !== -1) {
        sampleGrid.children[selectedSampleIndex].classList.remove('selected');
        console.log("sampleGrid ", sampleGrid)
    }
    selectedSampleIndex = index;
    loopLengthSlider = loopLengths[index];
    updateLoopLengthDisplay(loopLengths[index]);
    sampleGrid.children[index].classList.add('selected');
    durationSlider = baseSampleDuration;
    updateDurationDisplay(baseSampleDuration);
    player.loop = true; // Reset looping whenever a new sample is selected
    loopToggle = false;
    console.log("selectSample", selectedSampleIndex )
}
function adjustLoopLength(value) {
    if (selectedSampleIndex !== -1) {
        loopLengths[selectedSampleIndex] = parseFloat(value);
        updateLoopLengthDisplay(value);
    }
}
function updateLoopLengthDisplay(value) {
    loopLengthLabel = value;
    sessionStorage.setItem('loopLengths', JSON.stringify(loopLengths));
}

function loadSessionData() {
    const storedLengths = JSON.parse(sessionStorage.getItem('loopLengths'));
    if (storedLengths) {
        loopLengths = storedLengths;
    }
}

function toggleLoop(shouldLoop) {
    if (selectedSampleIndex !== -1) {
        player.loop = shouldLoop;
    }
}

function updateDurationDisplay(value) {
    durationDisplay = value;
    if (selectedSampleIndex !== -1) {
        playSample(selectedSampleIndex, parseFloat(value));
    }
}

function playSample(index, sampleDuration) {
    const startTime = index * baseSampleDuration;
    if (!player.loop) {
        player.stop();
    }
    player.loopStart = startTime;
    player.loopEnd = startTime + sampleDuration;
    player.playbackRate = bpmSliderValue / defaultBPM;
    player.start(Tone.now(), startTime, sampleDuration);
}
function updateBPM(value) {
    bpmSliderValue = value;
    console.log("updateBPM", value)
    if (selectedSampleIndex !== -1) {
        playSample(selectedSampleIndex, parseFloat(durationSlider));
    }
}
 function changeVolume() {
    console.log("changeVolume")
 }

 function changeBPM() {
    
    console.log("changeBPM")
 }

 function format(seconds) {
      const minutes = Math.floor(seconds / 60);
      seconds = Math.floor(seconds % 60);
      if (seconds < 10) {
          seconds = "0" + seconds;
      }
      return `${minutes}:${seconds}`;
  }
  function getPercentage(currentTime) {
      const percentage = (Math.floor(currentTime) / sampleDuration) * 100 + "%";
      return percentage;
  }
  function timeChange(sliderValue) {
      timeline = sliderValue;
    //   $currentAudioTime = timeline

  }

 onMount(() => {
    // updateBPM(defaultBPM);
    loadSoundAndImage($samplerrTrack, $samplerrImage);
    console.log("MOUNTED: " + $samplerrTrack, $samplerrImage)
       
     });

</script>
<div class="container max-w-md mx-auto overflow-hidden md:max-w-6xl " >

<div id="sampleGrid"  bind:this={sampleGrid} class="grid" style="background-image: {$samplerrImage};"></div>
<!-- <select class="dropdown" name="albums" bind:value={$randomAlbumIndex} on:change={loadAlbum}>
    {#each albums as name, albums_index}
        <option class="dropdown-content" value={albums_index}>{albums[albums_index][albums_index].Album}</option>
    {/each}
</select>

<select class="dropdown" name="tracks" bind:value={$randomTrackIndex} on:change={loadTrack}>
    {#each tracks as track, index}
        <option class="dropdown-content" value={index}>{tracks[index].Title}</option>
    {/each}
</select> -->
 <br>
<p>{$samplerrTrack}</p>

 <div class="controls">
<label for="bpmSlider">Adjust BPM: {bpmSliderValue} BPM</label>
<TimelineSlider
min={0}
timeline = {bpmSliderValue}
trackLoaded = {true}
duration = {sampleDuration}         
getPercentage = {getPercentage}
timeChange = {updateBPM}
sliderValue = {bpmSliderValue}
thumbsliderImage = {$samplerrImage}
/>

<br>
<label for="durationSlider">Adjust Sample Duration: {durationDisplay} <span id="durationDisplay">0</span> sec</label> 
<br>
<label for="loop" id="loopLengthLabel"></label>
<div class="timeline">
    <small class="time">{format(timeline)}</small>
    <small class="fulltime">{format(durationDisplay)}</small>
</div>
<TimelineSlider
min={0}
timeline = {durationDisplay}
{trackLoaded}
duration = {sampleDuration}
{getPercentage}
{timeChange}
{sliderValue}
thumbsliderImage = {$samplerrImage}
/>
<br>
<label for="loopToggle">Loop Sample:</label>
<input type="checkbox" id="loopToggle" >
</div>

</div>

<style>
    .container {
        /* color: black;
    background-size: 1%; */
    font-size: 1em;
    }
   
    .grid {
        display: grid;
        grid-template-columns: repeat(4, 100px);
        grid-gap: 4px;
        box-shadow:1px 1px 20px 6px rgb(27 27 27);

    }

    .controls {
    background-color: #111111e3;
    border: #1c2023;
    padding: 10px;
    font-size: 0.65em;
    border-radius: 8px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: 1px 1px 20px 5px rgb(27 27 27);
  }
    
    .pad {
        width: 100px;
        height: 100px;
        background-color: #4CAF50;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    }
    .pad.selected {
        border: 2px solid #FFD700; /* Highlight in gold */
    }
    .pad:active {
        background-color: #087f23;
    }
    .urlInput {
        width:400px;
    }
    /* canvas {
        width: 50px;
        height: 50px;
        background-color: #4CAF50;
    } */
</style>
