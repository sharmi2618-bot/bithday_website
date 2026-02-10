function startCelebration() {
    // 1. Trigger Scan Animation
    const scanLine = document.querySelector('.scan-line');
    const instruction = document.querySelector('.instruction');

    // Show scanning line
    scanLine.style.display = 'block';

    // Update text based on the HTML provided
    if (instruction) {
        instruction.textContent = "Scanning... Verifying Birthday Girl... 💙";
    }

    // 2. Play Audio
    const audio = document.getElementById('bg-music');
    if (audio) {
        // Note: Most browsers block autoplay, so we trigger it on this user click
        audio.play().catch(error => {
            console.log("Audio play failed (user interaction policy):", error);
        });
    }

    // 3. Wait 2 seconds, then unlock
    setTimeout(() => {
        // Fade out entry screen
        const entryScreen = document.getElementById('entry-screen');
        if (entryScreen) {
            entryScreen.style.opacity = '0';

            // Remove from DOM after fade finishes to allow clicking elements below
            setTimeout(() => {
                entryScreen.style.display = 'none';
            }, 1000);
        }

        // Show Main Content
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.classList.remove('hidden');

            // Trigger transition
            setTimeout(() => {
                mainContent.style.opacity = '1';

                // Check if confetti function exists before calling
                if (typeof launchConfetti === "function") {
                    launchConfetti();
                    startFireworks(); // Trigger the crackers
                } else if (typeof confetti === "function") {
                    // Fallback to direct library call if our wrapper isn't ready
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                    startFireworks();
                }
            }, 100);
        }

    }, 2500); // 2.5 seconds scanning time
}

// Confetti Effect
function launchConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    // Using canvas-confetti library
    if (typeof confetti !== "function") return;

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // specific colours for Sne (Blue and White/Silver)
        const colors = ['#00BFFF', '#1E90FF', '#ffffff'];

        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: colors }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: colors }));
    }, 250);
}

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add 'visible' class to trigger CSS fade-in
            entry.target.classList.add('visible');
            // Unobserve so it doesn't fade out again when scrolling up (optional)
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all scroll-reveal elements
document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.scroll-reveal');
    hiddenElements.forEach((el) => observer.observe(el));

    // Initialize click handler for scanner
    const scannerBox = document.querySelector('.scanner-container');
    if (scannerBox) {
        scannerBox.addEventListener('click', startCelebration);
    }
});

/* Lightbox Logic */
function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxVideo = document.getElementById('lightbox-video');
    const lightboxAudio = document.getElementById('lightbox-audio');
    const bgMusic = document.getElementById('bg-music');

    const clickedImg = element.querySelector('img');
    const musicSrc = element.getAttribute('data-music'); // Get music file

    if (lightbox && lightboxImg && clickedImg) {
        lightbox.style.display = 'flex';
        lightboxImg.style.display = 'block';
        lightboxVideo.style.display = 'none'; // Hide video element
        lightboxVideo.pause();

        lightboxImg.src = clickedImg.src;

        // Play specific music if available
        if (musicSrc && lightboxAudio) {
            lightboxAudio.src = musicSrc;
            lightboxAudio.play();
            if (bgMusic) bgMusic.pause(); // Pause background music
        }
    }
}

function openVideoLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxVideo = document.getElementById('lightbox-video');
    const bgMusic = document.getElementById('bg-music');
    const clickedVideo = element.querySelector('video source');

    if (lightbox && lightboxVideo && clickedVideo) {
        lightbox.style.display = 'flex';
        lightboxVideo.style.display = 'block';
        lightboxImg.style.display = 'none';

        // Rotation logic removed
        lightboxVideo.classList.remove('rotate-video');

        lightboxVideo.src = clickedVideo.src;
        lightboxVideo.play();
        if (bgMusic) bgMusic.pause(); // Pause background music
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxVideo = document.getElementById('lightbox-video');
    const lightboxAudio = document.getElementById('lightbox-audio');
    const bgMusic = document.getElementById('bg-music');

    if (lightbox) {
        lightbox.style.display = 'none';

        if (lightboxVideo) {
            lightboxVideo.pause();
            lightboxVideo.currentTime = 0;
            lightboxVideo.classList.remove('rotate-video'); // Reset rotation
        }

        if (lightboxAudio) {
            lightboxAudio.pause();
            lightboxAudio.currentTime = 0;
        }

        if (bgMusic) bgMusic.play(); // Resume background music
    }
}

/* Carousel Logic */
const slides = {
    'gallery': 0,
    'video': 0,
    'avalum': 0
};

function moveSlide(trackId, direction) {
    const track = document.getElementById(trackId + '-track');
    const totalSlides = track.children.length;

    // Update current index
    slides[trackId] = (slides[trackId] + direction + totalSlides) % totalSlides;

    // Apply transform
    const displacement = slides[trackId] * 100; // 100% per slide
    track.style.transform = `translateX(-${displacement}%)`;
}

/* Fireworks / Crackers Effect */
function startFireworks() {
    var duration = 60 * 60 * 1000; // Run for 1 hour (effectively continuous)
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 20 * (timeLeft / duration);

        // Crackers coming from random places
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'] // Colorful crackers
        }));
    }, 800); // Burst every 800ms
}
