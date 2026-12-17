const extraCss = document.createElement('style');
extraCss.textContent = `
  body {
    background-color: #090d0a !important;
    background-image: 
      linear-gradient(rgba(0, 255, 163, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 255, 163, 0.05) 1px, transparent 1px),
      linear-gradient(rgba(196, 164, 104, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(196, 164, 104, 0.05) 1px, transparent 1px) !important;
    background-size: 80px 80px, 80px 80px, 20px 20px, 20px 20px !important;
    color: #efece3 !important;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif !important;
  }
  header { background: rgba(10, 14, 10, 0.95) !important; border-bottom: 1px solid #00ffa3 !important; box-shadow: 0 4px 25px rgba(0, 255, 163, 0.18) !important; }
  .brand { letter-spacing: 2px !important; font-weight: 900 !important; text-shadow: 0 0 12px rgba(0, 255, 163, 0.4); }
  .brand-badge { background: #00ffa3 !important; color: #090d0a !important; font-weight: 900 !important; border: none !important; box-shadow: 0 0 12px #00ffa3 !important; clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%); }
  .home-banner, .hero-showcase {
    background: linear-gradient(115deg, #13261c 0%, #0d140f 60%, #242115 100%) !important;
    border: 1px solid #00ffa3 !important; border-left: 5px solid #00ffa3 !important;
    clip-path: polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%) !important;
    box-shadow: 0 15px 45px rgba(0,0,0,0.85) !important;
  }
  .btn-3d, .btn-go { background: #c4a468 !important; color: #090d0a !important; font-weight: 900 !important; letter-spacing: 1px !important; clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%) !important; border: none !important; }
  .btn-3d:hover, .btn-go:hover { background: #00ffa3 !important; box-shadow: 0 0 20px #00ffa3 !important; }
  .ui-btn { background: #141f18 !important; color: #efece3 !important; border: 1px solid #355e4c !important; clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%) !important; }
  .ui-btn:hover { border-color: #00ffa3 !important; color: #00ffa3 !important; }
  .stat-card, .tank-card, .feature-box { background: #121a14 !important; border: 1px solid #2b473a !important; border-left: 4px solid #c4a468 !important; clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%) !important; transition: 0.2s !important; }
  .tank-card:hover { border-color: #00ffa3 !important; box-shadow: 0 0 25px rgba(0, 255, 163, 0.2) !important; }
  .stat-val { color: #00ffa3 !important; font-size: 28px !important; text-shadow: 0 0 12px rgba(0, 255, 163, 0.4); }
  .section-title { border-bottom: 1px solid #2b473a !important; position: relative !important; padding-bottom: 12px !important; }
  .section-title::after { content: ""; position: absolute; bottom: -1px; left: 0; width: 110px; height: 3px; background: #00ffa3; }
  .slider-box { position: relative !important; width: 100% !important; height: 500px !important; background: #090d0a !important; border: 1px solid #355e4c !important; border-top: 3px solid #00ffa3 !important; overflow: hidden !important; margin-bottom: 40px !important; }
  .slide img { width: 100%; height: 100%; object-fit: cover; }
  .slide-caption { position: absolute; bottom: 0; left: 0; width: 100%; background: linear-gradient(to top, rgba(9,13,10,0.96) 0%, transparent 100%); padding: 35px 25px 18px; color: #ffffff; font-size: 14px; font-weight: 700; text-transform: uppercase; border-left: 4px solid #00ffa3; }
  .slider-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(9, 13, 10, 0.9); color: #00ffa3; border: 1px solid #00ffa3; width: 52px; height: 52px; font-size: 22px; cursor: pointer; z-index: 15; clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%); }
  .slider-btn:hover { background: #00ffa3; color: #090d0a; }
  .slide-counter { position: absolute !important; top: 16px !important; right: 20px !important; width: auto !important; height: auto !important; display: inline-block !important; z-index: 15 !important; background: rgba(9, 13, 10, 0.92) !important; border: 1px solid #00ffa3 !important; color: #00ffa3 !important; padding: 6px 14px !important; font-size: 13px !important; font-weight: 800 !important; }
  .specs-table { background: #101712 !important; border: 1px solid #2b473a !important; }
  .specs-table tr:nth-child(even) { background: #151f18 !important; }
  .specs-table td { border-bottom: 1px solid #22382e !important; }
  .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; margin: 20px 0 40px; }
  .feature-num { color: #c4a468; font-size: 12px; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 6px; }
  .feature-box h3 { margin: 0 0 10px; font-size: 18px; color: #ffffff; text-transform: uppercase; }
  .feature-box p { margin: 0; color: #c2bfb4; font-size: 14px; }
  footer { background: #070a08; border-top: 2px solid #00ffa3; padding: 50px 20px 30px; color: #8c9484; font-size: 13px; margin-top: 60px; }
  .footer-grid { max-width: 1240px; margin: 0 auto 35px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 30px; }
  .footer-col h4 { color: #00ffa3; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 14px; border-bottom: 1px solid #22382e; padding-bottom: 8px; }
  .footer-col a { display: block; color: #b5b8ac; text-decoration: none; margin-bottom: 8px; cursor: pointer; }
  .footer-col a:hover { color: #00ffa3; }
  .footer-bottom { max-width: 1240px; margin: 0 auto; border-top: 1px solid #1a2b23; padding-top: 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 15px; text-transform: uppercase; font-size: 12px; }
`;
document.head.appendChild(extraCss);

