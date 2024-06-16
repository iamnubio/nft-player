<script>
    import { onMount } from "svelte";
    import { samplerrImage, samplerrTrack, samplerrTrackURL } from "../store";
    import * as Tone from "tone";
    import VolumeSlider from './VolumeSlider.svelte';
    import TimelineSlider from "./TimelineSlider.svelte";
    
    let sampleGrid;
    let durationSlider;
    let durationDisplay;
    let bpmSlider;
    let bpmDisplay;
    let loopLength;
    let loopLengthValue;
    let loopStartValue;
    const numSamples = 16;
    let trackUrl = $samplerrTrackURL;
    let imageUrl = $samplerrImage; 
    
    let player;
    let selected = false;
	
	$: selected_class = selected ? 'selected bg-cyan hover:bg-rebeccapurple' : '';
    let selectedSampleIndex = -1;
    let baseSampleDuration = 0;
    let defaultBPM = 120;
    let bpmSliderValue = defaultBPM;

    let loopStarts = new Array(numSamples).fill(1.0); ;
    let loopEnd;
    let loopLengths = new Array(numSamples).fill(1.0); 
    let loopBPM = new Array(numSamples).fill(120);
    let volumemuted = false;
    let volumeValue = 0.5;
    let maxVolume = 100;
    let clearCanvas;
    
    let timeline;
    let startTime;
    let sampleDuration;
    let trackLoaded = false;
    let sliderValue = 0;

    let midi = null; // global MIDIAccess object
    let midiAccess = null;

    let listeningFor = null;
    let midiAssignments = {
        volume: null,
        bpm: null,
        loopStart: null,
        loopLength: null
    };
    let midiAvailable = false;

    $: if ($samplerrTrack) {
        console.log("from:Samplerrr ", trackUrl, imageUrl);
    }

    function loadSoundAndImage(url, imageUrl) {
        player = new Tone.Player({
            url: url,
            loop: true
        }).toDestination();
        player.autostart = false;
        loadAndDrawImage(imageUrl);
        Tone.loaded().then(() => {
            sampleDuration = player.buffer.duration;
            baseSampleDuration = (sampleDuration / numSamples);
            trackLoaded = player.loaded;
            console.log("LOADED");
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
            sampleGrid.children[selectedSampleIndex].classList.remove('pad');
            sampleGrid.children[selectedSampleIndex].style.border = "";
        }
        selected = true;

        selectedSampleIndex = index;
        updateLoopLength(loopLengths[index]);
        updateLoopStart(loopStarts[index]);
        updateLoopBPM(loopBPM[index]);
        sampleGrid.children[index].classList.add('selected');
        sampleGrid.children[index].classList.add('pad');
        sampleGrid.children[index].style.border = "2px solid yellow";
        durationSlider = baseSampleDuration;
        updateDurationDisplay(baseSampleDuration);
        console.log(selected_class);
    }

    function handleMIDIMessage(event) {
        const data = event.data;
        const command = data[0];
        const note = data[1];
        const velocity = data.length > 2 ? data[2] : 0;

        if (command === 144 && velocity > 0) {
            // Note on message
            const index = note - 36; 
            if (index >= 0 && index < numSamples) {
                selectSample(index);
                playSample(index, loopLengths[index]);
                console.log("handleMIDIMessage", index)
            }
        } else if (command === 176) {
            // Control change message
            const control = note;
            const value = velocity / 127;

            if (listeningFor) {
                midiAssignments[listeningFor] = control;
                localStorage.setItem('midiAssignments', JSON.stringify(midiAssignments));
                alert(`Assigned control ${control} to ${listeningFor}`);
                listeningFor = null;
            } else {
                if (control === midiAssignments.volume) {
                    adjustVolume(value);
                } else if (control === midiAssignments.bpm) {
                    adjustLoopBPM(Math.round(value * 180)); // Scale to BPM range and round to whole number
                } else if (control === midiAssignments.loopStart) {
                    adjustLoopStart(value * sampleDuration); // Scale to sample duration
                } else if (control === midiAssignments.loopLength) {
                    adjustLoopLength(value * sampleDuration); // Scale to sample duration
                }
            }
        }
    }

    function onMIDIMessage(event) {
        let str = `MIDI message received at timestamp ${event.timeStamp}[${event.data.length} bytes]: `;
        for (const character of event.data) {
            str += `0x${character.toString(16)} `;
        }
        console.log(str);
    }

    function startLoggingMIDIInput(midiAccess) {
        midiAccess.inputs.forEach((entry) => {
            entry.onmidimessage = onMIDIMessage;
        });
    }

    function setupMIDI() {
        navigator.requestMIDIAccess()
            .then(midi => {
                midiAccess = midi;
                midiAvailable = midi.inputs.size > 0;
                for (let input of midiAccess.inputs.values()) {
                    input.onmidimessage = handleMIDIMessage;
                }
            })
            .catch(err => console.error('Failed to get MIDI access', err));
            midiAvailable = false;
    }

    function adjustVolume(value) {
        volumeValue = value;
        player.volume.value = Tone.gainToDb(value);
    }

    function adjustLoopStart(value) {
        loopStartValue = value;
        startTime = loopStartValue;
        if (selectedSampleIndex !== -1) {
            loopStarts[selectedSampleIndex] = parseFloat(value);
            updateLoopStart(value);
            playSample(selectedSampleIndex, parseFloat(loopLengthValue));
        }
    }

    function adjustLoopLength(value) {
        loopLengthValue = value;
        loopLength = sampleDuration - loopLengthValue;
        if (selectedSampleIndex !== -1) {
            loopLengths[selectedSampleIndex] = parseFloat(value);
            updateLoopLength(value);
            playSample(selectedSampleIndex, parseFloat(loopLengthValue));
        }
    }

    function adjustLoopBPM(value) {
        bpmSliderValue = Math.round(value); // Ensure the BPM value is a whole number
        if (selectedSampleIndex !== -1) {
            loopBPM[selectedSampleIndex] = bpmSliderValue;
            updateLoopBPM(bpmSliderValue);
            playSample(selectedSampleIndex, bpmSliderValue);
        }
    }

    function updateLoopLength(value) {
        loopLengthValue = value;
        sessionStorage.setItem('loopLengths', JSON.stringify(loopLengths));
    }

    function updateLoopStart(value) {
        loopStartValue = value;
        sessionStorage.setItem('loopStarts', JSON.stringify(loopStarts));
        player.loopStart = value;
    }

    function updateLoopBPM(value) {
        bpmSliderValue = Math.round(value); // Ensure the BPM value is a whole number
        sessionStorage.setItem('loopBPM', JSON.stringify(loopBPM));
    }

    function loadSessionData() {
        const storedLengths = JSON.parse(sessionStorage.getItem('loopLengths'));
        const storedStarts = JSON.parse(sessionStorage.getItem('loopStarts'));
        const storedBPM = JSON.parse(sessionStorage.getItem('loopBPM'));

        loopStartValue = startTime;
        if (storedLengths) {
            loopLengths = storedLengths;
            loopStarts = storedStarts;
            loopBPM = storedBPM;
        }

        const storedMidiAssignments = JSON.parse(localStorage.getItem('midiAssignments'));
        if (storedMidiAssignments) {
            midiAssignments = storedMidiAssignments;
        }
    }

    function toggleLoop() {
        if (selectedSampleIndex !== -1) {
            player.loop = true;
        }
    }

    function loopSample() {
        const loop = new Tone.Loop((time) => {
            playSample(selectedSampleIndex, parseFloat(loopLengthValue));
            console.log(time);
        }, loopLengthValue).start(0);
        Tone.Transport.start();
    }

    function updateDurationDisplay(value) {
        durationDisplay = value;
        if (selectedSampleIndex !== -1) {
            playSample(selectedSampleIndex, parseFloat(loopLengthValue));
            console.log("updateDurationDisplay", durationDisplay);
        }
    }

    function playSample(index, sampleDuration) {
        startTime = index * baseSampleDuration;
        if (!player.loop) {
            player.stop();
        }
        player.loopStart = startTime;
        player.loopEnd = startTime + sampleDuration;
        player.playbackRate = bpmSliderValue / defaultBPM;
        player.start(Tone.now(), loopStartValue, sampleDuration);
    }

    function updateBPM(value) {
        bpmSliderValue = Math.round(value); // Ensure the BPM value is a whole number
        if (selectedSampleIndex !== -1) {
            playSample(selectedSampleIndex, parseFloat(loopLengthValue));
            updateLoopBPM(value);
        }
    }

    function changeVolume() {
        console.log("changeVolume");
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
    }

    function listenForControl(parameter) {
        listeningFor = parameter;
        alert(`Listening for MIDI control to assign to ${parameter}...`);
    }

    onMount(() => {
        loadSessionData();
        loadSoundAndImage(trackUrl, imageUrl);
        setupMIDI();
    });
</script>

<div class="container max-w-md mx-auto overflow-hidden md:max-w-6xl">
    <div id="sampleGrid" bind:this={sampleGrid} class="grid md:flex" style="background-image: {imageUrl};"></div>
    <p class="text-sm font-bold text-center font-mono p-2">{$samplerrTrack}</p>
    {#if trackLoaded}
    <small class="text-xsm font-bold text-center font-mono p-2">startTime: {format(startTime)}</small>
    <small class="text-xsm font-bold text-center font-mono p-2">Sample Length: {format(durationDisplay)}</small>

        <div class="controls">
            <label for="bpmSlider">BPM: {bpmSliderValue} BPM</label>
            {#if midiAvailable}
             <button on:click={() => listenForControl('bpm')}>Listen for BPM</button>
             {/if}
             <TimelineSlider
                min={60}
                duration={180}
                timeline={bpmSliderValue}
                {trackLoaded}
                {getPercentage}
                timeChange={adjustLoopBPM}
                sliderValue={bpmSliderValue}
                thumbsliderImage={imageUrl}
            />
            <!-- <br>
            <div class="durationSlider">
                <small class="time">startTime: {format(startTime)}</small>
                <small class="fulltime">Sample Length: {format(durationDisplay)}</small>
            </div>
            <br>
            <TimelineSlider
                min={0}
                duration={sampleDuration}
                timeline={durationDisplay}
                {trackLoaded}
                {getPercentage}
                timeChange={updateDurationDisplay}
                sliderValue={baseSampleDuration}
                thumbsliderImage={imageUrl}
            /> -->
            <br>
            <label for="loop" id="loopLengthValue">loopLengthValue: {format(loopLengthValue)}</label>
            {#if midiAvailable}
            <button on:click={() => listenForControl('loopLength')}>Listen for Loop Length</button>
            {/if}
            <TimelineSlider
                min={0}
                duration={sampleDuration}
                timeline={loopLengthValue}
                {trackLoaded}
                {getPercentage}
                timeChange={adjustLoopLength}
                sliderValue={loopLengthValue}
                thumbsliderImage={imageUrl}

            />
            <br>
            <label for="loopstart" id="loopStartValue">loopStartValue: {format(loopStartValue)}</label>
            {#if midiAvailable}
            <button on:click={() => listenForControl('loopStart')}>Listen for Loop Start</button>
            {/if}
            <TimelineSlider
                min={0}
                duration={sampleDuration}
                timeline={loopStartValue}
                {trackLoaded}
                {getPercentage}
                timeChange={adjustLoopStart}
                sliderValue={loopStartValue}
                thumbsliderImage={imageUrl}

            />
            <br>
            <label for="volumeSlider">Volume: {Math.round(volumeValue * 100)}%</label>
            {#if midiAvailable}
            <button on:click={() => listenForControl('volume')}>Listen for Volume</button>
            {/if}
            <VolumeSlider
                min={0}
                max={1}
                changeVolume={adjustVolume}
                volume={volumeValue}
                volumeSliderValue
            />
            <br>
        </div>
    {:else}
        <p class="text-sm font-bold text-center font-mono p-2">...Loading</p>
    {/if}
</div>

<style>
    .container {
        margin-top: 0px;
        font-size: 1em;
    }
   
    .grid {
        display: grid;
        grid-template-columns: repeat(4, 100px);
        grid-gap: 4px;
        box-shadow: 1px 1px 20px 6px rgb(27, 27, 27);
    }

    .controls {
        background-color: #111111e3;
        border: #1c2023;
        padding: 10px;
        font-size: 0.65em;
        border-radius: 8px;
        border-color: rgba(0, 0, 0, 0.53);
        border-width: 1px;
        box-shadow: 1px 1px 20px 5px rgb(27, 27, 27);
        height: 270px;
        overflow-x: hidden;
    }

  
</style>
