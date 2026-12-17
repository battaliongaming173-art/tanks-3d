const extraCss = document.createElement('style');
extraCss.textContent = `
  body {
    background-color: #090e0a !important;
    background-image: 
      radial-gradient(circle at 50% 0%, rgba(0, 255, 163, 0.12) 0%, transparent 60%),
      linear-gradient(rgba(0, 255, 163, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 255, 163, 0.08) 1px, transparent 1px),
      linear-gradient(rgba(212, 175, 106, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(212, 175, 106, 0.06) 1px, transparent 1px) !important;
    background-size: 100% 100%, 80px 80px, 80px 80px, 16px 16px, 16px 16px !important;
    color: #f0ede4 !important;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif !important;
  }
  header { background: rgba(8, 13, 10, 0.96) !important; border-bottom: 2px solid #00ffa3 !important; box-shadow: 0 0 30px rgba(0, 255, 163, 0.25) !important; }
  .brand { letter-spacing: 2px !important; font-weight: 900 !important; color: #ffffff !important; text-shadow: 0 0 15px rgba(0, 255, 163, 0.6); }
  .brand-badge { background: #00ffa3 !important; color: #060a08 !important; font-weight: 900 !important; border: none !important; box-shadow: 0 0 18px #00ffa3 !important; clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%); }
  .nav-link:hover, .nav-item:hover .nav-link { color: #00ffa3 !important; text-shadow: 0 0 10px rgba(0, 255, 163, 0.6); border-bottom: 3px solid #00ffa3 !important; }
  .dropdown { background: #0c140f !important; border: 1px solid #00ffa3 !important; box-shadow: 0 10px 35px rgba(0, 255, 163, 0.25) !important; }
  .dropdown a:hover { background: #162b21 !important; color: #00ffa3 !important; }
  .home-banner, .hero-showcase {
    background: linear-gradient(125deg, #16291d 0%, #0b120d 55%, #2b2514 100%) !important;
    border: 1px solid #00ffa3 !important; border-left: 6px solid #00ffa3 !important;
    clip-path: polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%) !important;
    box-shadow: 0 0 35px rgba(0, 255, 163, 0.18), inset 0 0 50px rgba(0,0,0,0.8) !important;
  }
  .home-banner h1, .hero-left h1 { text-shadow: 0 0 18px rgba(0, 255, 163, 0.35); }
  .hero-sub { color: #d4af6a !important; text-shadow: 0 0 8px rgba(212, 175, 106, 0.4); }
  .btn-3d, .btn-go { background: linear-gradient(90deg, #00ffa3 0%, #00cc82 100%) !important; color: #060a08 !important; font-weight: 900 !important; letter-spacing: 1px !important; clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%) !important; border: none !important; box-shadow: 0 0 20px rgba(0, 255, 163, 0.5) !important; }
  .btn-3d:hover, .btn-go:hover { background: #d4af6a !important; box-shadow: 0 0 25px #d4af6a !important; }
  .ui-btn { background: #121c15 !important; color: #efece3 !important; border: 1px solid #3c6e58 !important; clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%) !important; }
  .ui-btn:hover { border-color: #00ffa3 !important; color: #00ffa3 !important; box-shadow: 0 0 15px rgba(0, 255, 163, 0.35) !important; }
  .stat-card, .tank-card, .feature-box { background: linear-gradient(160deg, #131f17 0%, #0a100c 100%) !important; border: 1px solid #2c5443 !important; border-left: 4px solid #d4af6a !important; clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%) !important; transition: 0.25s !important; }
  .tank-card:hover { border-color: #00ffa3 !important; border-left-color: #00ffa3 !important; box-shadow: 0 0 30px rgba(0, 255, 163, 0.3) !important; transform: translateY(-4px) !important; }
  .tank-card-tag { border-color: #00ffa3 !important; color: #00ffa3 !important; box-shadow: 0 0 10px rgba(0, 255, 163, 0.3); }
  .stat-val { color: #00ffa3 !important; font-size: 28px !important; text-shadow: 0 0 15px rgba(0, 255, 163, 0.55); }
  .section-title { border-bottom: 1px solid #2c5443 !important; position: relative !important; padding-bottom: 12px !important; }
  .section-title::after { content: ""; position: absolute; bottom: -1px; left: 0; width: 120px; height: 3px; background: #00ffa3; box-shadow: 0 0 12px #00ffa3; }
  .slider-box { position: relative !important; width: 100% !important; height: 500px !important; background: #090d0a !important; border: 1px solid #00ffa3 !important; box-shadow: 0 0 25px rgba(0, 255, 163, 0.2) !important; overflow: hidden !important; margin-bottom: 40px !important; }
  .slide img { width: 100%; height: 100%; object-fit: cover; }
  .slide-caption { position: absolute; bottom: 0; left: 0; width: 100%; background: linear-gradient(to top, rgba(9,13,10,0.96) 0%, transparent 100%); padding: 35px 25px 18px; color: #ffffff; font-size: 14px; font-weight: 700; text-transform: uppercase; border-left: 4px solid #00ffa3; }
  .slider-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(9, 13, 10, 0.92); color: #00ffa3; border: 1px solid #00ffa3; width: 52px; height: 52px; font-size: 22px; cursor: pointer; z-index: 15; clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%); }
  .slider-btn:hover { background: #00ffa3; color: #090d0a; box-shadow: 0 0 15px #00ffa3; }
  .specs-table { background: linear-gradient(180deg, #0c1711 0%, #080e0b 100%) !important; border: 1px solid #00ffa3 !important; border-left: 4px solid #00ffa3 !important; box-shadow: 0 0 25px rgba(0, 255, 163, 0.2), inset 0 0 30px rgba(0, 255, 163, 0.05) !important; clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%) !important; }
  .specs-table tr { transition: background 0.2s, box-shadow 0.2s !important; }
  .specs-table tr:nth-child(even) { background: rgba(0, 255, 163, 0.04) !important; }
  .specs-table tr:hover { background: rgba(0, 255, 163, 0.14) !important; box-shadow: inset 4px 0 0 #00ffa3 !important; }
  .specs-table td { border-bottom: 1px solid rgba(0, 255, 163, 0.22) !important; padding: 15px 20px !important; }
  .specs-table td:first-child { color: #96b8a8 !important; letter-spacing: 0.8px !important; }
  .specs-table td:last-child { color: #00ffa3 !important; text-shadow: 0 0 10px rgba(0, 255, 163, 0.45) !important; font-size: 15px !important; }
  .hotspot { width: 20px !important; height: 20px !important; border-radius: 50% !important; background: #00ffa3 !important; border: 2px solid #060a08 !important; box-shadow: 0 0 15px #00ffa3, 0 0 25px #00ffa3 !important; }
  .hotspot:hover { background: #d4af6a !important; box-shadow: 0 0 20px #d4af6a !important; }
  .card { background: rgba(8, 14, 11, 0.97) !important; border: 1px solid #00ffa3 !important; border-left: 4px solid #d4af6a !important; box-shadow: 0 0 25px rgba(0, 255, 163, 0.3) !important; }
  .card .title { color: #00ffa3 !important; text-shadow: 0 0 8px rgba(0, 255, 163, 0.4); }
  footer { background: #060a08; border-top: 2px solid #00ffa3; box-shadow: 0 -5px 25px rgba(0, 255, 163, 0.15); padding: 50px 20px 30px; color: #8c9484; font-size: 13px; margin-top: 60px; }
  .footer-grid { max-width: 1240px; margin: 0 auto 35px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 30px; }
  .footer-col h4 { color: #00ffa3; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 14px; border-bottom: 1px solid #223d31; padding-bottom: 8px; }
  .footer-col a { display: block; color: #b5b8ac; text-decoration: none; margin-bottom: 8px; cursor: pointer; }
  .footer-col a:hover { color: #00ffa3; }
  .footer-bottom { max-width: 1240px; margin: 0 auto; border-top: 1px solid #182b22; padding-top: 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 15px; text-transform: uppercase; font-size: 12px; }
`;
document.head.appendChild(extraCss);

