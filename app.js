const mvScript = document.createElement('script');
mvScript.type = 'module';
mvScript.src = ['ht', 'tps://', 'ajax.googleapis', '.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'].join('');
document.head.appendChild(mvScript);

const tanksData = {
  t80: {
    category: 'land',
    catName: 'Сухопутные войска • Основные боевые танки',
    name: 'Т-80БВМ (Обр. 2022)',
    short: 'Модернизированный основной боевой танк с газотурбинным двигателем ГТД-1250 мощностью 1250 л.с., многоканальным прицелом «Сосна-У» и встроенной ДЗ «Реликт».',
    heroImg: './img/t80-hero.png',
    model: './models/t80bvm-compressed-compressed.glb',
    stats: [
      { val: '46 т', lbl: 'Боевая масса' },
      { val: '3 чел.', lbl: 'Экипаж' },
      { val: 'до 70 км/ч', lbl: 'Макс. скорость' },
      { val: '500 км', lbl: 'Запас хода' }
    ],
    photos: [
      './img/t80-1.jpg.webp',
      './img/t80-2.jpg.jpeg',
      './img/t80-3.jpg.jpg'
    ],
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
  }
};

let currentTank = 't80';
let slideIdx = 0;

window.showHome = function(filter = 'all') {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('tank-page').style.display = 'none';
  
  const bc = document.getElementById('home-bc');
  const names = {
    all: 'Каталог продукции РособоронЧПТК',
    land: 'Сухопутные войска',
    air: 'Воздушно-космические силы (Авиация)',
    navy: 'Военно-морской флот (ВМФ)',
    ad: 'Противовоздушная оборона (ПВО)',
    ew: 'Средства разведки и РЭБ',
    arms: 'Стрелковое оружие и боеприпасы'
  };
  if (bc) bc.innerText = names[filter] || names.all;

  const box = document.getElementById('catalog-container');
  if (box) {
    if (filter === 'all' || filter === 'land') {
      const d = tanksData.t80;
      box.innerHTML = `
        <div class="tank-card" onclick="openTank('t80')">
          <div class="tank-card-img">
            <span class="tank-card-tag">Сухопутные войска • 3D</span>
            <img src="${d.heroImg}" alt="${d.name}">
          </div>
          <div class="tank-card-body">
            <div>
              <h2>${d.name}</h2>
              <p>${d.short}</p>
            </div>
            <div class="btn-go">Перейти к образцу →</div>
          </div>
        </div>
      `;
    } else {
      box.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 45px; background: #141911; border: 1px solid #3a472e; border-left: 4px solid #c8a96e;">
          <h2 style="margin: 0 0 10px; color: #c8a96e; text-transform: uppercase;">${names[filter]}</h2>
          <p style="margin: 0; color: #b5b2a4;">Раздел каталога «РособоронЧПТК» готов к наполнению. Скоро здесь появятся карточки образцов и 3D-модели.</p>
        </div>
      `;
    }
  }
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
  if (fb) fb.style.display = 'none';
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
      <img src="${src}" alt="Фото ${i + 1}">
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

document.getElementById('open-3d').onclick = function() {
  const modelSrc = tanksData[currentTank].model;
  if (!modelSrc) return;
  modal.style.display = 'block';
  mvBox.innerHTML = `
    <div id="custom-loader" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:300px; text-align:center; background:rgba(13,16,11,0.95); padding:22px; border:1px solid #c8a96e; z-index:200; box-shadow:0 10px 30px rgba(0,0,0,0.9);">
      <div id="prog-text" style="color:#c8a96e; font-size:13px; font-weight:bold; margin-bottom:12px; text-transform:uppercase; letter-spacing:1px;">Загрузка 3D-модели: 0%</div>
      <div style="width:100%; height:6px; background:#232b1e; overflow:hidden;">
        <div id="update-bar" style="width:5%; height:100%; background:#c8a96e; transition:width 0.15s;"></div>
      </div>
    </div>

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

  const mvEl = document.getElementById('mv-full');
  const loaderBox = document.getElementById('custom-loader');
  const bar = document.getElementById('update-bar');
  const txt = document.getElementById('prog-text');

  mvEl.addEventListener('progress', (e) => {
    const pct = Math.round(e.detail.totalProgress * 100);
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.innerText = 'Загрузка 3D-модели: ' + pct + '%';
  });

  mvEl.addEventListener('load', () => {
    if (loaderBox) loaderBox.style.display = 'none';
  });
};

document.getElementById('close-3d').onclick = function() {
  modal.style.display = 'none';
  mvBox.innerHTML = '';
};

showHome('all');
