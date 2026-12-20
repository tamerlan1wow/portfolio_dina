export interface MediaItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Optional native max display width so smaller logo assets never upscale/blur */
  maxDisplayWidth?: number;
  /** Light stage background for dark logos on paper/cream */
  lightStage?: string;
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
  layout?:
    | "grid-2"
    | "grid-3"
    | "showcase"
    | "banner"
    | "palette"
    | "logo-stage"
    | "series-equal";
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
  scopeNote?: string;
  role: string;
  deliverables: string[];
  featured?: boolean;
  badgeText?: string;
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
  accent: "acid" | "silver";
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
  roleEn: "Graphic Designer",
  heroPlaques: ["Айдентика", "Упаковка", "Полиграфия", "Мерч"],
  tagline: "Брендинг · Фирменный стиль · Плакатная графика · 2026",
  updatedLabel: "Астана · 2026",
  ctaLabel: "Написать в WhatsApp",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappUrl: WHATSAPP_URL,
  services: [
    "Айдентика и брендинг",
    "Дизайн упаковки",
    "Полиграфия",
    "Рекламная графика",
    "Редакционный дизайн",
    "Мерч и фирменные носители",
  ],
  socials: [
    {
      label: `WhatsApp · ${WHATSAPP_DISPLAY}`,
      shortLabel: "WhatsApp",
      href: WHATSAPP_URL,
      external: true,
    },
    { label: "Telegram", shortLabel: "Telegram", href: "#contact", external: false },
    { label: "Instagram", shortLabel: "Instagram", href: "#contact", external: false },
    { label: "Behance", shortLabel: "Behance", href: "#contact", external: false },
  ],
  heroTaglineShort:
    "Брендинг, фирменный стиль, дизайн упаковки, экспериментальная типографика и плакатная графика.",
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
    course: "Графический дизайн · 13.10.2025 - 04.11.2026",
    grade: "Диплом с оценкой «Отлично»",
    cityYear: "Астана, 2026",
    college: "Колледж искусств имени Акана Серэ · Дизайн интерьера, 2025 год",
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
        "В рамках дипломного проекта я разработала полноценный фирменный стиль бренда одежды ALTER (включая 40-страничный брендбук), охватив основные этапы создания айдентики: от формирования концепции и разработки логотипа до фирменных носителей и визуальной системы в применении.",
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
    "Колледж искусств имени Акана Серэ: дизайн интерьера, 2025 год",
    "Компьютерная Академия ШАГ: графический дизайн (13.10.2025 - 04.11.2026), диплом с оценкой «Отлично»",
    "Дипломный проект: бренд одежды ALTER (брендбук 40 страниц)",
  ],
  teamIntro:
    "Я начинающий графический дизайнер, готовый включаться в реальные проектные задачи, работать с обратной связью и развиваться внутри дизайн-команды.",
  teamCapabilities: [
    {
      number: "01",
      title: "Поиск референсов и создание мудбордов",
      detail: "Сбор визуального исследования, стилевых направлений и композиционных ориентиров перед стартом проекта.",
      accent: "acid",
    },
    {
      number: "02",
      title: "Разработка визуальных концепций",
      detail: "Поиск нестандартного характера проекта, объединение графики, цвета и типографики в цельную идею.",
      accent: "silver",
    },
    {
      number: "03",
      title: "Участие в создании айдентики",
      detail: "Построение визуальной системы, фирменных паттернов, цветовых схем и правил применения стиля.",
      accent: "acid",
    },
    {
      number: "04",
      title: "Работа с логотипами и фирменными элементами",
      detail: "Эскизный поиск формы, векторная отрисовка знаков, модульные сетки, охранные поля и масштабирование.",
      accent: "silver",
    },
    {
      number: "05",
      title: "Создание рекламной графики",
      detail: "Плакаты, афиши, наружные носители, баннеры и выразительные ключевые визуалы для кампаний.",
      accent: "acid",
    },
    {
      number: "06",
      title: "Разработка полиграфии",
      detail: "Вёрстка меню, визиток, навесных бирок, буклетов и других печатных носителей с вниманием к деталям.",
      accent: "silver",
    },
    {
      number: "07",
      title: "Концепции упаковки",
      detail: "Визуальные решения для продуктовой упаковки, этикеток, шоубоксов, пакетов и POS-материалов.",
      accent: "acid",
    },
    {
      number: "08",
      title: "Подготовка презентаций",
      detail: "Структурированная подача дизайн-концепций, кейсов и визуальных систем для защиты перед командой или клиентом.",
      accent: "silver",
    },
    {
      number: "09",
      title: "Работа с графическими материалами и мокапами",
      detail: "Аккуратная адаптация графики на реальные носители, подготовка качественной визуальной подачи проектов.",
      accent: "acid",
    },
  ] as TeamCapability[],
};

