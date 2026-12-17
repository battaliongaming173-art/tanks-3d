const extraCss = document.createElement('style');
extraCss.textContent = `
  body {
    background-color: #121711 !important;
    background-image: 
      linear-gradient(rgba(196, 164, 104, 0.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(196, 164, 104, 0.07) 1px, transparent 1px),
      repeating-linear-gradient(45deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 2px, transparent 2px, transparent 12px) !important;
    background-size: 80px 80px, 80px 80px, auto !important;
    color: #efece3 !important;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif !important;
  }

  header {
    background: #0c100b !important;
    border-bottom: 1px solid #3c4736 !important;
    box-shadow: 0 4px 20px rgba(0,0,0,0.85) !important;
  }
  .brand { letter-spacing: 2px !important; font-weight: 800 !important; }
  .brand-badge {
    background: #c4a468 !important; color: #0c100b !important;
    font-weight: 900 !important; border: none !important;
    clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
  }

  .home-banner, .hero-showcase {
    background: linear-gradient(115deg, #232c1e 0%, #141912 60%, #2d2719 100%) !important;
    border: 1px solid #4c5942 !important;
    border-left: 5px solid #c4a468 !important;
    clip-path: polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%) !important;
    box-shadow: 0 20px 50px rgba(0,0,0,0.8) !important;
  }

  .btn-3d, .btn-go {
    background: #c4a468 !important; color: #0c100b !important;
    font-weight: 800 !important; letter-spacing: 1px !important;
    clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%) !important;
    border: none !important;
  }
  .btn-3d:hover, .btn-go:hover { background: #dec084 !important; }

  .ui-btn {
    background: #1a2117 !important; color: #efece3 !important;
    border: 1px solid #5c6b50 !important;
    clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%) !important;
  }
  .ui-btn:hover { border-color: #c4a468 !important; color: #c4a468 !important; }

  .stat-card {
    background: #181f15 !important;
    border: 1px solid #3c4736 !important;
    border-bottom: 3px solid #c4a468 !important;
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%) !important;
  }
  .stat-val { color: #c4a468 !important; font-size: 30px !important; }

  .tank-card, .feature-box {
    background: #181f15 !important;
    border: 1px solid #3c4736 !important;
    border-left: 4px solid #c4a468 !important;
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%) !important;
  }
  .tank-card:hover { border-color: #c4a468 !important; background: #1e261a !important; }

  .section-title {
    border-bottom: 1px solid #3c4736 !important;
    position: relative !important;
    padding-bottom: 12px !important;
  }
  .section-title::after {
    content: ""; position: absolute; bottom: -1px; left: 0;
    width: 110px; height: 3px; background: #c4a468;
  }

  .slider-box {
    position: relative !important; width: 100% !important; height: 540px !important;
    background: #0c100b !important; border: 1px solid #5c6b50 !important;
    border-top: 3px solid #c4a468 !important;
    box-shadow: 0 15px 40px rgba(0,0,0,0.85) !important;
    overflow: hidden !important; margin-bottom: 40px !important;
  }
  .slide img { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.15) brightness(0.95); }
  .slide-caption {
    position: absolute; bottom: 0; left: 0; width: 100%;
    background: linear-gradient(to top, rgba(12,16,11,0.96) 0%, rgba(12,16,11,0.75) 60%, transparent 100%);
    padding: 35px 25px 18px; color: #ffffff; font-size: 14px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 1px; border-left: 4px solid #c4a468;
  }
  .slider-btn {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(12, 16, 11, 0.9); color: #c4a468; border: 1px solid #c4a468;
    width: 52px; height: 52px; font-size: 22px; cursor: pointer; z-index: 15;
    clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
  }
  .slider-btn:hover { background: #c4a468; color: #0c100b; }
  
  /* Компактный бейдж 1 / 3 в углу вместо огромного столба */
  .slide-counter {
    position: absolute !important; top: 16px !important; right: 20px !important;
    bottom: auto !important; left: auto !important;
    width: auto !important; height: auto !important;
    display: inline-block !important; z-index: 15 !important;
    background: rgba(12, 16, 11, 0.92) !important; border: 1px solid #c4a468 !important;
    color: #c4a468 !important; padding: 6px 14px !important;
    font-size: 13px !important; font-weight: 800 !important; letter-spacing: 1px !important;
    clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%) !important;
  }

  .specs-table { background: #151b12 !important; border: 1px solid #3c4736 !important; }
  .specs-table tr:nth-child(even) { background: #1b2217 !important; }
  .specs-table td { border-bottom: 1px solid #2b3526 !important; }

  .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 18px; margin: 20px 0 40px; }
  .feature-num { color: #c4a468; font-size: 12px; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 6px; }
  .feature-box h3 { margin: 0 0 10px; font-size: 18px; color: #ffffff; text-transform: uppercase; }
  .feature-box p { margin: 0; color: #c2bfb4; font-size: 14px; }

  footer { background: #0a0d09; border-top: 2px solid #c4a468; padding: 50px 20px 30px; color: #8c9484; font-size: 13px; margin-top: 60px; }
  .footer-grid { max-width: 1240px; margin: 0 auto 35px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 30px; }
  .footer-col h4 { color: #c4a468; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 14px; border-bottom: 1px solid #2b3526; padding-bottom: 8px; }
  .footer-col a { display: block; color: #b5b8ac; text-decoration: none; margin-bottom: 8px; cursor: pointer; }
  .footer-col a:hover { color: #c4a468; }
  .footer-bottom { max-width: 1240px; margin: 0 auto; border-top: 1px solid #232b1f; padding-top: 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 15px; text-transform: uppercase; font-size: 12px; }
`;
document.head.appendChild(extraCss);

