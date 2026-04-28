// ========== МАРШРУТЫ (12 штук) ==========
const allRoutes = [
    { id: 1, name: "Золотое кольцо России", country: "Россия", days: 7, price: 25000, type: "Культурный", region: "europe", image: "images/ZolotoeKolco.jpg", rating: 4.8, description: "Древние города России: Сергиев Посад, Переславль-Залесский, Ростов Великий, Ярославль, Кострома, Суздаль, Владимир.", included: ["Проживание в отелях 3*", "Завтраки", "Трансферы", "Экскурсии", "Поддержка гида"], program: ["Сергиев Посад", "Переславль-Залесский", "Ростов Великий", "Ярославль", "Кострома", "Суздаль", "Владимир"] },
    { id: 2, name: "Париж и замки Луары", country: "Франция", days: 8, price: 65000, type: "Культурный", region: "europe", image: "images/Zamki.jpg", rating: 4.9, description: "Романтический Париж и величественные замки долины Луары.", included: ["Авиабилеты", "Отели 4*", "Завтраки", "Экскурсии", "Трансферы"], program: ["Париж: Эйфелева башня", "Лувр и Нотр-Дам", "Версаль", "Замок Шамбор", "Замок Шенонсо", "Замок Амбуаз", "Свободный день", "Вылет"] },
    { id: 3, name: "Токио — Киото — Осака", country: "Япония", days: 10, price: 120000, type: "Городской", region: "asia", image: "images/Kioto.webp", rating: 4.9, description: "Путешествие по трём главным городам Японии.", included: ["Авиабилеты", "Отели 3-4*", "Завтраки", "JR Pass", "Экскурсии"], program: ["Токио: Сибуя", "Токио: Асакуса", "Токио: Акихабара", "Токио: Disneyland", "Киото: храмы", "Киото: гейши", "Киото: Фусими", "Осака: замок", "Осака: еда", "Вылет"] },
    { id: 4, name: "Запад США: парки и каньоны", country: "США", days: 12, price: 150000, type: "Природа", region: "america", image: "images/Kanyoni.webp", rating: 4.7, description: "Национальные парки США: Гранд-Каньон, Йеллоустоун, Зайон.", included: ["Авиабилеты", "Отели", "Завтраки", "Аренда авто", "Карты парков"], program: ["Лас-Вегас", "Зайон", "Брайс-Каньон", "Гранд-Каньон", "Гранд-Каньон", "Монумент Вэлли", "Моаб", "Каньонлендс", "Солт-Лейк-Сити", "Йеллоустоун", "Йеллоустоун", "Вылет"] },
    { id: 5, name: "Италия: Рим — Флоренция — Венеция", country: "Италия", days: 9, price: 70000, type: "Культурный", region: "europe", image: "images/Florencia.webp", rating: 4.8, description: "Три жемчужины Италии: Рим, Флоренция, Венеция.", included: ["Авиабилеты", "Отели 4*", "Завтраки", "Билеты на поезда", "Экскурсии"], program: ["Рим: Колизей", "Рим: Ватикан", "Рим: фонтаны", "Флоренция: Давид", "Флоренция: собор", "Флоренция: Уффици", "Венеция: каналы", "Венеция: Сан-Марко", "Вылет"] },
    { id: 6, name: "Таиланд: Бангкок и острова", country: "Таиланд", days: 14, price: 95000, type: "Пляжный", region: "asia", image: "images/Bangkok.webp", rating: 4.6, description: "Экзотический Таиланд: Бангкок, Пхукет, Пхи-Пхи, Краби.", included: ["Авиабилеты", "Отели 4*", "Завтраки", "Перелёты между островами", "Экскурсии"], program: ["Бангкок", "Бангкок", "Аютия", "Пхукет", "Пхукет", "Пхи-Пхи", "Краби", "Краби", "Краби", "Краби", "Бангкок", "Бангкок", "Бангкок", "Вылет"] },
    { id: 7, name: "Лондон и Шотландия", country: "Великобритания", days: 10, price: 85000, type: "Культурный", region: "europe", image: "images/london.webp", rating: 4.7, description: "Лондон, Эдинбург, озеро Лох-Несс.", included: ["Авиабилеты", "Отели 3-4*", "Завтраки", "Трансферы", "Экскурсии"], program: ["Лондон: Биг-Бен", "Лондон: Тауэр", "Лондон: музеи", "Поезд в Эдинбург", "Эдинбург: замок", "Шотландское высокогорье", "Лох-Несс", "Глазго", "Возвращение в Лондон", "Вылет"] },
    { id: 8, name: "Дубай и Абу-Даби", country: "ОАЭ", days: 7, price: 80000, type: "Городской", region: "asia", image: "images/Dubai.jpg", rating: 4.8, description: "Роскошь и современность ОАЭ.", included: ["Авиабилеты", "Отели 5*", "Завтраки", "Трансферы", "Экскурсии"], program: ["Дубай: Бурдж-Халифа", "Дубай: аквапарк", "Дубай: сафари", "Абу-Даби: мечеть", "Абу-Даби: Лувр", "Феррари-Уорлд", "Вылет"] },
    { id: 9, name: "Бали: райский остров", country: "Индонезия", days: 12, price: 110000, type: "Пляжный", region: "asia", image: "images/bali.jpg", rating: 4.9, description: "Пляжи, храмы и джунгли Бали.", included: ["Авиабилеты", "Виллы", "Завтраки", "Трансферы", "Экскурсии"], program: ["Кута", "Семиньяк", "Убуд", "Убуд: храмы", "Танах Лот", "Вулкан Батур", "Нуса-Дуа", "Остров Ченинган", "Свободный день", "Свободный день", "Свободный день", "Вылет"] },
    { id: 10, name: "Норвегия: фьорды", country: "Норвегия", days: 8, price: 95000, type: "Природа", region: "europe", image: "images/norvegia.webp", rating: 4.8, description: "Красивейшие фьорды Норвегии.", included: ["Авиабилеты", "Отели", "Завтраки", "Паромы", "Экскурсии"], program: ["Осло", "Берген", "Согне-фьорд", "Гейрангер-фьорд", "Тролльярд", "Олесунн", "Возвращение в Осло", "Вылет"] },
    { id: 11, name: "Португалия: Лиссабон и Алгарве", country: "Португалия", days: 9, price: 55000, type: "Пляжный", region: "europe", image: "images/portugalia.webp", rating: 4.7, description: "Солнечная Португалия.", included: ["Авиабилеты", "Отели 3-4*", "Завтраки", "Трансферы", "Экскурсии"], program: ["Лиссабон", "Лиссабон", "Синтра", "Кашкайш", "Алгарве", "Алгарве", "Алгарве", "Лиссабон", "Вылет"] },
    { id: 12, name: "Марокко: Марракеш и Сахара", country: "Марокко", days: 10, price: 65000, type: "Культурный", region: "asia", image: "images/maroko.jpg", rating: 4.6, description: "Экзотическое Марокко.", included: ["Авиабилеты", "Риады", "Завтраки", "Трансферы", "Экскурсии"], program: ["Марракеш", "Марракеш", "Сады Мажорель", "Пустыня Сахара", "Сахара: лагерь", "Возвращение", "Фес", "Фес", "Касабланка", "Вылет"] }
];