const mvScript = document.createElement('script');
mvScript.type = 'module';
mvScript.src = ['ht', 'tps://', 'ajax.googleapis', '.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'].join('');
document.head.appendChild(mvScript);

const items = [
  { id: 't80', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-80БВМ (Обр. 2022)', model: './models/t80bvm-compressed-compressed.glb', hero: './img/t80-hero.png', short: 'Основной боевой танк с газотурбинным ГТД-1250 (1250 л.с.), прицелом «Сосна-У» и ДЗ «Реликт».', stats: [['46 т','Масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['500 км','Запас хода']], photos: [{src:'./img/t80-1.jpg.webp',caption:'Т-80БВМ • Прицел «Сосна-У»'},{src:'./img/t80-2.jpg.jpeg',caption:'Т-80БВМ • ДЗ «Реликт»'},{src:'./img/t80-3.jpg.jpg',caption:'Т-80БВМ • Подвижность'}], specs: [['Боевая масса','46 т'],['Двигатель','ГТД-1250 (1250 л.с.)'],['Пушка','125-мм 2А46М-4 (45 выстр.)'],['Пулемёты','12,7-мм НСВТ, 7,62-мм ПКТ']] },
  { id: 't14', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-14 «Армата»', model: './t-14_armata_mbt__russian_army_warno_mod.glb', short: 'Перспективный ОБТ с необитаемой башней, изолированной бронекапсулой экипажа и КАЗ «Афганит».', stats: [['55 т','Масса'],['3 чел.','Экипаж'],['80 км/ч','Скорость'],['500 км','Запас хода']], specs: [['Боевая масса','55 т'],['Орудие','125-мм 2А82-1М'],['Защита','КАЗ «Афганит» + ДЗ «Малахит»'],['Двигатель','12Н360 (1500 л.с.)']] },
  { id: 't90m', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90М «Прорыв»', model: './t-90m_-_russia.glb', short: 'Модернизированный ОБТ с новым башенным модулем, СУО «Калина», пушкой 2А46М-5 и ДЗ «Реликт».', stats: [['48 т','Масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['550 км','Запас хода']], specs: [['Боевая масса','48 т'],['Двигатель','В-92С2Ф (1130 л.с.)'],['Орудие','125-мм 2А46М-5'],['СУО','«Калина» с панорамным прицелом']] },
  { id: 't90am', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90АМ', model: './uralvagonzavod_t-90am_main_battle_tank.glb', short: 'Глубокая модернизация Т-90А с дистанционно управляемой пулемётной установкой и защитой кормы.', stats: [['48 т','Масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['550 км','Запас хода']], specs: [['Боевая масса','48 т'],['Двигатель','В-92С2Ф (1130 л.с.)'],['Орудие','125-мм 2А46М-5'],['Защита','ДЗ «Реликт» + решётчатые экраны']] },
  { id: 't72b3m', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-72Б3М', model: './t-72b3m_mbt__russian_army_warno_mod-compressed.glb', short: 'Модернизированный Т-72Б с двигателем В-92С2Ф, прицелом «Сосна-У» и всеракурсной ДЗ «Реликт».', stats: [['46 т','Масса'],['3 чел.','Экипаж'],['65 км/ч','Скорость'],['500 км','Запас хода']], specs: [['Боевая масса','46 т'],['Двигатель','В-92С2Ф (1130 л.с.)'],['Орудие','125-мм 2А46М-5'],['Прицел','Многоканальный «Сосна-У»']] },
  { id: 'tos1a', cat: 'land', tag: 'РСЗО • 3D', name: 'ТОС-1А «Солнцепёк»', model: './tos-1a_solntsepyok__russian_army_warno_mod.glb', short: 'Тяжёлая огнемётная система залпового огня калибра 220 мм на танковом шасси.', stats: [['44,3 т','Масса'],['3 чел.','Экипаж'],['24 шт.','Направляющих'],['до 6 км','Дальность']], specs: [['Калибр','220 мм (24 направляющих)'],['Снаряды','Термобарические НУРС'],['Шасси','Т-72А (В-84МС, 840 л.с.)'],['Площадь поражения','до 40 000 м²']] },
  { id: 'bmp3k', cat: 'land', tag: 'БМП • 3D', name: 'БМП-3 (ДЗ «Кактус»)', model: './bmp-3_kaktus_era__russian_army_warno_mod.glb', short: 'Боевая машина пехоты с комплексом динамической защиты «Кактус» и спаренными орудиями 100 и 30 мм.', stats: [['20,5 т','Масса'],['3+7 чел.','Экипаж/Десант'],['70 км/ч','Скорость'],['600 км','Запас хода']], specs: [['Вооружение','100-мм 2А70 + 30-мм 2А72 + 3×7,62 ПКТ'],['Защита','Бортовая ДЗ «Кактус»'],['Двигатель','УТД-29 (500 л.с.)'],['На плаву','до 10 км/ч']] },
  { id: 'bmp3f', cat: 'land', tag: 'БМП • 3D', name: 'БМП-3Ф (Морская)', model: './bmp-3f_-_russia.glb', short: 'Специализированная боевая машина морской пехоты с повышенной мореходностью и запасом плавучести.', stats: [['18,7 т','Масса'],['3+7 чел.','Экипаж/Десант'],['70 км/ч','Скорость'],['10 км/ч','На плаву']], specs: [['Вооружение','100-мм 2А70 + 30-мм 2А72'],['Мореходность','Волнение до 3 баллов'],['Двигатель','УТД-29 (500 л.с.)'],['Запас хода','600 км']] },
  { id: 'btr82at', cat: 'land', tag: 'БТР • 3D', name: 'БТР-82АТ', model: './btr-82at_apc__russian_army_warno_mod.glb', short: 'Модернизированный бронетранспортёр с 30-мм автоматической пушкой 2А72 и тепловизионным прицелом.', stats: [['16 т','Масса'],['3+7 чел.','Экипаж/Десант'],['80 км/ч','Скорость'],['600 км','Запас хода']], specs: [['Вооружение','30-мм 2А72 + 7,62-мм ПКТМ'],['Прицел','Комбинированный с тепловизором'],['Двигатель','КамАЗ-740.14-300 (300 л.с.)'],['Колёсная формула','8×8']] },
  { id: 'btr82cage', cat: 'land', tag: 'БТР • 3D', name: 'БТР-82АТ (Решётчатые экраны)', model: './btr-82at_cage_armour__russian_army_warno.glb', short: 'Модификация БТР-82АТ с полным комплектом противокумулятивных решётчатых экранов.', stats: [['16,5 т','Масса'],['3+7 чел.','Экипаж/Десант'],['80 км/ч','Скорость'],['600 км','Запас хода']], specs: [['Защита','Противокумулятивные решётки по периметру'],['Вооружение','30-мм 2А72 + 7,62-мм ПКТМ'],['Двигатель','300 л.с.'],['Колёсная формула','8×8']] },
  { id: 'typhoonk', cat: 'land', tag: 'БРА • 3D', name: 'Тайфун-К (КамАЗ-63968)', model: './typhoon-k_kamaz_mrap__russian_army_warno_mod.glb', short: 'Универсальный бронеавтомобиль повышенной защищённости класса MRAP с керамической бронёй.', stats: [['24 т','Масса'],['16 чел.','Десант'],['105 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Противоминная защита','до 8 кг ВВ под колесом/днищем'],['Бронирование','Комбинированное (сталь + керамика)'],['Двигатель','450 л.с.'],['Формула','6×6']] },
  { id: 'typhoon30', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ (30-мм БМ-30-Д)', model: './typhoon-vdv_30mm__russian_vdv_warno_mod.glb', short: 'Десантируемый бронеавтомобиль К-4386 с необитаемым боевым модулем 30-мм пушки 2А42.', stats: [['13,5 т','Масса'],['8 чел.','Экипаж/Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Вооружение','БМ-30-Д (30-мм 2А42 + 7,62 ПКТМ)'],['Противоминная защита','до 6 кг ВВ'],['Двигатель','КамАЗ-610.10-350 (350 л.с.)'],['Формула','4×4']] },
  { id: 'typhoonkord', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ («Корд»)', model: './typhoon-vdv_kord__russian_vdv_warno_mod.glb', short: 'Бронеавтомобиль К-4386 с турельной установкой 12,7-мм крупнокалиберного пулемёта «Корд».', stats: [['13 т','Масса'],['8 чел.','Экипаж/Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Вооружение','12,7-мм пулемёт «Корд»'],['Десантирование','Парашютным способом'],['Двигатель','350 л.с.'],['Формула','4×4']] },
  { id: 'typhoonbase', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ (К-4386)', model: './typhoon-vdv_base__russian_army_warno_mod.glb', short: 'Защищённый автомобиль Воздушно-десантных войск с несущим бронекорпусом.', stats: [['12,5 т','Масса'],['8 чел.','Экипаж/Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']], specs: [['Класс защиты','5 класс по ОТТ'],['Двигатель','350 л.с.'],['Трансмиссия','Автоматическая'],['Формула','4×4']] },
  { id: 'kamaz', cat: 'land', tag: 'АВТО • 3D', name: 'КамАЗ-5350 «Мустанг»', model: './kamaz-5350_truck__russian_army_warno_mod.glb', short: 'Армейский многоцелевой полноприводный автомобиль грузоподъёмностью 6 тонн.', stats: [['15,5 т','Полная масса'],['6 т','Грузоподъёмность'],['100 км/ч','Скорость'],['1000 км','Запас хода']], specs: [['Колёсная формула','6×6'],['Двигатель','КамАЗ-740.30-260 (260 л.с.)'],['Брод','до 1,75 м'],['Назначение','Перевозка грузов и личного состава']] },
  { id: 'ural', cat: 'land', tag: 'АВТО • 3D', name: 'Урал-4320', model: './ural-4320_soviet-army_truck.glb', short: 'Легендарный армейский грузовой автомобиль повышенной проходимости с формулой 6×6.', stats: [['15,2 т','Полная масса'],['6 т','Грузоподъёмность'],['85 км/ч','Скорость'],['1000 км','Запас хода']], specs: [['Колёсная формула','6×6'],['Двигатель','ЯМЗ-238 (240 л.с.)'],['Брод','до 1,5 м'],['Проходимость','Высокая по бездорожью']] },
  { id: 'tu95', cat: 'air', tag: 'ВКС • 3D', name: 'Ту-95МС (с РДС-37)', model: './tu-95m_with_rds-37-compressed.glb', short: 'Турбовинтовой стратегический ракетоносец-бомбардировщик дальней авиации ВКС.', stats: [['185 т','Взлётная масса'],['7 чел.','Экипаж'],['830 км/ч','Скорость'],['10 500 км','Дальность']], specs: [['Двигатели','4 × ТВД НК-12МП (по 15 000 э.л.с.)'],['Вооружение','Крылатые ракеты Х-101 / Х-555'],['Потолок','10 500 м'],['Размах крыла','50,04 м']] },
  { id: 'tu22', cat: 'air', tag: 'ВКС • 3D', name: 'Ту-22М3', model: './tupolev_tu-22m3_strategic_bomber.glb', short: 'Дальний сверхзвуковой ракетоносец-бомбардировщик с крылом изменяемой стреловидности.', stats: [['124 т','Взлётная масса'],['4 чел.','Экипаж'],['2300 км/ч','Скорость'],['6800 км','Дальность']], specs: [['Двигатели','2 × ТРДДФ НК-25 (по 25 000 кгс)'],['Вооружение','Ракеты Х-22 / Х-32, бомбы до 24 т'],['Потолок','13 300 м'],['Крыло','Изменяемой стреловидности (20°–65°)']] },
  { id: 'su35', cat: 'air', tag: 'ВКС • 3D', name: 'Су-35С', model: './sukhoi_su-35_fighter_jet.glb', short: 'Сверхманёвренный многофункциональный истребитель поколения 4++ с двигателями с УВТ.', stats: [['34,5 т','Взлётная масса'],['1 чел.','Экипаж'],['2500 км/ч','Скорость'],['3600 км','Дальность']], specs: [['Двигатели','2 × АЛ-41Ф1С с управляемым вектором тяги'],['БРЛС','Н035 «Ирбис» (обнаружение до 400 км)'],['Вооружение','30-мм ГШ-30-1 + 12 точек подвески'],['Потолок','20 000 м']] },
  { id: 'mig35', cat: 'air', tag: 'ВКС • 3D', name: 'МиГ-35 (9.61)', model: './mig-35_9.61-compressed.glb', short: 'Новейший многофункциональный лёгкий истребитель поколения 4++ с РЛС «Жук-А».', stats: [['24,5 т','Взлётная масса'],['1–2 чел.','Экипаж'],['2400 км/ч','Скорость'],['3000 км','Дальность']], specs: [['Двигатели','2 × РД-33МК'],['Вооружение','30-мм ГШ-30-1 + 9 точек подвески'],['Нагрузка','до 6500 кг боевой нагрузки'],['Потолок','16 000 м']] },
  { id: 'su25', cat: 'air', tag: 'ВКС • 3D', name: 'Су-25 «Грач»', model: './su-25.glb', short: 'Бронированный дозвуковой штурмовик для непосредственной поддержки сухопутных войск.', stats: [['17,6 т','Взлётная масса'],['1 чел.','Экипаж'],['950 км/ч','Скорость'],['1950 км','Дальность']], specs: [['Бронирование','Титановая бронекабина пилота'],['Вооружение','30-мм ГШ-30-2 + 10 точек подвески (до 4400 кг)'],['Двигатели','2 × Р-195'],['Потолок','7000 м']] },
  { id: 'il76', cat: 'air', tag: 'ВКС • 3D', name: 'Ил-76МД', model: './il-76.glb', short: 'Тяжёлый военно-транспортный самолёт для десантирования техники, грузов и личного состава.', stats: [['190 т','Взлётная масса'],['50 т','Грузоподъёмность'],['800 км/ч','Скорость'],['4400 км','Дальность с грузом']], specs: [['Двигатели','4 × Д-30КП-2'],['Десантирование','до 126 парашютистов или 3 БМД'],['Размах крыла','50,5 м'],['Потолок','12 000 м']] },
  { id: 'mi24', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-24П / В', model: './mi24.glb', short: 'Транспортно-боевой вертолёт («Крокодил») с бронированной кабиной и десантным отсеком.', stats: [['11,5 т','Взлётная масса'],['2+8 чел.','Экипаж/Десант'],['335 км/ч','Скорость'],['450 км','Дальность']], specs: [['Вооружение','ПТУР «Штурм/Атака», блоки НАР С-8, пушка/пулемёт'],['Двигатели','2 × ТВ3-117ВМА (по 2200 л.с.)'],['Потолок','4950 м'],['Особенности','Перевозка до 8 десантников']] },
  { id: 'mi8', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-8АМТШ «Терминатор»', model: './mi-8amtsh_transport__russian_army_warno_mod.glb', short: 'Военно-транспортный штурмовой вертолёт с усиленным вооружением и бронезащитой.', stats: [['13 т','Взлётная масса'],['3+26 чел.','Экипаж/Десант'],['250 км/ч','Скорость'],['610 км','Дальность']], specs: [['Вооружение','ПТУР «Атака/Штурм», НАР С-8, пулемёты'],['Двигатели','2 × ВК-2500'],['Грузоподъёмность','4000 кг в кабине или на подвеске'],['Потолок','6000 м']] },
  { id: 's400pu', cat: 'ad', tag: 'ПВО • 3D', name: 'С-400 «Триумф» (ПУ 5П85СМ2)', model: './s-400_tractor_truck__russian_army_warno_mod.glb', short: 'Самоходная пусковая установка зенитной ракетной системы большой и средней дальности.', stats: [['до 400 км','Дальность цели'],['до 30 км','Высота цели'],['4 шт.','Ракеты на ПУ'],['60 км/ч','Скорость марша']], specs: [['Ракеты','48Н6Е3, 40Н6Е, 9М96Е2'],['Шасси','БАЗ-64022 (6×6)'],['Время развёртывания','5 минут'],['Одновременный обстрел','до 80 целей системой']] },
  { id: 's400radar', cat: 'ad', tag: 'ПВО • 3D', name: 'С-400 • РЛС подсветки 92Н6Е', model: './s-400_92n6_radar__russian_army_warno_mod.glb', short: 'Многофункциональная радиолокационная станция наведения ракет комплекса С-400 «Триумф».', stats: [['до 400 км','Дальность РЛС'],['до 100','Сопровождаемых целей'],['МЗКТ-7930','Шасси'],['5 мин','Развёртывание']], specs: [['Антенна','Фазированная антенная решётка (ФАР)'],['Шасси','МЗКТ-7930 (8×8)'],['Наведение','Одновременное наведение до 12 ракет'],['Помехозащищённость','Высокая в сложной РЭБ-обстановке']] },
  { id: 's350', cat: 'ad', tag: 'ПВО • 3D', name: 'С-350 «Витязь» (ПУ 50П6А)', model: './s-350_vityaz_tel__russian_army_warno_mod.glb', short: 'Новейший зенитный ракетный комплекс средней дальности с увеличенным боекомплектом на одной ПУ.', stats: [['до 120 км','Дальность цели'],['12 шт.','Ракет на ПУ'],['до 30 км','Высота цели'],['60 км/ч','Скорость']], specs: [['Боекомплект','12 ЗУР 9М96Е2 / 9М100 вертикального старта'],['Шасси','БАЗ-69092 (8×8)'],['Режим работы','Полностью автоматический'],['Цели','Самолёты, БПЛА, крылатые и баллистические ракеты']] },
  { id: 'bukm3', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРК «Бук-М3» (СОУ 9А317М)', model: './buk-m3_sam_telar__russian_army_warno_mod.glb', short: 'Войсковой зенитный ракетный комплекс средней дальности с 6 ракетами в транспортно-пусковых контейнерах.', stats: [['до 70 км','Дальность цели'],['до 35 км','Высота цели'],['6 шт.','Ракет на СОУ'],['70 км/ч','Скорость']], specs: [['Ракеты','9М317М в герметичных ТПК'],['Одновременный обстрел','до 6 целей одной установкой'],['Шасси','Гусеничное ГМ-5969'],['Вероятность поражения','0,999 по аэродинамическим целям']] },
  { id: 'pantsir', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРПК «Панцирь-С1»', model: './pantsir-s1_spaagm__russian_army_warno_mod.glb', short: 'Самоходный зенитный ракетно-пушечный комплекс ближнего действия для прикрытия объектов и ПВО.', stats: [['до 20 км','Дальность ЗУР'],['до 15 км','Высота цели'],['12 ЗУР','Ракеты'],['5000 выстр/м','Темп пушек']], specs: [['Ракетное вооружение','12 ЗУР 57Э6-Е'],['Пушечное вооружение','2 × 30-мм двуствольных автомата 2А38М (1400 снарядов)'],['Шасси','КамАЗ-6560 (8×8)'],['Время реакции','4–6 секунд']] }
];
let currentItem = items[0];
let slideIdx = 0;

window.showHome = function(filter = 'all') {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('tank-page').style.display = 'none';
  
  const bc = document.getElementById('home-bc');
  const names = {
    all: 'Каталог техники РособоронЧПТК',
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
                 <div style="color:#00ffa3; font-size:12px; font-weight:900; letter-spacing:1.5px; margin-bottom:8px;">3D-МОДЕЛЬ ГОТОВА</div>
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
        <p style="margin: 0; color: #c2bfb4;">Раздел каталога «РособоронЧПТК» готов к наполнению. Новые модели техники будут добавлены в следующих обновлениях.</p>
      </div>
    `;
  }
  window.scrollTo(0, 0);
};

window.openTank = function(id) {
  const d = items.find(x => x.id === id) || items[0];
  currentItem = d;

  document.getElementById('home-page').style.display = 'none';
  document.getElementById('tank-page').style.display = 'block';
  document.getElementById('bc-name').innerText = d.name;
  document.getElementById('t-title').innerText = d.name;
  document.getElementById('t-short').innerText = d.short;

  const heroRight = document.querySelector('.hero-right');
  if (heroRight) {
    if (d.hero) {
      heroRight.innerHTML = `<img id="t-hero-img" src="${d.hero}" alt="${d.name}" style="width:100%; max-height:390px; object-fit:contain; filter:drop-shadow(0 20px 30px rgba(0,0,0,0.85));">`;
    } else {
      heroRight.innerHTML = `
        <div style="height:340px; border:1px solid #00ffa3; background:#090d0a; position:relative;">
          <model-viewer src="${d.model}" auto-rotate camera-controls interaction-prompt="none" shadow-intensity="1" exposure="1.2" style="width:100%; height:100%;"></model-viewer>
          <div style="position:absolute; bottom:10px; right:12px; color:#00ffa3; font-size:11px; font-weight:bold; text-transform:uppercase;">Интерактивное превью 3D</div>
        </div>
      `;
    }
  }

  document.getElementById('t-stats').innerHTML = d.stats.map(s =>
    `<div class="stat-card"><div class="stat-val">${s[0]}</div><div class="stat-lbl">${s[1]}</div></div>`
  ).join('');

  const sliderBox = document.querySelector('.slider-box');
  const galleryTitle = sliderBox ? sliderBox.previousElementSibling : null;
  if (d.photos && d.photos.length > 0) {
    if (sliderBox) sliderBox.style.display = 'block';
    if (galleryTitle) galleryTitle.style.display = 'block';
    slideIdx = 0;
    renderSlider();
  } else {
    if (sliderBox) sliderBox.style.display = 'none';
    if (galleryTitle) galleryTitle.style.display = 'none';
  }

  document.getElementById('t-desc').innerHTML = `<p class="desc-text">${d.short}</p>`;
  document.getElementById('t-table').innerHTML = d.specs.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');

  const btn3d = document.getElementById('open-3d');
  if (btn3d) btn3d.style.display = d.model ? 'inline-block' : 'none';
  window.scrollTo(0, 0);
};

function renderSlider() {
  const photos = currentItem.photos || [];
  if (!photos.length) return;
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
  const len = (currentItem.photos || []).length;
  if (!len) return;
  slideIdx = (slideIdx + dir + len) % len;
  renderSlider();
};

const modal = document.getElementById('viewer-modal');
const mvBox = document.getElementById('mv-container');

document.getElementById('open-3d').onclick = function() {
  const modelSrc = currentItem.model;
  if (!modelSrc) return;
  modal.style.display = 'block';

  const t80Hotspots = currentItem.id === 't80' ? `
    <button class="hotspot" slot="hotspot-turret" data-position="0m 1.75m 0.2m" data-normal="0m 1m 0m"><div class="card"><span class="title">Башня и прицел «Сосна-У»</span><ul><li><b>Броня:</b> Литая сталь + корундовые ячейки</li><li><b>Прицел:</b> «Сосна-У» (тепловизор, АСЦ до 5000 м)</li></ul></div></button>
    <button class="hotspot" slot="hotspot-gun" data-position="0m 1.45m 2.6m" data-normal="0m 1m 0m"><div class="card"><span class="title">125-мм пушка 2А46М-4</span><ul><li><b>Боекомплект:</b> 45 выстрелов (28 в МЗ)</li><li><b>Снаряды:</b> БОПС «Свинец-1/2», ПТУР «Инвар»</li></ul></div></button>
    <button class="hotspot" slot="hotspot-hull" data-position="0m 1.1m -1.8m" data-normal="0m 1m 0m"><div class="card"><span class="title">Корпус, борта и ГТД-1250</span><ul><li><b>Лоб / Борт:</b> 5-слойная ВЛД / 80-мм борт + экраны</li><li><b>Двигатель:</b> ГТД-1250 (1250 л.с.)</li></ul></div></button>
    <button class="hotspot" slot="hotspot-era" data-position="1.35m 0.95m 0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Встроенная ДЗ «Реликт»</span><ul><li><b>Элементы:</b> 4С23 и 4С24</li><li><b>Защита:</b> Снижает пробитие БОПС до 50%</li></ul></div></button>
    <button class="hotspot" slot="hotspot-tracks" data-position="1.4m 0.45m -0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Ходовая часть с РМШ</span><ul><li><b>Трансмиссия:</b> 4 вперёд / 1 назад</li></ul></div></button>
    <button class="hotspot" slot="hotspot-mg" data-position="-0.45m 2.25m -0.15m" data-normal="0m 1m 0m"><div class="card"><span class="title">12,7-мм пулемёт НСВТ «Утёс»</span><ul><li><b>Скорострельность:</b> 700–800 выстр./мин</li></ul></div></button>
    <button class="hotspot" slot="hotspot-slat" data-position="0m 1.15m -3.3m" data-normal="0m 0m -1m"><div class="card"><span class="title">Решётчатые экраны</span><ul><li><b>Назначение:</b> Защита кормы и МТО от РПГ и ПТУР</li></ul></div></button>
  ` : '';

  mvBox.innerHTML = `
    <div id="custom-loader" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:300px; text-align:center; background:rgba(9,13,10,0.95); padding:22px; border:1px solid #00ffa3; z-index:200; box-shadow:0 0 30px rgba(0,255,163,0.3);">
      <div id="prog-text" style="color:#00ffa3; font-size:13px; font-weight:bold; margin-bottom:12px; text-transform:uppercase; letter-spacing:1px;">Загрузка 3D-модели: 0%</div>
      <div style="width:100%; height:6px; background:#1b2b23; overflow:hidden;">
        <div id="update-bar" style="width:5%; height:100%; background:#00ffa3; transition:width 0.15s;"></div>
      </div>
    </div>

    <model-viewer id="mv-full" src="${modelSrc}" camera-controls shadow-intensity="1" exposure="1.2" style="width:100%;height:100%;background:radial-gradient(circle,#172b20 0%,#070a08 100%);">
      ${t80Hotspots}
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
