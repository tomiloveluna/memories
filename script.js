let currentPhotoIndex = 0;
const photos = document.querySelectorAll('.photo-stack .photo');

// Function to handle the button click and start the countdown
function startCountdown() {
    // Get the elements
    const memoriesPage = document.getElementById('memoriesPage');
    const countdownElement = document.getElementById('countdown');
    const actionButton = document.querySelector('.action-button');
    const backgroundMusic = document.getElementById('bgMusic'); // Added this line

    backgroundMusic.play(); // Added this line to play the audio

    // Hide the button and show the memories page and countdown timer
    actionButton.classList.add('hidden');
    memoriesPage.classList.remove('hidden');
    countdownElement.classList.remove('hidden');

    let timeLeft = 3;

    // Set up a timer that runs every second
    const timerId = setInterval(() => {
        timeLeft--;
        countdownElement.textContent = timeLeft;

        // When the timer reaches 0
        if (timeLeft <= 0) {
            clearInterval(timerId); // Stop the timer
            countdownElement.classList.add('hidden'); // Hide the countdown number

            // Smoothly scroll to the photo gallery
            memoriesPage.scrollIntoView({ behavior: 'smooth' });
        }
    }, 1000); // 1000 milliseconds = 1 second
}

// Function to display a specific photo and arrange the stack
function showPhoto(index) {
    photos.forEach(photo => {
        photo.classList.remove('active');
        photo.style.transform = '';
        photo.style.zIndex = '';
        photo.style.opacity = '';
    });

    const activePhoto = photos[index];
    activePhoto.classList.add('active');

    // Apply layering and rotation to the inactive photos behind the active one
    for (let i = 1; i < photos.length; i++) {
        const photoIndex = (index + i) % photos.length;
        const photo = photos[photoIndex];
        const offset = i * 8; // Smaller offset for a tighter stack
        const rotation = i * 2.5; // Smaller rotation

        photo.style.transform = `translate(${offset}px, ${offset}px) rotate(${rotation}deg)`;
        photo.style.opacity = `${1 - (i * 0.25)}`;
        photo.style.zIndex = `${10 - i}`;
    }
}

// Function to go to the next photo
function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    showPhoto(currentPhotoIndex);
}

// Function to go to the previous photo
function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    showPhoto(currentPhotoIndex);
}

// Initial setup when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Show the first photo in the stack immediately so it's ready
    showPhoto(0);
});