<script>
    import Device from "svelte-device-info";
    import { albumName, currentTrack } from "../store";
    export let src = '';

    let video1 = "public/Videos/Model1-Crossroad.webm ";
    let video2 = "public/Videos/Model2-NjooKwangi.webm";
    let video3 = "public/Videos/Model3-Ageless Ashes.webm"    
    let videos = [video1, video2, video3];
    let video_count = videos.length;
    let video_index = 0;
    let videoPlayer;
    let videosource;
    let selectedalbum;
    let albumcolor = "";
    let color = "#ffffff"



   
    export let vidPlaying = false;
  


    

    $: if ($albumName) {
       selectedalbum = $albumName;
       updateBgcolor($albumName);             
    }

    function updateBgcolor(albumcolor) {
       
        if (albumcolor == "") {
            color = '#312f2f';
        } else if ( albumcolor == "") {
            color = '#787e28';
        }

        document.documentElement.style.setProperty('background-color', color);
    }
    $: videoSource = src;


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


{#if $albumName == $albumName}
<video
    loop
    autoplay
    muted
    playsinline
    poster=""
    id="bgvid"
    bind:this={videoPlayer}
    on:load={playpauseVid}
    on:ended={nextVid}

>
    <source src={videos[video_index]} type="video/webm"/>
</video>
    
{:else}
<video
    loop
    autoplay
    muted
    playsinline
    poster=""
    id="bgvid"
    bind:this={videoPlayer}
    on:load={playpauseVid}
    on:ended={nextVid}
>
    <source src={video3} type="video/webm"/>
</video>


   
{/if}


<style>
    video {
        object-fit: fill;
        width: 495px;
        height: 300px;
        top: 0;
        left: 0;
        z-index: -1;
        -webkit-backface-visibility: hidden; /* Safari */
        backface-visibility: hidden;
        visibility: visible;
    }
</style>
