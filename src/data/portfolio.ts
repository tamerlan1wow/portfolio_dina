export interface MediaItem {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  palette?: ColorSwatch[];
  typography?: string[];
  media: MediaItem[];
}

export interface PosterItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  src: string;
  width: number;
  height: number;
}

export const SITE_META = {
  fullName: "Дина Шаймергенова",
  firstName: "Дина",
  lastName: "Шаймергенова",
  role: "Графический дизайнер",
  tagline: "Айдентика · Упаковка · Полиграфия · Мерч · 2026",
  updatedLabel: "Портфолио · 2026",
  location: "Казахстан",
  ctaLabel: "Обсудить проект",
  services: [
    "Айдентика",
    "Брендинг",
    "Дизайн упаковки",
    "Полиграфия",
    "Мерч и носители",
    "Редакционный дизайн",
    "Рекламная графика",
  ],
  education: [
    "Дизайн интерьера: база композиции, цвета, формы и пространства",
    "Графический дизайн и визуальная коммуникация",
    "Дипломный проект: бренд одежды ALTER (2026)",
  ],
  socials: [
    { label: "Telegram", href: "#contact" },
    { label: "Instagram", href: "#contact" },
    { label: "Behance", href: "#contact" },
  ],
  introLead:
    "Я графический дизайнер, специализируюсь на создании визуальных концепций, брендинге и разработке фирменного стиля. В своей работе объединяю эстетику, функциональность и внимание к деталям.",
  aboutLead:
    "В дизайне я ценю выразительность, продуманность и внимание к деталям. Моя цель: создавать визуальные решения, которые не только привлекают внимание, но и передают характер, идею и индивидуальность бренда.",
  portrait: {
    src: "/images/dina-portrait.jpg",
    width: 572,
    height: 1000,
    alt: "Дина Шаймергенова, графический дизайнер",
  },
  aboutRows: [
    {
      heading: "От интерьера к графике.",
      paragraphs: [
        "Моё образование в сфере дизайна интерьера сформировало прочную основу понимания композиции, цвета, формы и пространства. В дальнейшем я расширила свою специализацию, обратившись к графическому дизайну и визуальной коммуникации.",
      ],
    },
    {
      heading: "Эстетика и характер.",
      paragraphs: [
        "В своей работе я стремлюсь объединять эстетику и функциональность, уделяя особое внимание деталям, типографике, цветовым сочетаниям и целостности визуального образа. Мне близок поиск нестандартных решений, эксперименты с графическими элементами и создание индивидуального стиля, отражающего характер каждого проекта.",
      ],
    },
    {
      heading: "Дипломный проект ALTER.",
      paragraphs: [
        "В рамках дипломного проекта я разработала фирменный стиль бренда одежды ALTER, охватив основные этапы создания айдентики: от формирования концепции и разработки логотипа до создания фирменных носителей и демонстрации визуальной системы в применении.",
      ],
    },
    {
      heading: "Направления и фокус.",
      paragraphs: [
        "Мне интересны брендинг, редакционный и рекламный дизайн, дизайн упаковки и другие направления визуальной коммуникации. В каждом проекте важно создать цельный визуальный язык, который естественно работает на всех носителях: от логотипа и полиграфии до упаковки, мерча и пространства.",
      ],
    },
  ],
};

