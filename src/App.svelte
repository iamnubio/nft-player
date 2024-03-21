<script>
	import Player from "./components/Player.svelte";
    import ElementSelector from "./components/ElementSelector.svelte";
	import { Card } from 'flowbite-svelte';
	let showCardBack = false;
	let showPowBack = false;
	let showElementsBack = false;

	const toggleShowBack = () => (showCardBack = !showCardBack);
	const toggleShowPow = () => (showPowBack = !showPowBack);
</script>

	<main>
				
				<div class="">
					<button id="lyricsbtn" class="flip-btn" on:click={toggleShowBack} >
						{showCardBack ? "Cover" : "Elements"}
					</button>
		
							<div class="flip-card">		
								<div class="flip-card-inner" class:flip-it={showCardBack}>
									<div class="flip-card-front">
										<div class="bg-desktop" >
											<Player></Player>
										</div>
									</div>
		
									<div class="flip-card-back" class:conceal-answer={showCardBack}>
										<ElementSelector></ElementSelector>
		
										<p id="lyrics" class="lyrics"></p>
										<button id="powbtn" class="pow-btn" on:click={toggleShowPow}>
											{showPowBack ? "Lyrics" : "POW"}
										</button> 
									</div>
									
								</div>
							</div>
							
						</div> 
		
				<!-- <p class="text-sm text-gray-500 dark:text-gray-400">
				</p> -->
				
	</main>


<style>
	main {
		display: flex;
		padding: 38px;
		box-sizing: border-box;
		color: #eee;
	}

	.card {
		height: auto;
		width: auto;
	}
	.elementscard {
		display: flex;
		height: auto;
		width: 100%;
	}
	.flip-btn {
		letter-spacing: 3px;

		/* background-color: #18181565; */

		/* background: none; */
		padding: 1em;
	}
	.pow-btn {
		letter-spacing: 3px;

		/* background-color: #18181565; */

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
		color: rgb(255, 255, 255);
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
		overflow-y: auto; /* Enables vertical scrolling */
		overflow-x: hidden;
	}
</style>
