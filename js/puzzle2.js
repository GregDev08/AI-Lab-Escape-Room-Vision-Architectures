document.addEventListener('DOMContentLoaded', () => {
  const depthInput = document.getElementById('slider-depth');
  const widthInput = document.getElementById('slider-width');
  const resInput = document.getElementById('slider-res');
  const convTypeInput = document.getElementById('select-conv');
  
  const ramValue = document.getElementById('val-ram');
  const fpsValue = document.getElementById('val-fps');
  const accValue = document.getElementById('val-acc');
  const btnVerify = document.getElementById('btn-verify-room2');
  const feedback = document.getElementById('feedback-2');
  const depthValue = document.getElementById('value-depth');
  const widthValue = document.getElementById('value-width');
  const resValue = document.getElementById('value-res');

  function updateMetrics() {
    if (!depthInput || !widthInput || !resInput || !convTypeInput) return;

    const d = parseFloat(depthInput.value);
    const w = parseFloat(widthInput.value);
    const r = parseFloat(resInput.value);
    const isSeparable = convTypeInput.value === 'depthwise';

    depthValue.innerText = `d: ${d.toFixed(1)}`;
    widthValue.innerText = `w: ${w.toFixed(2).replace(/(\.\d)0$/, '$1')}`;
    resValue.innerText = `r: ${r}px`;

    // Estimaciones ficticias pero coherentes con la teoría
    let baseRam = 120 * d * w * (r / 224);
    if (isSeparable) baseRam *= 0.25; // 80-90% reducción de parámetros/cómputo
    
    let baseFps = (120 / (d * w * (r / 224))) * (isSeparable ? 3.5 : 1.0);
    let baseAcc = 65 + (d * 5) + (w * 10) + ((r / 224) * 8);
    if (isSeparable) baseAcc -= 2; // Ligera pérdida o casi igual con buen tuning

    const ram = Math.round(baseRam);
    const fps = Math.round(baseFps);
    const acc = Math.min(99, Math.round(baseAcc));

    ramValue.innerText = `${ram} MB`;
    fpsValue.innerText = `${fps} FPS`;
    accValue.innerText = `${acc}%`;

    // Estilos de alerta si sobrepasan límites
    ramValue.className = ram <= 45 ? "text-emerald-400 font-bold" : "text-rose-400 font-bold";
    fpsValue.className = fps >= 60 ? "text-emerald-400 font-bold" : "text-amber-400 font-bold";
  }

  [depthInput, widthInput, resInput, convTypeInput].forEach(elem => {
    if (elem) elem.addEventListener('input', updateMetrics);
  });

  if (btnVerify) {
    btnVerify.addEventListener('click', () => {
      const isSeparable = convTypeInput.value === 'depthwise';
      const ram = parseInt(ramValue.innerText);
      const fps = parseInt(fpsValue.innerText);
      const acc = parseInt(accValue.innerText);

      if (isSeparable && ram <= 45 && fps >= 60 && acc >= 75) {
        feedback.className = "text-sm font-bold text-center text-emerald-400 glow-text-emerald";
        feedback.innerText = "✔ OPTIMIZACIÓN EXITOSA: Convoluciones Separables + Compound Scaling configurados correctamente.";
        btnVerify.disabled = true;

        setTimeout(() => {
          AppState.nextRoom();
        }, 1500);
      } else {
        feedback.className = "text-sm font-bold text-center text-rose-400 glow-text-rose";
        feedback.innerText = "❌ REQUISITOS NO CUMPLIDOS: Necesitas RAM ≤ 45MB, FPS ≥ 60 y Precisión ≥ 75%. Revisa el tipo de convolución o escala.";
      }
    });
  }

  updateMetrics();
});