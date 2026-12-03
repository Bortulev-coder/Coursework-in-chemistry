const printButton = document.querySelector('.print-button');

if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}

const canvas = document.querySelector('#front-canvas');

if (canvas) {
  const context = canvas.getContext('2d');
  const slider = document.querySelector('#frame-time');
  const frameLabel = document.querySelector('#frame-label');
  const result = document.querySelector('#frame-result');

  function drawMeasurement(time) {
    const movement = 48 * time / 10;
    const decimal = (value) => value.toFixed(1).replace('.', ',');
    const start = 96;
    const current = start + movement;
    const origin = { x: 290, y: 465 };
    const rotation = -Math.PI / 4;
    const coordinate = (u, v) => ({
      x: origin.x + u * Math.cos(rotation) - v * Math.sin(rotation),
      y: origin.y + u * Math.sin(rotation) + v * Math.cos(rotation),
    });

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#edf2ff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.textBaseline = 'middle';
    context.fillStyle = '#17294d';
    context.font = '600 30px "Segoe UI", sans-serif';
    context.fillText('Отслеживаем край основной массы на нижней стенке', 34, 41);
    context.font = '28px "Segoe UI", sans-serif';
    context.fillText('Крышка выше дна. Линейка вдоль оси пробирки.', 34, 80);

    context.save();
    context.translate(origin.x, origin.y);
    context.rotate(rotation);
    context.fillStyle = '#fff';
    context.strokeStyle = '#2755f5';
    context.lineWidth = 5;
    context.beginPath();
    context.roundRect(0, -48, 430, 96, 22);
    context.fill();
    context.stroke();
    context.save();
    context.beginPath();
    context.roundRect(6, -42, 418, 84, 18);
    context.clip();
    context.fillStyle = '#8ea8ff';
    context.beginPath();
    context.moveTo(6, -42);
    context.lineTo(start - movement, -42);
    context.lineTo(current, 42);
    context.lineTo(6, 42);
    context.closePath();
    context.fill();
    context.restore();

    context.fillStyle = '#2755f5';
    context.fillRect(413, -58, 30, 116);
    context.strokeStyle = '#6579ac';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, 89);
    context.lineTo(400, 89);
    context.stroke();
    context.font = '18px "Segoe UI", sans-serif';
    context.fillStyle = '#17294d';
    for (let mm = 0; mm <= 50; mm += 1) {
      const position = mm * 8;
      context.beginPath();
      context.moveTo(position, 89);
      context.lineTo(position, mm % 5 === 0 ? 107 : 98);
      context.stroke();
      if (mm % 10 === 0) context.fillText(String(mm), position - 7, 126);
    }

    for (const [position, color] of [[start, '#566ca2'], [current, '#c0510a']]) {
      context.strokeStyle = color;
      context.lineWidth = 3;
      context.setLineDash([6, 6]);
      context.beginPath();
      context.moveTo(position, 43);
      context.lineTo(position, 105);
      context.stroke();
    }
    context.setLineDash([]);
    context.strokeStyle = '#c0510a';
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(start, 146);
    context.lineTo(current, 146);
    context.moveTo(start, 138);
    context.lineTo(start, 154);
    context.moveTo(current, 138);
    context.lineTo(current, 154);
    context.stroke();
    context.fillStyle = '#9b4106';
    context.font = 'bold 25px "Segoe UI", sans-serif';
    context.fillText('d', (start + current) / 2 - 7, 173);
    context.fillStyle = '#c0510a';
    context.beginPath();
    context.arc(current, 43, 9, 0, 2 * Math.PI);
    context.fill();
    context.restore();

    const front = coordinate(current, 43);
    context.strokeStyle = '#c0510a';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(front.x, front.y);
    context.lineTo(710, 365);
    context.lineTo(1030, 365);
    context.stroke();
    context.fillStyle = '#9b4106';
    context.font = '600 29px "Segoe UI", sans-serif';
    context.fillText('Эту границу отмечаем', 716, 326);
    context.font = '28px "Segoe UI", sans-serif';
    context.fillText('на нижней стенке', 716, 398);
    context.fillStyle = '#17294d';
    context.fillText('Воздух', 650, 200);
    context.fillText('Гель', 130, 416);
    context.fillText('Дно', 193, 510);
    context.fillText('Крышка', 590, 135);
    context.strokeStyle = '#6579ac';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(290, 465);
    context.lineTo(425, 465);
    context.stroke();
    context.beginPath();
    context.arc(290, 465, 120, -Math.PI / 4, 0);
    context.stroke();
    context.fillText('45°', 406, 438);
    context.fillStyle = '#fff';
    context.beginPath();
    context.roundRect(35, 560, 1010, 72, 12);
    context.fill();
    context.fillStyle = '#17294d';
    context.font = '600 30px "Segoe UI", sans-serif';
    context.fillText('x₀ = 12 мм', 62, 595);
    context.fillText('x(t) = ' + decimal(12 + time * .6) + ' мм', 368, 595);
    context.fillStyle = '#2755f5';
    context.fillText('d(t) = ' + decimal(time * .6) + ' мм', 750, 595);

    frameLabel.textContent = decimal(time) + ' с';
    result.textContent = time === 10
      ? 'Конечная координата x₁₀ = 18 мм. Путь фронта d = 18 − 12 = 6 мм.'
      : 'Начальная координата x₀ = 12 мм. Текущая координата ' + decimal(12 + time * .6) + ' мм.';
  }

  slider.addEventListener('input', () => drawMeasurement(Number(slider.value)));
  document.querySelector('#show-first').addEventListener('click', () => {
    slider.value = '0';
    drawMeasurement(0);
  });
  document.querySelector('#show-last').addEventListener('click', () => {
    slider.value = '10';
    drawMeasurement(10);
  });
  drawMeasurement(0);
}
