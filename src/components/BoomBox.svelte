<script>
import Grid from "svelte-grid-responsive";


    import { onMount } from "svelte";
    import TimelineSlider from "./TimelineSlider.svelte";
    import VolumeSlider from "./VolumeSlider.svelte";
    import dusttracks from "../dust.json";
    import electrumtracks from "../electrum.json"
    import "@fontsource/material-symbols-outlined";
    import VideoPlayer from "./VideoPlayer.svelte";
    
    let albumns = [dusttracks, electrumtracks];
    let albumns_count = albumns.length;
    let albumns_index = 1;
    let selectedalbumn = albumns[albumns_index]
    let tracks = albumns[albumns_index];
    let trackPlaying = false;
    let volumemuted = false;
    let volume = 0.5;
    let volumeSliderValue = 0;
    let maxVolume = 100;
    let trackId = 0;
    let audioPlayer;
    let timeline = 0;
    let sliderValue = 0;
    let duration;
    let trackLoaded = false;
    let audioSrc;
    let trackindex;
    let title = "";
    let artist = "";
    let album = "";
    let lyrics;
    let lyricsURL;
    let image;
    let assetURL = "assets/" + selectedalbumn[albumns_index].Album + "/tracks/" ;
    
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
    function loadTrack() {
        audioSrc = assetURL + `${tracks[trackindex].Filename}`;
        audioPlayer.load();
        timeline = 0;
        album = tracks[trackindex].Album;
        title = tracks[trackindex].Title;
        artist = tracks[trackindex].Artist;
        duration = tracks[trackindex].Length;
        lyrics = tracks[trackindex].Lyrics;
        image = tracks[trackindex].Image;
        lyricsURL = assetURL + `${tracks[trackindex].Lyrics}`;
        let imgURL = assetURL  + `${tracks[trackindex].Image}`;
        image = imgURL;

        getLyrics();
        switchTrack();
        handleLoadedAudio();
        if ("mediaSession" in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
            title: tracks[trackindex].Title,
            artist: tracks[trackindex].Artist,
            album: tracks[trackindex].Album,
            artwork: [
            {
                src: tracks[trackindex].Image,                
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
    
</script>

<div class="boombox">
  
    <Grid container gutter={12}>
        <VideoPlayer />
        
        <Grid >
            <img src={image} class="cover" alt="cover" />
    
        </Grid>
        <Grid >
            <h2 class="albumTitle">{album}</h2>
        <div id="dropdown">
            <h3>
                <select
                    class="dropdown"
                    name="tracks"
                    bind:value={trackindex}
                    on:change={loadTrack}
                >
                    {#each tracks as track, trackindex}
                        <option value={trackindex}>{track.Title}</option>
                    {/each}
                </select>
            </h3>
        </div>
        <p class="artist-name">{artist}</p>
        </Grid>
        <Grid >
            <div class="timeline-slider">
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
            <div class="volume-slider">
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
            <Grid >
                <div class="controls">
                    <button class="btn prevbtn" on:click={prevTrack}>
                        <span class="material-symbols-outlined"> fast_rewind </span>
                    </button>
                    <button class="btn btn-main" on:click={playPause}>
                        <span class="material-symbols-outlined">
                            {trackPlaying ? "pause" : "play_arrow"}
                        </span>
                    </button>
                    <button class="btn nextbtn" on:click={nextTrack}>
                        <span class="material-symbols-outlined"> fast_forward </span>
                    </button>
                </div>
            </Grid>
           
        </Grid>
    </Grid>
    
  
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

<style>
    
    .artist-name {
        margin: 0;
    }
    .btn {
        margin: 1em;
        background: linear-gradient(-60deg, #a7a73df2, #d8c63d);
        border: none;
        box-shadow: var(--btn-neu);
        width: 4em;
        height: 4em;
        border: 0.2em #1c2023 solid;
        border-radius: 50%;
        cursor: pointer;
        color: #eee;
    }
    .prevbtn {
        margin: 1em;
        background: none;
        border: none;
        box-shadow: var(--btn-neu);
        width: 4em;
        height: 4em;
        border: 0.2em #1c2023 solid;
        border-radius: 50%;
    }
    .nextbtn {
        margin: 1em;
        background: none;
        border: none;
        box-shadow: var(--btn-neu);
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

    .boombox {
        width: 100%;
        height: auto;
        font-family: "Material Symbols Outlined";
        margin: auto;
        text-align: center;
        padding: 1em;
        color: #eee;
        background: #333; /* Base color */
        border: 1px solid #666;
        border-radius: 10px;
        box-shadow: 5px 5px 15px rgba(0,0,0,0.5);
        padding: 20px;
        display: flex;
        justify-content: space-around;
    }
    

    .cover {
        width: 60%;
        max-width: 16em;
        border-radius: 50%;
        box-shadow: var(--neu);
    }
    .albumTitle {
        margin: 0%;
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
        width: 80%;
        text-align: center;
        font-size: 1.3em;
    }

    .dropdown:hover {
        box-shadow: 0 0 4px rgb(204, 204, 204);
    }
    .dropdown:active {
        background-color: #00000036;
    }

    .controls {
        padding: 0;
        margin: 0px;
        font-size: 0.95em;
    }
</style>
