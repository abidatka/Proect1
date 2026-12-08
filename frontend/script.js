// 1. ИНИЦИАЛИЗАЦИЯ КАРТЫ ДАГЕСТАНА
const map = L.map('map', { zoomControl: false }).setView([42.55, 47.15], 8);
L.control.zoom({ position: 'bottomright' }).addTo(map);

const mapLayers = {
    ethno: L.tileLayer('https://{s}about:sanitized{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap'
    }),
    relief: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenTopoMap'
    }),
    satellite: L.tileLayer('https://arcgisonline.com{z}/{y}/{x}', {
        attribution: '© Esri'
    })
};

let activeTileLayer = mapLayers.ethno.addTo(map);

// Ключевые точки на карте Дагестана
const mapPoints = [
    { name: 'Сулакский каньон', coords: [43.0186, 46.8275], info: 'Глубина 1920 м • Смотровая площадка Дубки' },
    { name: 'Аул-призрак Гамсутль', coords: [42.3031, 46.9961], info: 'Высота 1418 м • Древний горный аул' },
    { name: 'Хунзах и водопад Тобот', coords: [42.5539, 46.7167], info: 'Водопад 70 м • Сердце Аварии' },
    { name: 'Аул Кубачи', coords: [42.0942, 47.5964], info: 'Центр художественной обработки серебра' },
    { name: 'Махачкала • Гастротур', coords: [42.9831, 47.5047], info: 'Второй рынок, хинкал, даргинское чуду' },
    { name: 'Дербент • Цитадель Нарын-Кала', coords: [42.0578, 48.2889], info: 'Древнейший город России (более 2000 лет)' }
];

mapPoints.forEach(pt => {
    const marker = L.marker(pt.coords).addTo(map);
    marker.bindPopup(`<strong>${pt.name}</strong><br><span style="font-size:12px;">${pt.info}</span>`);
    marker.on('click', () => {
        document.getElementById('mapStatus').innerHTML = `◈ Выбрано: <strong>${pt.name}</strong> — ${pt.info}`;
    });
});

function setMapLayer(type, btn) {
    map.removeLayer(activeTileLayer);
    activeTileLayer = mapLayers[type].addTo(map);
    document.querySelectorAll('.layer-chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function flyToCoords(lat, lng, title) {
    map.flyTo([lat, lng], 13, { duration: 1.4 });
    document.getElementById('mapStatus').innerHTML = `◈ Маршрут на карте: <strong>${title}</strong>`;
}

function resetMap() {
    map.flyTo([42.55, 47.15], 8);
    document.getElementById('mapStatus').innerHTML = '◈ Обзорная карта Республики Дагестан';
}

// 2. ИСТОРИЧЕСКИЕ СПРАВКИ О ЕДЕ И КУЛЬТУРЕ
const historyFacts = {
    'Хинкал': {
        badge: '✦ История в тарелке',
        title: 'Аварский хинкал — символ единства горцев',
        text: 'Не путать с грузинскими хинкали! Это варёные в мясном бульоне кусочки теста, которые подаются отдельно от мяса с чесночным соусом и пиалой бульона. У каждого из 30 народов Дагестана — своя форма лепки.'
    },
    'Чуду': {
        badge: '✦ Кулинарная традиция',
        title: 'Даргинское чуду — закрытый пирог с душой гор',
        text: 'Тонкие лепёшки с мясом, картофелем, творогом или горной зеленью (крапивой и лебедой). Чуду жарят на сухой раскалённой сковороде и щедро смазывают топлёным маслом.'
    },
    'Урбеч': {
        badge: '✦ Древний рецепт',
        title: 'Урбеч — энергия горцев на каменных жерновах',
        text: 'Густая паста из перетёртых семян льна, тыквы или абрикосовых косточек. Горцы брали урбеч в походы через перевалы: две ложки с мёдом мгновенно восстанавливают силы.'
    },
    'Гамсутль': {
        badge: '✦ Легенды аулов',
        title: 'Гамсутль — аул, высеченный прямо в скале',
        text: 'В переводе с аварского означает «у подножия ханской башни». Аул был неприступной крепостью на высоте 1418 метров, куда вела лишь узкая горная тропа.'
    },
    'Каньон': {
        badge: '✦ Чудо природы',
        title: 'Сулакский каньон — глубже Гранд-Каньона в США',
        text: 'Его глубина достигает 1920 метров, а протяжённость — 53 километра. Бирюзовый цвет воде придают минеральные частицы горных пород.'
    }
};

function showFact(key) {
    const item = historyFacts[key];
    if (!item) return;
    document.getElementById('factBadge').innerText = item.badge;
    document.getElementById('factTitle').innerText = item.title;
    document.getElementById('factText').innerText = item.text;
}

function selectRecent(key, lat, lng) {
    showFact(key);
    flyToCoords(lat, lng, key);
}

// 3. ПОИСК ПО САЙТУ
function executeSearch() {
    const val = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!val) return;

    if (val.includes('чуду')) {
        showFact('Чуду');
        flyToCoords(42.9831, 47.5047, 'Где попробовать Даргинское чуду');
    } else if (val.includes('урбеч')) {
        showFact('Урбеч');
        flyToCoords(42.5539, 46.7167, 'Водяные мельницы Хунзаха');
    } else if (val.includes('хинкал') || val.includes('еда') || val.includes('поесть')) {
        showFact('Хинкал');
        flyToCoords(42.9831, 47.5047, 'Этно-кафе Махачкалы');
    } else if (val.includes('гамсутль') || val.includes('гуниб')) {
        showFact('Гамсутль');
        flyToCoords(42.3031, 46.9961, 'Аул-призрак Гамсутль');
    } else if (val.includes('каньон') || val.includes('сулак')) {
        showFact('Каньон');
        flyToCoords(43.0186, 46.8275, 'Сулакский каньон');
    } else if (val.includes('кубачи')) {
        flyToCoords(42.0942, 47.5964, 'Аул златокузнецов Кубачи');
    } else {
        document.getElementById('mapStatus').innerHTML = `◈ По запросу «${val}» найдены маршруты в горном Дагестане`;
    }
}

