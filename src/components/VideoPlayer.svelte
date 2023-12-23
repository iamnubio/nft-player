<script>
    import Device from "svelte-device-info";
    let dustvid =
        "https://arweave.net/JHeQAR8GSGfgBX2fZnRAYtn-EV3_MuSZQLRNar_k4jU/bczRLJ_video.mp4";
    let papervid =
        "http://arweave.net/IrV_7iSrXcNg_JyWk-FMIxaLKz0aydgUtHASnQ_ncGY/bczRLJ_video.mp4";
    let videos = [dustvid, papervid];
    let video_count = videos.length;
    let video_index = 0;
    let videoPlayer;
    export let vidPlaying = false;

    export function playpauseVid() {
        
        if (vidPlaying === false) {
            vidPlaying = true;
            videoPlayer.play();
        } else if (videoPlayer.ended) {
            nextVid();
            videoPlayer.play();
        } else {
            videoPlayer.pause();
        }
    }

    function nextVid() {
        video_index++;
        if (video_index > video_count - 1) video_index = 0;
        let videosource = videos[video_index];
        videoPlayer.src = videosource;
        videoPlayer.play();
    }


</script>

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

{#if Device.isMobile}
    <style>
        video {
            object-fit: cover;
            width: 400px;
            height: 560px;
            position: fixed;
            top: 0;
            left: 0;
            z-index: -1;
            opacity: 80%;
            border-radius: 4%;
            -webkit-backface-visibility: hidden; /* Safari */
            backface-visibility: hidden;
            visibility: visible;
        }
    </style>
{:else}
    <style>
        video {
            object-fit: cover;
            /* width: 400px;
            height: 560px; */
            position: fixed;
            top: 0;
            left: 0;
            z-index: -1;
            opacity: 80%;
            /* border-radius: 4%; */
            -webkit-backface-visibility: hidden; /* Safari */
            backface-visibility: hidden;
            visibility: visible;
        }
    </style>
    <!-- <style>
    video {
		object-fit: fill;
		/* width: 400px;
		height: 560px; */
		position: fixed;
		top: 0;
		left: 0;
		z-index: -1;
		opacity: 80%;
        -webkit-backface-visibility: hidden; /* Safari */
		backface-visibility: hidden;
        visibility: visible;
    
	}
</style> -->
{/if}
