const track = document.querySelector('.services-track');
const leftBtn = document.querySelector('.arrow.left');
const rightBtn = document.querySelector('.arrow.right');

const cards = document.querySelectorAll('.service-card');

const popup = document.getElementById('popup');
const popupImg = document.getElementById('popup-img');
const close = document.querySelector('.close');

let position = 0;
const cardWidth = 340;
const visibleCards = 3;
const totalCards = cards.length;

/* СЛАЙДЕР */

let currentIndex = 0;

function updateSlider() {

    const card = document.querySelector('.service-card');

    const cardWidth =
        card.offsetWidth +
        parseInt(getComputedStyle(track).gap || 0);

    track.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;
}

rightBtn.addEventListener('click', () => {

    const cardsVisible =
        Math.floor(
            document.querySelector('.services-viewport').offsetWidth /
            document.querySelector('.service-card').offsetWidth
        );

    const maxIndex =
        cards.length - cardsVisible;

    if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
    }

});

leftBtn.addEventListener('click', () => {

    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }

});

window.addEventListener('resize', updateSlider);

updateSlider();

/* POPUP */

cards.forEach(card => {
    card.addEventListener('click', () => {
        popupImg.src = card.dataset.img;
        popup.classList.add('show');
    });
});

close.addEventListener('click', () => {
    popup.classList.remove('show');
});

popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('show');
    }
});

/* ===== НОВОСТИ ===== */

const newsData = [

    {
        date: '24 апреля 2026',
        title: '“ТНС энерго НН” раскрывает потенциал молодых специалистов',
        text: 'Компания запустила новую программу поддержки молодых специалистов и студентов энергетических направлений.'
    },

    {
        date: '23 апреля 2026',
        title: 'Новый сервис для передачи показаний',
        text: 'Теперь жители Нижегородской области могут передавать показания ещё быстрее через мобильное приложение.'
    },

    {
        date: '22 апреля 2026',
        title: 'Развитие инфраструктуры зарядных станций',
        text: 'Компания расширяет сеть электрических зарядных станций в регионе.'
    },

    {
        date: '21 апреля 2026',
        title: 'Обновление клиентских сервисов',
        text: 'Были улучшены онлайн-сервисы для физических и юридических лиц.'
    },

    {
        date: '20 апреля 2026',
        title: 'Новые проекты энергоснабжения',
        text: 'Компания начала реализацию новых энергетических проектов.'
    }

];

const newsContainer = document.getElementById('news-container');

/* СОЗДАНИЕ НОВОСТЕЙ */

newsData.forEach(news => {

    const item = document.createElement('div');
    item.classList.add('news-item');

    item.innerHTML = `
        <div class="news-date">${news.date}</div>

        <div class="news-content">
            <p>${news.title}</p>
        </div>
    `;

    /* POPUP */

    item.addEventListener('click', () => {

        document.getElementById('news-popup-date').textContent = news.date;

        document.getElementById('news-popup-title').textContent = news.title;

        document.getElementById('news-popup-text').textContent = news.text;

        document.getElementById('news-popup').classList.add('show');

    });

    newsContainer.appendChild(item);

});

/* СКРЫТИЕ */

const showMoreBtn = document.getElementById('show-more');

showMoreBtn.addEventListener('click', function(e) {

    e.preventDefault();

    newsContainer.classList.toggle('is-collapsed');

    /* меняем текст */

    if (newsContainer.classList.contains('is-collapsed')) {

        showMoreBtn.textContent = 'ещё новости';

    } else {

        showMoreBtn.textContent = 'скрыть новости';

    }

});

/* ЗАКРЫТИЕ POPUP */

const newsPopup = document.getElementById('news-popup');

document.querySelector('.news-close').addEventListener('click', () => {

    newsPopup.classList.remove('show');

});

newsPopup.addEventListener('click', (e) => {

    if (e.target === newsPopup) {

        newsPopup.classList.remove('show');

    }

});