export interface MediaItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ProjectSection {
  number: string;
  title: string;
  subtitle?: string;
  text: string;
  layout?: "grid-2" | "grid-3" | "showcase" | "banner" | "palette";
  media: MediaItem[];
}

export interface BrandProject {
  slug: string;
  number: string;
  title: string;
  displayTitle: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  deliverables: string[];
  featured?: boolean;
  theme: {
    bg: string;
    surface: string;
    ink: string;
    accent: string;
    accentInk: string;
  };
  cover: MediaItem;
  previewGallery: MediaItem[];
  palette: ColorSwatch[];
  typography?: string[];
  manifesto?: string;
  sections: ProjectSection[];
}

export interface PosterItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  src: string;
  width: number;
  height: number;
}

export interface TeamCapability {
  number: string;
  title: string;
  detail: string;
  accent: "lime" | "cobalt" | "silver" | "violet";
}

export const WHATSAPP_NUMBER = "77081795384";
export const WHATSAPP_DISPLAY = "+7 708 179 53 84";
export const WHATSAPP_URL =
  "https://wa.me/77081795384?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%94%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82.";

export const SITE_META = {
  fullName: "Дина Шаймергенова",
  firstName: "Дина",
  lastName: "Шаймергенова",
  role: "Графический дизайнер",
  tagline: "Айдентика · Упаковка · Полиграфия · Мерч · 2026",
  updatedLabel: "Астана · 2026",
  ctaLabel: "Написать в WhatsApp",
  briefCtaLabel: "Обсудить проект",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappUrl: WHATSAPP_URL,
  services: [
    "Айдентика",
    "Брендинг",
    "Дизайн упаковки",
    "Полиграфия",
    "Мерч и носители",
    "Редакционный дизайн",
    "Рекламная графика",
  ],
  socials: [
    { label: `WhatsApp · ${WHATSAPP_DISPLAY}`, shortLabel: "WhatsApp", href: WHATSAPP_URL, external: true },
    { label: "Telegram", shortLabel: "Telegram", href: "#contact", external: false },
    { label: "Instagram", shortLabel: "Instagram", href: "#contact", external: false },
    { label: "Behance", shortLabel: "Behance", href: "#contact", external: false },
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
  diploma: {
    src: "/images/dina-diploma.jpg",
    width: 1024,
    height: 746,
    alt: "Диплом Компьютерной Академии ШАГ по курсу Графический дизайн (XXY-309457)",
    academy: "Компьютерная Академия ШАГ",
    number: "Диплом XXY-309457",
    course: "Курс «Графический дизайн» (13.10.2025 - 04.11.2026)",
    grade: "Оценка экзаменационной комиссии: ОТЛИЧНО",
    cityYear: "Астана, 2026",
    college: "Колледж искусств им. Акана Серэ · Специальность «Дизайн интерьера», выпуск 2025",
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
  educationSummary: [
    "Колледж искусств им. Акана Серэ: дизайн интерьера (2025)",
    "Компьютерная Академия ШАГ: графический дизайн, диплом с оценкой «Отлично» (2026)",
    "Дипломный проект: бренд одежды ALTER (2026)",
  ],
  teamIntro:
    "Я начинающий графический дизайнер, открытый к реальным задачам, обратной связи и росту внутри сильной дизайн-команды.",
  teamCapabilities: [
    {
      number: "01",
      title: "Поиск референсов и создание мудбордов",
      detail: "Сбор визуального исследования, стилевых направлений и композиционных ориентиров перед стартом проекта.",
      accent: "lime",
    },
    {
      number: "02",
      title: "Разработка визуальных концепций",
      detail: "Поиск нестандартного характера проекта, объединение графики, цвета и типографики в цельную идею.",
      accent: "cobalt",
    },
    {
      number: "03",
      title: "Участие в создании айдентики",
      detail: "Построение визуальной системы, фирменных паттернов, цветовых схем и правил применения стиля.",
      accent: "silver",
    },
    {
      number: "04",
      title: "Работа с логотипами и фирменными элементами",
      detail: "Эскизный поиск формы, векторная отрисовка знаков, модульные сетки, охранные поля и масштабирование.",
      accent: "violet",
    },
    {
      number: "05",
      title: "Создание рекламной графики",
      detail: "Плакаты, афиши, наружные носители, баннеры и выразительные ключевые визуалы для кампаний.",
      accent: "lime",
    },
    {
      number: "06",
      title: "Разработка полиграфии",
      detail: "Вёрстка меню, визиток, навесных бирок, буклетов и других печатных носителей с вниманием к деталям.",
      accent: "cobalt",
    },
    {
      number: "07",
      title: "Концепции упаковки",
      detail: "Визуальные решения для продуктовой упаковки, этикеток, шоубоксов, пакетов и POS-материалов.",
      accent: "silver",
    },
    {
      number: "08",
      title: "Подготовка презентаций",
      detail: "Структурированная подача дизайн-концепций, кейсов и визуальных систем для защиты перед командой или клиентом.",
      accent: "violet",
    },
    {
      number: "09",
      title: "Работа с графическими материалами и мокапами",
      detail: "Аккуратная адаптация графики на реальные носители, подготовка качественной визуальной подачи проектов.",
      accent: "lime",
    },
  ] as TeamCapability[],
};

export const PROJECTS: BrandProject[] = [
  {
    slug: "alter",
    number: "01",
    title: "ALTER",
    displayTitle: "ALTER BRAND IDENTITY",
    category: "Айдентика · Дипломный проект · Одежда",
    year: "2026",
    featured: true,
    summary:
      "Комплексная разработка фирменного стиля концептуального бренда современной одежды ALTER: от концепции, манифеста и построения логотипа до фирменного паттерна, графики для одежды, аксессуаров, упаковки и полиграфии.",
    role: "Дипломный проект: концепция, логотип, визуальная система, мерч, упаковка",
    deliverables: [
      "Концепция и манифест",
      "Логотип и модульная сетка",
      "Паттерн и цветовая система",
      "Капсульный мерч",
      "Бини, пакеты и зип-упаковка",
      "Бирки и визитки",
    ],
    theme: {
      bg: "#171717",
      surface: "#202022",
      ink: "#F5F5F5",
      accent: "#A5B62C",
      accentInk: "#131313",
    },
    cover: {
      src: "/images/alter-logo.jpg",
      width: 1600,
      height: 925,
      alt: "ALTER: основной логотип бренда одежды",
    },
    previewGallery: [
      {
        src: "/images/alter-longsleeve-outside.jpg",
        width: 1600,
        height: 1289,
        alt: "ALTER: лонгслив Outside the Frame",
      },
      {
        src: "/images/alter-tags.jpg",
        width: 1600,
        height: 1462,
        alt: "ALTER: навесные бирки",
      },
      {
        src: "/images/alter-beanie-1.jpg",
        width: 1284,
        height: 1600,
        alt: "ALTER: вязаная шапка бини",
      },
    ],
    palette: [
      { name: "Чернильный", hex: "#171717" },
      { name: "Белый", hex: "#FFFFFF" },
      { name: "Серый", hex: "#D9D9D9" },
      { name: "Оливковый", hex: "#A5B62C" },
      { name: "Тёплый бежевый", hex: "#C8B9A6" },
      { name: "Приглушённый зелёный", hex: "#758078" },
    ],
    typography: ["Montserrat", "Bounded"],
    manifesto:
      "DON'T FIT THE FRAME. CREATE YOUR OWN. ALTER: FREEDOM TO BE YOURSELF. Концепция бренда строится вокруг свободы самовыражения, отказа от чужого одобрения, осознанного выбора и контраста между сдержанной структурой и сюрреалистической графикой.",
    sections: [
      {
        number: "01",
        title: "Concept & Logo Development",
        subtitle: "Поиск формы, модульная сетка и правила построения знака",
        text: "В основе айдентики ALTER лежит идея свободы от навязанных рамок. Знак объединяет геометрическую ясность и заострённую звёздную пластику, отсылающую к эстетике сюрреализма. В рамках проекта выполнен эскизный поиск формы, построена точная модульная сетка, заданы охранные поля (11,9x) и минимально допустимый размер знака (10 мм).",
        layout: "showcase",
        media: [
          {
            src: "/images/alter-logo.jpg",
            width: 1600,
            height: 925,
            alt: "ALTER: основной логотип бренда",
            caption: "Основная версия логотипа ALTER",
          },
          {
            src: "/images/alter-sketches.jpg",
            width: 1396,
            height: 697,
            alt: "ALTER: поиск формы и эскизы логотипа",
            caption: "Поиск графической формы и эскизные варианты",
          },
          {
            src: "/images/alter-grid.jpg",
            width: 1396,
            height: 697,
            alt: "ALTER: модульная сетка построения",
            caption: "Модульная сетка построения знака и шрифтовой части",
          },
          {
            src: "/images/alter-safezone.jpg",
            width: 1395,
            height: 696,
            alt: "ALTER: охранные поля и минимальные отступы",
            caption: "Охранное поле и правила минимальных отступов",
          },
          {
            src: "/images/alter-scale.jpg",
            width: 1402,
            height: 700,
            alt: "ALTER: масштабирование логотипа",
            caption: "Масштабирование: минимально допустимый размер 10 мм",
          },
        ],
      },
      {
        number: "02",
        title: "Visual Identity",
        subtitle: "Версии логотипа, фирменный паттерн, палитра и типографика",
        text: "Визуальная система строится на балансе монохромной базы и сложных природных оттенков (оливковый, тёплый бежевый, приглушённый зелёный). Фирменный паттерн образован ритмом вытянутых звёздных узлов и работает как на текстиле, так и в полиграфии. Шрифтовая пара объединяет геометричный Montserrat и выразительный Bounded.",
        layout: "grid-2",
        media: [
          {
            src: "/images/alter-pattern.jpg",
            width: 1600,
            height: 1170,
            alt: "ALTER: фирменный геометрический паттерн",
            caption: "Фирменный паттерн бренда",
          },
          {
            src: "/images/alter-logo-variants.jpg",
            width: 867,
            height: 595,
            alt: "ALTER: версии логотипа в фирменных оттенках",
            caption: "Основная, акцентная и контурная версии логотипа",
          },
        ],
      },
      {
        number: "03",
        title: "Clothing & Graphics",
        subtitle: "Капсульные серии Outside the Frame и Inner World",
        text: "Для коллекции одежды разработаны две сюжетные графические серии. «Outside the Frame» сочетает сюрреалистический архитектурный портал, орнаментальные линии и световую звезду. «Inner World» строится на монохромной пластике и остром световом разломе. Оба принта адаптированы под футболки, двухслойные лонгсливы и худи.",
        layout: "grid-3",
        media: [
          {
            src: "/images/alter-tee-outside.jpg",
            width: 1600,
            height: 1290,
            alt: "ALTER: футболка Outside the Frame",
            caption: "Футболка · Outside the Frame",
          },
          {
            src: "/images/alter-longsleeve-outside.jpg",
            width: 1600,
            height: 1289,
            alt: "ALTER: лонгслив Outside the Frame",
            caption: "Двухслойный лонгслив · Outside the Frame",
          },
          {
            src: "/images/alter-hoodie-outside.jpg",
            width: 1600,
            height: 1289,
            alt: "ALTER: худи Outside the Frame",
            caption: "Худи · Outside the Frame",
          },
          {
            src: "/images/alter-tee-inner.jpg",
            width: 1600,
            height: 1290,
            alt: "ALTER: футболка Inner World",
            caption: "Футболка · Inner World",
          },
          {
            src: "/images/alter-longsleeve-inner.jpg",
            width: 1600,
            height: 1289,
            alt: "ALTER: лонгслив Inner World",
            caption: "Двухслойный лонгслив · Inner World",
          },
          {
            src: "/images/alter-hoodie-inner.jpg",
            width: 1600,
            height: 1289,
            alt: "ALTER: худи Inner World",
            caption: "Худи · Inner World",
          },
        ],
      },
      {
        number: "04",
        title: "Accessories & Packaging",
        subtitle: "Вязаные бини, зип-упаковка и фирменные пакеты",
        text: "Фирменный паттерн и знак естественно перенесены на аксессуары и упаковку: два варианта жаккардовых вязаных шапок бини в тёплом бежевом оттенке палитры, полупрозрачные зип-пакеты с маркировкой «Designed to Stand Out» и лаконичные белые пакеты с чёрным и серебряным тиснением.",
        layout: "grid-2",
        media: [
          {
            src: "/images/alter-beanie-1.jpg",
            width: 1284,
            height: 1600,
            alt: "ALTER: вязаная шапка бини, вариант 1",
            caption: "Шапка бини с тонким линейным паттерном",
          },
          {
            src: "/images/alter-beanie-2.jpg",
            width: 1600,
            height: 1229,
            alt: "ALTER: вязаная шапка бини, вариант 2",
            caption: "Шапка бини с контрастным жаккардовым паттерном",
          },
          {
            src: "/images/alter-ziplock-outside.jpg",
            width: 1600,
            height: 1142,
            alt: "ALTER: зип-упаковка Outside the Frame",
            caption: "Зип-упаковка для серии Outside the Frame",
          },
          {
            src: "/images/alter-ziplock-inner.jpg",
            width: 1600,
            height: 1142,
            alt: "ALTER: зип-упаковка Inner World",
            caption: "Зип-упаковка для серии Inner World",
          },
          {
            src: "/images/alter-bag-black.jpg",
            width: 1600,
            height: 1223,
            alt: "ALTER: фирменный пакет с чёрным логотипом",
            caption: "Фирменный пакет · чёрное нанесение",
          },
          {
            src: "/images/alter-bag-silver.jpg",
            width: 1600,
            height: 1223,
            alt: "ALTER: фирменный пакет с серебряным тиснением",
            caption: "Фирменный пакет · серебряное тиснение",
          },
        ],
      },
      {
        number: "05",
        title: "Brand Applications",
        subtitle: "Навесные бирки и тактильные визитные карточки",
        text: "Завершают систему печатные и текстильные детали: двусторонние навесные бирки на бежевом и оливковом шнурках с размерной сеткой и пиктограммами ухода, а также минималистичные визитные карточки с тонкой сеткой паттерна.",
        layout: "grid-2",
        media: [
          {
            src: "/images/alter-tags.jpg",
            width: 1600,
            height: 1462,
            alt: "ALTER: навесные бирки для одежды",
            caption: "Навесные ярлыки с размерной сеткой и знаками ухода",
          },
          {
            src: "/images/alter-cards.jpg",
            width: 1600,
            height: 1442,
            alt: "ALTER: визитные карточки",
            caption: "Фирменные визитные карточки ALTER",
          },
        ],
      },
    ],
  },
  {
    slug: "aroma",
    number: "02",
    title: "AROMA",
    displayTitle: "AROMA COFFEE & BAKERY",
    category: "Брендинг · Упаковка · Средовой дизайн",
    year: "2026",
    summary:
      "Единая визуальная система для кофейни и пекарни AROMA («Follow the Scent»): органический логотип с пластикой кофейного зерна, тёплая палитра обжарки, упаковка зернового кофе, стаканчики, меню, униформа и брендирование пространства.",
    role: "Концептуальный проект: логотип, паттерн, упаковка, меню, интерьерные носители",
    deliverables: [
      "Логотип и палитра",
      "Органический паттерн",
      "Упаковка кофе и стаканчики",
      "Печатное меню и визитки",
      "Форма бариста и интерьер",
    ],
    theme: {
      bg: "#23170F",
      surface: "#312116",
      ink: "#F7F3EC",
      accent: "#D5B17E",
      accentInk: "#23170F",
    },
    cover: {
      src: "/images/aroma-pouches.jpg",
      width: 1600,
      height: 1559,
      alt: "AROMA: упаковка свежеобжаренного кофе",
    },
    previewGallery: [
      {
        src: "/images/aroma-cups.jpg",
        width: 1482,
        height: 1600,
        alt: "AROMA: стаканчики to-go",
      },
      {
        src: "/images/aroma-counter.jpg",
        width: 1057,
        height: 800,
        alt: "AROMA: интерьер и барная стойка",
      },
      {
        src: "/images/aroma-menu.jpg",
        width: 1102,
        height: 1499,
        alt: "AROMA: печатное меню",
      },
    ],
    palette: [
      { name: "Тёмный эспрессо", hex: "#2E1E12" },
      { name: "Тёплая обжарка", hex: "#7A482B" },
      { name: "Карамельный латте", hex: "#D5B17E" },
      { name: "Молочная пенка", hex: "#FFFFFF" },
    ],
    sections: [
      {
        number: "01",
        title: "Logo & Visual Identity",
        subtitle: "Органический акцидентный знак AROMA",
        text: "Логотип AROMA построен на мягких, округлых формах с характерной прорезью кофейного зерна внутри букв. Пластика знака задаёт дружелюбный, тёплый и тактильный тон всей коммуникации кофейни.",
        layout: "banner",
        media: [
          {
            src: "/images/aroma-logo.jpg",
            width: 1175,
            height: 230,
            alt: "AROMA: фирменный логотип",
            caption: "Акцидентный логотип AROMA",
          },
        ],
      },
      {
        number: "02",
        title: "Pattern & Color Palette",
        subtitle: "Тёплая палитра обжарки и волновой линейный паттерн",
        text: "Фирменная палитра воспроизводит градацию оттенков кофе: от глубокого эспрессо до карамельного латте и чистой молочной пены. Волнообразный линейный паттерн из стилизованных зёрен объединяет упаковку, печатное меню и интерьерные поверхности.",
        layout: "palette",
        media: [],
      },
      {
        number: "03",
        title: "Coffee Packaging",
        subtitle: "Упаковка свежеобжаренного кофе и стаканчики to-go",
        text: "Для фасованного кофе Aroma House Blend разработана контрастная упаковка с ритмичным паттерном и чистой информационной зоной на этикетке. Стаканчики to-go выполнены в двух версиях (тёмная и светлая) для визуального разнообразия выдачи.",
        layout: "grid-2",
        media: [
          {
            src: "/images/aroma-pouches.jpg",
            width: 1600,
            height: 1559,
            alt: "AROMA: пачки зернового кофе",
            caption: "Пачки зернового кофе Aroma House Blend",
          },
          {
            src: "/images/aroma-cups.jpg",
            width: 1482,
            height: 1600,
            alt: "AROMA: фирменные стаканчики",
            caption: "Стаканчики to-go в двух цветовых вариантах",
          },
        ],
      },
      {
        number: "04",
        title: "Menu & Print",
        subtitle: "Печатное меню кофейни и визитные карточки",
        text: "Меню «Warm Coffee. Good Mood.» сочетает чистую двухколоночную типографику, удобную навигацию по напиткам и десертам и боковую графическую полосу фирменного паттерна. Комплект дополняют тактильные визитки в оттенке обжарки.",
        layout: "grid-3",
        media: [
          {
            src: "/images/aroma-menu.jpg",
            width: 1102,
            height: 1499,
            alt: "AROMA: макет печатного меню",
            caption: "Вёрстка печатного меню",
          },
          {
            src: "/images/aroma-menu-hand.jpg",
            width: 1372,
            height: 1600,
            alt: "AROMA: меню в руках гостя",
            caption: "Меню в живой среде кофейни",
          },
          {
            src: "/images/aroma-cards.jpg",
            width: 1600,
            height: 1069,
            alt: "AROMA: визитные карточки",
            caption: "Фирменные визитки кофейни",
          },
        ],
      },
      {
        number: "05",
        title: "Interior & Applications",
        subtitle: "Барная стойка, настенная графика и форма бариста",
        text: "Айдентика масштабирована в интерьерное пространство: световая вывеска над зоной бариста, фрезерованный деревянный фасад стойки с паттерном, акцентная стена в зале с крупным логотипом и коричневый фартук с кепкой для команды.",
        layout: "grid-3",
        media: [
          {
            src: "/images/aroma-counter.jpg",
            width: 1057,
            height: 800,
            alt: "AROMA: интерьер и барная стойка",
            caption: "Барная стойка и световая вывеска",
          },
          {
            src: "/images/aroma-wall.jpg",
            width: 1099,
            height: 808,
            alt: "AROMA: настенная графика в интерьере",
            caption: "Настенная графика AROMA Coffee & Bakery",
          },
          {
            src: "/images/aroma-apron.jpg",
            width: 1014,
            height: 1600,
            alt: "AROMA: униформа и фартук бариста",
            caption: "Униформа и фартук бариста",
          },
        ],
      },
    ],
  },
  {
    slug: "dravix",
    number: "03",
    title: "DRAVIX",
    displayTitle: "DRAVIX PACKAGING SYSTEM",
    category: "Дизайн упаковки · POSM · Спортивное питание",
    year: "2026",
    summary:
      "Концептуальный дизайн упаковки энергетических батончиков DRAVIX («Fuel Your Drive») и комплекс POS-материалов для ритейла: линейка обёрток, шоубокс, вертикальные плакаты, воблер и торговые стойки.",
    role: "Концептуальный проект: упаковка, логотип, шоубокс и POS-носители",
    deliverables: [
      "Индустриальный логотип",
      "Линейка упаковок батончиков",
      "Ритейл-шоубокс",
      "POS-плакаты и воблер",
      "Напольные торговые стойки",
    ],
    theme: {
      bg: "#1B1C1A",
      surface: "#262824",
      ink: "#F5F5F5",
      accent: "#A4D409",
      accentInk: "#131313",
    },
    cover: {
      src: "/images/dravix-display-box.jpg",
      width: 1600,
      height: 1559,
      alt: "DRAVIX: шоубокс и энергетический батончик",
    },
    previewGallery: [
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
    ],
    palette: [
      { name: "Индустриальный графит", hex: "#5A5A5A" },
      { name: "Кислотный лайм", hex: "#A4D409" },
      { name: "Энергичный оранжевый", hex: "#EE8C00" },
      { name: "Контрастный белый", hex: "#FFFFFF" },
    ],
    sections: [
      {
        number: "01",
        title: "Packaging & Bar Lineup",
        subtitle: "Шоубокс и линейка флоу-пак упаковок батончиков",
        text: "Для линейки энергетических батончиков DRAVIX разработана высококонтрастная визуальная система, заметная на полке с первого взгляда. Массивный трафаретный логотип, диагональные скоростные полосы и сочетание графита с кислотным лаймом и оранжевым подчёркивают динамичный характер продукта.",
        layout: "grid-2",
        media: [
          {
            src: "/images/dravix-display-box.jpg",
            width: 1600,
            height: 1559,
            alt: "DRAVIX: шоубокс для батончиков",
            caption: "Прикассовый шоубокс и батончик DRAVIX",
          },
          {
            src: "/images/dravix-bars.jpg",
            width: 1600,
            height: 1450,
            alt: "DRAVIX: линейка упаковок батончиков",
            caption: "Вариации упаковки энергетических батончиков",
          },
        ],
      },
      {
        number: "02",
        title: "Retail & POS Materials",
        subtitle: "POS-плакаты, рекламный воблер и торговые стойки",
        text: "Упаковочная графика развёрнута в систему торгового оформления: вертикальные постеры с продуктовым акцентом и слоганом «Fuel Your Drive», круглый полочный воблер и брендированные напольные стойки для выкладки в точках продаж.",
        layout: "grid-3",
        media: [
          {
            src: "/images/dravix-posters.jpg",
            width: 1600,
            height: 1507,
            alt: "DRAVIX: вертикальные POS-плакаты",
            caption: "Вертикальные POS-плакаты для ритейла",
          },
          {
            src: "/images/dravix-wobbler.jpg",
            width: 1383,
            height: 1600,
            alt: "DRAVIX: полочный воблер",
            caption: "Рекламный воблер для полки",
          },
          {
            src: "/images/dravix-stands.jpg",
            width: 1083,
            height: 1078,
            alt: "DRAVIX: напольные торговые стойки",
            caption: "Фирменные торговые стойки",
          },
        ],
      },
    ],
  },
  {
    slug: "vesora",
    number: "04",
    title: "VESORA",
    displayTitle: "VESORA SPORTSWEAR IDENTITY",
    category: "Фирменный стиль · Спортивная одежда и обувь",
    year: "2026",
    summary:
      "Цельный фирменный стиль спортивного бренда VESORA («Эстетика движения в каждой детали»): динамический знак с цветовым импульсом скорости, визитки, наружный билборд, брендированные кроссовки и спортивный костюм.",
    role: "Концептуальный проект: фирменный знак, наружная реклама, обувь и экипировка",
    deliverables: [
      "Фирменный знак и логотип",
      "Визитные карточки",
      "Наружный билборд",
      "Дизайн нанесения на кроссовки",
      "Спортивный костюм",
    ],
    theme: {
      bg: "#181C30",
      surface: "#232842",
      ink: "#F5F5F5",
      accent: "#E36B52",
      accentInk: "#FFFFFF",
    },
    cover: {
      src: "/images/vesora-billboard.jpg",
      width: 1600,
      height: 1212,
      alt: "VESORA: наружный билборд «Эстетика движения в каждой детали»",
    },
    previewGallery: [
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
        alt: "VESORA: визитки",
      },
    ],
    palette: [
      { name: "Глубокий индиго", hex: "#252A4A" },
      { name: "Коралловый импульс", hex: "#D85A4A" },
      { name: "Тёплый закат", hex: "#E98B5A" },
      { name: "Чистый светлый", hex: "#F2F2F4" },
    ],
    sections: [
      {
        number: "01",
        title: "Brand Mark & Stationery",
        subtitle: "Фирменный знак, логотип и визитные карточки",
        text: "Знак VESORA построен из многослойных цветовых форм, передающих энергию движения, в паре с уверенным геометрическим гротеском. Эффект горизонтального размытия скорости становится фирменным графическим приёмом на визитках и рекламных макетах.",
        layout: "grid-2",
        media: [
          {
            src: "/images/vesora-logo.jpg",
            width: 446,
            height: 408,
            alt: "VESORA: фирменный знак и логотип",
            caption: "Фирменный знак и логотип VESORA",
          },
          {
            src: "/images/vesora-cards.jpg",
            width: 1448,
            height: 1600,
            alt: "VESORA: фирменные визитные карточки",
            caption: "Визитные карточки с эффектом динамического шлейфа",
          },
        ],
      },
      {
        number: "02",
        title: "Outdoor Campaign",
        subtitle: "Наружная реклама в городской среде",
        text: "Наружный билборд со слоганом «Эстетика движения в каждой детали» объединяет контрастную композицию: знак на глубоком тёмно-синем блоке и динамичный цветовой след за названием бренда.",
        layout: "banner",
        media: [
          {
            src: "/images/vesora-billboard.jpg",
            width: 1600,
            height: 1212,
            alt: "VESORA: наружный билборд",
            caption: "Наружный билборд в городской архитектуре",
          },
        ],
      },
      {
        number: "03",
        title: "Footwear & Sportswear",
        subtitle: "Кроссовки и спортивный костюм",
        text: "Визуальный язык VESORA перенесён на ключевые продуктовые носители: лаконичная маркировка на кроссовках глубокого синего оттенка и акцентные градиентные вставки на спортивном костюме.",
        layout: "grid-2",
        media: [
          {
            src: "/images/vesora-sneaker.jpg",
            width: 1500,
            height: 1148,
            alt: "VESORA: брендированные кроссовки",
            caption: "Кроссовки с фирменной маркировкой",
          },
          {
            src: "/images/vesora-tracksuit.jpg",
            width: 1600,
            height: 1492,
            alt: "VESORA: спортивный костюм",
            caption: "Спортивный костюм с градиентными акцентами",
          },
        ],
      },
    ],
  },
  {
    slug: "typomania",
    number: "05",
    title: "TYPOMANIA",
    displayTitle: "TYPOMANIA FESTIVAL GRAPHICS",
    category: "Фестивальная графика · Экспериментальная типографика",
    year: "2026",
    summary:
      "Экспериментальная графическая система для международного фестиваля типографики TYPOMANIA (Астана, 28 и 29 ноября): главный горизонтальный баннер, серия плакатов, деформированные вертикальные форматы и коллажная типографика.",
    role: "Фестивальная графика: баннер, плакатная система, типографические модули",
    deliverables: [
      "Горизонтальный баннер фестиваля",
      "Серия фестивальных плакатов",
      "Вертикальные кинетические модули",
      "Монохромная графическая система",
    ],
    theme: {
      bg: "#161618",
      surface: "#212125",
      ink: "#F5F5F5",
      accent: "#C4C7CE",
      accentInk: "#131313",
    },
    cover: {
      src: "/images/typomania-full.jpg",
      width: 1600,
      height: 1233,
      alt: "TYPOMANIA: графическая система фестиваля",
    },
    previewGallery: [
      {
        src: "/images/typomania-banner.jpg",
        width: 1600,
        height: 196,
        alt: "TYPOMANIA: главный горизонтальный баннер",
      },
      {
        src: "/images/poster-typomania-2.jpg",
        width: 683,
        height: 1400,
        alt: "TYPOMANIA: коллажный плакат серии",
      },
    ],
    palette: [
      { name: "Графитовый чёрный", hex: "#161618" },
      { name: "Серебристый хром", hex: "#C4C7CE" },
      { name: "Светлый пепел", hex: "#ECECE8" },
    ],
    sections: [
      {
        number: "01",
        title: "Main Festival Banner",
        subtitle: "Горизонтальный баннер с контрастной антиквой и металлической фактурой",
        text: "Главный баннер фестиваля задаёт тон всей серии: вытянутая контрастная антиква с острыми засечками, металлизированные световые грани и строгая навигационная строка с датами и локацией проведения в Астане.",
        layout: "banner",
        media: [
          {
            src: "/images/typomania-banner.jpg",
            width: 1600,
            height: 196,
            alt: "TYPOMANIA: горизонтальный баннер",
            caption: "Главный горизонтальный баннер TYPOMANIA",
          },
        ],
      },
      {
        number: "02",
        title: "Graphic System & Collage Series",
        subtitle: "Полная композиция носителей и коллажный плакат серии",
        text: "Графическая система объединяет несколько форматов в единый визуальный ритм: работа со слоями текстур, световыми бликами, фрагментированными образами и острыми чёрными звёздными акцентами.",
        layout: "grid-2",
        media: [
          {
            src: "/images/typomania-full.jpg",
            width: 1600,
            height: 1233,
            alt: "TYPOMANIA: полная серия носителей",
            caption: "Общая композиция графической системы фестиваля",
          },
          {
            src: "/images/poster-typomania-2.jpg",
            width: 683,
            height: 1400,
            alt: "TYPOMANIA: коллажный плакат со звёздными акцентами",
            caption: "Коллажный плакат с акцентными звёздами",
          },
        ],
      },
      {
        number: "03",
        title: "Typographic Fragments & Vertical Strips",
        subtitle: "Узкие вертикальные форматы с кинетическим растяжением букв",
        text: "Дополнительные вертикальные носители исследуют предельную деформацию шрифтовых форм: буква превращается в ритмический паттерн, наложенный поверх растровых и текстурных портретных слоёв.",
        layout: "grid-2",
        media: [
          {
            src: "/images/typomania-strip-1.jpg",
            width: 366,
            height: 1400,
            alt: "TYPOMANIA: вертикальный типографический модуль I",
            caption: "Вертикальный модуль · ритм и растр",
          },
          {
            src: "/images/typomania-strip-2.jpg",
            width: 411,
            height: 1400,
            alt: "TYPOMANIA: вертикальный типографический модуль II",
            caption: "Вертикальный модуль · контрастный портрет и шрифт",
          },
        ],
      },
    ],
  },
];

// 5 posters — Black Opium & DRAVIX Gummies removed, AROMA Menu lives inside AROMA case study
export const POSTERS: PosterItem[] = [
  {
    id: "poster-typomania",
    number: "01",
    title: "TYPOMANIA",
    category: "Фестивальный плакат",
    year: "2026",
    description:
      "Типографический плакат для международного фестиваля TYPOMANIA (Астана, 28 и 29 ноября) с контрастной антиквой и монохромной фактурой.",
    src: "/images/poster-typomania-1.jpg",
    width: 668,
    height: 1400,
  },
  {
    id: "poster-design",
    number: "02",
    title: "DESIGN",
    category: "Экспериментальная типографика",
    year: "2026",
    description:
      "Экспериментальный плакат, объединяющий тактильную фактуру плёнки, каркасную сетку и экспрессивную красную обводку.",
    src: "/images/poster-design.jpg",
    width: 1007,
    height: 1500,
  },
  {
    id: "poster-innovations",
    number: "03",
    title: "ИННОВАЦИИ И ДИЗАЙН 2026",
    category: "Выставочная афиша",
    year: "2026",
    description:
      "Афиша международной выставки в эстетике швейцарской модульной сетки и конструктивизма с локальным красным акцентом.",
    src: "/images/poster-innovations.jpg",
    width: 1010,
    height: 1500,
  },
  {
    id: "poster-rock-night",
    number: "04",
    title: "ROCK NIGHT",
    category: "Концертная афиша",
    year: "2026",
    description:
      "Фактурная концертная афиша с текстурой дерева, потёртой бумаги, электрогитары и контрастной вёрсткой.",
    src: "/images/poster-rock-night.jpg",
    width: 1010,
    height: 1500,
  },
  {
    id: "poster-marshall",
    number: "05",
    title: "MARSHALL AUDIO",
    category: "Рекламная графика",
    year: "2026",
    description:
      "Энергичный рекламный постер беспроводных наушников «Кайфуй от звука» в Y2K-эстетике с яркой звёздной вспышкой.",
    src: "/images/poster-headphones.jpg",
    width: 1005,
    height: 1500,
  },
];

// Clean Hero & Footer cursor trail — no Black Opium, no DRAVIX Gummies
export const TRAIL_IMAGES: string[] = [
  "/images/poster-innovations.jpg",
  "/images/poster-typomania-1.jpg",
  "/images/poster-design.jpg",
  "/images/poster-rock-night.jpg",
  "/images/poster-typomania-2.jpg",
  "/images/poster-headphones.jpg",
  "/images/alter-tags.jpg",
  "/images/aroma-cups.jpg",
  "/images/vesora-sneaker.jpg",
];

export function getProjectBySlug(slug: string): BrandProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