// 4. КАТЕГОРИИ И ОТРИСОВКА КАРТОЧЕК
const categoryData = {
    food: {
        heading: 'Гастрономические маршруты и кухня',
        cards: [
            { color: 'card-berry', pill: 'Хит • Кухня', rate: '★ 4.9', title: 'Вкус Страны гор: Хинкал и Чуду', desc: 'Дегустация блюд 5 народов Дагестана с историей каждого рецепта в гостях у горцев.', price: '4 500 ₽', coords: [42.9831, 47.5047] },
            { color: 'card-sky', pill: 'Дегустация', rate: '★ 5.0', title: 'Секреты Урбеча и горного мёда', desc: 'Посещение действующей водяной мельницы в горах, где перетирают лён и абрикосовую косточку.', price: '2 800 ₽', coords: [42.5539, 46.7167] },
            { color: 'card-ochre', pill: 'Мастер-класс', rate: '★ 4.9', title: 'Лепка Курзе с косичкой', desc: 'Кулинарный вечер в старинном доме Гуниба с горным чаем из самовара на шишках.', price: '3 200 ₽', coords: [42.3867, 46.9614] },
            { color: 'card-berry', pill: 'Южный Дагестан', rate: '★ 4.8', title: 'Лезгинский цкан и шах-плов', desc: 'Гастрономическое путешествие в древний Дербент с ужином в старом магале.', price: '4 100 ₽', coords: [42.0578, 48.2889] }
        ]
    },
    culture: {
        heading: 'Экскурсии по Дагестану и ремёсла',
        cards: [
            { color: 'card-berry', pill: 'Ремёсла • Этно', rate: '★ 4.9', title: 'Кубачи и Табасаранские ковры', desc: 'Секреты тысячелетней гравировки по серебру и ткачество орнамента «Древо жизни».', price: '4 800 ₽', coords: [42.0942, 47.5964] },
            { color: 'card-sky', pill: 'Природа • Хит', rate: '★ 5.0', title: 'Сулакский каньон и Чиркей', desc: 'Бирюзовая вода, смотровые площадки над пропастью и прогулка на катере.', price: '3 900 ₽', coords: [43.0186, 46.8275] },
            { color: 'card-ochre', pill: 'История • Горы', rate: '★ 4.9', title: 'Гамсутль и Гунибские башни', desc: 'Тропа к древнему аулу в облаках, легенды Кавказской войны и панорамы плато.', price: '4 200 ₽', coords: [42.3031, 46.9961] },
            { color: 'card-berry', pill: 'Древний город', rate: '★ 5.0', title: 'Дербент и крепость Нарын-Кала', desc: 'Прогулка по узким улочкам старых магалов и древнейшей мечети России.', price: '3 500 ₽', coords: [42.0578, 48.2889] }
        ]
    },
    hotels: {
        heading: 'Этно-отели и гостевые сакли в горах',
        cards: [
            { color: 'card-ochre', pill: 'Аул Чох • Вид на горы', rate: '★ 5.0', title: 'Этнодом в старинном ауле Чох', desc: 'Восстановленный горский дом XIX века с резными балконами и видом на террасы.', price: '6 500 ₽ / ночь', coords: [42.3208, 47.0319] },
            { color: 'card-sky', pill: 'Гуниб • Панорама', rate: '★ 4.9', title: 'Горный приют «Орлиное гнездо»', desc: 'Уютные номера на высоте 1500 метров с домашними завтраками из горного творога.', price: '5 200 ₽ / ночь', coords: [42.3867, 46.9614] },
            { color: 'card-berry', pill: 'Дербент • Старый город', rate: '★ 4.8', title: 'Бутик-отель в магалах Нарын-Калы', desc: 'Каменные своды, внутренний дворик с гранатовыми деревьями и восточное гостеприимство.', price: '5 800 ₽ / ночь', coords: [42.0578, 48.2889] },
            { color: 'card-ochre', pill: 'Хунзах • У водопада', rate: '★ 4.9', title: 'Гостевой дом у каньона Цолотль', desc: 'Тихий семейный дом в 5 минутах пешком от водопада Тобот с видом на плато.', price: '4 500 ₽ / ночь', coords: [42.5539, 46.7167] }
        ]
    },
    events: {
        heading: 'Афиша, фестивали и мастер-классы',
        cards: [
            { color: 'card-sky', pill: 'Выходные • Кубачи', rate: '★ 5.0', title: 'День открытых мастерских златокузнецов', desc: 'Демонстрация чернения по серебру и экскурсия в музей при комбинате.', price: '1 500 ₽', coords: [42.0942, 47.5964] },
            { color: 'card-berry', pill: 'Махачкала • Театр', rate: '★ 4.9', title: 'Вечер лезгинки и горских сказаний', desc: 'Выступление фольклорного ансамбля с живой музыкой на пандуре и зурне.', price: '1 200 ₽', coords: [42.9831, 47.5047] },
            { color: 'card-ochre', pill: 'Табасаран • Ремёсла', rate: '★ 4.9', title: 'Фестиваль ковроткачества в Хучни', desc: 'Знакомство с натуральными красителями из марены и мастер-класс у ткацкого станка.', price: '2 000 ₽', coords: [41.9589, 47.9497] },
            { color: 'card-sky', pill: 'Дербент • Вечер', rate: '★ 4.8', title: 'Огни древней цитадели Нарын-Кала', desc: 'Вечерняя экскурсия с фонарями по крепостным стенам с панорамой на Каспий.', price: '1 800 ₽', coords: [42.0578, 48.2889] }
        ]
    }
};

