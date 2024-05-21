<script>
    import { onMount } from "svelte";
    import { currentAlbum, currentTrack, randomAlbumIndex, randomTrackIndex, samplerrImage, samplerrTrack, samplerrTrackURL } from "../store";
    import { Skeleton, ImagePlaceholder } from "flowbite-svelte";
    import album1 from "../lib/Dragon_Intro_Money_Ras_Kane.json";
    import album2 from "../lib/Kane_Ras_Sand.json";
    import album3 from "../lib/Money_Numb_Kane.json";
    import album4 from "../lib/Money_Ras_Numb.json";
    import album5 from "../lib/Sand_Bitoshi_Numb.json";
    import album6 from "../lib/Sand_Bitoshi_Ras.json";
    import TimelineSlider from "./TimelineSlider.svelte";
    import "@fontsource/material-symbols-outlined";

    let albums = [album1, album2, album3, album4, album5, album6];    
    randomAlbumIndex.set(Math.floor(Math.random() * albums.length));

    let selectedalbum = albums[$randomAlbumIndex];
    let selectedTrack = selectedalbum[$randomTrackIndex] 
    let albumname = selectedalbum; 
    let tracks = selectedalbum;
    let trackindex;
    randomTrackIndex.set(Math.floor(Math.random() * tracks.length)); 
    let randomtrackindex = $randomTrackIndex
    trackindex = randomtrackindex -1 ;  

    let trackPlaying = false;
    let volumemuted = false;
    let volume = 0.5;
    let audioPlayer;
    let timeline = 0;
    let sliderValue = 0;
    let duration;
    let trackLoaded = false;
    let audioSrc; 
    let artists = [];
    let image;
    let instumentalImage;
    let artistImagePath = './images/logos/'; 

    $: if (trackLoaded) {
        tracks = albums[$randomAlbumIndex];  

        currentAlbum.set(tracks[$randomAlbumIndex].Album);
        currentTrack.set(tracks[$randomTrackIndex].Filename);
        samplerrTrack.set(tracks[$randomTrackIndex].Filename);

        trackindex = $randomTrackIndex
        // console.log("tracks.length", tracks.length )

        
    }

    $: if(trackindex) {
        randomTrackIndex.set(trackindex);
        samplerrImage.set("assets/"  + tracks[$randomTrackIndex].Image)
        // console.log("randomTrackIndex.set", $randomTrackIndex)
        trackindex = $randomTrackIndex 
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
        loadTrack();
    }

    function loadTrack() { 
        
        timeline = 0;
        artists = tracks[trackindex].Artist;
        duration = tracks[trackindex].Length;
        let imgURL = "assets/" + albumname[trackindex].Album + "/" + `${tracks[trackindex].Image}`;
        image = imgURL;
        instumentalImage = "assets/"  + tracks[$randomTrackIndex].Image;
        audioSrc = "assets/" + albumname[trackindex].Album + "/" + tracks[$randomTrackIndex].Filename;
        samplerrTrackURL.set(audioSrc)
        currentTrack.set(audioSrc)
        audioPlayer.load();
        // console.log("loadTrack()" + "trackindex", trackindex) 
        switchTrack();
        handleLoadedAudio();
        if ("mediaSession" in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: "Ides of March",
                artist: artists.toString(),
                album: "Album",
                artwork: [
                    {
                        src: "images/background.jpg",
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
           console.log("prevTrack()" + "trackindex", trackindex) 
       } else {
        console.log("else)" + "trackindex", trackindex) 
        trackindex = tracks.length - 1;
       }
       trackPlaying = true;

       loadTrack();
       switchTrack();
   }
   export function nextTrack() { 
 
    //    if (trackindex < tracks.length) {
        
    //        trackindex++; 
    //        console.log("$randomTrackIndex", $randomTrackIndex, "trackindex", trackindex) 
    //    } else {
    //        trackindex = 0;
    //    }
    //    trackPlaying = true;

    //    loadTrack();
    //    switchTrack();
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

    onMount(() => {
        // console.log("$randomTrackIndex", $randomTrackIndex, "trackindex", trackindex, tracks) 
        loadTrack();
     });
</script>

<div class="max-w-md mx-auto overflow-hidden md:max-w-6xl pt-10 ">
    <div class="md:flex">
      <div class="md:shrink-0 static">
        <img
        id="coverimage"
        class="coverimage w-full object-cover  "
        src="images/background.jpg"
        alt="cover"
    />
    <img
    id=""
    class="h-24  md:w24 absolute bottom-0 left-0 -z-1 p-5"
    src="images/Advisory.jpg"
    alt="cover"
/>
       
      </div>
      

      <div class="player">
        <div class="text-center">
        <div class="flex justify-center content-center" >
            {#each artists as artist, index}
            <img id="artistimage" 
            class="artistimage"
            src={artistImagePath + artist + ".jpg"}
            alt="artistimage" />

        {/each}
        </div>

    <select class="dropdown" name="albums" bind:value={$randomAlbumIndex} on:change={loadAlbum}>
        {#each albums as name, albums_index}
            <option class="dropdown-content" value={albums_index}>{albums[albums_index][albums_index].Album}</option>
        {/each}
    </select>

    <select class="dropdown" name="tracks" bind:value={$randomTrackIndex} on:change={loadTrack}>
        {#each tracks as track, index}
            <option class="dropdown-content" value={index}>{tracks[index].Title}</option>
        {/each}
    </select>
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

 

    .coverimage{
        display: inline-block;
        max-width: 26em;
        /* box-shadow: 1px 1px 20px 8px rgb(0, 0, 0); */
    }
    .artistimage {
    width: 60px; 
    height: 60px; 
    border-radius: 15%;
    margin: 5px;
    background-size: cover;
    /* border: 2px solid white;  */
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
        font-family:Arial, Helvetica, sans-serif;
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
        text-align: center;
        z-index: 1;
    }

    /* .dropdown:hover {
        box-shadow: 0 0 4px rgb(204, 204, 204);
    }
    .dropdown:active {
        background-color: #00000036;
    } */

    .player {
        background-color: #000000a4;
        font-family: "Material Symbols Outlined";
        text-align: center;
        color: #eee;
        margin: 2px;
        font-size: 0.95em;
        border-radius: 8px;
        border-color: rgba(0, 0, 0, 0.53);
        border-width: 1px;
        box-shadow: 1px 1px 10px 6px rgba(0, 0, 0, 0.511);
    }

    .controls {
    background-color: #77766f;
    border: #1c2023;
    padding: 10px;
    font-size: 0.65em;
    border-radius: 8px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: inset 1px 1px 20px 10px rgba(0, 0, 0, 0.76);
  }

</style>
