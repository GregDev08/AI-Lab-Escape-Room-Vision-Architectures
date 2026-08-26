document.addEventListener('DOMContentLoaded', () => {
  const btnRun = document.getElementById('btn-run-code');
  const feedback = document.getElementById('feedback-3');

  if (btnRun) {
    btnRun.addEventListener('click', () => {
      const modelWeights = document.getElementById('code-weights').value.trim();
      const freezeLayers = document.getElementById('code-freeze').value.trim();
      const epochs = document.getElementById('code-epochs').value.trim();
      const normalizedWeights = modelWeights.replace(/[\s"']/g, '').toLowerCase();
      const normalizedFreeze = freezeLayers.replace(/\s/g, '');
      const normalizedEpochs = epochs.replace(/\s/g, '');

      if (normalizedWeights === 'yolo11n.pt' && normalizedFreeze === '10' && ['50', '30', '100'].includes(normalizedEpochs)) {
        feedback.className = "text-sm font-bold text-center text-emerald-400 glow-text-emerald";
        feedback.innerText = "⚡ COMPILANDO Y ENTRENANDO... \n[+] Backbone cargado: yolo11n.pt\n[+] Capas 0-9 congeladas\n[+] Fine-tuning completado con mAP@50 = 0.992";
        btnRun.disabled = true;

        setTimeout(() => {
          AppState.showTransition();
          document.getElementById('room-3').classList.add('hidden');
          document.getElementById('badge-3').className = "px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold";
          document.getElementById('room-win').classList.remove('hidden');
          const confetti = document.getElementById('win-confetti');
          for (let index = 0; index < 32; index += 1) {
            const piece = document.createElement('span');
            piece.className = 'confetti-piece';
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 12}rem`);
            piece.style.backgroundColor = ['#34d399', '#fbbf24', '#22d3ee', '#fb7185'][index % 4];
            piece.style.animationDelay = `${Math.random() * 0.45}s`;
            confetti.appendChild(piece);
          }
        }, 2500);
      } else {
        feedback.className = "text-sm font-bold text-center text-rose-400 glow-text-rose";
        feedback.innerText = "❌ ERROR DE SINTAXIS / PARÁMETROS: Usa los pesos 'yolo11n.pt' para edge y congela 10 capas del backbone.";
      }
    });
  }
});