export const WORKS: WorkItem[] = [
  {
    id: "alter-identity",
    title: "ALTER · Фирменный стиль",
    category: "Айдентика · Дипломный проект",
    year: "2026",
    description:
      "Дипломный проект: разработка комплексного фирменного стиля концептуального бренда современной одежды ALTER («Свобода самовыражения и отказ от чужого одобрения»). Визуальная система объединяет минималистичную графику, эстетику сюрреализма, модульную сетку построения знака, правила охранных полей (11,9x), масштабирование до 10 мм, фирменный паттерн и брендбук.",
    palette: [
      { name: "Чернильный", hex: "#171717" },
      { name: "Белый", hex: "#FFFFFF" },
      { name: "Серый", hex: "#D9D9D9" },
      { name: "Оливковый", hex: "#A5B62C" },
      { name: "Тёплый бежевый", hex: "#C8B9A6" },
      { name: "Приглушённый зелёный", hex: "#758078" },
    ],
    typography: ["Montserrat", "Bounded"],
    media: [
      {
        src: "/images/alter-logo.jpg",
        width: 1600,
        height: 925,
        alt: "ALTER: основной логотип бренда",
      },
      {
        src: "/images/alter-pattern.jpg",
        width: 1600,
        height: 1170,
        alt: "ALTER: фирменный геометрический паттерн",
      },
      {
        src: "/images/alter-logo-variants.jpg",
        width: 867,
        height: 595,
        alt: "ALTER: версии логотипа",
      },
      {
        src: "/images/alter-sketches.jpg",
        width: 1396,
        height: 697,
        alt: "ALTER: поиск формы и эскизы логотипа",
      },
      {
        src: "/images/alter-grid.jpg",
        width: 1396,
        height: 697,
        alt: "ALTER: модульная сетка построения знака",
      },
      {
        src: "/images/alter-palette.jpg",
        width: 1600,
        height: 447,
        alt: "ALTER: фирменная цветовая палитра",
      },
      {
        src: "/images/alter-safezone.jpg",
        width: 1395,
        height: 696,
        alt: "ALTER: охранные поля и минимальные отступы",
      },
      {
        src: "/images/alter-scale.jpg",
        width: 1402,
        height: 700,
        alt: "ALTER: масштабирование логотипа",
      },
      {
        src: "/images/alter-concept.jpg",
        width: 1400,
        height: 699,
        alt: "ALTER: о бренде и концепции",
      },
      {
        src: "/images/alter-manifesto.jpg",
        width: 1400,
        height: 699,
        alt: "ALTER: манифест бренда и эстетика сюрреализма",
      },
      {
        src: "/images/alter-audience.jpg",
        width: 1399,
        height: 698,
        alt: "ALTER: целевая аудитория бренда",
      },
      {
        src: "/images/alter-tone.jpg",
        width: 1397,
        height: 697,
        alt: "ALTER: Tone of Voice и характер бренда",
      },
    ],
  },
  {
    id: "aroma-branding",
    title: "AROMA Coffee & Bakery",
    category: "Брендинг · Упаковка",
    year: "2026",
    description:
      "Разработка фирменного стиля и упаковки для кофейни и пекарни AROMA («Follow the Scent»). Органический акцидентный логотип, вдохновлённый формой кофейного зерна, тёплая палитра обжарки, линейный паттерн и полная линейка носителей: крафт-пачки зернового кофе, стаканчики to-go, форма бариста, меню и визитки.",
    palette: [
      { name: "Эспрессо", hex: "#2E1E12" },
      { name: "Обжарка", hex: "#7A482B" },
      { name: "Латте", hex: "#D5B17E" },
      { name: "Молочный", hex: "#FFFFFF" },
    ],
    media: [
      {
        src: "/images/aroma-pouches.jpg",
        width: 1600,
        height: 1559,
        alt: "AROMA: упаковка свежеобжаренного кофе",
      },
      {
        src: "/images/aroma-cups.jpg",
        width: 1482,
        height: 1600,
        alt: "AROMA: фирменные стаканчики для кофе",
      },
      {
        src: "/images/aroma-apron.jpg",
        width: 1014,
        height: 1600,
        alt: "AROMA: униформа и фартук бариста",
      },
      {
        src: "/images/aroma-cards.jpg",
        width: 1600,
        height: 1069,
        alt: "AROMA: фирменные визитные карточки",
      },
      {
        src: "/images/aroma-menu.jpg",
        width: 1102,
        height: 1499,
        alt: "AROMA: дизайн печатного меню",
      },
      {
        src: "/images/aroma-logo.jpg",
        width: 1175,
        height: 230,
        alt: "AROMA: логотип",
      },
    ],
  },
  {
    id: "alter-merch-outside",
    title: "ALTER · Outside the Frame",
    category: "Мерч и одежда",
    year: "2026",
    description:
      "Капсульная графика для линейки одежды ALTER «Outside the Frame». Сюрреалистический коллаж с порталом, графическими орнаментами и фирменной звездой, адаптированный под футболки, двухслойные лонгсливы и оверсайз-худи.",
    media: [
      {
        src: "/images/alter-longsleeve-outside.jpg",
        width: 1600,
        height: 1289,
        alt: "ALTER: лонгслив Outside the Frame",
      },
      {
        src: "/images/alter-tee-outside.jpg",
        width: 1600,
        height: 1290,
        alt: "ALTER: футболка Outside the Frame",
      },
      {
        src: "/images/alter-hoodie-outside.jpg",
        width: 1600,
        height: 1289,
        alt: "ALTER: худи Outside the Frame",
      },
    ],
  },
  {
    id: "dravix-packaging",
    title: "DRAVIX · Энергетические батончики",
    category: "Упаковка · POSM",
    year: "2026",
    description:
      "Упаковка, логотип и ритейл-носители для бренда спортивного питания DRAVIX («Fuel Your Drive»). Контрастная энергичная палитра графита, кислотного лайма и оранжевого, индустриальный трафаретный шрифт, шоубокс, линейка флоу-паков, воблер, торговые стойки и плакаты для точек продаж.",
    palette: [
      { name: "Графит", hex: "#5A5A5A" },
      { name: "Лайм", hex: "#A4D409" },
      { name: "Энергия", hex: "#EE8C00" },
      { name: "Белый", hex: "#FFFFFF" },
    ],
    media: [
      {
        src: "/images/dravix-display-box.jpg",
        width: 1600,
        height: 1559,
        alt: "DRAVIX: шоубокс и батончик",
      },
      {
        src: "/images/dravix-bars.jpg",
        width: 1600,
        height: 1450,
        alt: "DRAVIX: линейка упаковок батончиков",
      },
      {
        src: "/images/dravix-posters.jpg",
        width: 1600,
        height: 1507,
        alt: "DRAVIX: вертикальные POS-плакаты",
      },
      {
        src: "/images/dravix-wobbler.jpg",
        width: 1383,
        height: 1600,
        alt: "DRAVIX: рекламный воблер",
      },
      {
        src: "/images/dravix-stands.jpg",
        width: 1083,
        height: 1078,
        alt: "DRAVIX: торговые напольные стойки",
      },
    ],
  },
  {
    id: "vesora-brand",
    title: "VESORA · Эстетика движения",
    category: "Фирменный стиль",
    year: "2026",
    description:
      "Брендинг спортивной одежды и обуви VESORA со слоганом «Эстетика движения в каждой детали». Динамический знак с градиентом скорости в оттенках глубокого индиго и заката, наружная реклама, спортивный костюм, кроссовки и визитки.",
    media: [
      {
        src: "/images/vesora-billboard.jpg",
        width: 1600,
        height: 1212,
        alt: "VESORA: наружный билборд",
      },
      {
        src: "/images/vesora-sneaker.jpg",
        width: 1500,
        height: 1148,
        alt: "VESORA: брендированные кроссовки",
      },
      {
        src: "/images/vesora-tracksuit.jpg",
        width: 1600,
        height: 1492,
        alt: "VESORA: спортивный костюм",
      },
      {
        src: "/images/vesora-cards.jpg",
        width: 1448,
        height: 1600,
        alt: "VESORA: визитки с эффектом движения",
      },
      {
        src: "/images/vesora-logo.jpg",
        width: 446,
        height: 408,
        alt: "VESORA: фирменный знак и логотип",
      },
    ],
  },
  {
    id: "alter-tags-cards",
    title: "ALTER · Бирки и визитки",
    category: "Полиграфия · Носители",
    year: "2026",
    description:
      "Фирменная полиграфия бренда одежды ALTER: составники и навесные ярлыки на контрастных шнурках с иконками ухода и размерной сеткой, а также тактильные визитные карточки с деликатным линейным паттерном.",
    media: [
      {
        src: "/images/alter-tags.jpg",
        width: 1600,
        height: 1462,
        alt: "ALTER: навесные бирки для одежды",
      },
      {
        src: "/images/alter-cards.jpg",
        width: 1600,
        height: 1442,
        alt: "ALTER: визитки на бетонной фактуре",
      },
    ],
  },
  {
    id: "typomania-festival",
    title: "TYPOMANIA · Международный фестиваль",
    category: "Типографика · Плакат",
    year: "2026",
    description:
      "Серия экспериментальных плакатов и баннеров для международного фестиваля типографики TYPOMANIA (Астана, 28 и 29 ноября). Работа с деформацией, модульными ритмами, фактурными монохромными слоями и акцентными звёздами.",
    media: [
      {
        src: "/images/typomania-full.jpg",
        width: 1600,
        height: 1233,
        alt: "TYPOMANIA: серия фестивальных плакатов и баннеров",
      },
      {
        src: "/images/poster-typomania-1.jpg",
        width: 668,
        height: 1400,
        alt: "TYPOMANIA: плакат I",
      },
      {
        src: "/images/poster-typomania-2.jpg",
        width: 683,
        height: 1400,
        alt: "TYPOMANIA: плакат II",
      },
    ],
  },
  {
    id: "alter-merch-inner",
    title: "ALTER · Inner World",
    category: "Мерч и одежда",
    year: "2026",
    description:
      "Вторая графическая серия мерча ALTER «Inner World». Контрастный световой разлом в форме фирменной звезды, монохромная пластика и выразительная типографика на тёмной основе футболок, лонгсливов и худи.",
    media: [
      {
        src: "/images/alter-longsleeve-inner.jpg",
        width: 1600,
        height: 1289,
        alt: "ALTER: лонгслив Inner World",
      },
      {
        src: "/images/alter-tee-inner.jpg",
        width: 1600,
        height: 1290,
        alt: "ALTER: футболка Inner World",
      },
      {
        src: "/images/alter-hoodie-inner.jpg",
        width: 1600,
        height: 1289,
        alt: "ALTER: худи Inner World",
      },
    ],
  },
  {
    id: "dravix-gummies",
    title: "DRAVIX · Energy Sport Gummies",
    category: "Дизайн упаковки",
    year: "2026",
    description:
      "Этикетка и продуктовая подача линейки гранатовых энергетических мармеладок DRAVIX Energy Sport Gummies. Чистая белая этикетка с акцентом на градиентном логотипе, подчёркивающая естественную текстуру продукта.",
    media: [
      {
        src: "/images/dravix-gummies.jpg",
        width: 1600,
        height: 1216,
        alt: "DRAVIX: упаковка гранатового мармелада",
      },
    ],
  },
  {
    id: "aroma-interior",
    title: "AROMA · Пространство кофейни",
    category: "Средовой брендинг",
    year: "2026",
    description:
      "Интеграция айдентики AROMA в интерьер кофейни: неоновая вывеска, фрезерованный паттерн на деревянной барной стойке, крупная роспись стены с логотипом и живое взаимодействие с печатным меню.",
    media: [
      {
        src: "/images/aroma-counter.jpg",
        width: 1057,
        height: 800,
        alt: "AROMA: интерьер и барная стойка кофейни",
      },
      {
        src: "/images/aroma-wall.jpg",
        width: 1099,
        height: 808,
        alt: "AROMA: настенная графика в интерьере",
      },
      {
        src: "/images/aroma-menu-hand.jpg",
        width: 1372,
        height: 1600,
        alt: "AROMA: меню в руках гостя",
      },
    ],
  },
  {
    id: "poster-innovations",
    title: "Инновации и Дизайн 2026",
    category: "Плакатная графика",
    year: "2026",
    description:
      "Афиша международной выставки «Инновации и Дизайн 2026» (12-15 ноября, Москва, ВТБ Арена). Построена на принципах швейцарской сетки и русского конструктивизма: строгая модульность, локальный красный круг и динамичная диагональная композиция.",
    media: [
      {
        src: "/images/poster-innovations.jpg",
        width: 1010,
        height: 1500,
        alt: "Плакат выставки Инновации и Дизайн 2026",
      },
    ],
  },
  {
    id: "alter-accessories",
    title: "ALTER · Аксессуары и упаковка",
    category: "Упаковка · Мерч",
    year: "2026",
    description:
      "Полный цикл носителей для ALTER: вязаные бини в тёплом бежевом оттенке палитры с интегрированным фирменным паттерном и вышивкой, полупрозрачные зип-пакеты «Designed to Stand Out» и лаконичные подарочные пакеты с чёрным и серебряным тиснением.",
    media: [
      {
        src: "/images/alter-beanie-1.jpg",
        width: 1284,
        height: 1600,
        alt: "ALTER: вязаная шапка бини с тонким паттерном",
      },
      {
        src: "/images/alter-bag-black.jpg",
        width: 1600,
        height: 1223,
        alt: "ALTER: фирменный пакет с чёрным логотипом",
      },
      {
        src: "/images/alter-ziplock-outside.jpg",
        width: 1600,
        height: 1142,
        alt: "ALTER: зип-упаковка Outside the Frame",
      },
      {
        src: "/images/alter-beanie-2.jpg",
        width: 1600,
        height: 1229,
        alt: "ALTER: вязаная шапка бини с контрастным паттерном",
      },
      {
        src: "/images/alter-bag-silver.jpg",
        width: 1600,
        height: 1223,
        alt: "ALTER: фирменный пакет с серебряным тиснением",
      },
      {
        src: "/images/alter-ziplock-inner.jpg",
        width: 1600,
        height: 1142,
        alt: "ALTER: зип-упаковка Inner World",
      },
    ],
  },
  {
    id: "poster-design-wireframe",
    title: "DESIGN · Экспериментальный плакат",
    category: "Экспериментальная типографика",
    year: "2026",
    description:
      "Экспериментальный типографический плакат, соединяющий тактильную фактуру смятой плёнки, зигзагообразную каркасную сетку и ручную экспрессивную обводку красным акцентом.",
    media: [
      {
        src: "/images/poster-design.jpg",
        width: 1007,
        height: 1500,
        alt: "Экспериментальный плакат DESIGN",
      },
    ],
  },
  {
    id: "vesora-apparel",
    title: "VESORA · Обувь и форма",
    category: "Мерч и носители",
    year: "2026",
    description:
      "Применение визуальной системы VESORA на спортивной обуви и экипировке: градиентные вставки, передающие ощущение скорости, лаконичная маркировка логотипом и контрастные графические акценты.",
    media: [
      {
        src: "/images/vesora-sneaker.jpg",
        width: 1500,
        height: 1148,
        alt: "VESORA: кроссовки",
      },
      {
        src: "/images/vesora-tracksuit.jpg",
        width: 1600,
        height: 1492,
        alt: "VESORA: спортивная форма",
      },
    ],
  },
  {
    id: "poster-black-opium",
    title: "Black Opium · Рекламный плакат",
    category: "Рекламная графика",
    year: "2026",
    description:
      "Атмосферный рекламный постер аромата Black Opium в готической эстетике: барочная серебряная рама, глубокий багровый дым и выразительная готическая акциденция на абсолютно чёрном фоне.",
    media: [
      {
        src: "/images/poster-black-opium.jpg",
        width: 1061,
        height: 1500,
        alt: "Рекламный плакат Black Opium",
      },
    ],
  },
  {
    id: "posters-music-audio",
    title: "Rock Night & Marshall Audio",
    category: "Плакатная графика",
    year: "2026",
    description:
      "Контрастная пара музыкальных плакатов: гранж-афиша концерта ROCK NIGHT с фактурой дерева, потёртой бумаги и электрогитары, а также дерзкий рекламный постер беспроводных наушников «Кайфуй от звука» в неоновой графической эстетике.",
    media: [
      {
        src: "/images/poster-rock-night.jpg",
        width: 1010,
        height: 1500,
        alt: "Афиша концерта Rock Night",
      },
      {
        src: "/images/poster-headphones.jpg",
        width: 1005,
        height: 1500,
        alt: "Рекламный плакат наушников Marshall",
      },
    ],
  },
];