export const PROJECTS: BrandProject[] = [
  {
    slug: "alter",
    number: "01",
    title: "ALTER",
    displayTitle: "ALTER · BRAND IDENTITY",
    category: "Айдентика · Дипломный проект · Брендбук 40 стр.",
    year: "2026",
    featured: true,
    badgeText: "ДИПЛОМ · БРЕНДБУК 40 СТР.",
    summary:
      "Дипломный проект: целостная система фирменной идентификации бренда современной одежды ALTER. В портфолио показаны ключевые фрагменты 40-страничного брендбука: концепция, логотип, модульная сетка, паттерн, палитра, типографика, одежда, аксессуары, упаковка, бирки и визитки.",
    scopeNote:
      "Проект включает полноценный брендбук объёмом 40 страниц. На этой странице представлены избранные ключевые разделы и носители, раскрывающие логику и масштаб визуальной системы ALTER.",
    role: "Дипломный проект: брендбук (40 стр.), логотип, визуальная система, мерч, упаковка",
    deliverables: [
      "Брендбук 40 страниц",
      "Концепция и манифест",
      "Логотип и модульная сетка",
      "Паттерн и палитра",
      "Капсульная одежда",
      "Аксессуары, упаковка, бирки",
    ],
    theme: {
      bg: "#141416",
      surface: "#1D1D20",
      ink: "#FFFFFF",
      accent: "#D5FF38",
      accentInk: "#111111",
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
        src: "/images/alter-cards.jpg",
        width: 1600,
        height: 1442,
        alt: "ALTER: фирменные визитки",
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
        subtitle: "Поиск формы, модульная сетка, охранные поля и масштабирование",
        text: "В основе айдентики ALTER лежит идея свободы от навязанных рамок. Знак объединяет геометрическую ясность и заострённую звёздную пластику, отсылающую к эстетике сюрреализма. В 40-страничном брендбуке подробно описаны философия, целевая аудитория (18-30 лет), Tone of Voice, эскизный поиск формы, модульная сетка, охранные поля (11,9x) и минимально допустимый размер знака (10 мм).",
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
            maxDisplayWidth: 620,
            lightStage: "#FFFFFF",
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
        text: "Фирменный паттерн и знак перенесены на аксессуары и упаковку: два варианта жаккардовых вязаных шапок бини в тёплом бежевом оттенке палитры, полупрозрачные зип-пакеты с маркировкой «Designed to Stand Out» и лаконичные белые пакеты с чёрным и серебряным тиснением.",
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
    displayTitle: "AROMA · COFFEE & BAKERY",
    category: "Айдентика кофейни · Упаковка · Средовой дизайн",
    year: "2026",
    summary:
      "Единая айдентика кофейни и пекарни AROMA («Follow the Scent»): выразительный органический логотип с пластикой кофейного зерна, тёплая палитра обжарки, фирменный паттерн, упаковка кофе, стаканчики, меню, визитки, интерьер и униформа.",
    role: "Концептуальный проект: логотип, паттерн, палитра, упаковка, полиграфия и интерьер",
    deliverables: [
      "Органический логотип",
      "Палитра и паттерн",
      "Упаковка кофе и стаканчики",
      "Меню и визитные карточки",
      "Интерьер и униформа",
    ],
    theme: {
      bg: "#21160E",
      surface: "#2E1F14",
      ink: "#F7F3EC",
      accent: "#D5B17E",
      accentInk: "#21160E",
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
        src: "/images/aroma-cards.jpg",
        width: 1600,
        height: 1069,
        alt: "AROMA: фирменные визитные карточки",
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
        title: "Logo & Signature Graphics",
        subtitle: "Крупная презентация органического логотипа и фирменной графики AROMA",
        text: "Центральный элемент айдентики AROMA: авторский акцидентный логотип, построенный на мягких округлых формах с характерной прорезью кофейного зерна внутри букв. Пластика знака задаёт дружелюбный, тёплый и тактильный образ всей кофейни и уверенно работает как самостоятельно, так и в паре с линейным паттерном.",
        layout: "logo-stage",
        media: [
          {
            src: "/images/aroma-logo.jpg",
            width: 1175,
            height: 230,
            alt: "AROMA: фирменный логотип кофейни",
            caption: "Оригинальный акцидентный логотип AROMA",
            maxDisplayWidth: 680,
            lightStage: "#F7F3EC",
          },
        ],
      },
      {
        number: "02",
        title: "Pattern & Color Palette",
        subtitle: "Тёплая палитра обжарки и волновой паттерн кофейных зёрен",
        text: "Фирменная палитра воспроизводит естественную градацию оттенков кофе: от глубокого эспрессо и тёплой обжарки до карамельного латте и чистой молочной пены. Волнообразный линейный паттерн из стилизованных зёрен связывает воедино упаковку, печатное меню и интерьер кофейни.",
        layout: "palette",
        media: [],
      },
      {
        number: "03",
        title: "Coffee Packaging & Cups",
        subtitle: "Упаковка свежеобжаренного кофе и стаканчики to-go",
        text: "Для фасованного кофе Aroma House Blend разработана контрастная упаковка с ритмичным паттерном и чистой информационной зоной на этикетке. Стаканчики to-go выполнены в двух версиях (тёмная и светлая) для выразительного разнообразия выдачи.",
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
        text: "Меню «Warm Coffee. Good Mood.» сочетает чистую двухколоночную типографику, удобную навигацию по напиткам и десертам и боковую графическую полосу фирменного паттерна. Полиграфический комплект дополняют тактильные визитки в оттенке обжарки.",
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
        title: "Interior & Uniform",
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
    displayTitle: "DRAVIX · PACKAGING SYSTEM",
    category: "Дизайн упаковки · POSM · Спортивное питание",
    year: "2026",
    summary:
      "Полноценный кейс упаковочного и рекламного дизайна для энергетических батончиков DRAVIX («Fuel Your Drive»): индустриальный логотип, линейка обёрток, прикассовый шоубокс, POS-плакаты, рекламный воблер и торговые стойки.",
    role: "Концептуальный проект: логотип, дизайн упаковки, шоубокс и POS-материалы",
    deliverables: [
      "Трафаретный логотип",
      "Линейка упаковок батончиков",
      "Прикассовый шоубокс",
      "POS-плакаты и воблер",
      "Напольные торговые стойки",
    ],
    theme: {
      bg: "#191A18",
      surface: "#232521",
      ink: "#FFFFFF",
      accent: "#D5FF38",
      accentInk: "#111111",
    },
    cover: {
      src: "/images/dravix-display-box.jpg",
      width: 1600,
      height: 1559,
      alt: "DRAVIX: шоубокс и энергетический батончик",
    },
    previewGallery: [
      {
        src: "/images/dravix-logo.jpg",
        width: 1600,
        height: 745,
        alt: "DRAVIX: фирменный трафаретный логотип",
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
        title: "Logo & Brand Palette",
        subtitle: "Индустриальный трафаретный логотип DRAVIX",
        text: "Мощный трафаретный логотип DRAVIX с жёсткими вертикальными прорезями передаёт характер спортивного драйва и отлично читается как на компактной обёртке батончика, так и на крупном торговом оборудовании.",
        layout: "logo-stage",
        media: [
          {
            src: "/images/dravix-logo.jpg",
            width: 1600,
            height: 745,
            alt: "DRAVIX: оригинальный логотип бренда",
            caption: "Оригинальный трафаретный логотип DRAVIX",
            maxDisplayWidth: 740,
            lightStage: "#F5F5F5",
          },
        ],
      },
      {
        number: "02",
        title: "Packaging & Display Box",
        subtitle: "Шоубокс и линейка флоу-пак упаковок батончиков",
        text: "Для линейки энергетических батончиков разработана высококонтрастная визуальная система, заметная на полке с первого взгляда. Диагональные скоростные полосы и сочетание графита с кислотным лаймом и оранжевым подчёркивают динамичный характер продукта.",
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
        number: "03",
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
    displayTitle: "VESORA · SPORTSWEAR IDENTITY",
    category: "Фирменный стиль · Спортивная одежда и обувь",
    year: "2026",
    summary:
      "Цельный фирменный стиль спортивного бренда VESORA («Эстетика движения в каждой детали»): динамический знак с цветовым импульсом скорости, визитки, наружный билборд, брендированные кроссовки и спортивный костюм.",
    role: "Концептуальный проект: фирменный знак, наружная реклама, обувь и экипировка",
    deliverables: [
      "Фирменный знак и логотип",
      "Визитные карточки",
      "Наружный билборд",
      "Брендированные кроссовки",
      "Спортивный костюм",
    ],
    theme: {
      bg: "#161A2C",
      surface: "#20253D",
      ink: "#FFFFFF",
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
        text: "Знак VESORA построен из многослойных цветовых форм, передающих энергию движения, в паре с уверенным геометрическим гротеском. Эффект горизонтального размытия скорости становится фирменным графическим приёмом на визитках и рекламных носителях.",
        layout: "grid-2",
        media: [
          {
            src: "/images/vesora-logo.jpg",
            width: 446,
            height: 408,
            alt: "VESORA: фирменный знак и логотип",
            caption: "Фирменный знак и логотип VESORA",
            maxDisplayWidth: 360,
            lightStage: "#F5F5F5",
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
        title: "Outdoor Advertising & Billboard",
        subtitle: "Рекламная подача бренда в городской архитектуре",
        text: "Ключевой рекламный носитель проекта: широкоформатный наружный билборд со слоганом «Эстетика движения в каждой детали». Контрастная двухчастная композиция объединяет фирменный знак на глубоком тёмно-синем фоне и динамичный цветовой импульс скорости за логотипом.",
        layout: "banner",
        media: [
          {
            src: "/images/vesora-billboard.jpg",
            width: 1600,
            height: 1212,
            alt: "VESORA: наружный билборд",
            caption: "Наружный билборд «Эстетика движения в каждой детали»",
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
    displayTitle: "TYPOMANIA · FESTIVAL SERIES",
    category: "Экспериментальная типографика · Единая серия плакатов",
    year: "2026",
    summary:
      "Единая серия экспериментальных плакатов и фестивальной графики для международного фестиваля типографики TYPOMANIA (Астана, 28 и 29 ноября). Все плакаты и вертикальные модули являются равнозначными частями одной визуальной композиции.",
    role: "Фестивальная графика: равнозначная серия плакатов, баннер и типографические модули",
    deliverables: [
      "Единая серия плакатов",
      "Горизонтальный баннер",
      "Вертикальные типографические модули",
      "Монохромная графическая система",
    ],
    theme: {
      bg: "#151517",
      surface: "#1E1E22",
      ink: "#FFFFFF",
      accent: "#D5FF38",
      accentInk: "#111111",
    },
    cover: {
      src: "/images/typomania-full.jpg",
      width: 1600,
      height: 1233,
      alt: "TYPOMANIA: единая серия плакатов и фестивальной графики",
    },
    previewGallery: [
      {
        src: "/images/poster-typomania-1.jpg",
        width: 668,
        height: 1400,
        alt: "TYPOMANIA: плакат серии I",
      },
      {
        src: "/images/poster-typomania-2.jpg",
        width: 683,
        height: 1400,
        alt: "TYPOMANIA: плакат серии II",
      },
      {
        src: "/images/typomania-strip-2.jpg",
        width: 411,
        height: 1400,
        alt: "TYPOMANIA: вертикальный модуль серии",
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
        title: "Festival Banner",
        subtitle: "Горизонтальный баннер серии TYPOMANIA",
        text: "Горизонтальный баннер задаёт общую типографическую интонацию серии: вытянутая контрастная антиква с острыми засечками, металлическая фактура и чёткая информационная строка с датами фестиваля в Астане.",
        layout: "banner",
        media: [
          {
            src: "/images/typomania-banner.jpg",
            width: 1600,
            height: 196,
            alt: "TYPOMANIA: горизонтальный баннер",
            caption: "Горизонтальный баннер фестиваля TYPOMANIA",
          },
        ],
      },
      {
        number: "02",
        title: "Unified Poster Series",
        subtitle: "Все плакаты и модули серии в равнозначной выставочной подаче",
        text: "Вся серия TYPOMANIA работает как единая композиция без деления на главный и второстепенные листы: четыре равнозначных вертикальных формата выстроены в общий ритм, исследуя деформацию букв, растровую текстуру, световые блики и графические звёздные акценты.",
        layout: "series-equal",
        media: [
          {
            src: "/images/typomania-strip-1.jpg",
            width: 366,
            height: 1400,
            alt: "TYPOMANIA: плакат серии 01 (вертикальный ритм)",
            caption: "Лист 01 · вертикальный ритм",
          },
          {
            src: "/images/poster-typomania-1.jpg",
            width: 668,
            height: 1400,
            alt: "TYPOMANIA: плакат серии 02 (монохромная текстура)",
            caption: "Лист 02 · монохромная пластика",
          },
          {
            src: "/images/poster-typomania-2.jpg",
            width: 683,
            height: 1400,
            alt: "TYPOMANIA: плакат серии 03 (коллаж и звёзды)",
            caption: "Лист 03 · коллаж и звёздные акценты",
          },
          {
            src: "/images/typomania-strip-2.jpg",
            width: 411,
            height: 1400,
            alt: "TYPOMANIA: плакат серии 04 (контрастный портрет)",
            caption: "Лист 04 · контрастный портрет",
          },
        ],
      },
      {
        number: "03",
        title: "Complete Composition Overview",
        subtitle: "Общий выставочный вид графической системы",
        text: "Сводная композиция демонстрирует, как баннер и все четыре вертикальных листа серии взаимодействуют в едином пространстве, сохраняя цельную типографическую концепцию фестиваля.",
        layout: "banner",
        media: [
          {
            src: "/images/typomania-full.jpg",
            width: 1600,
            height: 1233,
            alt: "TYPOMANIA: общий вид всей серии",
            caption: "Полная выставочная композиция серии TYPOMANIA",
          },
        ],
      },
    ],
  },
];

// Independent Posters gallery — 5 standalone posters (NO Black Opium, NO AROMA menu, NO DRAVIX gummies)
export const POSTERS: PosterItem[] = [
  {
    id: "poster-typomania",
    number: "01",
    title: "TYPOMANIA",
    category: "Фестивальный плакат",
    year: "2026",
    description:
      "Типографический плакат из единой серии для международного фестиваля TYPOMANIA (Астана, 28 и 29 ноября).",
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

// Clean Hero & Footer cursor trail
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
