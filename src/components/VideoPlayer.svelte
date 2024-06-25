<script>
    import Device from "svelte-device-info";
    import { albumName } from "../store";
    import {videos} from '../lib/videos.js'
    let video1 = "";
    let video2 = "";
    let video3 = ""    
    // let videos = [video1, video2, video3];
    let video_count = videos.length;
    let video_index = 0;
    let videoPlayer;
    let videosource;
    let selectedalbum;
    let color = "#ffffff";
   
    export let vidPlaying = false;
    
    $: if ($albumName) {
       selectedalbum = $albumName;
       updateBgcolor($albumName);             
    }

    function updateBgcolor(album) {
       
        if (album == "album1") {
            color = '#312f2f';
        } else if ( album == "album2") {
            color = '#787e28';
        }

        document.documentElement.style.setProperty('background-color', color);
    }

    function playpauseVid() {
        
        if (vidPlaying === false) {
            vidPlaying = true;
            videoPlayer.play();
            
        } else if (videoPlayer.ended) {
            nextVid();
            
        } else {
            videoPlayer.pause();
        }
    }

    function nextVid() {  
        video_index++;
        if (video_index > video_count - 1) video_index = 0;
        videosource = videos[video_index];
        videoPlayer.src = videosource;
        videoPlayer.play();
    }

</script>



{#if $albumName == "album1"}
<video
    autoplay
    muted
    playsinline
    poster=""
    id="bgvid"
    bind:this={videoPlayer}
    on:load={playpauseVid}
    on:ended={nextVid}

>
    <source src={videos[video_index].name} type="video/mp4" />
</video>
    
{:else}
<video
    autoplay
    muted
    playsinline
    loop
    poster=""
    id="bgvid"
    bind:this={videoPlayer}
    on:load={playpauseVid}
    
>
    <source src={video3} type="video/mp4" />
</video>
   
{/if}

<style>
    video {
        object-fit: fill;
        width: 400px;
        height: 560px;
        position: fixed;
        /* top: 0;
        left: 0; */
        z-index: -1;
        opacity: 0.8;
        border-radius: 4%;
        -webkit-backface-visibility: hidden; /* Safari */
        backface-visibility: hidden;
        visibility: visible;
    }

    @media (max-width: 300px) {
        video {
        object-fit: fill;
        width: 400px;
        height: 560px;
        position: fixed;
        /* top: 0;
        left: 0; */
        z-index: -1;
        opacity: 0.8;
        border-radius: 4%;
        -webkit-backface-visibility: hidden; /* Safari */
        backface-visibility: hidden;
        visibility:hidden;
    }
}
</style>
