// app.mjs - Main application entry point

import { 
  initializeBingoCard, 
  populateGrid, 
  clearBoard, 
  closeBingoAlert 
} from './bingoCard.mjs';

import { 
  handleMovieRatingSave,
  setupMovieFormListeners 
} from './movieTracker.mjs';

/**
 * Initialize the application
 */
function init() {
  // Initialize bingo card functionality
  initializeBingoCard();
  
  // Set up button event listeners
  const clearButton = document.getElementById('clearBoardButton');
  const newPromptsButton = document.getElementById('newPromptsButton');
  
  if (clearButton) {
    clearButton.addEventListener('click', clearBoard);
  }
  
  if (newPromptsButton) {
    newPromptsButton.addEventListener('click', async () => {
      await populateGrid();
    });
  }
  
  // Make closeBingoAlert available globally for the HTML onclick
  window.closeBingoAlert = closeBingoAlert;
  
  // Make movie rating functions available globally
  window.saveMovieRating = handleMovieRatingSave;
  window.setupMovieFormListeners = setupMovieFormListeners;
  
  // Load initial prompts if grid is empty
  const firstItem = document.getElementById('grid-item-1');
  if (firstItem && !firstItem.textContent.trim()) {
    populateGrid();
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}