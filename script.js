// === Завдання 1: Конвертер температур ===
const fInput = document.getElementById('fahrenheit');
const cInput = document.getElementById('celsius');

function fToC(f) {
  return ((f - 32) * 5 / 9).toFixed(2);
}

function cToF(c) {
  return (c * 9 / 5 + 32).toFixed(2);
}

fInput.addEventListener('input', () => {
  if (fInput.value === '') {
    cInput.value = '';
    return;
  }
  const f = parseFloat(fInput.value);
  if (!isNaN(f)) {
    cInput.value = fToC(f);
  }
});

cInput.addEventListener('input', () => {
  if (cInput.value === '') {
    fInput.value = '';
    return;
  }
  const c = parseFloat(cInput.value);
  if (!isNaN(c)) {
    fInput.value = cToF(c);
  }
});

// === Завдання 2: Таблиця множення (текстове поле) ===
let correctCount = 0;
let totalCount = 0;

const scoreEl = document.getElementById('score');
const correctEl = document.getElementById('correct');
const totalEl = document.getElementById('total');
const mathTaskEl = document.getElementById('math-task');
const answerInput = document.getElementById('answer-input');
const checkBtn = document.getElementById('check-answer');
const resultEl = document.getElementById('result');
const nextBtn = document.getElementById('next-task');

let currentA, currentB, currentAnswer;

function generateTask() {
  currentA = Math.floor(Math.random() * 9) + 2;
  currentB = Math.floor(Math.random() * 9) + 2;
  currentAnswer = currentA * currentB;
  mathTaskEl.textContent = `${currentA} × ${currentB} =`;
  answerInput.value = '';
  answerInput.focus();
  resultEl.textContent = '';
  checkBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
  totalCount++;
  updateScore();
  generateTask();
});

checkBtn.addEventListener('click', () => {
  const userAnswer = parseInt(answerInput.value);
  if (userAnswer === currentAnswer) {
    resultEl.textContent = 'Правильно!';
    resultEl.style.color = 'green';
    correctCount++;
  } else {
    resultEl.textContent = `Помилка, правильна відповідь «${currentAnswer}»`;
    resultEl.style.color = 'red';
  }
  checkBtn.disabled = true;
  updateScore();
});

function updateScore() {
  const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  scoreEl.textContent = `${percent}%`;
  correctEl.textContent = correctCount;
  totalEl.textContent = totalCount;
}

// Ініціалізація
generateTask();

// === Завдання 3: Таблиця множення (радіокнопки) ===
let correctCount2 = 0;
let totalCount2 = 0;

const scoreEl2 = document.getElementById('score2');
const correctEl2 = document.getElementById('correct2');
const totalEl2 = document.getElementById('total2');
const mathTaskEl2 = document.getElementById('math-task2');
const optionsContainer = document.getElementById('options');
const resultEl2 = document.getElementById('result2');
const nextBtn2 = document.getElementById('next-task2');

let currentA2, currentB2, currentAnswer2;

function generateTask2() {
  currentA2 = Math.floor(Math.random() * 9) + 2;
  currentB2 = Math.floor(Math.random() * 9) + 2;
  currentAnswer2 = currentA2 * currentB2;
  mathTaskEl2.textContent = `${currentA2} × ${currentB2} =`;

  const options = [currentAnswer2];
  while (options.length < 4) {
    const wrong = currentAnswer2 + Math.floor(Math.random() * 15) - 7;
    if (wrong > 0 && !options.includes(wrong)) {
      options.push(wrong);
    }
  }
  options.sort(() => Math.random() - 0.5);

  optionsContainer.innerHTML = '';
  options.forEach(opt => {
    const label = document.createElement('label');
    label.style.display = 'block';
    label.style.margin = '5px 0';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'math-option';
    radio.value = opt;

    radio.addEventListener('change', () => {
      setTimeout(() => checkAnswer2(opt), 100);
    });

    label.appendChild(radio);
    label.appendChild(document.createTextNode(` ${opt}`));
    optionsContainer.appendChild(label);
  });

  resultEl2.textContent = '';
  document.querySelectorAll('input[name="math-option"]').forEach(r => r.disabled = false);
}

function checkAnswer2(selected) {
  document.querySelectorAll('input[name="math-option"]').forEach(r => r.disabled = true);
  if (selected == currentAnswer2) {
    resultEl2.textContent = 'Правильно!';
    resultEl2.style.color = 'green';
    correctCount2++;
  } else {
    resultEl2.textContent = `Помилка, правильна відповідь «${currentAnswer2}»`;
    resultEl2.style.color = 'red';
  }
  totalCount2++;
  updateScore2();
}

function updateScore2() {
  const percent = totalCount2 > 0 ? Math.round((correctCount2 / totalCount2) * 100) : 0;
  scoreEl2.textContent = `${percent}%`;
  correctEl2.textContent = correctCount2;
  totalEl2.textContent = totalCount2;
}

nextBtn2.addEventListener('click', () => {
  generateTask2();
});

