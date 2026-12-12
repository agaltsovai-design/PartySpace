// ============================================================
//  БАЗА ВОПРОСОВ И ОТВЕТОВ ДЛЯ ИГРЫ «100 к 1»
//  Источник: QUESTIONS_POOL из файла "100 к 1.html"
//
//  СТРУКТУРА ДАННЫХ:
//   questions[]: { id, question, normalized }
//     - каждому вопросу присвоен уникальный ID (q001..qNNN);
//     - normalized — нормализованный текст (нижний регистр, ё->е,
//       без пунктуации) для проверки уникальности при добавлении;
//     - повторный вопрос добавить нельзя (см. addQuestion).
//   answers[]:   { id, questionId, primary, normalized, points, alternatives }
//     - один ответ привязан ровно к одной карточке одного вопроса
//       (уникальность по questionId + normalized, см. addAnswer);
//     - primary        — основной вариант написания ответа;
//     - points         — корректные очки за ответ;
//     - alternatives   — список допустимых альтернативных написаний.
// ============================================================

const QUESTIONS_DB = {
  version: "1.0",

  // ---------------- ВОПРОСЫ ----------------
  questions: [
    { id: "q001", question: "Что берут на пляж?", normalized: "что берут на пляж" },
    { id: "q002", question: "Что делают перед сном?", normalized: "что делают перед сном" },
    { id: "q003", question: "Что есть в каждом доме?", normalized: "что есть в каждом доме" },
    { id: "q004", question: "Что дарят на день рождения?", normalized: "что дарят на день рождения" },
    { id: "q005", question: "Что носят зимой?", normalized: "что носят зимой" },
    { id: "q006", question: "Что едят на завтрак?", normalized: "что едят на завтрак" },
    { id: "q007", question: "Что берут в путешествие?", normalized: "что берут в путешествие" },
    { id: "q008", question: "Что делают в воскресенье?", normalized: "что делают в воскресенье" },
    { id: "q009", question: "Что есть в школе?", normalized: "что есть в школе" },
    { id: "q010", question: "Что нужно для свадьбы?", normalized: "что нужно для свадьбы" },
    { id: "q011", question: "Что берут в спортзал?", normalized: "что берут в спортзал" },
    { id: "q012", question: "Что делают в Новый год?", normalized: "что делают в новый год" },
    { id: "q013", question: "Что есть в офисе?", normalized: "что есть в офисе" },
    { id: "q014", question: "Что берут в поход?", normalized: "что берут в поход" },
    { id: "q015", question: "Что есть в ванной?", normalized: "что есть в ванной" },
    { id: "q016", question: "Что делают в кино?", normalized: "что делают в кино" },
    { id: "q017", question: "Что есть в машине?", normalized: "что есть в машине" },
    { id: "q018", question: "Что берут на пикник?", normalized: "что берут на пикник" },
    { id: "q019", question: "Что есть в ресторане?", normalized: "что есть в ресторане" },
    { id: "q020", question: "Что делают на вечеринке?", normalized: "что делают на вечеринке" },
  ],

  // ---------------- ОТВЕТЫ ----------------
  answers: [
    // ===== q001 — Что берут на пляж? =====
    { id: "a001", questionId: "q001", primary: "полотенце", normalized: "полотенце", points: 35, alternatives: ["Полотенца"] },
    { id: "a002", questionId: "q001", primary: "купальник", normalized: "купальник", points: 28, alternatives: ["Плавки"] },
    { id: "a003", questionId: "q001", primary: "крем от загара", normalized: "крем от загара", points: 22, alternatives: ["Солнцезащитный крем"] },
    { id: "a004", questionId: "q001", primary: "очки", normalized: "очки", points: 18, alternatives: ["Солнцезащитные очки"] },
    { id: "a005", questionId: "q001", primary: "надувной круг", normalized: "надувной круг", points: 15, alternatives: ["Круг", "Надувной матрас"] },
    { id: "a006", questionId: "q001", primary: "еда", normalized: "еда", points: 12, alternatives: ["Еду", "Продукты"] },
    { id: "a007", questionId: "q001", primary: "книга", normalized: "книга", points: 8, alternatives: ["Книги", "Книгу"] },
    { id: "a008", questionId: "q001", primary: "мяч", normalized: "мяч", points: 5, alternatives: ["Мячик"] },
    // ===== q002 — Что делают перед сном? =====
    { id: "a009", questionId: "q002", primary: "чистят зубы", normalized: "чистят зубы", points: 32, alternatives: ["Чистка зубов"] },
    { id: "a010", questionId: "q002", primary: "смотрят телефон", normalized: "смотрят телефон", points: 28, alternatives: ["Листают телефон", "Сидят в телефоне"] },
    { id: "a011", questionId: "q002", primary: "читают", normalized: "читают", points: 20, alternatives: ["Читают книжку"] },
    { id: "a012", questionId: "q002", primary: "принимают душ", normalized: "принимают душ", points: 18, alternatives: ["Душ"] },
    { id: "a013", questionId: "q002", primary: "ставят будильник", normalized: "ставят будильник", points: 14, alternatives: ["Будильник"] },
    { id: "a014", questionId: "q002", primary: "закрывают дверь", normalized: "закрывают дверь", points: 10, alternatives: ["Запирают дверь"] },
    { id: "a015", questionId: "q002", primary: "выключают свет", normalized: "выключают свет", points: 8, alternatives: ["Гасят свет"] },
    { id: "a016", questionId: "q002", primary: "обнимаются", normalized: "обнимаются", points: 5, alternatives: ["Объятия"] },
    // ===== q003 — Что есть в каждом доме? =====
    { id: "a017", questionId: "q003", primary: "холодильник", normalized: "холодильник", points: 38, alternatives: [] },
    { id: "a018", questionId: "q003", primary: "телевизор", normalized: "телевизор", points: 30, alternatives: ["ТВ"] },
    { id: "a019", questionId: "q003", primary: "кровать", normalized: "кровать", points: 25, alternatives: ["Кровати"] },
    { id: "a020", questionId: "q003", primary: "стол", normalized: "стол", points: 20, alternatives: ["Столы"] },
    { id: "a021", questionId: "q003", primary: "диван", normalized: "диван", points: 16, alternatives: ["Диваны"] },
    { id: "a022", questionId: "q003", primary: "шкаф", normalized: "шкаф", points: 12, alternatives: ["Гардероб"] },
    { id: "a023", questionId: "q003", primary: "зеркало", normalized: "зеркало", points: 8, alternatives: [] },
    { id: "a024", questionId: "q003", primary: "лампа", normalized: "лампа", points: 6, alternatives: ["Светильник"] },
    // ===== q004 — Что дарят на день рождения? =====
    { id: "a025", questionId: "q004", primary: "деньги", normalized: "деньги", points: 35, alternatives: ["Бабло"] },
    { id: "a026", questionId: "q004", primary: "цветы", normalized: "цветы", points: 28, alternatives: ["Букет"] },
    { id: "a027", questionId: "q004", primary: "торт", normalized: "торт", points: 22, alternatives: ["Тортик"] },
    { id: "a028", questionId: "q004", primary: "подарок", normalized: "подарок", points: 18, alternatives: ["Сюрприз"] },
    { id: "a029", questionId: "q004", primary: "открытку", normalized: "открытку", points: 14, alternatives: ["Открытка"] },
    { id: "a030", questionId: "q004", primary: "шарики", normalized: "шарики", points: 10, alternatives: ["Воздушные шары", "Шары"] },
    { id: "a031", questionId: "q004", primary: "игрушку", normalized: "игрушку", points: 8, alternatives: ["Игрушка"] },
    { id: "a032", questionId: "q004", primary: "книгу", normalized: "книгу", points: 5, alternatives: ["Книга"] },
    // ===== q005 — Что носят зимой? =====
    { id: "a033", questionId: "q005", primary: "шапку", normalized: "шапку", points: 35, alternatives: ["Шапка"] },
    { id: "a034", questionId: "q005", primary: "куртку", normalized: "куртку", points: 30, alternatives: ["Куртка"] },
    { id: "a035", questionId: "q005", primary: "шарф", normalized: "шарф", points: 22, alternatives: [] },
    { id: "a036", questionId: "q005", primary: "перчатки", normalized: "перчатки", points: 18, alternatives: ["Варежки"] },
    { id: "a037", questionId: "q005", primary: "сапоги", normalized: "сапоги", points: 14, alternatives: ["Сапожки"] },
    { id: "a038", questionId: "q005", primary: "свитер", normalized: "свитер", points: 12, alternatives: ["Свитера"] },
    { id: "a039", questionId: "q005", primary: "пальто", normalized: "пальто", points: 8, alternatives: [] },
    { id: "a040", questionId: "q005", primary: "валенки", normalized: "валенки", points: 5, alternatives: ["Унты"] },
    // ===== q006 — Что едят на завтрак? =====
    { id: "a041", questionId: "q006", primary: "яичницу", normalized: "яичницу", points: 32, alternatives: ["Глазунья", "Яичница"] },
    { id: "a042", questionId: "q006", primary: "кашу", normalized: "кашу", points: 28, alternatives: ["Каша"] },
    { id: "a043", questionId: "q006", primary: "бутерброд", normalized: "бутерброд", points: 22, alternatives: ["Сэндвич"] },
    { id: "a044", questionId: "q006", primary: "хлопья", normalized: "хлопья", points: 18, alternatives: ["Сухой завтрак"] },
    { id: "a045", questionId: "q006", primary: "блины", normalized: "блины", points: 14, alternatives: ["Блинчики"] },
    { id: "a046", questionId: "q006", primary: "творог", normalized: "творог", points: 10, alternatives: ["Сырники"] },
    { id: "a047", questionId: "q006", primary: "фрукты", normalized: "фрукты", points: 8, alternatives: ["Фрукты и ягоды"] },
    { id: "a048", questionId: "q006", primary: "йогурт", normalized: "йогурт", points: 5, alternatives: [] },
    // ===== q007 — Что берут в путешествие? =====
    { id: "a049", questionId: "q007", primary: "чемодан", normalized: "чемодан", points: 35, alternatives: ["Сумку"] },
    { id: "a050", questionId: "q007", primary: "паспорт", normalized: "паспорт", points: 30, alternatives: ["Загранпаспорт"] },
    { id: "a051", questionId: "q007", primary: "деньги", normalized: "деньги", points: 25, alternatives: ["Бабло"] },
    { id: "a052", questionId: "q007", primary: "телефон", normalized: "телефон", points: 20, alternatives: ["Смартфон"] },
    { id: "a053", questionId: "q007", primary: "фотоаппарат", normalized: "фотоаппарат", points: 14, alternatives: ["Камера"] },
    { id: "a054", questionId: "q007", primary: "лекарства", normalized: "лекарства", points: 12, alternatives: ["Аптечку"] },
    { id: "a055", questionId: "q007", primary: "книгу", normalized: "книгу", points: 8, alternatives: ["Книга"] },
    { id: "a056", questionId: "q007", primary: "наушники", normalized: "наушники", points: 6, alternatives: ["Беспроводные наушники"] },
    // ===== q008 — Что делают в воскресенье? =====
    { id: "a057", questionId: "q008", primary: "отдыхают", normalized: "отдыхают", points: 35, alternatives: ["Отдых"] },
    { id: "a058", questionId: "q008", primary: "спят", normalized: "спят", points: 28, alternatives: ["Высыпаются"] },
    { id: "a059", questionId: "q008", primary: "гуляют", normalized: "гуляют", points: 22, alternatives: ["Прогулка"] },
    { id: "a060", questionId: "q008", primary: "смотрят ТВ", normalized: "смотрят тв", points: 18, alternatives: ["Телевизор"] },
    { id: "a061", questionId: "q008", primary: "готовят", normalized: "готовят", points: 14, alternatives: ["Готовка"] },
    { id: "a062", questionId: "q008", primary: "убираются", normalized: "убираются", points: 12, alternatives: ["Уборка"] },
    { id: "a063", questionId: "q008", primary: "встречаются с друзьями", normalized: "встречаются с друзьями", points: 8, alternatives: ["Друзья"] },
    { id: "a064", questionId: "q008", primary: "занимаются хобби", normalized: "занимаются хобби", points: 5, alternatives: ["Хобби"] },
    // ===== q009 — Что есть в школе? =====
    { id: "a065", questionId: "q009", primary: "учителя", normalized: "учителя", points: 35, alternatives: ["Учитель"] },
    { id: "a066", questionId: "q009", primary: "ученики", normalized: "ученики", points: 30, alternatives: ["Дети"] },
    { id: "a067", questionId: "q009", primary: "парта", normalized: "парта", points: 25, alternatives: [] },
    { id: "a068", questionId: "q009", primary: "доска", normalized: "доска", points: 20, alternatives: [] },
    { id: "a069", questionId: "q009", primary: "учебники", normalized: "учебники", points: 16, alternatives: ["Учебник"] },
    { id: "a070", questionId: "q009", primary: "столовая", normalized: "столовая", points: 12, alternatives: ["Кафе"] },
    { id: "a071", questionId: "q009", primary: "звонок", normalized: "звонок", points: 8, alternatives: ["Звенит звонок"] },
    { id: "a072", questionId: "q009", primary: "дневник", normalized: "дневник", points: 6, alternatives: ["Электронный дневник"] },
    // ===== q010 — Что нужно для свадьбы? =====
    { id: "a073", questionId: "q010", primary: "кольца", normalized: "кольца", points: 35, alternatives: ["Кольцо", "Обручальные кольца"] },
    { id: "a074", questionId: "q010", primary: "платье", normalized: "платье", points: 30, alternatives: [] },
    { id: "a075", questionId: "q010", primary: "гости", normalized: "гости", points: 25, alternatives: ["Приглашённые"] },
    { id: "a076", questionId: "q010", primary: "торт", normalized: "торт", points: 20, alternatives: ["Тортик"] },
    { id: "a077", questionId: "q010", primary: "музыка", normalized: "музыка", points: 16, alternatives: ["Музыку"] },
    { id: "a078", questionId: "q010", primary: "фотограф", normalized: "фотограф", points: 12, alternatives: [] },
    { id: "a079", questionId: "q010", primary: "цветы", normalized: "цветы", points: 8, alternatives: ["Букет"] },
    { id: "a080", questionId: "q010", primary: "ведущий", normalized: "ведущий", points: 6, alternatives: ["Тамада"] },
    // ===== q011 — Что берут в спортзал? =====
    { id: "a081", questionId: "q011", primary: "форму", normalized: "форму", points: 35, alternatives: ["Спортивная форма", "Форма"] },
    { id: "a082", questionId: "q011", primary: "полотенце", normalized: "полотенце", points: 28, alternatives: ["Полотенца"] },
    { id: "a083", questionId: "q011", primary: "воду", normalized: "воду", points: 22, alternatives: ["Вода"] },
    { id: "a084", questionId: "q011", primary: "кроссовки", normalized: "кроссовки", points: 18, alternatives: ["Кеды"] },
    { id: "a085", questionId: "q011", primary: "сумку", normalized: "сумку", points: 14, alternatives: ["Сумка"] },
    { id: "a086", questionId: "q011", primary: "перчатки", normalized: "перчатки", points: 10, alternatives: ["Варежки"] },
    { id: "a087", questionId: "q011", primary: "наушники", normalized: "наушники", points: 8, alternatives: ["Беспроводные наушники"] },
    { id: "a088", questionId: "q011", primary: "бутылку", normalized: "бутылку", points: 5, alternatives: ["Бутылка"] },
    // ===== q012 — Что делают в Новый год? =====
    { id: "a089", questionId: "q012", primary: "смотрят салют", normalized: "смотрят салют", points: 35, alternatives: ["Салют", "Фейерверк"] },
    { id: "a090", questionId: "q012", primary: "едят оливье", normalized: "едят оливье", points: 30, alternatives: ["Оливье"] },
    { id: "a091", questionId: "q012", primary: "дарят подарки", normalized: "дарят подарки", points: 25, alternatives: ["Подарки"] },
    { id: "a092", questionId: "q012", primary: "пьют шампанское", normalized: "пьют шампанское", points: 20, alternatives: ["Шампанское"] },
    { id: "a093", questionId: "q012", primary: "смотрят телевизор", normalized: "смотрят телевизор", points: 16, alternatives: ["ТВ"] },
    { id: "a094", questionId: "q012", primary: "загадывают желания", normalized: "загадывают желания", points: 12, alternatives: ["Загадывают желание"] },
    { id: "a095", questionId: "q012", primary: "танцуют", normalized: "танцуют", points: 8, alternatives: ["Танцы"] },
    { id: "a096", questionId: "q012", primary: "поют песни", normalized: "поют песни", points: 6, alternatives: ["Караоке", "Поют"] },
    // ===== q013 — Что есть в офисе? =====
    { id: "a097", questionId: "q013", primary: "компьютер", normalized: "компьютер", points: 35, alternatives: ["ПК"] },
    { id: "a098", questionId: "q013", primary: "стол", normalized: "стол", points: 30, alternatives: ["Столы"] },
    { id: "a099", questionId: "q013", primary: "стул", normalized: "стул", points: 25, alternatives: ["Стулья"] },
    { id: "a100", questionId: "q013", primary: "кофе", normalized: "кофе", points: 20, alternatives: ["Кофемашина"] },
    { id: "a101", questionId: "q013", primary: "принтер", normalized: "принтер", points: 16, alternatives: [] },
    { id: "a102", questionId: "q013", primary: "телефон", normalized: "телефон", points: 12, alternatives: ["Смартфон"] },
    { id: "a103", questionId: "q013", primary: "начальник", normalized: "начальник", points: 8, alternatives: ["Босс"] },
    { id: "a104", questionId: "q013", primary: "коллеги", normalized: "коллеги", points: 6, alternatives: [] },
    // ===== q014 — Что берут в поход? =====
    { id: "a105", questionId: "q014", primary: "палатку", normalized: "палатку", points: 35, alternatives: ["Палатка"] },
    { id: "a106", questionId: "q014", primary: "рюкзак", normalized: "рюкзак", points: 30, alternatives: [] },
    { id: "a107", questionId: "q014", primary: "спальник", normalized: "спальник", points: 25, alternatives: [] },
    { id: "a108", questionId: "q014", primary: "еду", normalized: "еду", points: 20, alternatives: ["Еда"] },
    { id: "a109", questionId: "q014", primary: "воду", normalized: "воду", points: 16, alternatives: ["Вода"] },
    { id: "a110", questionId: "q014", primary: "фонарик", normalized: "фонарик", points: 12, alternatives: ["Фонарь"] },
    { id: "a111", questionId: "q014", primary: "карту", normalized: "карту", points: 8, alternatives: ["Карта", "Навигатор"] },
    { id: "a112", questionId: "q014", primary: "нож", normalized: "нож", points: 6, alternatives: ["Ножик"] },
    // ===== q015 — Что есть в ванной? =====
    { id: "a113", questionId: "q015", primary: "ванна", normalized: "ванна", points: 35, alternatives: ["Ванную"] },
    { id: "a114", questionId: "q015", primary: "зеркало", normalized: "зеркало", points: 30, alternatives: [] },
    { id: "a115", questionId: "q015", primary: "полотенце", normalized: "полотенце", points: 25, alternatives: ["Полотенца"] },
    { id: "a116", questionId: "q015", primary: "мыло", normalized: "мыло", points: 20, alternatives: ["Жидкое мыло"] },
    { id: "a117", questionId: "q015", primary: "раковина", normalized: "раковина", points: 16, alternatives: ["Умывальник"] },
    { id: "a118", questionId: "q015", primary: "шампунь", normalized: "шампунь", points: 12, alternatives: [] },
    { id: "a119", questionId: "q015", primary: "зубная щётка", normalized: "зубная щетка", points: 8, alternatives: ["Щётка"] },
    { id: "a120", questionId: "q015", primary: "унитаз", normalized: "унитаз", points: 6, alternatives: ["Туалет"] },
    // ===== q016 — Что делают в кино? =====
    { id: "a121", questionId: "q016", primary: "смотрят фильм", normalized: "смотрят фильм", points: 35, alternatives: ["Смотрят кино", "Фильм"] },
    { id: "a122", questionId: "q016", primary: "едят попкорн", normalized: "едят попкорн", points: 30, alternatives: ["Попкорн"] },
    { id: "a123", questionId: "q016", primary: "пьют колу", normalized: "пьют колу", points: 25, alternatives: ["Кола"] },
    { id: "a124", questionId: "q016", primary: "смеются", normalized: "смеются", points: 20, alternatives: ["Смех"] },
    { id: "a125", questionId: "q016", primary: "плачут", normalized: "плачут", points: 16, alternatives: ["Слезинки"] },
    { id: "a126", questionId: "q016", primary: "обнимаются", normalized: "обнимаются", points: 12, alternatives: ["Объятия"] },
    { id: "a127", questionId: "q016", primary: "шепчутся", normalized: "шепчутся", points: 8, alternatives: ["Разговаривают"] },
    { id: "a128", questionId: "q016", primary: "спят", normalized: "спят", points: 6, alternatives: ["Высыпаются"] },
    // ===== q017 — Что есть в машине? =====
    { id: "a129", questionId: "q017", primary: "руль", normalized: "руль", points: 35, alternatives: ["Рулевое колесо"] },
    { id: "a130", questionId: "q017", primary: "колёса", normalized: "колеса", points: 30, alternatives: [] },
    { id: "a131", questionId: "q017", primary: "сиденья", normalized: "сиденья", points: 25, alternatives: ["Салон"] },
    { id: "a132", questionId: "q017", primary: "двигатель", normalized: "двигатель", points: 20, alternatives: ["Мотор"] },
    { id: "a133", questionId: "q017", primary: "зеркала", normalized: "зеркала", points: 16, alternatives: ["Зеркало"] },
    { id: "a134", questionId: "q017", primary: "фары", normalized: "фары", points: 12, alternatives: [] },
    { id: "a135", questionId: "q017", primary: "багажник", normalized: "багажник", points: 8, alternatives: ["Бардачок"] },
    { id: "a136", questionId: "q017", primary: "ремни", normalized: "ремни", points: 6, alternatives: ["Ремень безопасности"] },
    // ===== q018 — Что берут на пикник? =====
    { id: "a137", questionId: "q018", primary: "еду", normalized: "еду", points: 35, alternatives: ["Еда"] },
    { id: "a138", questionId: "q018", primary: "плед", normalized: "плед", points: 30, alternatives: ["Покрывало"] },
    { id: "a139", questionId: "q018", primary: "напитки", normalized: "напитки", points: 25, alternatives: ["Питьё"] },
    { id: "a140", questionId: "q018", primary: "корзину", normalized: "корзину", points: 20, alternatives: ["Корзина"] },
    { id: "a141", questionId: "q018", primary: "шашлык", normalized: "шашлык", points: 16, alternatives: ["Мангал"] },
    { id: "a142", questionId: "q018", primary: "посуду", normalized: "посуду", points: 12, alternatives: ["Посуда"] },
    { id: "a143", questionId: "q018", primary: "мяч", normalized: "мяч", points: 8, alternatives: ["Мячик"] },
    { id: "a144", questionId: "q018", primary: "гитару", normalized: "гитару", points: 6, alternatives: ["Гитара"] },
    // ===== q019 — Что есть в ресторане? =====
    { id: "a145", questionId: "q019", primary: "столы", normalized: "столы", points: 35, alternatives: ["Столики"] },
    { id: "a146", questionId: "q019", primary: "меню", normalized: "меню", points: 30, alternatives: ["Карта блюд"] },
    { id: "a147", questionId: "q019", primary: "официант", normalized: "официант", points: 25, alternatives: ["Официанты"] },
    { id: "a148", questionId: "q019", primary: "еда", normalized: "еда", points: 20, alternatives: ["Еду", "Продукты"] },
    { id: "a149", questionId: "q019", primary: "бар", normalized: "бар", points: 16, alternatives: ["Барная стойка"] },
    { id: "a150", questionId: "q019", primary: "кухня", normalized: "кухня", points: 12, alternatives: ["Повара"] },
    { id: "a151", questionId: "q019", primary: "музыка", normalized: "музыка", points: 8, alternatives: ["Музыку"] },
    { id: "a152", questionId: "q019", primary: "счёт", normalized: "счет", points: 6, alternatives: ["Чек"] },
    // ===== q020 — Что делают на вечеринке? =====
    { id: "a153", questionId: "q020", primary: "танцуют", normalized: "танцуют", points: 35, alternatives: ["Танцы"] },
    { id: "a154", questionId: "q020", primary: "пьют", normalized: "пьют", points: 30, alternatives: ["Алкоголь"] },
    { id: "a155", questionId: "q020", primary: "общаются", normalized: "общаются", points: 25, alternatives: ["Разговаривают"] },
    { id: "a156", questionId: "q020", primary: "слушают музыку", normalized: "слушают музыку", points: 20, alternatives: ["Музыка"] },
    { id: "a157", questionId: "q020", primary: "едят", normalized: "едят", points: 16, alternatives: ["Перекусывают"] },
    { id: "a158", questionId: "q020", primary: "знакомятся", normalized: "знакомятся", points: 12, alternatives: ["Знакомства"] },
    { id: "a159", questionId: "q020", primary: "фотографируются", normalized: "фотографируются", points: 8, alternatives: ["Селфи"] },
    { id: "a160", questionId: "q020", primary: "играют", normalized: "играют", points: 6, alternatives: ["Настольные игры"] },
  ]
};


