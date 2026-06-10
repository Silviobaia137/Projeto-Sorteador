const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');
const btnSortear = document.getElementById('btnSortear');
const resultBox = document.querySelector('.Result h2');

function formatResult(value) {
  return `Número sorteado: ${value}`;
}

function getNumbers() {
  const min = Number(minInput.value);
  const max = Number(maxInput.value);
  return { min, max };
}

function validateInterval(min, max) {
  if (Number.isNaN(min) || Number.isNaN(max)) return 'Preencha os números mínimo e máximo.';
  if (min > max) return 'O número mínimo não pode ser maior que o número máximo.';
  if (!Number.isFinite(min) || !Number.isFinite(max)) return 'Intervalo inválido.';
  return null;
}

function randomIntInclusive(min, max) {
  // garante inteiro dentro do intervalo fechado [min, max]
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

btnSortear.addEventListener('click', () => {
  const { min, max } = getNumbers();

  const error = validateInterval(min, max);
  if (error) {
    resultBox.textContent = error;
    resultBox.style.color = '#dc2626';
    return;
  }

  const sorteado = randomIntInclusive(min, max);
  resultBox.textContent = formatResult(sorteado);
  resultBox.style.color = '#0f172a';
});

// UX: permitir sortear com Enter quando estiver em um input
[minInput, maxInput].forEach((el) => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnSortear.click();
  });
});

