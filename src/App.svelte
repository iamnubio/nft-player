<script>
	import Device from "svelte-device-info"
	import VideoPlayer from './components/VideoPlayer.svelte';
    import Player from "./components/Player.svelte";	

	let showCardBack = false;

	const toggleShowBack = () => (showCardBack = !showCardBack);
	
	
</script>
					<main>	
						
						<div class="card">
						<div class="flip-card">		
							<div class="flip-card-inner" class:flip-it={showCardBack}>
								<div class="flip-card-front">
									<div class="bg-desktop" >
										<VideoPlayer />
										<Player />
									</div>
								</div>
								<div class="flip-card-back" class:conceal-answer={showCardBack}>
									<p id="lyrics" class="lyrics"></p>
								</div>
							</div>
						</div>
						<button class="flip-btn" on:click={toggleShowBack}>
							{showCardBack ? "Cover" : "Lyrics"}
						</button>
					</div>
					</main>

					{#if Device.isMobile}
					<style>
	
						.card {
							display: flex;
					
						}
						.flip-btn {
							letter-spacing: 3px;
							color:  rgb(255, 239, 95);
							/* background-color: #18181565; */
							position: fixed;
							/* background: none; */
							padding: 1em;
							
							
						}
						/* Position the front and back side */
						.flip-card-front,
						.flip-card-back {
							position: absolute;
							-webkit-backface-visibility: hidden; /* Safari */
							backface-visibility: hidden;
						}
					
						/* Style the front side */
						.flip-card-front {
							color: black;
							display: flex;
							justify-content: center;
						}
					
						@keyframes revealTextSlowly {
							to {
								color: white;
							}
						}
					
						.conceal-answer {
							animation: revealTextSlowly 0.3s forwards;
						}
					
						/* Style the back side */
						.flip-card-back {
							color: white;
							transform: rotateY(180deg);
							height: 560px;
							overflow: visible;
						}
					
						/* The flip card container - set the width and height to whatever you want. We have added the border property to demonstrate that the flip itself goes out of the card on hover (remove perspective if you don't want the 3D effect */
						.flip-card {
							background-color: transparent;
							width: 400px;
							height: 560px;
							perspective: 1000px; /* Remove this if you don't want the 3D effect */
							/* padding-top: 35px; */
						}
					
						/* This container is needed to position the front and back side */
						.flip-card-inner {
							position: relative;
							width: 100%;
							text-align: center;
							transition: transform 0.4s;
							transform-style: preserve-3d;
						}
					
						/* Do an horizontal flip on button click */
						.flip-it {
							transform: rotateY(180deg);
						}
						
						.lyrics {
							width: 400px;
							height: 560px;
							text-align: center;
							background-color: #151618;
							opacity: 80%;
							white-space-collapse: preserve;
							word-wrap: break-word;
							overflow-y: auto;    /* Enables vertical scrolling */
							  overflow-x: hidden; 
							
						}
					</style>
					
					{:else}
					<style>
	
						.card {
							display: flex;
					
						}
						.flip-btn {
							letter-spacing: 3px;
							color:  rgb(255, 239, 95);
							/* background-color: #18181565; */
							position: fixed;
							/* background: none; */
							padding: 1em;
							
							
						}
						/* Position the front and back side */
						.flip-card-front,
						.flip-card-back {
							position: absolute;
							-webkit-backface-visibility: hidden; /* Safari */
							backface-visibility: hidden;
						}
					
						/* Style the front side */
						.flip-card-front {
							color: black;
							display: flex;
							justify-content: center;
						}
					
						@keyframes revealTextSlowly {
							to {
								color: white;
							}
						}
					
						.conceal-answer {
							animation: revealTextSlowly 0.3s forwards;
						}
					
						/* Style the back side */
						.flip-card-back {
							color: white;
							transform: rotateY(180deg);
							height: 560px;
							overflow: visible;
						}
					
						/* The flip card container - set the width and height to whatever you want. We have added the border property to demonstrate that the flip itself goes out of the card on hover (remove perspective if you don't want the 3D effect */
						.flip-card {
							background-color: transparent;
							width: 400px;
							height: 560px;
							perspective: 1000px; /* Remove this if you don't want the 3D effect */
							/* padding-top: 35px; */
						}
					
						/* This container is needed to position the front and back side */
						.flip-card-inner {
							position: relative;
							width: 100%;
							text-align: center;
							transition: transform 0.4s;
							transform-style: preserve-3d;
						}
					
						/* Do an horizontal flip on button click */
						.flip-it {
							transform: rotateY(180deg);
						}
						
						.lyrics {
							width: 400px;
							height: 560px;
							text-align: center;
							background-color: #151618;
							opacity: 80%;
							white-space-collapse: preserve;
							word-wrap: break-word;
							overflow-y: auto;    /* Enables vertical scrolling */
							  overflow-x: hidden; 
							
						}
					</style>
					
					{/if}
					
