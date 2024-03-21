<script>
    import { onMount } from "svelte";
    import { elementName } from '../store'
    import TimelineSlider from "./TimelineSlider.svelte";
    import VolumeSlider from "./VolumeSlider.svelte";
    import element1 from "../element1.json";
    import element2 from "../element2.json"
    import element3 from "../element3.json"
    import "@fontsource/material-symbols-outlined";
    
    export let audioSrc;


    let elements = [element1, element2, element3];
    let elements_index = 0;
    let selectedelement = elements[elements_index][elements_index]
    let elementname = selectedelement.ElementName;
    // let selectedelement = elementname;
    let tracks = elements[elements_index] ;
    let trackPlaying = false;    
    let volumemuted = false;
    let volume = 0.5;
    let volumeSliderValue = 0;
    let maxVolume = 100;
    let audioPlayer;
    let timeline = 0;
    let sliderValue = 0;
    let duration;
    let trackLoaded = false;
    let trackindex;
    let title = "";
    let artist = "";
    let element = "";
    let lyrics;
    let lyricsURL;
    let image;

    $: if (selectedelement) {
    elementName.set(selectedelement.ElementName);
   
  }

    
    export function playPause() {
        if (trackPlaying === false) {
            trackPlaying = true;
            audioPlayer.play();
            navigator.mediaSession.playbackState ="playing";

        } else {
            audioPlayer.pause();
            trackPlaying = false;
            navigator.mediaSession.playbackState = "paused";

        }
    }
    function loadelement() {
       
        elements_index = elements_index
        elementname = elements[elements_index][elements_index].ElementName
        $elementName = elementname;
        console.log(elements_index, elementname, $elementName )
        
    }

    function loadTrack() {
        loadelement();
        console.log(element, element1, element2, element3)
        let elementName = elementname
        tracks = elements[elements_index]
        audioSrc = "undefined/Audio/"  + `${tracks[trackindex].Filename}`;
        console.log("undefined/Audio/" + `${tracks[trackindex].Filename}`)

        audioPlayer.load();

        timeline = 0;
        element = tracks[trackindex].ElementName;
        title = tracks[trackindex].ElementName;
        artist = tracks[trackindex].Artist;
        duration = tracks[trackindex].Length;
        lyrics = tracks[trackindex].Lyrics;
        image = tracks[trackindex].Image;
        lyricsURL = "assets/" + elementName + "/tracks/" + `${tracks[trackindex].Lyrics}`;
        let imgURL = "assets/" + elementName + "/tracks/" +`${tracks[trackindex].Image}`;
        image = imgURL;


        getLyrics();
        switchTrack();
        handleLoadedAudio();
        if ("mediaSession" in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
            title: tracks[trackindex].ElementName,
            artist: tracks[trackindex].Artist,
            album: tracks[trackindex].Album,
            artwork: [
            {
                src: imgURL,                
                type: "image/jpg",
            }
            ],
          });
          navigator.mediaSession.setActionHandler("play", () => {
    playPause();
  });
  navigator.mediaSession.setActionHandler("pause", () => {
    playPause();
  });
  navigator.mediaSession.setActionHandler("previoustrack", () => {
   prevTrack();
  });
  navigator.mediaSession.setActionHandler("nexttrack", () => {
    nextTrack();
  });
  navigator.mediaSession.setActionHandler("seekbackward", () => {
    timeChange(audioPlayer.currentTime - 5);
  });
  navigator.mediaSession.setActionHandler("seekforward", () => {
    timeChange(audioPlayer.currentTime + 5);
  });
        }    
}


    onMount(() => {
        loadTrack();
        applyStylesForIframe();
        window.addEventListener('resize', applyStylesForIframe);


    });

    function handleLoadedAudio() {
        trackLoaded = true;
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
        const percentage = (Math.floor(currentTime) / duration) * 100 + "%";
        return percentage;
    }
    function timeChange(sliderValue) {
        timeline = sliderValue;
    }
    function switchTrack() {
        if (trackPlaying === true) {
            audioPlayer.play();
        }
    }
    export function prevTrack() {
        if (trackindex > 0) {
            trackindex--;
        } else {
            trackindex = tracks.length - 1;
        }
        loadTrack();
        switchTrack();
    }
    export function nextTrack() {
        if (trackindex < tracks.length - 1) {
            trackindex++;
        } else {
            trackindex = 0;
        }
        loadTrack();
        switchTrack();
    }
    function changeVolume(volumeSliderValue) {
        volume = volumeSliderValue / 100;
        if (volume === 0) {
            volumemuted = true;
        } else {
            volumemuted = false;
        }
    }
    function muteUnmute() {
        if (volumemuted === true) {
            volumemuted = false;
            volume = 0.5;
        } else {
            volumemuted = true;
            volume = 0;
        }
    }
    async function getLyrics() {
        const l = document.getElementById("lyrics");
        const response = await fetch(lyricsURL);
        const text = await response.text();
        l.innerHTML = text;
    }

    function isInIframe() {
  return window.self !== window.top;
}

