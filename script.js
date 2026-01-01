// --- счётчик ---
const incBtn = document.getElementById('inc');
const decBtn = document.getElementById('dec');
const valueEl = document.getElementById('value');

let value = 0;

incBtn.addEventListener('click', () => {
    value = value + 1;
    valueEl.textContent = value;
    valueEl.style.color = 'green'; 
});

decBtn.addEventListener('click', () => {
    if (value === 0) return; 
    value = value - 1;
    valueEl.textContent = value;
    valueEl.style.color = 'red'; 
});

// --- Блок 500x500: координаты курсора ---
const box = document.getElementById('box');
const coords = document.getElementById('coords');

box.addEventListener('mousemove', (e) => {
    const x = e.offsetX;
    const y = e.offsetY;
    coords.textContent = `x: ${x}, y: ${y}`;
});

box.addEventListener('mouseleave', () => {
    coords.textContent = 'x: 0, y: 0';
});

// --- Смена фона страницы в реальном времени ---
const colorInput = document.getElementById('color');

function isValidColor(strColor) {
    const s = new Option().style;
    s.color = strColor;
    return s.color !== '';
}

colorInput.addEventListener('input', () => {
    const val = colorInput.value.trim();
    if (val === '') {
        document.body.style.background = 'white';
        return;
    }
    if (isValidColor(val)) {
        document.body.style.background = val; 
    } else {
        document.body.style.background = 'white';
    }
});
