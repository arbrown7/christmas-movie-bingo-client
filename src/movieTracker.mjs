// movieTracker.mjs
import { fetchMovies } from './api.mjs';

const API_BASE_URL = 'https://christmas-movie-bingo-api.onrender.com/api';

/**
 * Create a new movie entry
 * @param {object} movieData - Full movie schema data
 */
export async function createMovie(movieData) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...movieData,
        timestamp: new Date().toISOString() // automatically add timestamp
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating movie:', error);
    throw error;
  }
}

/**
 * Handle submission from the new movie form
 * @param {object} formData - Movie form values
 * @param {HTMLElement} feedbackElement - Element to display status messages
 */
export async function handleNewMovieSubmit(formData, feedbackElement) {
  try {
    await createMovie(formData);
    feedbackElement.textContent = 'Movie logged successfully! 🎉';
    feedbackElement.style.color = 'green';
  } catch (error) {
    feedbackElement.textContent = 'Failed to log movie. Try again.';
    feedbackElement.style.color = 'red';
  }
}

const ratingInput = document.getElementById('movieRating');
const ratingOutput = document.getElementById('ratingOutput');
const ratingStars = document.querySelectorAll('.rating-labels span');

function updateRatingUI(value) {
  ratingStars.forEach(star => {
    star.classList.toggle(
      'active',
      Number(star.dataset.value) <= value && value > 0
    );
  });

  ratingOutput.textContent =
    value === 0 ? 'Not rated' : `${value} / 5`;
}

ratingInput.addEventListener('input', () => {
  updateRatingUI(Number(ratingInput.value));
});

// Allow clicking stars to set rating
ratingStars.forEach(star => {
  star.addEventListener('click', () => {
    ratingInput.value = star.dataset.value;
    updateRatingUI(Number(star.dataset.value));
  });
});

// initialize
updateRatingUI(0);

/**
 * Fetch all movies
 */
export async function getAllMovies() {
  try {
    return await fetchMovies();
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

/**
 * Generate HTML card for a movie
 */
export function createMovieCard(movie) {
  return `
    <div class="movie-card" data-movie-id="${movie._id}">
      <h3>${movie.title}</h3>
      <p><strong>Main Character:</strong> ${movie.mainCharacterName} (${movie.mainCharacterOccupation || 'N/A'})</p>
      <p><strong>Hometown:</strong> ${movie.mainCharacterHometown || 'N/A'}${movie.mainCharacterCurrentCity ? ` (Currently: ${movie.mainCharacterCurrentCity})` : ''}</p>
      <p><strong>Love Interest:</strong> ${movie.mainCharacterLoveInterest || 'N/A'}${movie.loveInterestOccupation ? ` (${movie.loveInterestOccupation})` : ''}</p>
      <p><strong>Conflict:</strong> ${movie.conflict || 'N/A'}</p>
      <p><strong>How Christmas is Saved:</strong> ${movie.howChristmasIsSaved || 'N/A'}</p>
      <p><strong>Lesson Learned:</strong> ${movie.lessonLearned || 'N/A'}</p>
      <p><strong>Your Rating:</strong> ${movie.movieRating ? '⭐'.repeat(movie.movieRating) : 'Not rated'}</p>
    </div>
  `;
}

/**
 * Generate a list item for movies
 */
export function createMovieListItem(movie) {
  const rating = movie.movieRating ? '⭐'.repeat(movie.movieRating) : 'Not rated';
  return `
    <div class="movie-list-item" data-movie-id="${movie._id}">
      <span class="movie-title">${movie.title}</span>
      <span class="movie-rating">${rating}</span>
    </div>
  `;
}
