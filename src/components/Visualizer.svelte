<script>
    import { onMount } from 'svelte';
    import { currentAudioSource } from '../store';
  
    export let audioPlayer;
  
    let canvas, canvasContext;
    let audioContext, analyser, dataArray;
  
    onMount(() => {
        console.log(audioPlayer)
      if (typeof AudioContext !== "undefined") {
        audioContext = new AudioContext();
        analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaElementSource(audioPlayer);
        source.connect(analyser);
        analyser.connect(audioContext.destination);
        analyser.fftSize = 256;
        const bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        canvasContext = canvas.getContext('2d');
  
        draw();
      } else {
        console.error("Your browser does not support AudioContext.");
      }
    });
  
    function draw() {
      const WIDTH = canvas.width;
      const HEIGHT = canvas.height;
      requestAnimationFrame(draw);
  
      analyser.getByteFrequencyData(dataArray);
  
      canvasContext.fillStyle = 'rgb(0, 0, 0)';
      canvasContext.fillRect(0, 0, WIDTH, HEIGHT);
  
      var barWidth = (WIDTH / dataArray.length) * 2.5;
      var barHeight;
      var x = 0;
  
      for(var i = 0; i < dataArray.length; i++) {
        barHeight = dataArray[i];
  
        canvasContext.fillStyle = 'rgb(' + (barHeight+100) + ',50,50)';
        canvasContext.fillRect(x, HEIGHT - barHeight / 2, barWidth, barHeight / 2);
  
        x += barWidth + 1;
      }
    }
  </script>
  
  <canvas id="viz" bind:this={canvas} width="100" height="10"></canvas>

  <style>
    #viz {
        position: relative;
        z-index: 5;
    }
  </style>
  