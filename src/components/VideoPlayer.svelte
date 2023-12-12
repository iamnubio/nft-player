<script>
    import Device from "svelte-device-info"

    let videoPlayer;
    let vidPlaying = false;

    export function playpauseVid() {
        if (vidPlaying === false) {
            vidPlaying = true;
            videoPlayer.play();
        } else {
            videoPlayer.pause();
        }
    }
</script>

<video
    autoplay
    muted
    loop
    poster=""
    id="bgvid"
    bind:this={videoPlayer}
>
    <source
        src="https://arweave.net/JHeQAR8GSGfgBX2fZnRAYtn-EV3_MuSZQLRNar_k4jU"
        type="video/mp4"
    />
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
</style>
{/if}
