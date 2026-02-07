// ================================
// MOVIE DATA
// ================================
const movies = [
    {
        id: 1,
        title: "Action Hero",
        description: "An epic action-packed adventure with thrilling stunts and intense battle scenes.",
        category: "action",
        duration: "2h 15m",
        rating: 4.5,
        // Replace with your own video URL
        videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=300&fit=crop"
    },
    {
        id: 2,
        title: "Comedy Nights",
        description: "A hilarious comedy that will keep you laughing from start to finish.",
        category: "comedy",
        duration: "1h 45m",
        rating: 4.2,
        videoSrc: "https://www.youtube.com/shorts/yJEnEVSj_-A",
        thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=300&fit=crop"
    },
    {
        id: 3,
        title: "Drama Story",
        description: "A touching drama about family, love, and the challenges of life.",
        category: "drama",
        duration: "2h 30m",
        rating: 4.8,
        videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&h=300&fit=crop"
    },
    {
        id: 4,
        title: "Horror Night",
        description: "A spine-chilling horror movie that will keep you on the edge of your seat.",
        category: "horror",
        duration: "1h 55m",
        rating: 4.0,
        videoSrc: "https://www.w3schools.com/html/movie.mp4",
        thumbnail: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=300&fit=crop"
    },
    {
        id: 5,
        title: "Speed Racer",
        description: "High-octane racing action with breathtaking car chases and stunts.",
        category: "action",
        duration: "2h 05m",
        rating: 4.3,
        videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop"
    },
    {
        id: 6,
        title: "Laugh Out Loud",
        description: "The funniest movie of the year with non-stop comedy and hilarious moments.",
        category: "comedy",
        duration: "1h 50m",
        rating: 4.6,
        videoSrc: "https://www.w3schools.com/html/movie.mp4",
        thumbnail: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=500&h=300&fit=crop"
    },
    {
        id: 7,
        title: "Life's Journey",
        description: "An inspiring drama about overcoming obstacles and finding your true path.",
        category: "drama",
        duration: "2h 20m",
        rating: 4.7,
        videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&h=300&fit=crop"
    },
    {
        id: 8,
        title: "The Haunting",
        description: "A terrifying supernatural horror that will haunt your dreams.",
        category: "horror",
        duration: "1h 40m",
        rating: 4.1,
        videoSrc: "https://www.w3schools.com/html/movie.mp4",
        thumbnail: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=500&h=300&fit=crop"
    },
    {
        id: 9,
        title: "Ultimate Fighter",
        description: "Martial arts action at its finest with incredible fight choreography.",
        category: "action",
        duration: "2h 00m",
        rating: 4.4,
        videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&h=300&fit=crop"
    }
];

// ================================
// THEME TOGGLE FUNCTIONALITY
// ================================
const themeToggle = document.getElementById('themeToggle');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');

// Check for saved theme preference or default to light mode
let currentTheme = localStorage.getItem('theme') || 'light';

// Apply saved theme on page load
function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        document.body.classList.remove('dark-theme');
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
    localStorage.setItem('theme', theme);
    currentTheme = theme;
}

// Initialize theme
setTheme(currentTheme);

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// ================================
// RENDER MOVIE CARDS
// ================================
const moviesGrid = document.getElementById('moviesGrid');

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-category', movie.category);
    
    card.innerHTML = `
        <div class="movie-thumbnail">
            <video muted loop>
                <source src="${movie.videoSrc}" type="video/mp4">
            </video>
            <div class="play-overlay">
                <div class="play-button">
                    <svg class="play-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                </div>
            </div>
        </div>
        <div class="movie-content">
            <div class="movie-header">
                <h3 class="movie-title">${movie.title}</h3>
                <span class="movie-category">${movie.category}</span>
            </div>
            <p class="movie-description">${movie.description}</p>
            <div class="movie-footer">
                <div class="movie-duration">
                    <svg class="duration-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span>${movie.duration}</span>
                </div>
                <div class="movie-rating">
                    <svg class="star-icon" viewBox="0 0 24 24">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>${movie.rating}</span>
                </div>
            </div>
        </div>
    `;

    // Add click event to open modal
    card.addEventListener('click', () => openVideoModal(movie));

    // Play video preview on hover
    const video = card.querySelector('video');
    card.addEventListener('mouseenter', () => {
        video.play();
    });
    card.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
    });

    return card;
}

function renderMovies(moviesToRender) {
    moviesGrid.innerHTML = '';
    moviesToRender.forEach(movie => {
        moviesGrid.appendChild(createMovieCard(movie));
    });
}

// Initial render
renderMovies(movies);

// ================================
// SEARCH FUNCTIONALITY
// ================================
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredMovies = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.description.toLowerCase().includes(searchTerm) ||
        movie.category.toLowerCase().includes(searchTerm)
    );
    renderMovies(filteredMovies);
});

// ================================
// CATEGORY FILTER
// ================================
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const category = button.getAttribute('data-category');
        
        if (category === 'all') {
            renderMovies(movies);
        } else {
            const filteredMovies = movies.filter(movie => movie.category === category);
            renderMovies(filteredMovies);
        }

        // Clear search input when filtering
        searchInput.value = '';
    });
});

// ================================
// VIDEO MODAL
// ================================
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');

function openVideoModal(movie) {
    modalVideo.src = movie.videoSrc;
    modalTitle.textContent = movie.title;
    modalDescription.textContent = movie.description;
    videoModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    modalVideo.play();
}

function closeVideoModal() {
    videoModal.classList.add('hidden');
    modalVideo.pause();
    modalVideo.src = '';
    document.body.style.overflow = 'auto';
}

// Close modal events
modalClose.addEventListener('click', closeVideoModal);
modalOverlay.addEventListener('click', closeVideoModal);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !videoModal.classList.contains('hidden')) {
        closeVideoModal();
    }
});

// ================================
// SMOOTH SCROLL
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// ANIMATIONS ON SCROLL
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe movie cards
const observeCards = () => {
    const cards = document.querySelectorAll('.movie-card');
    cards.forEach(card => {
        observer.observe(card);
    });
};

// Initial observation
observeCards();

// Re-observe after filtering or searching
const originalRenderMovies = renderMovies;
renderMovies = function(moviesToRender) {
    originalRenderMovies(moviesToRender);
    setTimeout(observeCards, 100);
};

// ================================
// CONSOLE WELCOME MESSAGE
// ================================
console.log('%c🎬 Welcome to Akpu Videos!', 'font-size: 24px; font-weight: bold; color: #e74c3c;');
console.log('%cEnjoy watching amazing movies!', 'font-size: 14px; color: #4a5568;');
console.log(`%cCurrent theme: ${currentTheme}`, 'font-size: 12px; color: #718096;');