// ============================================================
//  ФУНКЦИИ КОНТРОЛЯ КАЧЕСТВА (правила 1–3)
// ============================================================

/** Нормализация текста: нижний регистр, ё -> е, без пунктуации. */
function normalizeText(s) {
    return String(s).toLowerCase().replace(/ё/g, 'е')
        .replace(/[^a-zа-я0-9\s]/g, ' ')
        .replace(/\s+/g, ' ').trim();
}

/** Расстояние Левенштейна (устойчивость к опечаткам). */
function levenshteinDist(a, b) {
    const m = [];
    for (let i = 0; i <= b.length; i++) m[i] = [i];
    for (let j = 0; j <= a.length; j++) m[0][j] = j;
    for (let i = 1; i <= b.length; i++)
        for (let j = 1; j <= a.length; j++)
            m[i][j] = b[i - 1] === a[j - 1] ? m[i - 1][j - 1]
                : Math.min(m[i - 1][j - 1] + 1, m[i][j] + 1, m[i - 1][j] + 1);
    return m[b.length][a.length];
}

/** ПРАВИЛО 1. Проверка уникальности вопроса перед добавлением. */
function isQuestionUnique(db, questionText) {
    const n = normalizeText(questionText);
    return !db.questions.some(q =>
        q.normalized === n || levenshteinDist(q.normalized, n) <= 2);
}

