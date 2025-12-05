// movieTracker.mjs - Handles movie rating and tracking functionality

import { fetchMovies, updateMovie } from './api.mjs';

/**
 * Get all movies from the API
 */
export async function getAllMovies() {
  try {
    return await fetchMovies();
  } catch (error) {
    console.error('Error getting movies:', error);
    return [];
  }
}

/**
 * Update movie rating in the API
 * @param {string} movieId - Movie ID
 * @param {number} rating - Rating value (1-5)
 */
export async function updateMovieRating(movieId, rating) {
  try {
    const updateData = {
      movieRating: rating
    };
    
    await updateMovie(movieId, updateData);
    return true;
  } catch (error) {
    console.error('Error updating movie rating:', error);
    throw error;
  }
}

/**
 * Get all movies sorted and filtered
 */
export async function getAllMoviesWithStatus() {
  try {
    const movies = await fetchMovies();
    return movies.map(movie => ({
      ...movie,
      hasRating: movie.movieRating != null && movie.movieRating !== '',
      rating: movie.movieRating || null
    }));
  } catch (error) {
    console.error('Error getting movies with status:', error);
    return [];
  }
}

/**
 * Create movie card HTML for display
 */
export function createMovieCard(movie) {
  const currentRating = movie.movieRating || '';
  
  return `
    <div class="movie-card" data-movie-id="${movie._id || movie.id}">
      <div class="movie-header">
        <h3>${movie.title}</h3>
        ${currentRating ? `<div class="current-rating">${'⭐'.repeat(currentRating)}</div>` : ''}
      </div>
      
      <div class="movie-details">
        <p><strong>Main Character:</strong> ${movie.mainCharacterName} - ${movie.mainCharacterOccupation}</p>
        <p><strong>From:</strong> ${movie.mainCharacterHometown}${movie.mainCharacterCurrentCity ? ` (Currently in: ${movie.mainCharacterCurrentCity})` : ''}</p>
        <p><strong>Love Interest:</strong> ${movie.mainCharacterLoveInterest}</p>
        ${movie.loveInterestOccupation ? `<p><strong>Love Interest's Job:</strong> ${movie.loveInterestOccupation}</p>` : ''}
        ${movie.tragicBackStory ? `<p><strong>Backstory:</strong> ${movie.tragicBackStory}</p>` : ''}
        <p><strong>Conflict:</strong> ${movie.conflict}</p>
        <p><strong>How Christmas is Saved:</strong> ${movie.howChristmasIsSaved}</p>
        <p><strong>Lesson Learned:</strong> ${movie.lessonLearned}</p>
      </div>
      
      <div class="rating-section">
        <label for="rating-${movie._id || movie.id}">Your Rating:</label>
        <select id="rating-${movie._id || movie.id}" class="movie-rating-select">
          <option value="">Not rated</option>
          <option value="1" ${currentRating == 1 ? 'selected' : ''}>⭐ 1 star</option>
          <option value="2" ${currentRating == 2 ? 'selected' : ''}>⭐⭐ 2 stars</option>
          <option value="3" ${currentRating == 3 ? 'selected' : ''}>⭐⭐⭐ 3 stars</option>
          <option value="4" ${currentRating == 4 ? 'selected' : ''}>⭐⭐⭐⭐ 4 stars</option>
          <option value="5" ${currentRating == 5 ? 'selected' : ''}>⭐⭐⭐⭐⭐ 5 stars</option>
        </select>
        
        <button class="save-rating-btn" onclick="saveMovieRating('${movie._id || movie.id}')">Save Rating</button>
      </div>
    </div>
  `;
}

/**
 * Create a simple movie list item
 */
export function createMovieListItem(movie) {
  const rating = movie.movieRating ? '⭐'.repeat(movie.movieRating) : 'Not rated';
  
  return `
    <div class="movie-list-item" data-movie-id="${movie._id || movie.id}">
      <div class="movie-list-info">
        <span class="movie-title">${movie.title}</span>
        <span class="movie-rating">${rating}</span>
      </div>
      <button onclick="editMovieRating('${movie._id || movie.id}')">Edit</button>
    </div>
  `;
}

/**
 * Handle movie rating save (to be called from HTML)
 */
export async function handleMovieRatingSave(movieId) {
  const ratingSelect = document.getElementById(`rating-${movieId}`);
  
  if (!ratingSelect) {
    console.error('Rating select not found');
    return;
  }
  
  const ratingValue = ratingSelect.value;
  
  try {
    if (ratingValue === '') {
      // Remove rating by setting to null
      await updateMovie(movieId, { movieRating: null });
      alert('Rating removed!');
    } else {
      await updateMovieRating(movieId, parseInt(ratingValue));
      alert('Rating saved to database!');
    }
  } catch (error) {
    alert('Failed to save rating. Please try again.');
    console.error('Save error:', error);
  }
}

/**
 * Get statistics about rated movies from API
 */
export async function getMovieStats() {
  try {
    const movies = await fetchMovies();
    const ratedMovies = movies.filter(m => m.movieRating != null && m.movieRating !== '');
    
    const totalMovies = movies.length;
    const totalRated = ratedMovies.length;
    const averageRating = totalRated > 0
      ? ratedMovies.reduce((sum, m) => sum + parseFloat(m.movieRating), 0) / totalRated
      : 0;
    
    // Get rating distribution
    const distribution = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};
    ratedMovies.forEach(m => {
      const rating = Math.round(m.movieRating);
      if (rating >= 1 && rating <= 5) {
        distribution[rating]++;
      }
    });
    
    return {
      totalMovies,
      totalRated,
      totalUnrated: totalMovies - totalRated,
      averageRating: averageRating.toFixed(1),
      distribution
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return {
      totalMovies: 0,
      totalRated: 0,
      totalUnrated: 0,
      averageRating: '0.0',
      distribution: {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
    };
  }
}

/**
 * Filter movies by rating
 */
export function filterMoviesByRating(movies, minRating, maxRating) {
  return movies.filter(movie => {
    const rating = movie.movieRating;
    if (rating == null || rating === '') return false;
    return rating >= minRating && rating <= maxRating;
  });
}

/**
 * Get movies that haven't been rated yet
 */
export function getUnratedMovies(movies) {
  return movies.filter(movie => movie.movieRating == null || movie.movieRating === '');
}

/**
 * Sort movies by rating (highest first)
 */
export function sortMoviesByRating(movies, ascending = false) {
  return [...movies].sort((a, b) => {
    const ratingA = a.movieRating || 0;
    const ratingB = b.movieRating || 0;
    return ascending ? ratingA - ratingB : ratingB - ratingA;
  });
}