const mvScript = document.createElement('script');
mvScript.type = 'module';
mvScript.src = ['ht', 'tps://', 'ajax.googleapis', '.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'].join('');
document.head.appendChild(mvScript);

const tanksData = {
  t80: {
    category: 'land',
    name: 'Т-80БВМ (Обр. 2022)',
    short: 'Модернизированный основной боевой танк с газотурбинным двигателем ГТД-1250 мощностью 1250 л.с., многоканальным прицелом «Сосна-У» и встроенной ДЗ «Реликт».',
    heroImg: './img/t80-hero.png',
    model: './models/t80bvm-compressed-compressed.glb',
    stats: [
      { val: '46 т', lbl: 'Боевая масса' },
      { val: '3 чел.', lbl: 'Экипаж' },
      { val: 'до 70 км/ч', lbl: 'Макс. скорость по шоссе' },
      { val: '500 км', lbl: 'Запас хода' }
    ],
    photos: [
      { src: './img/t80-1.jpg.webp', caption: 'Т-80БВМ • Огневая мощь и многоканальный прицел «Сосна-У»' },
      { src: './img/t80-2.jpg.jpeg', caption: 'Т-80БВМ • Динамическая защита 3-го поколения «Реликт»' },
      { src: './img/t80-3.jpg.jpg', caption: 'Т-80БВМ • Высокая подвижность на пересечённой местности' }
    ],
    desc: [
      'Танк Т-80БВМ оснащён модернизированной 125-мм гладкоствольной пушкой 2А46М-4 с повышенным ресурсом ствола и усовершенствованным механизмом заряжания под современные удлинённые бронебойные подкалиберные снаряды. Многоканальный прицел наводчика «Сосна-У» с тепловизором, лазерным дальномером и автоматом сопровождения цели обеспечивает обнаружение и поражение бронетехники с места и в движении днём и ночью.',
      'В машине реализована многоуровневая система защиты: 5-слойная комбинированная лобовая броня дополнена встроенной динамической защитой «Реликт» (элементы 4С23 на ВЛД и башне, мягкие контейнеры 4С24 на бортах) и кормовыми решётчатыми экранами. Газотурбинный двигатель ГТД-1250 мощностью 1250 л.с. обеспечивает удельную мощность 27,2 л.с./т и гарантированный пуск при морозах до -50 °C.'
    ],
    features: [
      { num: '01 • ОГНЕВАЯ МОЩЬ', title: 'Цифровая СУО «Сосна-У»', text: 'Тепловизионный канал 2-го поколения, лазерный дальномер и автомат сопровождения цели на дистанции до 5000 метров.' },
      { num: '02 • ЗАЩИЩЁННОСТЬ', title: 'Комплекс ДЗ «Реликт»', text: 'Динамическая защита 3-го поколения снижает бронепробитие современных БОПС до 50% и нейтрализует тандемные кумулятивные боеприпасы.' },
      { num: '03 • ПОДВИЖНОСТЬ', title: 'Газотурбинный ГТД-1250', text: 'Многотопливная турбина мощностью 1250 л.с. разгоняет 46-тонный танк до 70–80 км/ч и запускается без предпускового подогрева в Арктике.' }
    ],
    ammo: [
      { num: 'БОПС', title: '«Свинец-1» и «Свинец-2»', text: 'Удлинённые бронебойные оперенные подкалиберные снаряды с вольфрамовым и урановым сердечником (пробитие до 700–740 мм с 2000 м).' },
      { num: 'ПТУР', title: '9М119М «Инвар»', text: 'Управляемая ракета с тандемной кумулятивной боевой частью и наведением по лазерному лучу на дальность до 5000 м.' },
      { num: 'ОФС', title: '3ОФ26 с дистанционным подрывом', text: 'Осколочно-фугасные снаряды для поражения живой силы, укреплений и низколетящих воздушных целей.' }
    ],
    specs: [
      ['Боевая масса, т', '46'],
      ['Экипаж, чел.', '3'],
      ['Удельная мощность, л.с./т', '27,2'],
      ['Макс. скорость по шоссе, км/ч', 'до 70 (до 80 без ограничителя)'],
      ['Запас хода по топливу, км', '500'],
      ['Основное орудие', '125-мм гладкоствольная пушка 2А46М-4 (45 выстрелов)'],
      ['Стабилизатор вооружения', 'Электрогидравлический 2Э42М «Жасмин»'],
      ['Спаренный пулемёт', '7,62-мм ПКТ (1250 патронов)'],
      ['Зенитный пулемёт', '12,7-мм НСВТ «Утёс» (300 патронов)'],
      ['Система постановки дымовых завес', '902Б «Туча» (8 гранатомётов калибра 81 мм)'],
      ['Двигатель', 'Многотопливный газотурбинный ГТД-1250 (1250 л.с.)']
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
    let html = '';
    if (filter === 'all' || filter === 'land') {
      const d = tanksData.t80;
      html += `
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
      html += `
        <div style="grid-column: 1 / -1; padding: 45px; background: #181f15; border: 1px solid #3c4736; border-left: 4px solid #c4a468;">
          <h2 style="margin: 0 0 10px; color: #c4a468; text-transform: uppercase;">${names[filter]}</h2>
          <p style="margin: 0; color: #c2bfb4;">Раздел каталога «РособоронЧПТК» готов к наполнению. Образцы данного рода войск будут добавлены в следующих обновлениях.</p>
        </div>
      `;
    }

    html += `
      <div style="grid-column: 1 / -1; margin-top: 30px;">
        <h2 class="section-title">Комплексные решения РособоронЧПТК</h2>
        <div class="features-grid">
          <div class="feature-box">
            <div class="feature-num">01 • ПОСТАВКИ ВВТ</div>
            <h3>Современные образцы</h3>
            <p>Оснащение подразделений новейшими основными боевыми танками, системами управления огнём и средствами защиты.</p>
          </div>
          <div class="feature-box">
            <div class="feature-num">02 • МОДЕРНИЗАЦИЯ</div>
            <h3>Повышение боевой эффективности</h3>
            <p>Установка тепловизионных прицелов «Сосна-У», динамической защиты 3-го поколения «Реликт» и противодроновых комплексов.</p>
          </div>
          <div class="feature-box">
            <div class="feature-num">03 • СЕРВИС И ОБУЧЕНИЕ</div>
            <h3>Подготовка экипажей</h3>
            <p>Интерактивные 3D-тренажёры, техническая документация и полное сервисное обслуживание газотурбинных установок.</p>
          </div>
        </div>

        <h2 class="section-title">Хронология развития платформы Т-80</h2>
        <div style="background: #181f15; border: 1px solid #3c4736; border-left: 4px solid #c4a468; padding: 25px; margin-bottom: 40px;">
          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 20px;">
            <button class="ui-btn" onclick="setEra(1976)">1976 • Т-80</button>
            <button class="ui-btn" onclick="setEra(1985)">1985 • Т-80БВ</button>
            <button class="ui-btn" onclick="setEra(2017)">2017 • Т-80БВМ</button>
            <button class="btn-3d" style="padding: 10px 18px; font-size: 13px;" onclick="setEra(2022)">2022 • Т-80БВМ (Обр. 2022)</button>
          </div>
          <div id="era-text" style="color: #efece3; font-size: 15px;">
            <b style="color: #c4a468; text-transform: uppercase;">2022 год — Модернизация с учётом современного опыта:</b> усилена защита крыши и бортов башни дополнительными блоками ДЗ «Реликт», установлены решётчатые экраны, модернизированная радиостанция и защищённый прицельный комплекс.
          </div>
        </div>

        <h2 class="section-title">Новости и обновления каталога</h2>
        <div class="features-grid">
          <div class="feature-box">
            <div class="feature-num">ДЕКАБРЬ 2026 • ОБНОВЛЕНИЕ 3D</div>
            <h3>Запущен интерактивный 3D-ангар Т-80БВМ</h3>
            <p>В карточку танка добавлена полная 3D-модель с интерактивными точками бронирования, СУО «Сосна-У» и силовой установки ГТД-1250.</p>
          </div>
          <div class="feature-box">
            <div class="feature-num">ДЕКАБРЬ 2026 • СТРУКТУРА</div>
            <h3>Открыты разделы ВКС, ВМФ и ПВО</h3>
            <p>Каталог «РособоронЧПТК» расширен: в верхнем меню доступна навигация по всем основным видам и родам войск.</p>
          </div>
        </div>
      </div>
    `;
    box.innerHTML = html;
  }
  window.scrollTo(0, 0);
};

window.setEra = function(year) {
  const eras = {
    1976: '<b style="color:#c4a468; text-transform:uppercase;">1976 год — Базовый Т-80:</b> первый в мире серийный основной боевой танк с единой газотурбинной силовой установкой (ГТД-1000Т мощностью 1000 л.с.) и гладкоствольной 125-мм пушкой 2А46.',
    1985: '<b style="color:#c4a468; text-transform:uppercase;">1985 год — Т-80БВ:</b> оснащён навесной динамической защитой 1-го поколения «Контакт-1», комплексом управляемого вооружения 9К112 «Кобра» и усиленной комбинированной лобовой бронёй.',
    2017: '<b style="color:#c4a468; text-transform:uppercase;">2017 год — Т-80БВМ:</b> глубокая модернизация с установкой прицела «Сосна-У», ДЗ «Реликт», пушки 2А46М-4 под снаряды «Свинец-1/2» и двигателя ГТД-1250 (1250 л.с.).',
    2022: '<b style="color:#c4a468; text-transform:uppercase;">2022 год — Т-80БВМ (Обр. 2022):</b> усилена защита крыши и бортов башни дополнительными блоками ДЗ «Реликт», установлены решётчатые экраны, защитные козырьки и обновлённые средства связи.'
  };
  const el = document.getElementById('era-text');
  if (el) el.innerHTML = eras[year];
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
  img.style.display = 'inline-block';
  img.src = d.heroImg;

  document.getElementById('t-stats').innerHTML = d.stats.map(s =>
    `<div class="stat-card"><div class="stat-val">${s.val}</div><div class="stat-lbl">${s.lbl}</div></div>`
  ).join('');

  slideIdx = 0;
  renderSlider();

  document.getElementById('t-desc').innerHTML = d.desc.map(p => `<p class="desc-text">${p}</p>`).join('');
  
  const featBox = document.getElementById('t-features');
  if (featBox && d.features) {
    featBox.innerHTML = d.features.map(f => `
      <div class="feature-box">
        <div class="feature-num">${f.num}</div>
        <h3>${f.title}</h3>
        <p>${f.text}</p>
      </div>
    `).join('');
  }

  const ammoBox = document.getElementById('t-ammo');
  if (ammoBox && d.ammo) {
    ammoBox.innerHTML = d.ammo.map(a => `
      <div class="feature-box">
        <div class="feature-num">${a.num}</div>
        <h3>${a.title}</h3>
        <p>${a.text}</p>
      </div>
    `).join('');
  }

  document.getElementById('t-table').innerHTML = d.specs.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');

  const btn3d = document.getElementById('open-3d');
  btn3d.style.display = d.model ? 'inline-block' : 'none';
  window.scrollTo(0, 0);
};

function renderSlider() {
  const photos = tanksData[currentTank].photos;
  const track = document.getElementById('slider-track');
  track.innerHTML = photos.map((item, i) => `
    <div class="slide ${i === slideIdx ? 'active' : ''}">
      <img src="${item.src}" alt="Фото ${i + 1}">
      <div class="slide-caption">${item.caption}</div>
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
    <div id="custom-loader" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:300px; text-align:center; background:rgba(12,16,11,0.95); padding:22px; border:1px solid #c4a468; z-index:200; box-shadow:0 10px 30px rgba(0,0,0,0.9);">
      <div id="prog-text" style="color:#c4a468; font-size:13px; font-weight:bold; margin-bottom:12px; text-transform:uppercase; letter-spacing:1px;">Загрузка 3D-модели: 0%</div>
      <div style="width:100%; height:6px; background:#232b1f; overflow:hidden;">
        <div id="update-bar" style="width:5%; height:100%; background:#c4a468; transition:width 0.15s;"></div>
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