// Ініціалізація
generateTask2();

// === Завдання 4: Ротатор зображень (спортивне взуття) ===
const imagesArray = [
  { path: 'images/sneakers1.jpg', title: 'Чорні кросівки', description: 'Стильні повсякденні кросівки' },
  { path: 'images/sneakers2.jpg', title: 'Білі кросівки', description: 'Класичні білі для спорту та прогулянок' },
  { path: 'images/sneakers3.jpg', title: 'Сірі кросівки', description: 'Сучасний дизайн для активного відпочинку' }
];

function initPhotoRotator(containerId, images) {
  const container = document.getElementById(containerId);
  let currentIndex = 0;

  const img = document.createElement('img');
  const counter = document.createElement('div');
  counter.className = 'counter';
  const title = document.createElement('div');
  title.className = 'title';
  const desc = document.createElement('div');
  desc.className = 'desc';
  const nav = document.createElement('div');
  nav.className = 'nav';

  const prevLink = document.createElement('a');
  prevLink.href = '#';
  prevLink.textContent = 'Назад';
  prevLink.style.marginRight = '20px';

  const nextLink = document.createElement('a');
  nextLink.href = '#';
  nextLink.textContent = 'Вперед';

  nav.appendChild(prevLink);
  nav.appendChild(nextLink);

  container.appendChild(counter);
  container.appendChild(img);
  container.appendChild(nav);
  container.appendChild(title);
  container.appendChild(desc);

  function updateImage() {
    img.src = images[currentIndex].path;
    counter.textContent = `Фотографія ${currentIndex + 1} з ${images.length}`;
    title.textContent = images[currentIndex].title;
    desc.textContent = images[currentIndex].description;

    prevLink.style.display = currentIndex === 0 ? 'none' : 'inline';
    nextLink.style.display = currentIndex === images.length - 1 ? 'none' : 'inline';
  }

  prevLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentIndex > 0) {
      currentIndex--;
      updateImage();
    }
  });

  nextLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentIndex < images.length - 1) {
      currentIndex++;
      updateImage();
    }
  });

  updateImage();
}

// Ініціалізація ротатора
initPhotoRotator('rotator', imagesArray);

// === Завдання 5: Captcha ===
const captchaContainer = document.getElementById('captcha-container');
const captchaInput = document.getElementById('captcha-input');
const checkCaptchaBtn = document.getElementById('check-captcha');
const captchaResult = document.getElementById('captcha-result');
const generateCaptchaBtn = document.getElementById('generate-captcha');

let captchaCode = '';

const digitPatterns = [
  // 0
  [1,1,1,1,0,1,1,0,1,1,0,1,1,1,1],
  // 1
  [0,0,1,0,0,1,0,0,1,0,0,1,0,0,1],
  // 2
  [1,1,1,0,0,1,1,1,1,1,0,0,1,1,1],
  // 3
  [1,1,1,0,0,1,1,1,1,0,0,1,1,1,1],
  // 4
  [1,0,1,1,0,1,1,1,1,0,0,1,0,0,1],
  // 5
  [1,1,1,1,0,0,1,1,1,0,0,1,1,1,1],
  // 6
  [1,1,1,1,0,0,1,1,1,1,0,1,1,1,1],
  // 7
  [1,1,1,0,0,1,0,0,1,0,0,1,0,0,1],
  // 8
  [1,1,1,1,0,1,1,1,1,1,0,1,1,1,1],
  // 9
  [1,1,1,1,0,1,1,1,1,0,0,1,1,1,1]
];

function generateCaptcha(digits = 4) {
  captchaCode = '';
  captchaContainer.innerHTML = '';
  for (let i = 0; i < digits; i++) {
    const digit = Math.floor(Math.random() * 10);
    captchaCode += digit;
    const pattern = digitPatterns[digit];
    const digitDiv = document.createElement('div');
    digitDiv.style.display = 'inline-block';
    digitDiv.style.margin = '0 8px';
    digitDiv.style.position = 'relative';
    digitDiv.style.width = '30px';
    digitDiv.style.height = '50px';

    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        const idx = row * 3 + col;
        if (pattern[idx]) {
          const pixel = document.createElement('span');
          pixel.style.position = 'absolute';
          pixel.style.width = '8px';
          pixel.style.height = '8px';
          pixel.style.left = `${col * 10}px`;
          pixel.style.top = `${row * 10}px`;
          digitDiv.appendChild(pixel);
        }
      }
    }
    captchaContainer.appendChild(digitDiv);
  }
  captchaInput.value = '';
  captchaResult.textContent = '';
}

generateCaptchaBtn.addEventListener('click', () => generateCaptcha(4));

checkCaptchaBtn.addEventListener('click', () => {
  if (captchaInput.value === captchaCode) {
    captchaResult.textContent = 'Правильно!';
    captchaResult.style.color = 'green';
  } else {
    captchaResult.textContent = 'Помилка';
    captchaResult.style.color = 'red';
  }
});

// Початкова генерація
generateCaptcha(4);