function applyStylesForIframe() {
  if (isInIframe() && window.innerWidth <= 300) {
   
  const player = document.getElementById('player');
  const cover = document.getElementById('coverimage');
  const timeline = document.getElementById('timeline');
  const volume = document.getElementById('volume');
  const lyricsbtn = document.getElementById('lyricsbtn');


  player.style.marginTop = "10px";
  player.style.marginLeft = "2px";
  cover.style.maxWidth = "18em";
  timeline.style.maxWidth = "14em";
  volume.style.maxWidth = "14em";
  lyricsbtn.style.fontSize = "x-small";
  

console.log("im in an iframe");
    
  }
}

    
</script>


<div id="player" class="player">

    
    <h2>Ides of March</h2>

    <select
        class="dropdown"
        name="elements"
        bind:value={elements_index}
        on:change={loadTrack}
        >
        {#each element1 as name, elements_index}
            <option value={elements_index}>{name.Artist}</option>
        {/each}
        </select>
        <select
        class="dropdown"
        name="elements"
        bind:value={elements_index}
        on:change={loadTrack}
        >
        {#each element1 as name, elements_index}
            <option value={elements_index}>{name.ElementName}</option>
        {/each}
        </select>
    
    
    


     <!--  <select
        class="dropdown"
        name="elements"
        bind:value={elements_index}
        on:change={loadTrack}
        >
        {#each elements as name, elements_index}
        <option value={elements_index}>{elements[elements_index][elements_index].Artist}</option>
    {/each}
        </select> -->

    <!--  <div id="trascksDropdown">
        <p>
         <select
         class="dropdown"
         name="tracks"
         bind:value={trackindex}
         on:change={loadTrack}
     >
     {#each elements as name, elements_index}
     <option value={elements_index}>{elements[elements_index][elements_index].Artist}</option>
 {/each}
     </select>
 </p>
     </div> -->
    
   
    
    <!-- <img id="coverimage" class="coverimage" src={image} alt="cover" /> -->
   
    <!-- <p class="artist-name">{artist}</p> -->

    <div id="timeline" class="timeline-slider">
        <div class="timeline">
            <small class="time">{format(timeline)}</small>
            <small class="fulltime">{format(duration)}</small>
        </div>
        <TimelineSlider
            min={0}
            {timeline}
            {trackLoaded}
            {duration}
            {getPercentage}
            {timeChange}
            {sliderValue}
        />
    </div>
    <div id="volume" class="volume-slider">
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div class="volume-icon" on:click={muteUnmute} on:keydown={muteUnmute}>
            {#if volume > 0.5}
                <span class="material-symbols-outlined"> volume_up </span>
            {:else if volume === 0}
                <span class="material-symbols-outlined"> volume_off </span>
            {:else}
                <span class="material-symbols-outlined"> volume_down </span>
            {/if}
        </div>
        <VolumeSlider
            min={0}
            max={maxVolume}
            {volume}
            {volumeSliderValue}
            {changeVolume}
        />
    </div>

    <div class="controls">
   
        <button id="prevbtn" class="" on:click={prevTrack}>
            <span class="material-symbols-outlined"> fast_rewind </span>
        </button>
        <button id="btnmain" class="" on:click={playPause}>
            <span class="material-symbols-outlined">
                {trackPlaying ? "pause" : "play_arrow"}
            </span>
        </button>
       <button id="nextbtn" class=" " on:click={nextTrack}>
            <span class="material-symbols-outlined"> fast_forward </span>
        </button>
     
    
       
       
       
    </div>


</div>

<audio
    id="audio"
    bind:this={audioPlayer}
    on:loadeddata={handleLoadedAudio}
    bind:duration
    bind:currentTime={timeline}
    on:ended={nextTrack}
    bind:volume
    hidden
>
    <source src={audioSrc} />
</audio>
<!-- <audio
    id="audio2"
    bind:this={audioPlayer}
    on:loadeddata={handleLoadedAudio}
    bind:duration
    bind:currentTime={timeline}
    on:ended={nextTrack}
    bind:volume
    controls
>
    <source src={audioSrc} />
</audio> -->
<style>
    
    .artist-name {
        margin: 0;
    }
        .btn {
        margin: 1em;
        background: linear-gradient(-60deg, #a7a73df2, #d8c63d);
        border: none;
        box-shadow: 1px 3px 20px 6px rgb(0, 0, 0);
        width: 4em;
        height: 4em;
        border: 0.2em #1c2023 solid;
        border-radius: 50%;
        cursor: pointer;
        color: #696969;
    }
    .prevbtn {
        margin: 1em;
        background: none;
        border: none;
        box-shadow: 1px 3px 20px 6px rgb(0, 0, 0);
        width: 4em;
        height: 4em;
        border: 0.2em #1c2023 solid;
        border-radius: 50%;
    }
    .nextbtn {
        margin: 1em;
        background: none;
        border: none;
        box-shadow: 1px 3px 20px 6px rgb(0, 0, 0);
        width: 4em;
        height: 4em;
        border: 0.2em #1c2023 solid;
        border-radius: 50%;
    }

    .btn:hover {
        box-shadow: 0 0 4px rgb(204, 204, 204);
        background: linear-gradient(60deg, #c79611, #ffff01);

    }

    .btn-main {
        background: none;
    }
    .btn-main:hover {
        background: linear-gradient(60deg, #c79611, #ffff01);
    }
    .btn-main span {
        color: #fff;
    }

    .player {
        margin: auto;
        text-align: center;
        /* padding: 1em; */
        color: #eee;
        
    }

    .coverimage {
        max-width: 13em;
        border-radius: 50%;
        box-shadow: 10px 5px 5px rgb(0, 0, 0);
        
    }
    
    .timeline-slider {
        margin: 0em auto;
        max-width: 20em;
    }

    .timeline {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .volume-slider {
        margin: 0 1.5em;
        cursor: pointer;
    }

    .volume-icon {
        margin: 0 0.5em;
        cursor: pointer;
    }

    .volume-icon span {
        font-size: 1.25em;
        padding-top: 0%;
    }

    .dropdown {
        margin: 0 0.5em;
        cursor: pointer;
        appearance: none;
        outline: 0;
        background: #eeeeee00;
        background-image: none;
        color: rgb(218, 218, 218);
        cursor: pointer;
        border: none;
        /* border: 1px solid black;
        border-radius: 3px; */
        width: 80%;
        text-align: center;
        font-size: 1.4em;
        text-transform: uppercase;
    }

    .dropdown:hover {
        box-shadow: 0 0 4px rgb(204, 204, 204);
    }
    .dropdown:active {
        background-color: #00000036;
    }

    .controls {
        padding: 10px;
        margin: 0px;
        font-size: 0.95em;
    }


    @media (max-width: 300px) {

        .artist-name {
        margin: 0;
        font-size: small;
    }
       
.coverimage {
   max-width: 25em;
   border-radius: 0%;
   position: absolute;
   top: 0px;
   left: 0px;
   z-index: -1;
   opacity: 75%;
}

.player {
   display: block;
   margin-top: 50px;
   /* margin: 0px; */
   /* padding: 3em; */
   color: #ebdd5d;
   
}

.dropdown {
   margin: 0 0.5em;
   cursor: pointer;
   appearance: none;
   outline: 0;
   background: #eeeeee00;
   background-image: none;
   color: #ebdd5d;
   cursor: pointer;
   border: none;
   /* border: 1px solid black;
   border-radius: 3px; */
   width: 80%;
   text-align: center;
   font-size: 1.4em;
   text-transform: uppercase;

}

.dropdown:hover {
   box-shadow: 0 0 4px rgb(204, 204, 204);
}
.dropdown:active {
   background-color: #00000036;
}

.btn {

   margin: 0 1em;
   background: linear-gradient(-60deg, #a7a73df2, #d8c63d);
   border: none;
   border: 0.2em #1c2023 solid;
   border-radius: 50%;
   cursor: pointer;
   color: #eee;
   scale: 0.7;
   padding: 0%;
}


.prevbtn {
   margin: 1em;
   background: none;
   border: none;
   border: 0.2em #1c2023 solid;
   border-radius: 50%;
}
.nextbtn {
   margin: 1em;
   background: none;
   border: none;
   border: 0.2em #1c2023 solid;
   border-radius: 50%;
}

.btn:hover {
   box-shadow: 0 0 4px rgb(204, 204, 204);
   background: linear-gradient(60deg, #c79611, #ffff01);

}

.btn-main {
   background: none;
}
.btn-main:hover {
   background: linear-gradient(60deg, #c79611, #ffff01);
}
.btn-main span {
   color: #fff;
}

.controls {
        padding: 10px;
        margin: -16px 0px 0px 0px;
        font-size: 0.95em;
    }


}

</style>
