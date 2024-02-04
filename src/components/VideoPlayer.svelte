<script>
    import Device from "svelte-device-info";
    import { albumName } from "../store";
    let dustvid =
        "https://arweave.net/JHeQAR8GSGfgBX2fZnRAYtn-EV3_MuSZQLRNar_k4jU/bczRLJ_video.mp4";
    let papervid =
        "http://arweave.net/IrV_7iSrXcNg_JyWk-FMIxaLKz0aydgUtHASnQ_ncGY/bczRLJ_video.mp4";
    let electrumVid = "https://arweave.net/hLKPA17H8wtfh1-VK52Pz-hL_XmESCOVk5mE7kqvn9g/bczRLJ_video.mp4"    
    let videos = [dustvid, papervid];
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
       
        if (album == "Dust") {
            color = '#312f2f';
        } else if ( album == "Electrum") {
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



{#if $albumName == "Dust"}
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
    <source src={videos[video_index]} type="video/mp4" />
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
    <source src={electrumVid} type="video/mp4" />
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