function switchCategory(catKey, btn) {
const data = categoryData[catKey];
if (!data) return;
document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
if (btn) btn.classList.add('active');
document.getElementById('gridHeading').innerText = data.heading;
const grid = document.getElementById('cardsGrid');
grid.innerHTML = '';
data.cards.forEach(card => {
const article = document.createElement('article');
article.className = `grid-card ${card.color}`;
article.onclick = () => openModal(card.title, card.desc, card.price, card.coords);
article.innerHTML = `


${card.pill}
${card.rate}

${card.title}
${card.desc}
${card.price}
Подробнее →

`;
grid.appendChild(article);
});
}
// Загружаем вкладку «еда» при старте
switchCategory('food', document.querySelector('.nav-tab.active'));
// 5. МОДАЛЬНОЕ ОКНО
function openModal(title, desc, price, coords) {
document.getElementById('modalTitle').innerText = title;
document.getElementById('modalDesc').innerText = desc;
document.getElementById('modalPrice').innerText = price;
const mapBtn = document.getElementById('modalMapBtn');
mapBtn.onclick = () => {
closeModal();
if (coords) flyToCoords(coords[0], coords[1], title);
};
document.getElementById('routeModal').classList.add('open');
}
function closeModal() {
document.getElementById('routeModal').classList.remove('open');
}
// 6. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (ДЕНЬ / НОЧЬ)
function toggleTheme() {
const isDark = document.body.classList.toggle('dark-theme');
document.getElementById('toggleThumb').innerText = isDark ? '☾' : '☀';
}
// 7. ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА (RU / EN)
let currentLang = 'ru';
function toggleLang() {
currentLang = currentLang === 'ru' ? 'en' : 'ru';
document.getElementById('langIndicator').innerText = currentLang.toUpperCase();
document.querySelectorAll('[data-ru]').forEach(el => {
el.innerText = el.getAttribute(`data-${currentLang}`);
});
const searchInput = document.getElementById('searchInput');
searchInput.placeholder = currentLang === 'ru'
? 'поиск (например: хинкал, чуду, гамсутль, кубачи)...'
: 'search (e.g., khinkal, chudu, gamsutl, kubachi)...';
}
