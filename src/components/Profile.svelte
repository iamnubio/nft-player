<script>
import { onMount } from "svelte";
import NDK, { NDKEvent, NDKNip07Signer } from "@nostr-dev-kit/ndk";
import { samplerrImage, samplerrTrack, samplerrTrackURL } from "../store";
import EventCard from "./EventCard.svelte";


const nip07signer = new NDKNip07Signer();
    const ndk = new NDK({
    explicitRelayUrls: ["wss://relay.bitmapstr.io"], signer: nip07signer 
    },
);

async function nostrConnect() {
       
    await ndk.connect();  
    
    nip07signer.user().then(async (user) => {
    if (!!user.npub) {
        console.log("Permission granted to read their public key:", user.npub);
        console.log(user)
    }
});

}


 function publishEvent() {
    const ndkEvent = new NDKEvent(ndk);
    ndkEvent.kind = 1;
    ndkEvent.content = "Hello, world!";
    // ndkEvent.publish(); // This will trigger the extension to ask the user to confirm signing.
    console.log(ndkEvent.content)
    
}
        onMount(() => {
       console.log("Loaded")
           
         });

</script>

<div class="profile container max-w-md mx-auto overflow-hidden md:max-w-6xl">
<button on:click={nostrConnect}>Nostr Connect</button>
<button on:click={publishEvent}>Publish</button>


<audio src={$samplerrTrackURL} controls></audio>
<img id="artistimage" 
class="h-24  md:w24 absolute 1 p-5"
src={$samplerrImage}
alt="artistimage" />

<EventCard />

    
</div>

<style>

    .profile {
    background-color: #77766f;
    border: #1c2023;
    padding: 10px;
    font-size: 0.65em;
    border-radius: 8px;
    border-color: rgba(0, 0, 0, 0.53);
    border-width: 1px;
    box-shadow: inset 1px 1px 20px 10px rgba(0, 0, 0, 0.76);
    }
</style>