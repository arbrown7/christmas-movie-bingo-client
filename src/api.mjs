// api.mjs - Handles all API communication with your Render backend

const API_BASE_URL = 'https://christmas-movie-bingo-api.onrender.com/api'; // Replace with your actual API URL

/**
 * Fetch bingo prompts from the API
 */
export async function fetchBingoPrompts() {
  try {
    const response = await fetch(`${API_BASE_URL}/bingos`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching bingo prompts:', error);
    throw error;
  }
}

/**
 * Fetch all movies from the API
 */
export async function fetchMovies() {
  try {
    const response = await fetch(`${API_BASE_URL}/movies`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
}

/**
 * Fetch a single movie by ID
 */
export async function fetchMovieById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movie:', error);
    throw error;
  }
}

/**
 * Update movie with rating/watched status (if your API supports it)
 */
export async function updateMovie(id, updateData) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating movie:', error);
    throw error;
  }
}