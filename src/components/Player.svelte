<script>
    import { onMount } from "svelte";
    import {
        albumName,
        selectedInstrumantalImg,
        selectedInstrumental,
    } from "../store";
    import TimelineSlider from "./TimelineSlider.svelte";
    import VolumeSlider from "./VolumeSlider.svelte";
    import videoPlayer from "../components/VideoPlayer.svelte";
    import album1 from "../lib/Dragon Intro_Money_Ras_Kane.json";
    import album2 from "../lib/Kane_Ras_Sand.json";
    import album3 from "../lib/Money_Numb_Kane.json";
    import album4 from "../lib/Money_Ras_Numb.json";
    import album5 from "../lib/Sand_Bitoshi_Numb.json";
    import album6 from "../lib/Sand_Bitoshi_Ras.json";
    import "@fontsource/material-symbols-outlined";
    import { Card, Button, Toggle } from "flowbite-svelte";
    import { ArrowRightOutline } from "flowbite-svelte-icons";
    import { instrumentals } from "../lib/instrumentals.js";
    import MultiTrack from "./MultiTrack.svelte";

    // let selectedInstrumental = instrumentals[0];
    let hCard = false;
    let albums = [album1, album2, album3, album4, album5, album6];
    let albums_index;
    const randomIndex = Math.floor(Math.random() * albums.length);
    albums_index = randomIndex;
    let selectedalbum = albums[albums_index];
    let albumname = selectedalbum;
    let selectedAlbum = albumname;
    let tracks = selectedAlbum;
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
    let audioSrc;
    let trackindex;
    let title = "";
    let artists = [];
    let artistIndex = 0;
    let album = "";
    let lyrics;
    let lyricsURL;
    let image;
    let instumentalImage;
    let artistImagePath = './images/logos/';

    let baseAudio;

    $: if (selectedAlbum) {
        albumName.set(selectedalbum[albums_index].Title);
    }
    $: {
        if (audioPlayer) {
            // audioPlayer.src = baseAudio;
            audioPlayer.load();
        } // Reload the audio player to apply the new source
    }

    export function playPause() {
        if (trackPlaying === false) {
            trackPlaying = true;
            audioPlayer.play();
            navigator.mediaSession.playbackState = "playing";
        } else {
            audioPlayer.pause();
            trackPlaying = false;
            navigator.mediaSession.playbackState = "paused";
        }
    }
    function loadAlbum() {
        // albumname = albums[albums_index][albums_index].Title
        // $albumName = albumname;
        // console.log(albums_index, albums.length, selectedAlbum[trackindex].Filename )
    }

    function loadTrack() {
        
        // loadAlbum();
        let albumName;
        tracks = albums[albums_index];
        audioSrc =
            "assets/" +
            albumname[trackindex].Album +
            "/" +
            albumname[trackindex].Filename;
        baseAudio =
            "assets/" +
            albumname[trackindex].Album +
            "/" +
            albumname[trackindex].Filename;
        audioPlayer.load();
        timeline = 0;
        album = tracks[trackindex].Album;
        title = tracks[trackindex].Title;
        artists = tracks[trackindex].Artist;
        duration = tracks[trackindex].Length;
        lyrics = tracks[trackindex].Lyrics;
        image = tracks[trackindex].Image;
        lyricsURL = "assets/" + albumName + `${tracks[trackindex].Lyrics}`;
        let imgURL =
            "assets/" +
            albumname[trackindex].Album +
            "/" +
            `${tracks[trackindex].Image}`;
        image = imgURL;
        instumentalImage = "assets/"  + `${tracks[trackindex].Image}`;
        console.log(artists);

        // getLyrics();
        switchTrack();
        handleLoadedAudio();
        if ("mediaSession" in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: "Title",
                artist: "Artist",
                album: "Album",
                artwork: [
                    {
                        src: "imgURL",
                        type: "image/jpg",
                    },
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
        console.log(artists[0])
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
        trackPlaying = true;
         loadTrack();
        switchTrack();
    }
    export function nextTrack() {
       
        if (trackindex < tracks.length + 1) {
            trackindex++;
            
           
        } else {
            trackindex = 0;
        }
        trackPlaying = true;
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
</script>

<div id="player" class="player grid grid-cols-1 content-center">
    <div class=" content-center">
        <img
            id="coverimage"
            class="coverimage"
            src="images/background.jpg"
            alt="cover"
        />
    </div>
    <select
        class="dropdown"
        name="albums"
        bind:value={albums_index}
        on:change={loadTrack}
    >
        {#each albums as name, albums_index}
            <option class="dropdown-content" value={albums_index}
                >{albums[albums_index][albums_index].Album}</option
            >
        {/each}
    </select>

    <p>
        <select
            class="dropdown"
            name="tracks"
            bind:value={trackindex}
            on:change={loadTrack}
        >
            {#each tracks as track, trackindex}
                <option class="dropdown-content" value={trackindex}
                    >{track.Title}</option
                >
            {/each}
        </select>
    </p>

    <div class="controls grid grid-cols-1 content-center">
        <div class="flex justify-center content-center" >
            {#each artists as artist, artistIndex}
            <img id="artistimage" 
            class="artistimage"
            src={artistImagePath + artist + ".jpg"}
            alt="artistimage"
        />
        {/each}
        </div>
        <div>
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
                    thumbsliderImage={instumentalImage}
                />
            </div>
            <div id="volume" class="volume-slider">
                <!-- svelte-ignore a11y-no-static-element-interactions -->
                <div
                    class="volume-icon"
                    on:click={muteUnmute}
                    on:keydown={muteUnmute}
                >
                    {#if volume > 0.5}
                        <span class="material-symbols-outlined">
                            volume_up
                        </span>
                    {:else if volume === 0}
                        <span class="material-symbols-outlined">
                            volume_off
                        </span>
                    {:else}
                        <span class="material-symbols-outlined">
                            volume_down
                        </span>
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

            <button id="prevbtn" class="btn" on:click={prevTrack}>
                <span class="material-symbols-outlined"> fast_rewind </span>
            </button>
            <button id="btnmain" class="btn" on:click={playPause}>
                <span class="material-symbols-outlined">
                    {trackPlaying ? "pause" : "play_arrow"}
                </span>
            </button>
            <button id="nextbtn" class="btn" on:click={nextTrack}>
                <span class="material-symbols-outlined"> fast_forward </span>
            </button>
        </div>

        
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
    <source src={baseAudio} />
</audio>

<style>
    .btn {
        margin: 1em;
        /* background: linear-gradient(-60deg, #a7a73df2, #d8c63d); */
        border: none;
        box-shadow: 1px 3px 20px 0px rgb(0, 0, 0);
        width: 2em;
        height: 2em;
        border: 0.2em #1c2023 solid;
        border-radius: 10%;
        cursor: pointer;
        color: #eee;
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
        /* background: linear-gradient(60deg, #c79611, #ffff0196); */
    }

    .btn-main {
        background: none;
    }
    .btn-main:hover {
        /* background: linear-gradient(60deg, #c79611, #ffff019e); */
    }
    .btn-main span {
        color: #fff;
    }

    .player {
        text-align: center;
        color: #eee;
    }

    .coverimage {
        max-width: 25em;
        /* border-radius: 50%; */
        box-shadow: 1px 1px 20px 8px rgb(0, 0, 0);
    }
    .artistimage {
    width: 48px; 
    height: 48px; 
    border-radius: 15%;
    margin: 5px;
    background-size: cover;
    border: 2px solid white; 
  }

    .timeline-slider {
        margin: 0em auto;
        max-width: 20em;
    }

    .timeline {
        font-size: 0.75em;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .volume-slider {
        max-width: 20em;
        margin: 0em auto;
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
        /* width: 80%; */
        text-align: center;
        /* font-size: 1.6em; */
        text-transform: uppercase;
    }
    .dropdown-content {
        position: absolute;
        background-color: #000000cf;
        min-width: 160px;
        box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
        padding: 12px 16px;
        font-size: 1em;

        z-index: 1;
    }

    /* .dropdown:hover {
        box-shadow: 0 0 4px rgb(204, 204, 204);
    }
    .dropdown:active {
        background-color: #00000036;
    } */

    .controls {
        font-family: "Material Symbols Outlined";

        padding: 15px;
        margin: 20px;
        font-size: 0.95em;
        border-radius: 8px;
        border-color: rgba(0, 0, 0, 0.53);
        border-width: 1px;
        box-shadow: 1px 1px 20px 12px rgba(0, 0, 0, 0.76);
    }
</style>
