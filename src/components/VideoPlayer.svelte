<script>
    import Device from "svelte-device-info";
    import { albumName, currentTrack, trackIndex } from "../store";
    import album1 from "../lib/Vanilla_Album.json" 

    let videoPath = "/Videos/"
    let video_index = 0;

    let video1 = videoPath + album1 [video_index].video;
    
   
    let videoPlayer;
    let videosource;
    let selectedalbum;
    let albumcolor = "";
    let color = "#ffffff"


    //let videoP = "Videos/" + tracks[randomtrackindex].video; 


   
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
        //if (video_index > video_count - 1) video_index = 0;
        videosource = video1[video_index];
        videoPlayer.src = video1;
        videoPlayer.play();
    }

</script>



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
    <source src={video1} type="video/webm"/>
</video>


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
