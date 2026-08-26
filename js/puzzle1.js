document.addEventListener('DOMContentLoaded', () => {
  const room1Container = document.getElementById('room-1');
  const feedback = document.getElementById('feedback-1');

  if (!room1Container) return;

  room1Container.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('.btn-option');
    if (!targetBtn) return;

    const selectedOption = targetBtn.getAttribute('data-option');

    if (selectedOption === 'B') {
      feedback.className = "text-sm font-bold text-center text-emerald-400 glow-text-emerald";
      feedback.innerText = "✔ CORRECTO: La suma residual F(x) + x permite que el gradiente fluya sin degradación.";
      
      const buttons = room1Container.querySelectorAll('.btn-option');
      buttons.forEach(btn => btn.disabled = true);

      setTimeout(() => {
        AppState.nextRoom();
      }, 1500);

    } else {
      feedback.className = "text-sm font-bold text-center text-rose-400 glow-text-rose";
      feedback.innerText = "❌ ERROR: Esa operación matemática interrumpe la transmisión fluida del gradiente.";
    }
  });
});