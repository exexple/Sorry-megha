let currentPage = 1;
const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const timeDisplay = document.getElementById('timeDisplay');

// Page navigation
function goToPage(pageNum) {
    document.getElementById(`page${currentPage}`).classList.remove('active');
    currentPage = pageNum;
    document.getElementById(`page${pageNum}`).classList.add('active');
    
    // Reset audio if leaving page 2
    if (currentPage !== 2 && audio) {
        audio.pause();
        audio.currentTime = 0;
        playBtn.classList.remove('playing');
    }
    
    // Create hearts animation when going to page 5
    if (pageNum === 5) {
        createHeartsAnimation();
    }
}

// Audio player functionality
function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.classList.add('playing');
    } else {
        audio.pause();
        playBtn.classList.remove('playing');
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update progress bar as audio plays
audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = progress + '%';
    
    const current = formatTime(audio.currentTime);
    const duration = formatTime(audio.duration);
    timeDisplay.textContent = `${current} / ${duration}`;
});

// Seek functionality
function seekAudio(event) {
    const progressBarRect = progressBar.getBoundingClientRect();
    const clickX = event.clientX - progressBarRect.left;
    const progressBarWidth = progressBarRect.width;
    const clickPercent = (clickX / progressBarWidth) * 100;
    
    audio.currentTime = (clickPercent / 100) * audio.duration;
}

// Reset when audio ends
audio.addEventListener('ended', () => {
    playBtn.classList.remove('playing');
    audio.currentTime = 0;
});

// Load audio metadata and update duration
audio.addEventListener('loadedmetadata', () => {
    const duration = formatTime(audio.duration);
    timeDisplay.textContent = `0:00 / ${duration}`;
});

// Hearts animation
function createHeartsAnimation() {
    const heartsContainer = document.getElementById('hearts');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 200);
    }
}

// Handle audio loading errors gracefully
audio.addEventListener('error', (e) => {
    console.log('Audio file not yet loaded. Please add your audio file.');
    timeDisplay.textContent = '0:00 / 0:00';
});