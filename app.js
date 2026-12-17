const mvScript = document.createElement('script');
mvScript.type = 'module';
mvScript.src = ['ht', 'tps://', 'ajax.googleapis', '.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'].join('');
document.head.appendChild(mvScript);

const tanksData = {
  t80: {
    name: 'Т-80БВМ (Обр. 2022)',
    short: 'Модернизированный основной боевой танк с газотурбинным двигателем ГТД-1250 мощностью 1250 л.с., прицелом «Сосна-У» и встроенной ДЗ «Реликт».',
    heroImg: './img/t80-hero.png',
    model: './models/t80bvm-compressed-compressed.glb',
    stats: [
      { val: '46 т', lbl: 'Боевая масса' },
      { val: '3 чел.', lbl: 'Экипаж' },
      { val: 'до 70 км/ч', lbl: 'Макс. скорость' },
      { val: '500 км', lbl: 'Запас хода' }
    ],
    photos: ['./img/t80-1.jpg', './img/t80-2.jpg', './img/t80-3.jpg'],
    desc: [
      'Танк Т-80БВМ оснащён модернизированной 125-мм гладкоствольной пушкой 2А46М-4 с повышенным ресурсом и прицелом «Сосна-У» с тепловизором, лазерным дальномером и автоматом сопровождения цели.',
      'Многоуровневая защита включает 5-слойную комбинированную броню, динамическую защиту 3-го поколения «Реликт» и решётчатые экраны. Газотурбинный ГТД-1250 обеспечивает уверенный пуск при морозах до -50 °C.'
    ],
    specs: [
      ['Боевая масса, т', '46'],
      ['Экипаж, чел.', '3'],
      ['Удельная мощность, л.с./т', '27,2'],
      ['Макс. скорость по шоссе, км/ч', 'до 70 (до 80 без ограничителя)'],
      ['Запас хода, км', '500'],
      ['Основное орудие', '125-мм пушка 2А46М-4 (45 выстрелов)'],
      ['Пулемёты', '12,7-мм НСВТ «Утёс» и 7,62-мм ПКТ'],
      ['Двигатель', 'Газотурбинный ГТД-1250 (1250 л.с.)']
    ]
  },
  t90: {
    name: 'Т-90МС',
    short: 'Современный экспортный основной боевой танк с новым башенным модулем, 125-мм пушкой 2А46М-5, цифровой СУО и модульной динамической защитой.',
    heroImg: './img/t90-hero.png',
    model: '',
    stats: [
      { val: '48 т', lbl: 'Боевая масса' },
      { val: '3 чел.', lbl: 'Экипаж' },
      { val: 'до 70 км/ч', lbl: 'Макс. скорость' },
      { val: '500 км', lbl: 'Запас хода' }
    ],
    photos: ['./img/t90-1.jpg', './img/t90-2.jpg'],
    desc: [
      'Танк Т-90МС оборудован башенным боевым модулем со 125-мм пушкой повышенной точности, цифровой системой управления огнём и комплексом управляемого вооружения с дальностью до 5 км.',
      'Защита строится на модульной динамической защите нового поколения, решётчатых экранах, системе защиты от ОМП и автоматизированной постановке дымовых завес.'
    ],
    specs: [
      ['Боевая масса, т', '48'],
      ['Экипаж, чел.', '3'],
      ['Удельная мощность, л.с./т', '23'],
      ['Давление на грунт, кгс/см²', 'не более 1,0'],
      ['Скорость по шоссе, км/ч', 'до 70'],
      ['Запас хода, км', 'не менее 500'],
      ['Основное орудие', '125-мм 2А46М-5 / 2А46М-6 (от 40 выстрелов)'],
      ['Пулемёты', '12,7-мм ДУПУ «Корд» и 7,62-мм ПКТМ']
    ]
  }
};

let currentTank = 't80';
let slideIdx = 0;

window.showHome = function() {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('tank-page').style.display = 'none';
  window.scrollTo(0, 0);
};

window.openTank = function(id) {
  currentTank = id;
  const d = tanksData[id];
  document.getElementById('home-page').style.display = 'none';
  document.getElementById('tank-page').style.display = 'block';
  document.getElementById('bc-name').innerText = d.name;
  document.getElementById('t-title').innerText = d.name;
  document.getElementById('t-short').innerText = d.short;

  const img = document.getElementById('t-hero-img');
  const fb = document.getElementById('hero-fb');
  img.style.display = 'inline-block';
  fb.style.display = 'none';
  fb.innerHTML = 'Главное фото (загрузите <b>' + id + '-hero.png</b> в папку <b>img</b>)';
  img.src = d.heroImg;

  document.getElementById('t-stats').innerHTML = d.stats.map(s =>
    `<div class="stat-card"><div class="stat-val">${s.val}</div><div class="stat-lbl">${s.lbl}</div></div>`
  ).join('');

  slideIdx = 0;
  renderSlider();

  document.getElementById('t-desc').innerHTML = d.desc.map(p => `<p class="desc-text">${p}</p>`).join('');
  document.getElementById('t-table').innerHTML = d.specs.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');

  const btn3d = document.getElementById('open-3d');
  btn3d.style.display = d.model ? 'inline-block' : 'none';
  window.scrollTo(0, 0);
};