export const POSTERS: PosterItem[] = [
  {
    id: "wall-innovations",
    title: "Инновации и Дизайн 2026",
    category: "Выставочный плакат",
    year: "2026",
    description:
      "Конструктивистская афиша международной выставки «Инновации и Дизайн 2026» на базе швейцарской модульной сетки.",
    src: "/images/poster-innovations.jpg",
    width: 1010,
    height: 1500,
  },
  {
    id: "wall-typomania-1",
    title: "TYPOMANIA I",
    category: "Фестивальный плакат",
    year: "2026",
    description:
      "Экспериментальный типографический плакат для международного фестиваля TYPOMANIA (Астана, 28 и 29 ноября).",
    src: "/images/poster-typomania-1.jpg",
    width: 668,
    height: 1400,
  },
  {
    id: "wall-black-opium",
    title: "Black Opium",
    category: "Рекламный плакат",
    year: "2026",
    description:
      "Готический рекламный плакат с декоративной серебряной рамой, дымовой пластикой и акцидентной типографикой.",
    src: "/images/poster-black-opium.jpg",
    width: 1061,
    height: 1500,
  },
  {
    id: "wall-design",
    title: "DESIGN",
    category: "Экспериментальная типографика",
    year: "2026",
    description:
      "Плакат, сочетающий глянцевую фактуру полиэтилена, каркасную 3D-сетку и экспрессивные графические штрихи.",
    src: "/images/poster-design.jpg",
    width: 1007,
    height: 1500,
  },
  {
    id: "wall-rock-night",
    title: "ROCK NIGHT",
    category: "Концертная афиша",
    year: "2026",
    description:
      "Гранж-афиша рок-вечера с текстурой состаренной бумаги, гитары и контрастной типографикой.",
    src: "/images/poster-rock-night.jpg",
    width: 1010,
    height: 1500,
  },
  {
    id: "wall-typomania-2",
    title: "TYPOMANIA II",
    category: "Фестивальный плакат",
    year: "2026",
    description:
      "Второй плакат из серии для фестиваля TYPOMANIA с коллажной графикой и острыми чёрными звёздами.",
    src: "/images/poster-typomania-2.jpg",
    width: 683,
    height: 1400,
  },
  {
    id: "wall-headphones",
    title: "Наушники · Кайфуй от звука",
    category: "Рекламная графика",
    year: "2026",
    description:
      "Продуктовый рекламный плакат наушников в яркой диджитал-эстетике с кислотной звездой и плотной вёрсткой.",
    src: "/images/poster-headphones.jpg",
    width: 1005,
    height: 1500,
  },
  {
    id: "wall-aroma-menu",
    title: "AROMA · Меню кофейни",
    category: "Полиграфия · Редакционный дизайн",
    year: "2026",
    description:
      "Минималистичная вёрстка печатного меню для кофейни AROMA с фирменным линейным паттерном кофейных зёрен.",
    src: "/images/aroma-menu.jpg",
    width: 1102,
    height: 1499,
  },
];

export const TRAIL_IMAGES: string[] = [
  "/images/poster-innovations.jpg",
  "/images/poster-typomania-1.jpg",
  "/images/poster-black-opium.jpg",
  "/images/poster-design.jpg",
  "/images/poster-rock-night.jpg",
  "/images/poster-typomania-2.jpg",
  "/images/poster-headphones.jpg",
  "/images/alter-tags.jpg",
  "/images/aroma-cups.jpg",
];
