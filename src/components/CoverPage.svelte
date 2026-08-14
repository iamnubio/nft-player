<script>
    import { showPlayer } from "../store";

    function openPlayer() {
        showPlayer.set(true);
    }
</script>

<div class="cover-container">
    <!-- Background Video -->
    <video
        class="background-video"
        autoplay
        loop
        muted
        playsinline
    >
        <source src="/Space3.mp4" type="video/mp4" />
    </video>

    <!-- Content Overlay -->
    <div class="content">
        <!-- Red Lion Head Logo -->
        <img 
            src="./Red Lion Head Logo.gif" 
            alt="Red Lion Head Logo" 
            class="logo"
        />

        <!-- Cover Art -->
        <img 
            src="./spiritualseductionCoverArt2.png" 
            alt="Spiritual Seduction Cover Art" 
            class="cover-art"
        />

        <!-- Open Button -->
        <button class="open-button" on:click={openPlayer}>
            OPEN
        </button>
    </div>
</div>

<style>
    .cover-container {
        position: relative;
        width: 100vw;
        height: 100vh;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .background-video {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: -1;
    }

    .content {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2rem;
        z-index: 1;
        padding: 2rem;
    }

    .logo {
        max-width: 67px;
        height: auto;
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
    }

    .cover-art {
        width: 400px;
        height: 400px;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
        object-fit: cover;
    }

    .open-button {
        background-color: #5170ff;
        color: white;
        border: none;
        padding: 1rem 3rem;
        font-size: 1.5rem;
        font-weight: bold;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 16px rgba(81, 112, 255, 0.4);
        text-transform: uppercase;
        letter-spacing: 2px;
    }

    .open-button:hover {
        background-color: #6180ff;
        box-shadow: 0 6px 24px rgba(81, 112, 255, 0.6);
        transform: translateY(-2px);
    }

    .open-button:active {
        transform: translateY(0);
        box-shadow: 0 4px 16px rgba(81, 112, 255, 0.4);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .logo {
            max-width: 50px;
        }

        .cover-art {
            width: 300px;
            height: 300px;
        }

        .open-button {
            padding: 0.875rem 2.5rem;
            font-size: 1.25rem;
        }

        .content {
            gap: 1.5rem;
        }
    }

    @media (max-width: 480px) {
        .logo {
            max-width: 40px;
        }

        .cover-art {
            width: 250px;
            height: 250px;
        }

        .open-button {
            padding: 0.75rem 2rem;
            font-size: 1rem;
        }

        .content {
            gap: 1rem;
        }
    }
</style>