function renderSlider() {
  const photos = tanksData[currentTank].photos;
  const track = document.getElementById('slider-track');
  track.innerHTML = photos.map((src, i) => `
    <div class="slide ${i === slideIdx ? 'active' : ''}">
      <img src="${src}" alt="Фото ${i + 1}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
      <div class="slide-placeholder" style="display:none;">Фото ${i + 1} (загрузите файл <b>${src.replace('./img/', '')}</b> в папку <b>img</b>)</div>
    </div>
  `).join('');
  document.getElementById('slide-cnt').innerText = `${slideIdx + 1} / ${photos.length}`;
}

window.moveSlide = function(dir) {
  const len = tanksData[currentTank].photos.length;
  slideIdx = (slideIdx + dir + len) % len;
  renderSlider();
};

const modal = document.getElementById('viewer-modal');
const mvBox = document.getElementById('mv-container');
const animBtn = document.getElementById('toggle-anim');

document.getElementById('open-3d').onclick = function() {
  const modelSrc = tanksData[currentTank].model;
  if (!modelSrc) return;
  modal.style.display = 'block';
  mvBox.innerHTML = `
    <model-viewer id="mv-full" src="${modelSrc}" camera-controls shadow-intensity="1" exposure="1.2" style="width:100%;height:100%;background:radial-gradient(circle,#222b1b 0%,#090c07 100%);">
      <button class="hotspot" slot="hotspot-turret" data-position="0m 1.75m 0.2m" data-normal="0m 1m 0m"><div class="card"><span class="title">Башня и прицел «Сосна-У»</span><ul><li><b>Броня:</b> Литая сталь + корундовые ячейки</li><li><b>Прицел:</b> «Сосна-У» (тепловизор, АСЦ до 5000 м)</li></ul></div></button>
      <button class="hotspot" slot="hotspot-gun" data-position="0m 1.45m 2.6m" data-normal="0m 1m 0m"><div class="card"><span class="title">125-мм пушка 2А46М-4</span><ul><li><b>Боекомплект:</b> 45 выстрелов (28 в МЗ)</li><li><b>Снаряды:</b> БОПС «Свинец-1/2», ПТУР «Инвар»</li></ul></div></button>
      <button class="hotspot" slot="hotspot-hull" data-position="0m 1.1m -1.8m" data-normal="0m 1m 0m"><div class="card"><span class="title">Корпус, борта и ГТД-1250</span><ul><li><b>Лоб / Борт:</b> 5-слойная ВЛД / 80-мм борт + экраны</li><li><b>Двигатель:</b> ГТД-1250 (1250 л.с.)</li></ul></div></button>
      <button class="hotspot" slot="hotspot-era" data-position="1.35m 0.95m 0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Встроенная ДЗ «Реликт»</span><ul><li><b>Элементы:</b> 4С23 и 4С24</li><li><b>Защита:</b> Снижает пробитие БОПС до 50%</li></ul></div></button>
      <button class="hotspot" slot="hotspot-tracks" data-position="1.4m 0.45m -0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Ходовая часть с РМШ</span><ul><li><b>Трансмиссия:</b> 4 вперёд / 1 назад</li></ul></div></button>
      <button class="hotspot" slot="hotspot-mg" data-position="-0.45m 2.25m -0.15m" data-normal="0m 1m 0m"><div class="card"><span class="title">12,7-мм пулемёт НСВТ «Утёс»</span><ul><li><b>Скорострельность:</b> 700–800 выстр./мин</li></ul></div></button>
      <button class="hotspot" slot="hotspot-slat" data-position="0m 1.15m -3.3m" data-normal="0m 0m -1m"><div class="card"><span class="title">Решётчатые экраны</span><ul><li><b>Назначение:</b> Защита кормы и МТО от РПГ и ПТУР</li></ul></div></button>
    </model-viewer>
  `;
};

document.getElementById('close-3d').onclick = function() {
  modal.style.display = 'none';
  mvBox.innerHTML = '';
  animBtn.innerText = '▶ Круговой обзор';
};

animBtn.onclick = function() {
  const mv = document.getElementById('mv-full');
  if (!mv) return;
  if (mv.hasAttribute('auto-rotate')) {
    mv.removeAttribute('auto-rotate');
    animBtn.innerText = '▶ Круговой обзор';
  } else {
    mv.setAttribute('auto-rotate', '');
    animBtn.innerText = '⏸ Остановить обзор';
  }
};
