
const toursData = [
    { id: 1, name: "Сочи, Россия", price: 35000, type: "russia", img: "imges/sochi.png", description: "Отдых на черноморском побережье", features: ["Проживание в отеле 4*", "Питание по системе полупансион", "Авиаперелёт включён", "Трансфер из аэропорта"] },
    { id: 2, name: "Стамбул, Турция", price: 55000, type: "turkey", img: "imges/stanbul.png", description: "Экскурсионный тур", features: ["Проживание в отеле 3*", "Завтраки", "Авиаперелёт включён"] },
    { id: 3, name: "Дубай, ОАЭ", price: 89000, type: "uae", img: "imges/dubai.png", description: "Шопинг и роскошь", features: ["Проживание в отеле 5*", "Завтраки", "Авиаперелёт включён", "Трансфер из аэропорта"] },
    { id: 4, name: "Байкал, Россия", price: 42000, type: "russia", img: "imges/baikal.png", description: "Путешествие к самому глубокому озеру", features: ["Проживание в гостинице", "Завтраки", "Экскурсионная программа"] },
    { id: 5, name: "Анталья, Турция", price: 48000, type: "turkey", img: "imges/antalia.png", description: "Пляжный отдых", features: ["Проживание в отеле 4*", "All Inclusive", "Авиаперелёт включён", "Трансфер из аэропорта"] },
    { id: 6, name: "Абу-Даби, ОАЭ", price: 95000, type: "uae", img: "imges/abu.png", description: "Лувр и Феррари-Ворлд", features: ["Проживание в отеле 5*", "Завтраки", "Авиаперелёт включён"] },
    { id: 7, name: "Гагра, Абхазия", price: 25000, type: "abkhazia", img: "imges/gagra.png", description: "Бюджетный отдых", features: ["Проживание в гостинице", "Завтраки", "Трансфер из аэропорта"] },
    { id: 8, name: "Казань, Россия", price: 28000, type: "russia", img: "imges/kazan.png", description: "Экскурсии по столице Татарстана", features: ["Проживание в отеле 3*", "Завтраки", "Экскурсионная программа"] },
    { id: 9, name: "Шарм-эль-Шейх, Египет", price: 65000, type: "egypt", img: "imges/harm.png", description: "Дайвинг и пляжный отдых", features: ["Проживание в отеле 4*", "All Inclusive", "Авиаперелёт включён"] },
    { id: 10, name: "Кавказские Минеральные Воды, Россия", price: 30000, type: "russia", img: "imges/kvz.png", description: "Лечебные туры и горный воздух", features: ["Проживание в санатории", "Питание по системе полупансион"] },
    { id: 11, name: "Пхукет, Таиланд", price: 120000, type: "thailand", img: "imges/phuket.png", description: "Экзотический отдых в тропиках", features: ["Проживание в отеле 4*", "All Inclusive", "Авиаперелёт включён"] },
    { id: 12, name: "Санкт-Петербург, Россия", price: 32000, type: "russia", img: "imges/spb.png", description: "Культурная столица России", features: ["Проживание в отеле 3*", "Завтраки", "Экскурсионная программа"] },
    { id: 13, name: "Барселона, Испания", price: 78000, type: "spain", img: "imges/barselona.png", description: "Гауди, море и солнце", features: ["Проживание в отеле 4*", "Завтраки", "Авиаперелёт включён"] },
    { id: 14, name: "Алтай, Россия", price: 38000, type: "russia", img: "imges/altai.png", description: "Активный отдых в горах", features: ["Проживание на турбазе", "Питание по системе полупансион", "Экскурсионная программа"] },
    { id: 15, name: "Кипр, остров", price: 72000, type: "cyprus", img: "imges/kipr.png", description: "Отдых на Средиземном море", features: ["Проживание в отеле 4*", "All Inclusive", "Авиаперелёт включён"] }
];


const teamData = [
    { name: "Таганова Марина", position: "Генеральный директор", department: "Администрация", phone: "+7 (343) 378-73-33", email: "m.taganova@moretravel.ru" },
    { name: "Чаринцева Наталья", position: "Финансовый директор", department: "Бухгалтерия", phone: "+7 (343) 378-73-33 доб. 113", email: "charintseva@moretravel.ru" },
    { name: "Куприш Кира", position: "Бухгалтер", department: "Бухгалтерия", phone: "+7 (343) 378-73-33 доб. 124", email: "k.kuprash@moretravel.ru" },
    { name: "Топоркова Алёна", position: "Заместитель директора по развитию", department: "Коммерческий отдел", phone: "+7 (343) 378-73-33 доб. 117", email: "a.toporkova@moretravel.ru" },
    { name: "Залилова Надежда", position: "Коммерческий директор", department: "Коммерческий отдел", phone: "+7 (343) 378-73-33 доб. 134", email: "n.zalilova@moretravel.ru" },
    { name: "Князькова Ирина", position: "Руководитель отдела бронирования", department: "Отдел бронирования", phone: "+7 (343) 378-73-33 доб. 108", email: "reservation@moretravel.ru" },
    { name: "Джураева Елена", position: "Менеджер по бронированию", department: "Коммерческий отдел", phone: "+7 (343) 378-73-33 доб. 139", email: "e.dzhuraeva@moretravel.ru" },
    { name: "Юрина Татьяна", position: "Менеджер отдела по работе с агентствами", department: "Отдел по работе с агентствами", phone: "+7 (343) 378-73-33 доб. 121", email: "moretravel@moretravel.ru" },
    { name: "Седых Екатерина", position: "Руководитель отдела продаж", department: "Отдел продаж", phone: "+7 (343) 378-73-33 доб. 122", email: "rus2@moretravel.ru" },
    { name: "Муспак Татьяна", position: "Менеджер по бронированию", department: "Отдел продаж", phone: "+7 (343) 378-73-33 доб. 135", email: "t.muspak@moretravel.ru" }
];


function renderTourCard(tour) {
    return `
        <div class="tour-card">
            <img src="${tour.img}" alt="${tour.name}">
            <div class="tour-info">
                <h3>${tour.name}</h3>
                <div class="country">${tour.description}</div>
                <div class="tour-price">${tour.price.toLocaleString()} ₽</div>
                <a href="tour-detail.html?id=${tour.id}" class="btn btn-accent" style="display:inline-block; padding:8px 20px; font-size:0.85rem;">Подробнее</a>
            </div>
        </div>
    `;
}