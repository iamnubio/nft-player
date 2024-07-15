<script>
	import Player from "./components/Player.svelte";
	import Samplerr from "./components/Samplerr.svelte";
	import ElementSelector from "./components/ElementSelector.svelte";
	import BottomNav from "./components/BottomNav.svelte";
	import BottomNavItem from './components/BottomNavItem.svelte';
	import { Navbar, NavBrand, NavLi, NavUl, NavHamburger } from 'flowbite-svelte';
	import { WalletSolid, UserCircleSolid, GridOutline, ListMusicSolid } from 'flowbite-svelte-icons';
	import { showPlayer, showSamplerr, showElements, showProfile, currentPage, samplerrTrack, samplerrImage } from "./store";
	import { onMount } from "svelte";
    import TonePlayer from "./components/TonePlayer.svelte";
	
	let pages = [
	  {index: 0, name: "Player", href: './components/Player.svelte'},
	  {index: 1, name: "Samplerr", href: './components/Samplerr.svelte'},
	  {index: 3, name: "ElementSelector", href: './components/ElementSelector.svelte'}] 
 
	
	let pagesIndex = 0 ; 
	let selectedPage;
	
	currentPage.subscribe((value) => { 
	currentPage.set(value);
	selectedPage = $currentPage;
	
	});
	
	$: {
	  pages.forEach((page) => {
		
		if ($currentPage === "Player") {
			$showPlayer = true;
		  	$showSamplerr = false;
			$showElements = false;
		  
		} else if ($currentPage === "Samplerr") {
			$showPlayer = false;
		  	$showSamplerr = true;
			$showElements = false;

		} else if ($currentPage === "ElementSelector") {
			$showPlayer = false;
		  	$showSamplerr = false;
			$showElements = true;
		}
		
	  });
	  pages = pages;
	}
	
	onMount(async () => {
	  currentPage.set(pages[pagesIndex].name)
	});
	
	function getComponenet() {
	currentPage.set(this.id); 
	}
	
	</script>
	
	<main class="flex grid grid-rows-2 grid-cols-1 gap-4"> 
	  <div class="appContent" > 
		{#if $showPlayer} 
		<div class="player "> 
 		<Player/> 
	    </div>
		{:else if $showSamplerr}	
		<div class="samplerr flex" >			
		<Samplerr />
	 	</div>  
		 <!-- {:else if $showProfile}	
		 <div class="profile" >			
		 <Profile />
		  </div>   -->
		{/if} 
  <div class="bottomNav flex"> 
		<BottomNav position="absolute" classInner="grid-cols-2 p-2" >
		<BottomNavItem id="Player" btnName="Player" on:click={getComponenet}  >
		  <ListMusicSolid class="w-5 h-5 mb-1 text-white-500 dark:text-white-400 group-hover:text-primary-600 dark:group-hover:text-primary-500" />
		</BottomNavItem> 
		<BottomNavItem id="Samplerr" btnName="Samplerr" on:click={getComponenet} >
		  <GridOutline class="w-5 h-5 mb-1 text-white-500 dark:text-white-400 group-hover:text-primary-600 dark:group-hover:text-primary-500" />
		</BottomNavItem>
		<!-- <BottomNavItem id="Profile" btnName="Profile" on:click={getComponenet} >
		  <UserCircleSolid class="w-5 h-5 mb-1 text-white-500 dark:text-white-400 group-hover:text-primary-600 dark:group-hover:text-primary-500" />
		</BottomNavItem>
		<BottomNavItem id="Wallet" btnName="Wallet">
		  <WalletSolid class="w-5 h-5 mb-1 text-white-500 dark:text-white-400 group-hover:text-primary-600 dark:group-hover:text-primary-500" />
		</BottomNavItem> -->
		</BottomNav>
	  </div>
  
	  </div> 

	
	</main>
	  
	<style>
	
	.appContent {
		flex: 1;
	  display: flex;
	  justify-content: center;
	  width: auto;
	}

	.bottom-nav {
    /* Stick to bottom */
    margin-top: auto;
    width: 100%;
    box-shadow: 0 -2px 10px rgba(0,0,0,0.1);  /* Optional: adds shadow for better separation */
 	 }
	
	.samplerr {
	background-size: 4%;
	/* padding: 16px; */
	/* background-color:rgba(34, 33, 33, 0.848) ; */
	/* border: 0.2em #1c2023 solid; */
	border-radius:4px;
	border-radius: 8px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: 1px 1px 20px 10px rgba(0, 0, 0, 0.76);
	}
	
	</style>
	