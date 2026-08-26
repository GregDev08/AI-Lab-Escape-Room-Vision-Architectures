/**
 * Control global del estado del Escape Room
 */
const AppState = {
  currentRoom: 1,

  showTransition() {
    const gameContainer = document.getElementById('game-container');
    if (!gameContainer) return;
    gameContainer.classList.remove('terminal-transition');
    void gameContainer.offsetWidth;
    gameContainer.classList.add('terminal-transition');
  },

  openHint(text) {
    const modal = document.getElementById('hint-modal');
    const content = document.getElementById('hint-content');
    if (!modal || !content) return;
    content.innerText = text;
    modal.classList.remove('hidden');
  },

  closeHint() {
    const modal = document.getElementById('hint-modal');
    if (modal) modal.classList.add('hidden');
  },
  
  nextRoom() {
    this.showTransition();
    const currentElem = document.getElementById(`room-${this.currentRoom}`);
    const currentBadge = document.getElementById(`badge-${this.currentRoom}`);

    if (currentElem) currentElem.classList.add('hidden');

    if (currentBadge) {
      currentBadge.className = "px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold";
    }

    this.currentRoom++;

    const nextElem = document.getElementById(`room-${this.currentRoom}`);
    const nextBadge = document.getElementById(`badge-${this.currentRoom}`);

    if (nextElem) {
      nextElem.classList.remove('hidden');
    }
    
    if (nextBadge) {
      nextBadge.className = "px-3 py-1 bg-emerald-950 text-emerald-400 border border-emerald-500 rounded text-xs font-bold";
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hint-button').forEach((button) => {
    button.addEventListener('click', () => AppState.openHint(button.dataset.hint));
  });
  document.getElementById('close-hint')?.addEventListener('click', () => AppState.closeHint());
  document.getElementById('hint-modal')?.addEventListener('click', (event) => {
    if (event.target.id === 'hint-modal') AppState.closeHint();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') AppState.closeHint();
  });
});