<script>
    export let src;
    let audio;
    let isPlaying = false;
    let currentTime = 0;
    let duration = 0;
  
    function togglePlayPause() {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
      isPlaying = !isPlaying;
    }
  
    function updateTime() {
      currentTime = audio.currentTime;
      duration = audio.duration;
    }
  
    function seek(event) {
      audio.currentTime = event.target.value;
    }
  </script>
  
  <style>
    .control-container {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #1a1a1a;
      padding: 1rem;
      border-radius: 10px;
      box-shadow: 0 0 10px #00ffcc;
    }
  
    .button {
      background: #00ffcc;
      border: none;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 1rem;
      cursor: pointer;
      transition: transform 0.2s;
    }
  
    .button:hover {
      transform: scale(1.1);
    }
  
    .slider {
      width: 100%;
      max-width: 300px;
      height: 5px;
      background: #333;
      border-radius: 5px;
      appearance: none;
      overflow: hidden;
    }
  
    .slider::-webkit-slider-thumb {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background: #00ffcc;
      cursor: pointer;
      appearance: none;
    }
  
    .slider::-moz-range-thumb {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background: #00ffcc;
      cursor: pointer;
      appearance: none;
    }
  </style>
  
  <div class="control-container">
    <button class="button" on:click={togglePlayPause}>
      {#if isPlaying}
        ⏸
      {:else}
        ▶️
      {/if}
    </button>
    <input
      class="slider"
      type="range"
      min="0"
      max={duration}
      value={currentTime}
      on:input={seek}
      on:change={seek}
    />
  </div>
  
  <audio bind:this={audio} src={src} on:timeupdate={updateTime} on:loadedmetadata={updateTime}></audio>
  