// ========== ПОПУЛЯРНЫЕ НАПРАВЛЕНИЯ ==========
const destinationsData = [
    { id: 1, name: "Рим", country: "Италия", price: 45000, image: "https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg", rating: 4.8, tag: "🇮🇹" },
    { id: 2, name: "Париж", country: "Франция", price: 52000, image: "https://images.pexels.com/photos/1619299/pexels-photo-1619299.jpeg", rating: 4.9, tag: "🇫🇷" },
    { id: 3, name: "Токио", country: "Япония", price: 89000, image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg", rating: 4.9, tag: "🇯🇵" },
    { id: 4, name: "Нью-Йорк", country: "США", price: 75000, image: "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg", rating: 4.7, tag: "🇺🇸" },
    { id: 5, name: "Бангкок", country: "Таиланд", price: 35000, image: "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg", rating: 4.6, tag: "🇹🇭" },
    { id: 6, name: "Стамбул", country: "Турция", price: 28000, image: "https://images.pexels.com/photos/356844/pexels-photo-356844.jpeg", rating: 4.7, tag: "🇹🇷" }
];

// ========== ОТЕЛИ ==========
const allHotels = [
    { id: 1, name: "Гранд Отель Европа", city: "Санкт-Петербург", price: 8500, rating: 4.8, image: "images/отель1.jpg", type: "hotel", amenities: ["Wi-Fi", "Завтрак", "СПА"] },
    { id: 2, name: "Ritz Paris", city: "Париж", price: 45000, rating: 4.9, image: "images/otel2.jpg", type: "hotel", amenities: ["Wi-Fi", "Завтрак", "СПА", "Бассейн"] },
    { id: 3, name: "Park Hyatt Tokyo", city: "Токио", price: 35000, rating: 4.9, image: "images/otel3.webp", type: "hotel", amenities: ["Wi-Fi", "Завтрак", "СПА", "Вид на город"] },
    { id: 4, name: "The Ritz-Carlton Moscow", city: "Москва", price: 28000, rating: 4.8, image: "images/otel4.webp", type: "hotel", amenities: ["Wi-Fi", "Завтрак", "СПА"] },
    { id: 5, name: "Hostel Italia", city: "Рим", price: 1500, rating: 4.3, image: "images/otel5.jpg", type: "hostel", amenities: ["Wi-Fi", "Общая кухня"] },
    { id: 6, name: "Sunset Beach Villa", city: "Пхукет", price: 12000, rating: 4.7, image: "images/otel6.jpg", type: "villa", amenities: ["Wi-Fi", "Бассейн", "Завтрак", "Кондиционер"] },
    { id: 7, name: "The Savoy London", city: "Лондон", price: 38000, rating: 4.9, image: "images/otel7.jpg", type: "hotel", amenities: ["Wi-Fi", "Завтрак", "СПА", "Ресторан"] },
    { id: 8, name: "Luxury Apartment Central", city: "Барселона", price: 18000, rating: 4.6, image: "images/otel8.jpg", type: "apart", amenities: ["Wi-Fi", "Кухня", "Кондиционер"] }
];

// ========== ОТЗЫВЫ ==========
const reviewsData = [
    { id: 1, user: "Анна Смирнова", rating: 5, text: "Отличный сервис! Помогли организовать поездку в Париж. Всё было на высшем уровне!", avatar: "https://randomuser.me/api/portraits/women/1.jpg", date: "15.01.2025", routeId: 2 },
    { id: 2, user: "Михаил Петров", rating: 4, text: "Удобный планировщик, много полезной информации. В целом всё отлично.", avatar: "https://randomuser.me/api/portraits/men/1.jpg", date: "10.01.2025", routeId: 1 },
    { id: 3, user: "Елена Козлова", rating: 5, text: "Лучший сайт для планирования путешествий! Пользуюсь уже год, очень довольна.", avatar: "https://randomuser.me/api/portraits/women/2.jpg", date: "05.01.2025", routeId: 3 },
    { id: 4, user: "Дмитрий Иванов", rating: 5, text: "Япония - мечта сбылась! Маршрут составлен идеально.", avatar: "https://randomuser.me/api/portraits/men/2.jpg", date: "20.12.2024", routeId: 3 },
    { id: 5, user: "Ольга Сидорова", rating: 4, text: "Хороший сервис, но хотелось бы больше отелей с бассейнами.", avatar: "https://randomuser.me/api/portraits/women/3.jpg", date: "18.12.2024", routeId: 5 },
    { id: 6, user: "Сергей Николаев", rating: 5, text: "США - невероятно! Каньоны впечатляют!", avatar: "https://randomuser.me/api/portraits/men/3.jpg", date: "12.12.2024", routeId: 4 }
];

// ========== ГОРЯЩИЕ ТУРЫ ==========
const hotToursData = [
    { name: "Таиланд, Пхукет", price: "от 45 000 ₽", image: "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg" },
    { name: "Италия, Рим", price: "от 32 000 ₽", image: "https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg" },
    { name: "Турция, Анталья", price: "от 28 000 ₽", image: "https://images.pexels.com/photos/356844/pexels-photo-356844.jpeg" },
    { name: "ОАЭ, Дубай", price: "от 55 000 ₽", image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg" }
];

// ========== БЛОГ (СТАТЬИ) ==========
const blogPosts = [
    { id: 1, title: "10 мест, которые нужно посетить в 2026 году", preview: "Собрали для вас самые актуальные направления...", image: "https://images.pexels.com/photos/2104742/pexels-photo-2104742.jpeg", date: "01.03.2026", author: "Марина Волкова" },
    { id: 2, title: "Как сэкономить на авиабилетах: 5 проверенных способов", preview: "Рассказываем, когда и где лучше покупать билеты...", image: "https://images.pexels.com/photos/278744/pexels-photo-278744.jpeg", date: "25.02.2026", author: "Алексей Смирнов" },
    { id: 3, title: "Путешествие с ручной кладью: что нужно знать", preview: "Как упаковать всё необходимое в маленькую сумку...", image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg", date: "20.02.2026", author: "Елена Петрова" },
    { id: 4, title: "Гастрономический гид по Азии", preview: "Что попробовать в Таиланде, Вьетнаме и Японии...", image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg", date: "15.02.2026", author: "Марина Волкова" },
    { id: 5, title: "Один день в Риме: маршрут для туриста", preview: "Как увидеть главные достопримечательности за 24 часа...", image: "https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg", date: "10.02.2026", author: "Дмитрий Козлов" },
    { id: 6, title: "Страховка для путешествий: нужна или нет?", preview: "Разбираемся, когда без страховки не обойтись...", image: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg", date: "05.02.2026", author: "Алексей Смирнов" }
];