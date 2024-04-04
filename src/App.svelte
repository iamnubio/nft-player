<script>
    import ElementSelector from "./components/ElementSelector.svelte";
    import Player from "./components/Player.svelte";

</script>

	<main>
		<div id="elementsplayer" class="elementsplayer md:container md:mx-auto content-center" >
		<!-- <ElementSelector></ElementSelector>	  -->
		<Player />
	</div>

	</main>


<style>

	.elementsplayer {
		display: flex;
		justify-content: center;
		width: auto;
	}

</style>