const mvScript = document.createElement('script');
mvScript.type = 'module';
mvScript.src = ['ht', 'tps://', 'ajax.googleapis', '.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'].join('');
document.head.appendChild(mvScript);
const items = [
  { id: 't80', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-80БВМ (Обр. 2022)', model: './models/t80bvm-compressed-compressed.glb', hero: './img/t80-hero.png', short: 'Основной боевой танк с газотурбинным двигателем ГТД-1250 мощностью 1250 л.с., многоканальным прицелом «Сосна-У» и встроенной динамической защитой 3-го поколения «Реликт».', stats: [['46 т','Масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['500 км','Запас хода']], photos: [{src:'./img/t80-1.jpg.webp',caption:'Т-80БВМ • Прицел «Сосна-У»'},{src:'./img/t80-2.jpg.jpeg',caption:'Т-80БВМ • ДЗ «Реликт»'},{src:'./img/t80-3.jpg.jpg',caption:'Т-80БВМ • Подвижность'}], specs: [['Боевая масса, т','46'],['Двигатель','Газотурбинный ГТД-1250 (1250 л.с., до 26 650 об/мин)'],['Основное орудие','125-мм гладкоствольная 2А46М-4 (45 выстр., 28 в МЗ)'],['Бронирование (лоб / борт)','5-слойная ВЛД (68°) / 80-мм борт + ДЗ «Реликт»'],['Доп. вооружение','12,7-мм пулемёт НСВТ «Утёс», 7,62-мм ПКТ'],['Прицельный комплекс','Многоканальный «Сосна-У» (тепловизор, АСЦ до 5000 м)']] },
  { id: 't14', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-14 «Армата»', model: './t-14_armata_mbt__russian_army_warno_mod.glb', short: 'Перспективный основной боевой танк на унифицированной гусеничной платформе с необитаемой башней, изолированной бронекапсулой экипажа и КАЗ «Афганит».', stats: [['55 т','Масса'],['3 чел.','Экипаж'],['80 км/ч','Скорость'],['500 км','Запас хода']], specs: [['Боевая масса, т','55'],['Орудие','125-мм гладкоствольная пушка 2А82-1М'],['Защита','КАЗ «Афганит» + встроенная ДЗ «Малахит»'],['Двигатель','Х-образный дизель 12Н360 (1500 л.с.)'],['Размещение экипажа','Изолированная бронекапсула в носовой части'],['Доп. вооружение','Дистанционный модуль 7,62-мм ПКТМ']] },
  { id: 't90m', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90М «Прорыв»', model: './t-90m_-_russia.glb', short: 'Глубоко модернизированный ОБТ с новым башенным модулем, 125-мм пушкой 2А46М-5, цифровой СУО «Калина» и всеракурсной защитой «Реликт».', stats: [['48 т','Масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['550 км','Запас хода']], specs: [['Боевая масса, т','48'],['Двигатель','В-92С2Ф (1130 л.с.) + вспомогательный энергоагрегат'],['Орудие','125-мм 2А46М-5 (40 выстрелов)'],['СУО','Цифровая «Калина» с панорамным прицелом командира'],['Защита','ДЗ «Реликт», противоосколочный подбой, экраны'],['Доп. вооружение','12,7-мм ДУПУ «Корд-МТ» и 7,62-мм ПКТМ']] },
  { id: 't90am', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90АМ', model: './uralvagonzavod_t-90am_main_battle_tank.glb', short: 'Модернизированная версия Т-90А с забашенной нишей под боекомплект, дистанционной пулемётной установкой и усиленной защитой.', stats: [['48 т','Масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['550 км','Запас хода']], specs: [['Боевая масса, т','48'],['Двигатель','В-92С2Ф (1130 л.с.)'],['Орудие','125-мм 2А46М-5 с повышенной точностью'],['Защита','ДЗ «Реликт» + кормовые решётчатые экраны'],['Доп. вооружение','12,7-мм ДУПУ «Корд»']] },
  { id: 't72b3m', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-72Б3М', model: './t-72b3m_mbt__russian_army_warno_mod-compressed.glb', short: 'Модернизированный Т-72Б с двигателем мощностью 1130 л.с., многоканальным прицелом «Сосна-У» и усиленной бортовой динамической защитой.', stats: [['46 т','Масса'],['3 чел.','Экипаж'],['65 км/ч','Скорость'],['500 км','Запас хода']], specs: [['Боевая масса, т','46'],['Двигатель','В-92С2Ф (1130 л.с.) с автоматической КП'],['Орудие','125-мм 2А46М-5 (45 выстрелов)'],['Прицел','Многоканальный «Сосна-У» с тепловизором'],['Защита','Встроенная ДЗ «Реликт» на корпусе и башне']] },
  { id: 'tos1a', cat: 'land', tag: 'РСЗО • 3D', name: 'ТОС-1А «Солнцепёк»', model: './tos-1a_solntsepyok__russian_army_warno_mod.glb', short: 'Тяжёлая огнемётная система залпового огня калибра 220 мм на шасси танка Т-72 для поражения укреплений и техники термобарическими ракетами.', stats: [['44,3 т','Масса'],['3 чел.','Экипаж'],['24 шт.','Направляющих'],['до 6 км','Дальность']], specs: [['Калибр и пакет','220 мм, 24 направляющих'],['Боеприпасы','Неуправляемые реактивные снаряды (термобарические)'],['Шасси','Т-72А (двигатель В-84МС, 840 л.с.)'],['Площадь поражения','до 40 000 м² одним залпом'],['Время полного залпа','6 секунд']] },
  { id: 'bmp3k', cat: 'land', tag: 'БМП • 3D', name: 'БМП-3 (ДЗ «Кактус»)', model: './bmp-3_kaktus_era__russian_army_warno_mod.glb', short: 'Боевая машина пехоты с комплексом динамической защиты «Кактус» и мощным блоком вооружения из 100-мм орудия и 30-мм автопушки.', stats: [['20,5 т','Масса'],['3+7 чел.','Экипаж/Десант'],['70 км/ч','Скорость'],['600 км','Запас хода']], specs: [['Вооружение','100-мм 2А70 + 30-мм 2А72 + 3×7,62 ПКТ'],['Управляемое вооружение','ПТУР 9М117М1 «Аркан» через ствол'],['Защита','Бортовая и лобовая ДЗ «Кактус»'],['Двигатель','УТД-29 (500 л.с.), скорость на плаву до 10 км/ч']] },
  { id: 'bmp3f', cat: 'land', tag: 'БМП • 3D', name: 'БМП-3Ф (Морская)', model: './bmp-3f_-_russia.glb', short: 'Специализированная боевая машина морской пехоты с повышенной остойчивостью, водоотражательным щитком и запасом плавучести.', stats: [['18,7 т','Масса'],['3+7 чел.','Экипаж/Десант'],['70 км/ч','Скорость'],['10 км/ч','На плаву']], specs: [['Вооружение','100-мм 2А70 + 30-мм 2А72'],['Мореходность','Волнение моря до 3 баллов, ведение огня на плаву'],['Двигатель','УТД-29 (500 л.с.)'],['Запас хода','600 км по шоссе / 7 часов на плаву']] },
  { id: 'btr82at', cat: 'land', tag: 'БТР • 3D', name: 'БТР-82АТ', model: './btr-82at_apc__russian_army_warno_mod.glb', short: 'Модернизированный бронетранспортёр с 30-мм автоматической пушкой 2А72, комбинированным тепловизионным прицелом и усиленной защитой.', stats: [['16 т','Масса'],['3+7 чел.','Экипаж/Десант'],['80 км/ч','Скорость'],['600 км','Запас хода']], specs: [['Вооружение','30-мм пушка 2А72 + 7,62-мм ПКТМ'],['Прицел','Комбинированный прицел с тепловизором и дальномером'],['Двигатель','КамАЗ-740.14-300 (300 л.с.)'],['Колёсная формула','8×8, водомётный движитель (до 9 км/ч)']] },
  { id: 'btr82cage', cat: 'land', tag: 'БТР • 3D', name: 'БТР-82АТ (Решётчатые экраны)', model: './btr-82at_cage_armour__russian_army_warno.glb', short: 'Модификация БТР-82АТ, оснащённая комплектом противокумулятивных решётчатых экранов и дополнительной бронезащитой.', stats: [['16,5 т','Масса'],['3+7 чел.','Экипаж/Десант'],['80 км/ч','Скорость'],['600 км','Запас хода']], specs: [['Защита','Противокумулятивные решётки + противоосколочный подбой'],['Вооружение','30-мм 2А72 + 7,62-мм ПКТМ'],['Двигатель','300 л.с.'],['Колёсная формула','8×8']] },
  { id: 'typhoonk', cat: 'land', tag: 'БРА • 3D', name: 'Тайфун-К (КамАЗ-63968)', model: './typhoon-k_kamaz_mrap__russian_army_warno_mod.glb', short: 'Универсальный бронеавтомобиль повышенной защищённости класса MRAP с комбинированной керамической бронёй и противоминным V-образным днищем.', stats: [['24 т','Масса'],['16 чел.','Десант'],['105 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Противоминная защита','Подрыв до 8 кг ВВ под колесом или днищем'],['Бронирование','Комбинированное (сталь + керамика)'],['Двигатель','450 л.с., автоматическая КП'],['Колёсная формула','6×6, гидропневматическая подвеска']] },
  { id: 'typhoon30', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ (30-мм БМ-30-Д)', model: './typhoon-vdv_30mm__russian_vdv_warno_mod.glb', short: 'Десантируемый бронеавтомобиль К-4386 с необитаемым боевым модулем 30-мм автоматической пушки 2А42.', stats: [['13,5 т','Масса'],['8 чел.','Экипаж/Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Вооружение','Модуль БМ-30-Д (30-мм 2А42 + 7,62 ПКТМ)'],['Противоминная защита','до 6 кг ВВ'],['Двигатель','КамАЗ-610.10-350 (350 л.с.)'],['Колёсная формула','4×4, парашютное десантирование']] },
  { id: 'typhoonkord', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ («Корд»)', model: './typhoon-vdv_kord__russian_vdv_warno_mod.glb', short: 'Бронеавтомобиль К-4386 с поворотной турелью 12,7-мм крупнокалиберного пулемёта «Корд» и бронещитком стрелка.', stats: [['13 т','Масса'],['8 чел.','Экипаж/Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Вооружение','12,7-мм пулемёт «Корд» (6П50)'],['Десантирование','Парашютным способом на платформах'],['Двигатель','350 л.с.'],['Колёсная формула','4×4']] },
  { id: 'typhoonbase', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ (К-4386)', model: './typhoon-vdv_base__russian_army_warno_mod.glb', short: 'Защищённый автомобиль Воздушно-десантных войск с несущим бронекорпусом и независимой гидропневматической подвеской.', stats: [['12,5 т','Масса'],['8 чел.','Экипаж/Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Класс защиты','5 класс по ОТТ'],['Двигатель','350 л.с.'],['Трансмиссия','Автоматическая'],['Колёсная формула','4×4']] },
  { id: 'kamaz', cat: 'land', tag: 'АВТО • 3D', name: 'КамАЗ-5350 «Мустанг»', model: './kamaz-5350_truck__russian_army_warno_mod.glb', short: 'Армейский многоцелевой полноприводный автомобиль грузоподъёмностью 6 тонн для буксировки артиллерии и перевозки подразделений.', stats: [['15,5 т','Полная масса'],['6 т','Грузоподъёмность'],['100 км/ч','Скорость'],['1000 км','Запас хода']], specs: [['Колёсная формула','6×6 с регулированием давления в шинах'],['Двигатель','КамАЗ-740.30-260 (260 л.с.)'],['Глубина брода','до 1,75 м'],['Назначение','Перевозка грузов, личного состава и буксировка']] },
  { id: 'ural', cat: 'land', tag: 'АВТО • 3D', name: 'Урал-4320', model: './ural-4320_soviet-army_truck.glb', short: 'Армейский грузовой автомобиль повышенной проходимости с колёсной формулой 6×6 для работы в тяжёлых дорожных условиях.', stats: [['15,2 т','Полная масса'],['6 т','Грузоподъёмность'],['85 км/ч','Скорость'],['1000 км','Запас хода']], specs: [['Колёсная формула','6×6'],['Двигатель','ЯМЗ-238 (240 л.с.)'],['Глубина брода','до 1,5 м'],['Проходимость','Высокая по бездорожью и снегу']] },
  { id: 'tu95', cat: 'air', tag: 'ВКС • 3D', name: 'Ту-95МС (с РДС-37)', model: './tu-95m_with_rds-37-compressed.glb', short: 'Турбовинтовой стратегический ракетоносец-бомбардировщик дальней авиации ВКС с соосными винтами и крылатыми ракетами.', stats: [['185 т','Взлётная масса'],['7 чел.','Экипаж'],['830 км/ч','Скорость'],['10 500 км','Дальность']], specs: [['Силовая установка','4 × ТВД НК-12МП (по 15 000 э.л.с.)'],['Вооружение','Крылатые ракеты Х-101 / Х-555, спецбоеприпасы'],['Практический потолок','10 500 м'],['Размах крыла','50,04 м']] },
  { id: 'tu22', cat: 'air', tag: 'ВКС • 3D', name: 'Ту-22М3', model: './tupolev_tu-22m3_strategic_bomber.glb', short: 'Дальний сверхзвуковой ракетоносец-бомбардировщик с крылом изменяемой стреловидности для поражения морских и наземных целей.', stats: [['124 т','Взлётная масса'],['4 чел.','Экипаж'],['2300 км/ч','Скорость'],['6800 км','Дальность']], specs: [['Двигатели','2 × ТРДДФ НК-25 (форсаж по 25 000 кгс)'],['Вооружение','Сверхзвуковые ракеты Х-22 / Х-32, бомбы до 24 т'],['Практический потолок','13 300 м'],['Крыло','Изменяемой стреловидности (20°, 30°, 50°, 65°)']] },
  { id: 'su35', cat: 'air', tag: 'ВКС • 3D', name: 'Су-35С', model: './sukhoi_su-35_fighter_jet.glb', short: 'Сверхманёвренный многофункциональный истребитель поколения 4++ с двигателями с управляемым вектором тяги и РЛС «Ирбис».', stats: [['34,5 т','Взлётная масса'],['1 чел.','Экипаж'],['2500 км/ч','Скорость'],['3600 км','Дальность']], specs: [['Двигатели','2 × АЛ-41Ф1С с управляемым вектором тяги'],['БРЛС','Н035 «Ирбис» с ФАР (обнаружение до 400 км)'],['Вооружение','30-мм ГШ-30-1 + 12 точек подвески (до 8000 кг)'],['Практический потолок','20 000 м']] },
  { id: 'mig35', cat: 'air', tag: 'ВКС • 3D', name: 'МиГ-35 (9.61)', model: './mig-35_9.61-compressed.glb', short: 'Новейший многофункциональный лёгкий истребитель поколения 4++ с бортовой РЛС с активной фазированной решёткой «Жук-А».', stats: [['24,5 т','Взлётная масса'],['1–2 чел.','Экипаж'],['2400 км/ч','Скорость'],['3000 км','Дальность']], specs: [['Двигатели','2 × РД-33МК с повышенной тягой'],['Вооружение','30-мм ГШ-30-1 + 9 точек подвески (до 6500 кг)'],['БРЭО','РЛС «Жук-А» с АФАР + оптико-локационная станция'],['Практический потолок','16 000 м']] },
  { id: 'su25', cat: 'air', tag: 'ВКС • 3D', name: 'Су-25 «Грач»', model: './su-25.glb', short: 'Бронированный дозвуковой штурмовик для непосредственной авиационной поддержки сухопутных войск над полем боя.', stats: [['17,6 т','Взлётная масса'],['1 чел.','Экипаж'],['950 км/ч','Скорость'],['1950 км','Дальность']], specs: [['Бронирование','Сварная титановая бронекабина пилота (до 24 мм)'],['Вооружение','30-мм двуствольная ГШ-30-2 + 10 точек подвески'],['Боевая нагрузка','до 4400 кг (бомбы, НАР С-8/С-13, ракеты Х-25/Х-29)'],['Двигатели','2 × Р-195']] },
  { id: 'il76', cat: 'air', tag: 'ВКС • 3D', name: 'Ил-76МД', model: './il-76.glb', short: 'Тяжёлый военно-транспортный самолёт для переброски и парашютного десантирования бронетехники, грузов и личного состава.', stats: [['190 т','Взлётная масса'],['50 т','Грузоподъёмность'],['800 км/ч','Скорость'],['4400 км','Дальность с грузом']], specs: [['Двигатели','4 × ТРДД Д-30КП-2'],['Десантирование','до 126 парашютистов или 3 единицы БМД'],['Размах крыла','50,5 м'],['Практический потолок','12 000 м']] },
  { id: 'mi24', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-24П / В', model: './mi24.glb', short: 'Транспортно-боевой вертолёт («Крокодил») с бронированной кабиной экипажа, крылом с подвесками вооружения и десантным отсеком.', stats: [['11,5 т','Взлётная масса'],['2+8 чел.','Экипаж/Десант'],['335 км/ч','Скорость'],['450 км','Дальность']], specs: [['Вооружение','ПТУР «Штурм/Атака», блоки НАР С-8, 30-мм пушка ГШ-30К'],['Двигатели','2 × ТВ3-117ВМА (по 2200 л.с.)'],['Практический потолок','4950 м'],['Десантная кабина','Перевозка до 8 десантников или груза']] },
  { id: 'mi8', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-8АМТШ «Терминатор»', model: './mi-8amtsh_transport__russian_army_warno_mod.glb', short: 'Военно-транспортный штурмовой вертолёт с усиленным комплексом управляемого и неуправляемого вооружения и бронезащитой.', stats: [['13 т','Взлётная масса'],['3+26 чел.','Экипаж/Десант'],['250 км/ч','Скорость'],['610 км','Дальность']], specs: [['Вооружение','ПТУР «Атака/Штурм», НАР С-8, пулемёты в проёмах'],['Двигатели','2 × ВК-2500 (по 2400 л.с.)'],['Грузоподъёмность','4000 кг в кабине или на внешней подвеске'],['Практический потолок','6000 м']] },
  { id: 's400pu', cat: 'ad', tag: 'ПВО • 3D', name: 'С-400 «Триумф» (ПУ 5П85СМ2)', model: './s-400_tractor_truck__russian_army_warno_mod.glb', short: 'Самоходная пусковая установка зенитной ракетной системы большой и средней дальности для поражения всех типов аэродинамических и баллистических целей.', stats: [['до 400 км','Дальность цели'],['до 30 км','Высота цели'],['4 шт.','Ракеты на ПУ'],['60 км/ч','Скорость марша']], specs: [['Применяемые ЗУР','48Н6Е3, 40Н6Е (сверхдальняя), 9М96Е2'],['Шасси','Тягач БАЗ-64022 (6×6)'],['Время развёртывания','5 минут с марша'],['Одновременный обстрел','до 80 целей в составе дивизиона']] },
  { id: 's400radar', cat: 'ad', tag: 'ПВО • 3D', name: 'С-400 • РЛС подсветки 92Н6Е', model: './s-400_92n6_radar__russian_army_warno_mod.glb', short: 'Многофункциональная радиолокационная станция подсветки и наведения ракет зенитной ракетной системы С-400 «Триумф».', stats: [['до 400 км','Дальность РЛС'],['до 100','Сопровождаемых целей'],['МЗКТ-7930','Шасси'],['5 мин','Развёртывание']], specs: [['Антенный пост','Фазированная антенная решётка (ФАР) на подъёмной вышке'],['Шасси','МЗКТ-7930 (8×8)'],['Наведение','Одновременное наведение до 12 ЗУР по 6 целям'],['Помехозащищённость','Работа в условиях интенсивных активных помех']] },
  { id: 's350', cat: 'ad', tag: 'ПВО • 3D', name: 'С-350 «Витязь» (ПУ 50П6А)', model: './s-350_vityaz_tel__russian_army_warno_mod.glb', short: 'Новейший зенитный ракетный комплекс средней дальности с увеличенным боекомплектом из 12 ракет вертикального старта на одной установке.', stats: [['до 120 км','Дальность цели'],['12 шт.','Ракет на ПУ'],['до 30 км','Высота цели'],['60 км/ч','Скорость']], specs: [['Боекомплект','12 ЗУР 9М96Е2 / 9М100 холодного вертикального старта'],['Шасси','Специальное колёсное шасси БАЗ-69092 (8×8)'],['Режим боевой работы','Полностью автоматический без участия оператора'],['Поражаемые цели','Самолёты, крылатые ракеты, БПЛА, баллистические цели']] },
  { id: 'bukm3', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРК «Бук-М3» (СОУ 9А317М)', model: './buk-m3_sam_telar__russian_army_warno_mod.glb', short: 'Войсковой зенитный ракетный комплекс средней дальности с 6 ракетами в герметичных транспортно-пусковых контейнерах.', stats: [['до 70 км','Дальность цели'],['до 35 км','Высота цели'],['6 шт.','Ракет на СОУ'],['70 км/ч','Скорость']], specs: [['Ракетное вооружение','6 ЗУР 9М317М в ТПК с активной ГСН'],['Одновременный обстрел','до 6 целей одной самоходной огневой установкой'],['Шасси','Гусеничное ГМ-5969'],['Вероятность поражения','0,999 по аэродинамическим целям']] },
  { id: 'pantsir', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРПК «Панцирь-С1»', model: './pantsir-s1_spaagm__russian_army_warno_mod.glb', short: 'Самоходный зенитный ракетно-пушечный комплекс ближнего действия для прикрытия военных и промышленных объектов от ударов с воздуха.', stats: [['до 20 км','Дальность ЗУР'],['до 15 км','Высота цели'],['12 ЗУР','Ракеты'],['5000 выстр/м','Темп пушек']], specs: [['Ракетное вооружение','12 бикалиберных ЗУР 57Э6-Е'],['Пушечное вооружение','2 × 30-мм двуствольных автомата 2А38М (1400 снарядов)'],['Шасси','КамАЗ-6560 (8×8)'],['Время реакции','4–6 секунд, стрельба в движении']] }
];
let currentItem = items[0];
let slideIdx = 0;

window.showHome = function(filter = 'all') {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('tank-page').style.display = 'none';
  
  const bc = document.getElementById('home-bc');
  const names = {
    all: 'Каталог техники РособоронЧПТК (29 образцов)',
    land: 'Сухопутные войска',
    air: 'Воздушно-космические силы (Авиация)',
    navy: 'Военно-морской флот (ВМФ)',
    ad: 'Противовоздушная оборона (ПВО)'
  };
  if (bc) bc.innerText = names[filter] || names.all;

  const box = document.getElementById('catalog-container');
  if (!box) return;

  const list = filter === 'all' ? items : items.filter(x => x.cat === filter);

  if (list.length > 0) {
    box.innerHTML = list.map(d => `
      <div class="tank-card" onclick="openTank('${d.id}')">
        <div class="tank-card-img">
          <span class="tank-card-tag">${d.tag}</span>
          ${d.hero 
            ? `<img src="${d.hero}" alt="${d.name}">`
            : `<div style="text-align:center; padding:20px;">
                 <div style="color:#00ffa3; font-size:12px; font-weight:900; letter-spacing:1.5px; margin-bottom:8px;">3D-МОДЕЛЬ И ТОЧКИ ГОТОВЫ</div>
                 <div style="color:#ffffff; font-size:20px; font-weight:900; text-transform:uppercase;">${d.name}</div>
               </div>`
          }
        </div>
        <div class="tank-card-body">
          <div>
            <h2>${d.name}</h2>
            <p>${d.short}</p>
          </div>
          <div class="btn-go">Перейти к образцу и 3D →</div>
        </div>
      </div>
    `).join('');
  } else {
    box.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 45px; background: #121a14; border: 1px solid #2b473a; border-left: 4px solid #00ffa3;">
        <h2 style="margin: 0 0 10px; color: #00ffa3; text-transform: uppercase;">${names[filter]}</h2>
        <p style="margin: 0; color: #c2bfb4;">Раздел каталога «РособоронЧПТК» готов к наполнению. Модели данного рода войск будут добавлены позже.</p>
      </div>
    `;
  }
  window.scrollTo(0, 0);
};

window.openTank = function(id) {
  const d = items.find(x => x.id === id) || items[0];
  currentItem = d;

  const heroSrc = d.hero || `./img/${d.id}-hero.png`;
  const galleryList = d.photos || [
    { src: `./img/${d.id}-1.jpg`, caption: `${d.name} • Общий вид и компоновка` },
    { src: `./img/${d.id}-2.jpg`, caption: `${d.name} • Вооружение и боевое применение` },
    { src: `./img/${d.id}-3.jpg`, caption: `${d.name} • Ходовая часть и подвижность` }
  ];
  currentItem._activePhotos = galleryList;

  document.getElementById('home-page').style.display = 'none';
  document.getElementById('tank-page').style.display = 'block';
  document.getElementById('bc-name').innerText = d.name;
  document.getElementById('t-title').innerText = d.name;
  document.getElementById('t-short').innerText = d.short;

  const heroRight = document.querySelector('.hero-right');
  if (heroRight) {
    heroRight.innerHTML = `
      <img id="t-hero-img" src="${heroSrc}" alt="${d.name}" 
           style="width:100%; max-height:390px; object-fit:contain; filter:drop-shadow(0 20px 30px rgba(0,0,0,0.85));"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
      <div style="display:none; height:340px; border:1px solid #00ffa3; background:#090d0a; position:relative; box-shadow:0 0 25px rgba(0,255,163,0.2);">
        <model-viewer src="${d.model}" auto-rotate camera-controls interaction-prompt="none" environment-image="neutral" tone-mapping="aces" shadow-intensity="1.5" shadow-softness="0.8" exposure="1.35" style="width:100%; height:100%;"></model-viewer>
        <div style="position:absolute; bottom:10px; left:12px; color:#d4af6a; font-size:11px; font-weight:bold;">Для фото загрузите: img/${d.id}-hero.png</div>
      </div>
    `;
  }

  document.getElementById('t-stats').innerHTML = d.stats.map(s =>
    `<div class="stat-card"><div class="stat-val">${s[0]}</div><div class="stat-lbl">${s[1]}</div></div>`
  ).join('');

  const sliderBox = document.querySelector('.slider-box');
  const galleryTitle = sliderBox ? sliderBox.previousElementSibling : null;
  if (sliderBox) sliderBox.style.display = 'block';
  if (galleryTitle) galleryTitle.style.display = 'block';
  slideIdx = 0;
  renderSlider();

  document.getElementById('t-desc').innerHTML = `<p class="desc-text">${d.short}</p>`;
  document.getElementById('t-table').innerHTML = d.specs.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');

  const btn3d = document.getElementById('open-3d');
  if (btn3d) btn3d.style.display = d.model ? 'inline-block' : 'none';
  window.scrollTo(0, 0);
};

function renderSlider() {
  const photos = currentItem._activePhotos || [];
  if (!photos.length) return;
  const track = document.getElementById('slider-track');
  track.innerHTML = photos.map((item, i) => `
    <div class="slide ${i === slideIdx ? 'active' : ''}">
      <img src="${item.src}" alt="Фото ${i + 1}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center; flex-direction:column; color:#00ffa3; text-align:center; padding:20px;">
        <div style="font-size:16px; font-weight:900; margin-bottom:8px;">СЛОТ ГАЛЕРЕИ ${i + 1} • ${currentItem.name}</div>
        <div style="color:#d4af6a; font-size:13px;">Загрузите файл <b>${item.src.replace('./img/', '')}</b> в папку <b>img</b> на GitHub</div>
      </div>
      <div class="slide-caption">${item.caption}</div>
    </div>
  `).join('');
  document.getElementById('slide-cnt').innerText = `${slideIdx + 1} / ${photos.length}`;
}

window.moveSlide = function(dir) {
  const len = (currentItem._activePhotos || []).length;
  if (!len) return;
  slideIdx = (slideIdx + dir + len) % len;
  renderSlider();
};

function buildHotspots(d) {
  if (d.id === 't80') {
    return `
      <button class="hotspot" slot="hotspot-turret" data-position="0m 1.75m 0.2m" data-normal="0m 1m 0m"><div class="card"><span class="title">Башня и прицел «Сосна-У»</span><ul><li><b>Броня:</b> Литая сталь + корундовые ячейки</li><li><b>Прицел:</b> «Сосна-У» (тепловизор, АСЦ до 5000 м)</li></ul></div></button>
      <button class="hotspot" slot="hotspot-gun" data-position="0m 1.45m 2.6m" data-normal="0m 1m 0m"><div class="card"><span class="title">125-мм пушка 2А46М-4</span><ul><li><b>Боекомплект:</b> 45 выстрелов (28 в МЗ)</li><li><b>Снаряды:</b> БОПС «Свинец-1/2», ПТУР «Инвар»</li></ul></div></button>
      <button class="hotspot" slot="hotspot-hull" data-position="0m 1.1m -1.8m" data-normal="0m 1m 0m"><div class="card"><span class="title">Корпус, борта и ГТД-1250</span><ul><li><b>Лоб / Борт:</b> 5-слойная ВЛД / 80-мм борт + экраны</li><li><b>Двигатель:</b> ГТД-1250 (1250 л.с.)</li></ul></div></button>
      <button class="hotspot" slot="hotspot-era" data-position="1.35m 0.95m 0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Встроенная ДЗ «Реликт»</span><ul><li><b>Элементы:</b> 4С23 и 4С24</li><li><b>Защита:</b> Снижает пробитие БОПС до 50%</li></ul></div></button>
      <button class="hotspot" slot="hotspot-tracks" data-position="1.4m 0.45m -0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Ходовая часть с РМШ</span><ul><li><b>Трансмиссия:</b> 4 вперёд / 1 назад</li></ul></div></button>
      <button class="hotspot" slot="hotspot-mg" data-position="-0.45m 2.25m -0.15m" data-normal="0m 1m 0m"><div class="card"><span class="title">12,7-мм пулемёт НСВТ «Утёс»</span><ul><li><b>Скорострельность:</b> 700–800 выстр./мин</li></ul></div></button>
      <button class="hotspot" slot="hotspot-slat" data-position="0m 1.15m -3.3m" data-normal="0m 0m -1m"><div class="card"><span class="title">Решётчатые экраны</span><ul><li><b>Назначение:</b> Защита кормы и МТО от РПГ и ПТУР</li></ul></div></button>
    `;
  }

  const sp = d.specs || [];
  const st = d.stats || [];
  const usedSp = new Set();
  const usedSt = new Set();

  const takeSpec = (idx, fallback) => {
    if (sp[idx] && !usedSp.has(idx)) {
      usedSp.add(idx);
      return `<li><b>${sp[idx][0]}:</b> ${sp[idx][1]}</li>`;
    }
    return `<li>${fallback}</li>`;
  };

  const takeStat = (idx, fallback) => {
    if (st[idx] && !usedSt.has(idx)) {
      usedSt.add(idx);
      return `<li><b>${st[idx][1]}:</b> ${st[idx][0]}</li>`;
    }
    return `<li>${fallback}</li>`;
  };

  if (d.cat === 'ad') {
    return `
      <button class="hotspot" slot="hotspot-1" data-position="0m 2.7m -0.6m" data-normal="0m 1m 0m">
        <div class="card"><span class="title">Боевой модуль / РЛС • ${d.name}</span><ul>${takeSpec(0, 'Многоканальное наведение и сопровождение')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-2" data-position="0.8m 2.1m -1.4m" data-normal="1m 0m 0m">
        <div class="card"><span class="title">Пусковые контейнеры</span><ul>${takeStat(2, 'Готовность к пуску с места и коротких остановок')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-3" data-position="-0.8m 2.0m -0.5m" data-normal="-1m 0m 0m">
        <div class="card"><span class="title">Боевые возможности</span><ul>${takeSpec(3, 'Работа в условиях радиоэлектронного противодействия')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-4" data-position="0m 1.5m 2.4m" data-normal="0m 0m 1m">
        <div class="card"><span class="title">Автоматизированная кабина</span><ul>${takeSpec(2, 'Цифровая система управления огнём')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-5" data-position="1.15m 0.65m 0.4m" data-normal="1m 0m 0m">
        <div class="card"><span class="title">Базовое шасси</span><ul>${takeSpec(1, 'Повышенная проходимость и автономность')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-6" data-position="-1.15m 0.65m -1.8m" data-normal="-1m 0m 0m">
        <div class="card"><span class="title">Зона поражения и марш</span><ul>${takeStat(0, 'Высокая точность поражения')}${takeStat(3, 'Всепогодное применение')}</ul></div>
      </button>
    `;
  }

  if (d.cat === 'air') {
    return `
      <button class="hotspot" slot="hotspot-1" data-position="0m 1.0m 4.2m" data-normal="0m 0m 1m">
        <div class="card"><span class="title">Носовой обтекатель и БРЭО</span><ul>${takeSpec(2, 'Всепогодный прицельно-навигационный комплекс')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-2" data-position="0m 1.5m 2.2m" data-normal="0m 1m 0m">
        <div class="card"><span class="title">Кабина экипажа</span><ul>${takeStat(1, 'Современная индикация и защита экипажа')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-3" data-position="2.8m 0.5m -0.3m" data-normal="0m 1m 0m">
        <div class="card"><span class="title">Вооружение и подвески</span><ul>${takeSpec(1, 'Управляемые и неуправляемые средства поражения')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-4" data-position="-2.8m 0.5m -0.3m" data-normal="0m 1m 0m">
        <div class="card"><span class="title">Взлётная масса и нагрузка</span><ul>${takeStat(0, 'Усиленная конструкция планера')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-5" data-position="0m 1.1m -3.6m" data-normal="0m 1m 0m">
        <div class="card"><span class="title">Силовая установка</span><ul>${takeSpec(0, 'Высокая тяговооружённость и надёжность')}</ul></div>
      </button>
      <button class="hotspot" slot="hotspot-6" data-position="0m 1.8m -1.5m" data-normal="0m 1m 0m">
        <div class="card"><span class="title">Лётные характеристики</span><ul>${takeStat(2, 'Высокие скоростные показатели')}${takeStat(3, 'Большой радиус действия')}</ul></div>
      </button>
    `;
  }

  return `
    <button class="hotspot" slot="hotspot-1" data-position="0m 1.85m 0.1m" data-normal="0m 1m 0m">
      <div class="card"><span class="title">Прицельный комплекс и СУО</span><ul>${takeSpec(3, 'Всесуточное обнаружение и сопровождение целей')}</ul></div>
    </button>
    <button class="hotspot" slot="hotspot-2" data-position="0m 1.35m 2.4m" data-normal="0m 0m 1m">
      <div class="card"><span class="title">Основное вооружение</span><ul>${takeSpec(2, 'Высокая огневая мощь и точность стрельбы')}</ul></div>
    </button>
    <button class="hotspot" slot="hotspot-3" data-position="1.25m 1.05m 0.8m" data-normal="1m 0m 0m">
      <div class="card"><span class="title">Бронирование и защита</span><ul>${takeSpec(4, 'Комбинированная бронезащита и экранирование')}</ul></div>
    </button>
    <button class="hotspot" slot="hotspot-4" data-position="-0.5m 2.15m -0.2m" data-normal="0m 1m 0m">
      <div class="card"><span class="title">Экипаж и размещение</span><ul>${takeStat(1, 'Эргономичное рабочее место экипажа')}</ul></div>
    </button>
    <button class="hotspot" slot="hotspot-5" data-position="0m 1.05m -1.9m" data-normal="0m 1m 0m">
      <div class="card"><span class="title">Силовая установка и масса</span><ul>${takeSpec(1, 'Надёжный силовой блок')}${takeStat(0, 'Оптимальная удельная мощность')}</ul></div>
    </button>
    <button class="hotspot" slot="hotspot-6" data-position="1.3m 0.45m -0.4m" data-normal="1m 0m 0m">
      <div class="card"><span class="title">Ходовая часть и запас хода</span><ul>${takeStat(2, 'Высокая скорость по шоссе и грунту')}${takeStat(3, 'Увеличенный запас хода')}</ul></div>
    </button>
  `;
}

const modal = document.getElementById('viewer-modal');
const mvBox = document.getElementById('mv-container');

document.getElementById('open-3d').onclick = function() {
  const modelSrc = currentItem.model;
  if (!modelSrc) return;
  modal.style.display = 'block';

  mvBox.innerHTML = `
    <div id="custom-loader" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:300px; text-align:center; background:rgba(9,13,10,0.95); padding:22px; border:1px solid #00ffa3; z-index:200; box-shadow:0 0 30px rgba(0,255,163,0.3);">
      <div id="prog-text" style="color:#00ffa3; font-size:13px; font-weight:bold; margin-bottom:12px; text-transform:uppercase; letter-spacing:1px;">Загрузка 3D-модели: 0%</div>
      <div style="width:100%; height:6px; background:#1b2b23; overflow:hidden;">
        <div id="update-bar" style="width:5%; height:100%; background:#00ffa3; transition:width 0.15s;"></div>
      </div>
    </div>

    <model-viewer id="mv-full" src="${modelSrc}" camera-controls environment-image="neutral" tone-mapping="aces" shadow-intensity="1.5" shadow-softness="0.8" exposure="1.35" style="width:100%;height:100%;background:radial-gradient(circle,#172b20 0%,#070a08 100%);">
      ${buildHotspots(currentItem)}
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