/** Генерация следующего свободного ID вида prefix+NNN. */
function nextId(existingIds, prefix) {
    let max = 0;
    existingIds.forEach(id => {
        const m = String(id).match(new RegExp('^' + prefix + '(\\d+)$'));
        if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return prefix + String(max + 1).padStart(3, '0');
}

/** ПРАВИЛО 1. Добавление вопроса: дубликаты отклоняются, ID выдаётся автоматически. */
function addQuestion(db, questionText) {
    if (!isQuestionUnique(db, questionText))
        return { ok: false, error: 'Такой вопрос уже есть в базе' };
    const id = nextId(db.questions.map(q => q.id), 'q');
    db.questions.push({ id, question: questionText.trim(), normalized: normalizeText(questionText) });
    return { ok: true, question: db.questions[db.questions.length - 1] };
}

/**
 * ПРАВИЛА 2 и 3. Добавление ответа:
 *  - ответ не может относиться к двум разным карточкам одного вопроса;
 *  - обязательны корректные очки (>0), основной вариант написания
 *    и список допустимых альтернатив.
 */
function addAnswer(db, questionId, primary, points, alternatives) {
    const errors = [];
    if (!db.questions.some(q => q.id === questionId))
        errors.push('Вопрос ' + questionId + ' не найден в базе');
    if (typeof primary !== 'string' || !primary.trim())
        errors.push('Не задан основной вариант написания ответа');
    if (!Number.isInteger(points) || points <= 0)
        errors.push('Очки должны быть целым числом больше 0');
    if (!Array.isArray(alternatives))
        errors.push('Список допустимых альтернатив должен быть массивом');

    const n = normalizeText(primary);
    // ПРАВИЛО 2: ответ уже относится к другой карточке этого вопроса?
    const conflict = db.answers.find(a => a.questionId === questionId &&
        (a.normalized === n || alternatives.some(x => normalizeText(x) === a.normalized)));
    if (conflict)
        errors.push('Ответ уже относится к карточке ' + conflict.id + ' (нарушена уникальность ответов)');
    // альтернативы не должны пересекаться с другими карточками того же вопроса
    (alternatives || []).forEach(x => {
        const nx = normalizeText(x);
        db.answers.filter(a => a.questionId === questionId && a.normalized !== n).forEach(a => {
            if (a.normalized === nx || a.alternatives.some(y => normalizeText(y) === nx))
                errors.push('Альтернатива "' + x + '" конфликтует с карточкой ' + a.id);
        });
    });

    if (errors.length) return { ok: false, errors };
    const id = nextId(db.answers.map(a => a.id), 'a');
    db.answers.push({ id, questionId, primary: primary.trim(), normalized: n, points, alternatives });
    return { ok: true, answer: db.answers[db.answers.length - 1] };
}

/** ПРАВИЛО 3. Поиск ответа игрока: primary + alternatives + опечатки. */
function findAnswer(db, questionId, playerText) {
    const n = normalizeText(playerText);
    if (!n) return null;
    let best = null, bestScore = Infinity;
    db.answers.filter(a => a.questionId === questionId).forEach(a => {
        [a.primary, ...a.alternatives].map(normalizeText).forEach(f => {
            const d = f === n ? 0 : (f.includes(n) || n.includes(f) ? 1 : levenshteinDist(f, n));
            if (d <= 2 && d < bestScore) { bestScore = d; best = a; }
        });
    });
    return best;
}

/** Полный аудит базы: список нарушений правил 1–3 (пустой массив = база чиста). */
function validateDb(db) {
    const problems = [];
    const seenQ = new Set(), seenIds = new Set();
    db.questions.forEach(q => {
        if (seenIds.has(q.id)) problems.push('Дубликат ID вопроса: ' + q.id);
        seenIds.add(q.id);
        if (seenQ.has(q.normalized)) problems.push('Дубликат вопроса: ' + q.question);
        seenQ.add(q.normalized);
    });
    const byKey = {};
    db.answers.forEach(a => {
        if (!db.questions.some(q => q.id === a.questionId))
            problems.push('Ответ ' + a.id + ': неизвестный questionId ' + a.questionId);
        if (!(a.points > 0)) problems.push('Ответ ' + a.id + ': некорректные очки');
        if (!a.primary || !a.primary.trim()) problems.push('Ответ ' + a.id + ': нет основного варианта');
        if (!Array.isArray(a.alternatives)) problems.push('Ответ ' + a.id + ': нет списка альтернатив');
        const key = a.questionId + '|' + a.normalized;
        if (byKey[key]) problems.push('Ответ "' + a.primary + '" относится к двум карточкам: ' + byKey[key] + ' и ' + a.id);
        byKey[key] = a.id;
    });
    return problems;
}

// Самопроверка при загрузке
if (typeof console !== 'undefined') {
    const issues = validateDb(QUESTIONS_DB);
    console.log('QUESTIONS_DB: ' + QUESTIONS_DB.questions.length + ' вопросов, ' +
        QUESTIONS_DB.answers.length + ' ответов. Нарушений структуры: ' +
        (issues.length ? '\n' + issues.join('\n') : 'нет'));
}

// Экспорт для Node/сборщиков (в браузере функции доступны глобально)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS_DB, normalizeText, isQuestionUnique, addQuestion,
        addAnswer, findAnswer, validateDb, nextId, levenshteinDist };
}
