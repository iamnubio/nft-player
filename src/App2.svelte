<script>
	import Device from "svelte-device-info";
	import VideoPlayer from "./components/VideoPlayer.svelte";
	import Player from "./components/Player.svelte";
	import ElementsPlayer from "./components/ElementsPlayer.svelte";
	import ElementSelector from "./components/ElementSelector.svelte";

	let showCardBack = false;
	let showPowBack = false;
	let showElementsBack = false;

	const toggleShowBack = () => (showCardBack = !showCardBack);
	const toggleShowPow = () => (showPowBack = !showPowBack);
	const toggleShowElements = () => (showElementsBack = !showElementsBack);
</script>

<div class="elements-container">
	<main>
		
				 <button
					id="lyricsbtn"
					class="flip-btn"
					on:click={toggleShowBack}>
					{showCardBack ? "Cover" : "Lyrics"}
				</button>
			
			<button
					id="elementsbtn"
					class="flip-btn"
					on:click={toggleShowElements}>
					{showElementsBack ? "Hide" : "Show"}
				</button>

		
			<div class="card">
						<div class="flip-card">		
							<div class="flip-card-inner" class:flip-it={showCardBack}>
								<div class="flip-card-front">
									<div class="bg-desktop" >
										
										
										<ElementSelector></ElementSelector>

										
										
									</div>
								</div>
								<div class="flip-card-back" class:conceal-answer={showCardBack}>
									<ElementsPlayer audioSrc />
								</div>
							</div>
						</div>
						
					</div>
		
		
			<div class="elementscard">
				<div class="elements-flip-card">
					<div
						class="flip-card-inner"
						class:flip-it={showElementsBack}
						>
						<div class="flip-card-front">
							<div class="">
								<p>elements</p>
							</div>
						</div>
						<div
							class="flip-card-back"
							class:conceal-answer={showElementsBack}
						></div>
					</div>
				</div>
			</div>
		
	</main>
</div>

<style>
	.elements-container {
		display: flex;
	}
	main {
		display: flex;
		padding: 38px;
		box-sizing: border-box;
		color: #eee;
	}

	.card {
		display: flex;
		height: auto;
		width: auto;
	}
	.elementscard {
		display: flex;
		height: auto;
		width: 100%;
	}
	@media (max-width: 300px) {
		.card {
			display: flex;
			position: absolute;
			left: 0.1em;
			top: 0px;
		}
	}
	.flip-btn {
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
		/* The flip card container - set the width and height to whatever you want. We have added the border property to demonstrate that the flip itself goes out of the card on hover (remove perspective if you don't want the 3D effect */
		.elements-flip-card {
		background-color: transparent;
		width: 800px;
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
