// Troca entre os painéis
function mostrarPainel(tipo) {
  document.getElementById('painel-quadratica').classList.add('escondido');
  document.getElementById('painel-biquadratica').classList.add('escondido');

  document.getElementById('painel-' + tipo).classList.remove('escondido');

  document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Equação Quadrática: ax² + bx + c = 0
function calcularQuadratica() {
  const a = parseFloat(document.getElementById('q-a').value);
  const b = parseFloat(document.getElementById('q-b').value);
  const c = parseFloat(document.getElementById('q-c').value);
  const div = document.getElementById('resultado-quadratica');

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    div.innerHTML = '⚠️ Preenche todos os campos.';
    return;
  }
  if (a === 0) {
    div.innerHTML = '⚠️ O valor de <b>a</b> não pode ser zero.';
    return;
  }

  const delta = b * b - 4 * a * c;
  let resultado = `<b>Δ = b² - 4ac</b><br>`;
  resultado += `Δ = ${b}² - 4×${a}×${c} = <b>${delta}</b><br><br>`;

  if (delta > 0) {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    resultado += `✅ Duas raízes reais:<br>`;
    resultado += `x₁ = ${x1.toFixed(4)}<br>`;
    resultado += `x₂ = ${x2.toFixed(4)}`;
  } else if (delta === 0) {
    const x = -b / (2 * a);
    resultado += `✅ Uma raiz dupla:<br>`;
    resultado += `x = ${x.toFixed(4)}`;
  } else {
    const real = (-b / (2 * a)).toFixed(4);
    const imag = (Math.sqrt(-delta) / (2 * a)).toFixed(4);
    resultado += `🔵 Raízes complexas:<br>`;
    resultado += `x₁ = ${real} + ${imag}i<br>`;
    resultado += `x₂ = ${real} - ${imag}i`;
  }

  div.innerHTML = resultado;
}

// Equação Biquadrática: ax⁴ + bx² + c = 0
function calcularBiquadratica() {
  const a = parseFloat(document.getElementById('b-a').value);
  const b = parseFloat(document.getElementById('b-b').value);
  const c = parseFloat(document.getElementById('b-c').value);
  const div = document.getElementById('resultado-biquadratica');

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    div.innerHTML = '⚠️ Preenche todos os campos.';
    return;
  }
  if (a === 0) {
    div.innerHTML = '⚠️ O valor de <b>a</b> não pode ser zero.';
    return;
  }

  const delta = b * b - 4 * a * c;
  let resultado = `<b>Substituição: y = x²</b><br>`;
  resultado += `Resolvendo ay² + by + c = 0:<br><br>`;
  resultado += `Δ = ${b}² - 4×${a}×${c} = <b>${delta}</b><br><br>`;

  if (delta < 0) {
    resultado += `❌ Δ < 0 → Sem raízes reais.`;
    div.innerHTML = resultado;
    return;
  }

  const y1 = (-b + Math.sqrt(delta)) / (2 * a);
  const y2 = (-b - Math.sqrt(delta)) / (2 * a);

  resultado += `y₁ = ${y1.toFixed(4)}<br>`;
  resultado += `y₂ = ${y2.toFixed(4)}<br><br>`;
  resultado += `<b>Calculando x (x² = y):</b><br>`;

  let temRaiz = false;

  if (y1 > 0) {
    resultado += `x₁ = ${Math.sqrt(y1).toFixed(4)}, x₂ = ${(-Math.sqrt(y1)).toFixed(4)}<br>`;
    temRaiz = true;
  } else if (y1 === 0) {
    resultado += `x = 0 (raiz dupla)<br>`;
    temRaiz = true;
  } else {
    resultado += `y₁ < 0 → sem raiz real<br>`;
  }

  if (y1 !== y2) {
    if (y2 > 0) {
      resultado += `x₃ = ${Math.sqrt(y2).toFixed(4)}, x₄ = ${(-Math.sqrt(y2)).toFixed(4)}<br>`;
      temRaiz = true;
    } else if (y2 === 0) {
      resultado += `x = 0 (raiz dupla)<br>`;
      temRaiz = true;
    } else {
      resultado += `y₂ < 0 → sem raiz real<br>`;
    }
  }

  if (!temRaiz) resultado += `<br>❌ Nenhuma raiz real encontrada.`;
  else resultado = `✅ ` + resultado;

  div.innerHTML = resultado;
}