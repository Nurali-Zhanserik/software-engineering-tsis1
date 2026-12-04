/* ==========================================================================
   Trilingual Dictionary (kk, ru, en) — FR-01 & NFR-03
   ========================================================================== */
(function (global) {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];

  const TRANSLATIONS = {
    kk: {
      pageTitle: "Нұрәлі Жансерікұлы — Киберқауіпсіздік портфолиосы",
      metaDescription: "Нұрәлі Жансерікұлы — ҚБТУ «Ақпараттық технологиялар және киберқауіпсіздік» бакалавриатының 3-курс студенті. Қорғаныс қауіпсіздігі зертханалары, сандық криминалистика, жүйелерді нығайту және бағдарламалық инженерия портфолиосы.",
      skipToContent: "Негізгі мазмұнға өту",
      homeAriaLabel: "Нұрәлі Жансерікұлы — Басты бет",
      primaryNavLabel: "Негізгі шарлау мәзірі",
      brandHandle: "nurali",
      langGroupLabel: "Тілді таңдау",
      themeToggleLabel: "Түс режимін ауыстыру",
      mobileMenuOpenLabel: "Шарлау мәзірін ашу",
      mobileMenuCloseLabel: "Шарлау мәзірін жабу",

      navEducation: "Білім",
      navWork: "Пәндер мен жобалар",
      navTerminal: "CLI терминал",
      navSports: "Кодтан тыс",
      navContact: "Байланыс",

      heroBadge: "АТ және киберқауіпсіздік бакалавриаты · 3-курс · ҚБТУ",
      heroName: "Нұрәлі Жансерікұлы",
      heroRole: "Болашақ киберқауіпсіздік маманы · Қорғаныс қауіпсіздігі, жүйелерді нығайту және сенімді бағдарламалық инженерия",
      heroBio: "Қазақстан-Британ техникалық университетінде (ҚБТУ) «Ақпараттық технологиялар және киберқауіпсіздік» бағыты бойынша 3-курста білім аламын. Негізгі бағыттарым: blue-team тергеу процестері, желілік трафикті талдау, Linux жүйелерін қорғау, сандық криминалистика және детерминистік валидация жүйелерін әзірлеу.",
      linkGithub: "GitHub",
      linkLinkedin: "LinkedIn",
      linkCliCta: "CLI терминалды ашу",

      educationHeading: "Білім",
      educationSubtitle: "Математика, есептеу техникасы және ақпараттық қауіпсіздік саласындағы академиялық негіз.",

      workHeading: "Пәндер, зертханалар және жобалар",
      workSubtitle: "Санат бойынша сүзгіден өткізіңіз немесе техникалық мәліметтерді көру үшін кез келген карточканы таңдаңыз.",
      filterGroupLabel: "Пәндер, зертханалар және жобалар сүзгісі",
      filterAll: "Барлығы",
      filterCoursework: "Оқу пәндері",
      filterLabs: "Қорғаныс зертханалары",
      filterProjects: "Жобалар",
      filterCountTemplate: "Көрсетілген жазбалар саны: {count}",
      inspectBtn: "Толығырақ көру →",
      categoryLabels: {
        coursework: "Оқу пәні",
        labs: "Қорғаныс зертханасы",
        projects: "Жоба"
      },
      badgeUpcoming: "Келесі семестрде",

      terminalHeading: "Интерактивті CLI терминал",
      terminalSubtitle: "Профиль деректерін қорғалған браузер қабықшасында тексеріңіз. Команда енгізіңіз немесе төмендегі батырманы басыңыз.",
      terminalWindowLabel: "Интерактивті портфолио терминалы",
      cliChipsLabel: "Жылдам терминал командалары",
      cliInputLabel: "Терминал командасын енгізіңіз",
      cliPlaceholder: "'help' командасын жазып, Enter басыңыз...",
      cliRunBtn: "Іске қосу",
      cliClearBtn: "Тазалау",
      cliWelcomeLine1: "Нұрәлі Жансерікұлы — Қауіпсіздік портфолио қабықшасы (UTF-8)",
      cliWelcomeLine2: "Қолжетімді командалар тізімін көру үшін 'help' енгізіңіз.",
      cliUnknownCmd: "Белгісіз команда: '{cmd}'. Қолжетімді командаларды көру үшін 'help' теріңіз.",
      cliHelpHeader: "Қолжетімді командалар:",
      cliHelpItems: [
        "whoami     — Аты-жөні, оқу орны және кәсіби бағыты",
        "skills     — Негізгі киберқауіпсіздік және инженерия дағдылары",
        "education  — Академиялық хронология (ҚБТУ және БИЛ)",
        "sports     — Спорттық жетістіктер мен белсенділіктер",
        "contact    — Тексерілген байланыс арналары (GitHub және LinkedIn)",
        "help       — Барлық қолжетімді командалар тізімі",
        "clear      — Терминал экранын тазалау"
      ],
      cliWhoamiLines: [
        "Аты-жөні : Нұрәлі Жансерікұлы",
        "Оқу орны : Қазақстан-Британ техникалық университеті (ҚБТУ), 3-курс",
        "Мамандық : Ақпараттық технологиялар және киберқауіпсіздік (B.Sc.)",
        "Мақсаты  : Киберқауіпсіздік маманы (SOC / Blue Team / Жүйелік қауіпсіздік)"
      ],
      cliSkillsLines: [
        "[Қорғаныс қауіпсіздігі] TryHackMe зертханалары, SOC тергеулері, Splunk SPL, CTF",
        "[Желі және ОЖ]          Linux hardening (nftables, systemd), Wireshark, Nmap, Cisco AAA (TACACS+/RADIUS)",
        "[Криминалистика]        Диск және жедел жад артефактілерін талдау, chain-of-custody қағидалары",
        "[Криптография]          Симметриялық/асимметриялық шифрлар, PKI (келесі семестрде)",
        "[Инженерия]            Детерминистік валидация, автоматтандырылған тестілеу (11/11), қауіптерді модельдеу"
      ],
      cliEducationLines: [
        "2024 – Қазіргі уақыт : Қазақстан-Британ техникалық университеті (ҚБТУ) — АТ және киберқауіпсіздік (3-курс)",
        "2019 – 2024          : Білім-Инновация лицейі (БИЛ), Алматы"
      ],
      cliSportsLines: [
        "• Әуесқой лига футболы — «Турнирдің үздік ойыншысы» (Player of the Tournament) иегері",
        "• Баскетбол — Командалық ойын және алаңдағы үйлестіру",
        "• Тау шаңғысы — Төзімділік және қысқы спорттық дайындық"
      ],
      cliContactLines: [
        "GitHub   : https://github.com/Nurali-Zhanserik",
        "LinkedIn : https://www.linkedin.com/in/nurali-zhanserikuly-902563412",
        "Ескерту  : Жеке телефон нөмірі, мекенжай және студенттік ID құпиялылық мақсатында жарияланбайды."
      ],

      sportsHeading: "Кодтан тыс өмір",
      sportsSubtitle: "Терминалдан тыс командалық спорт түрлері және физикалық төзімділік.",

      contactHeading: "Байланыс",
      contactSubtitle: "Киберқауіпсіздік тағылымдамалары, SOC талдаушысы рөлдері немесе техникалық ынтымақтастық бойынша хабарласыңыз.",
      formNameLabel: "Аты-жөніңіз",
      formNamePlaceholder: "Мысалы: Әйгерім Садықова",
      formEmailLabel: "Электрондық поштаңыз",
      formEmailPlaceholder: "name@organization.com",
      formMessageLabel: "Хабарлама",
      formMessagePlaceholder: "Тағылымдама, қауіпсіздік жобасы немесе ынтымақтастық туралы жазыңыз...",
      formSubmitBtn: "Пошта жобасын ашу (mailto)",
      formCopyBtn: "Мәтінді көшіру",
      directChannelsTitle: "Тексерілген ашық профильдер",
      directChannelsDesc: "Бұл статикалық сайт үшінші тарап форма сервистерін және сыртқы трекингті қолданбайды. Жергілікті mailto жобасын жасай аласыз немесе ресми профильдер арқылы байланыса аласыз:",

      errNameRequired: "Аты-жөніңізді енгізіңіз (кемінде 2 таңба).",
      errEmailRequired: "Электрондық пошта мекенжайын енгізіңіз.",
      errEmailInvalid: "Жарамды электрондық пошта мекенжайын енгізіңіз (мысалы, user@domain.com).",
      errMessageRequired: "Хабарлама мәтінін енгізіңіз (кемінде 10 таңба).",
      feedbackMailtoOpened: "Тексеру сәтті өтті. Әдепкі пошта клиентінде хабарлама жобасы ашылды.",
      feedbackCopied: "Пішімделген хабарлама буферге көшірілді. Оны пошта клиентіне немесе LinkedIn жеке хабарламасына қоя аласыз.",
      feedbackCopyFailed: "Алмасу буферіне қолжетімділік шектелген. Пошта жобасын ашу батырмасын пайдаланыңыз.",
      mailSubjectTemplate: "Портфолио арқылы хабарлама: {name}",
      mailBodyHeaderFrom: "Жіберуші",
      mailBodyHeaderEmail: "Қайта байланыс поштасы",
      mailBodyHeaderMessage: "Хабарлама",

      privacyHeading: "Құпиялылық және қауіпсіздік туралы ескерту",
      privacyBody: "Бұл HTTPS арқылы орналастырылған 100% статикалық веб-сайт. Мұнда бақылау cookie файлдары, үшінші тарап аналитикасы және серверлік аутентификация жоқ. Браузердің localStorage жадында тек таңдалған тақырып пен тіл (kk/ru/en) сақталады. Сезімтал жеке деректер (студенттік ID, телефон нөмірі, үй мекенжайы және бағалар) әдейі енгізілмеген.",
      footerCopy: "© 2026 Нұрәлі Жансерікұлы · Статикалық HTML5 / CSS3 / Vanilla JS · UTF-8",

      modalCloseLabel: "Терезені жабу",
      modalCloseBtn: "Жабу",
      modalScopeHeading: "Техникалық мазмұны және нәтижелері",
      modalToolsHeading: "Құралдар, хаттамалар және тұжырымдамалар",

      announceLangChanged: "Тіл ауыстырылды: Қазақша",
      announceThemeDark: "Қараңғы тақырып қосылды",
      announceThemeLight: "Жарық тақырып қосылды"
    },

    ru: {
      pageTitle: "Нурали Жансерикулы — Портфолио по кибербезопасности",
      metaDescription: "Нурали Жансерикулы — студент 3-го курса бакалавриата КБТУ по специальности «Информационные технологии и кибербезопасность». Портфолио по защитной безопасности, цифровой криминалистике, харденингу систем и разработке.",
      skipToContent: "Перейти к основному содержанию",
      homeAriaLabel: "Нурали Жансерикулы — На главную",
      primaryNavLabel: "Основная навигация",
      brandHandle: "nurali",
      langGroupLabel: "Выбор языка",
      themeToggleLabel: "Переключить цветовую тему",
      mobileMenuOpenLabel: "Открыть меню навигации",
      mobileMenuCloseLabel: "Закрыть меню навигации",

      navEducation: "Образование",
      navWork: "Курсы и проекты",
      navTerminal: "CLI-терминал",
      navSports: "Вне кода",
      navContact: "Контакты",

      heroBadge: "Бакалавриат ИТ и кибербезопасность · 3-й курс · КБТУ",
      heroName: "Нурали Жансерикулы",
      heroRole: "Будущий специалист по кибербезопасности · Защитная безопасность, укрепление систем и надёжная разработка",
      heroBio: "Студент 3-го курса бакалавриата по специальности «Информационные технологии и кибербезопасность» в Казахстанско-Британском техническом университете (КБТУ). Фокусируюсь на процессах расследования инцидентов (Blue Team), анализе сетевого трафика, харденинге Linux, цифровой криминалистике и детерминированной валидации.",
      linkGithub: "GitHub",
      linkLinkedin: "LinkedIn",
      linkCliCta: "Открыть CLI",

      educationHeading: "Образование",
      educationSubtitle: "Академическая база в области математики, информатики и информационной безопасности.",

      workHeading: "Курсы, лаборатории и проекты",
      workSubtitle: "Выберите категорию для фильтрации или нажмите на карточку, чтобы открыть технические детали.",
      filterGroupLabel: "Фильтр курсов, лабораторий и проектов",
      filterAll: "Все",
      filterCoursework: "Учебные курсы",
      filterLabs: "Защитные лаборатории",
      filterProjects: "Проекты",
      filterCountTemplate: "Отображается записей: {count}",
      inspectBtn: "Подробнее →",
      categoryLabels: {
        coursework: "Учебный курс",
        labs: "Защитная лаборатория",
        projects: "Проект"
      },
      badgeUpcoming: "В следующем семестре",

      terminalHeading: "Интерактивный CLI-терминал",
      terminalSubtitle: "Запрашивайте данные профиля в защищённой браузерной оболочке. Введите команду или нажмите на кнопку ниже.",
      terminalWindowLabel: "Интерактивный терминал портфолио",
      cliChipsLabel: "Быстрые команды терминала",
      cliInputLabel: "Введите команду терминала",
      cliPlaceholder: "Введите 'help' и нажмите Enter...",
      cliRunBtn: "Выполнить",
      cliClearBtn: "Очистить",
      cliWelcomeLine1: "Нурали Жансерикулы — Оболочка портфолио безопасности (UTF-8)",
      cliWelcomeLine2: "Введите 'help', чтобы просмотреть список доступных команд.",
      cliUnknownCmd: "Неизвестная команда: '{cmd}'. Введите 'help' для просмотра доступных команд.",
      cliHelpHeader: "Доступные команды:",
      cliHelpItems: [
        "whoami     — Имя, университет и профессиональный фокус",
        "skills     — Ключевые навыки кибербезопасности и разработки",
        "education  — Хронология обучения (КБТУ и БИЛ)",
        "sports     — Спортивные достижения и активность",
        "contact    — Проверенные публичные профили (GitHub и LinkedIn)",
        "help       — Список всех поддерживаемых команд",
        "clear      — Очистить окно терминала"
      ],
      cliWhoamiLines: [
        "Имя          : Нурали Жансерикулы",
        "Университет  : Казахстанско-Британский технический университет (КБТУ), 3-й курс",
        "Специальность: Информационные технологии и кибербезопасность (B.Sc.)",
        "Цель         : Специалист по кибербезопасности (SOC / Blue Team / Системная безопасность)"
      ],
      cliSkillsLines: [
        "[Защитная безопасность] Лаборатории TryHackMe, расследования SOC, Splunk SPL, CTF",
        "[Сети и ОС]             Харденинг Linux (nftables, systemd), Wireshark, Nmap, Cisco AAA (TACACS+/RADIUS)",
        "[Криминалистика]        Анализ артефактов дисков и памяти, соблюдение chain-of-custody",
        "[Криптография]          Симметричные/асимметричные шифры, PKI (в следующем семестре)",
        "[Разработка]            Детерминированная валидация, модульные тесты (11/11), моделирование угроз"
      ],
      cliEducationLines: [
        "2024 – Настоящее время : Казахстанско-Британский технический университет (КБТУ) — ИТ и кибербезопасность (3-й курс)",
        "2019 – 2024            : Лицей «Білім-Инновация» (БИЛ), Алматы"
      ],
      cliSportsLines: [
        "• Любительская футбольная лига — награда «Лучший игрок турнира» (Player of the Tournament)",
        "• Баскетбол — командная игра и координация на площадке",
        "• Горные лыжи — выносливость и зимняя физическая подготовка"
      ],
      cliContactLines: [
        "GitHub   : https://github.com/Nurali-Zhanserik",
        "LinkedIn : https://www.linkedin.com/in/nurali-zhanserikuly-902563412",
        "Примечание: Номер телефона, домашний адрес и студенческий ID исключены в целях приватности."
      ],

      sportsHeading: "Вне кода",
      sportsSubtitle: "Командный спорт и физическая подготовка за пределами терминала.",

      contactHeading: "Контакты",
      contactSubtitle: "Свяжитесь по вопросам стажировок в сфере кибербезопасности, позиций SOC-аналитика или технического сотрудничества.",
      formNameLabel: "Ваше имя",
      formNamePlaceholder: "Например: Айгерим Садыкова",
      formEmailLabel: "Ваш Email",
      formEmailPlaceholder: "name@organization.com",
      formMessageLabel: "Сообщение",
      formMessagePlaceholder: "Опишите детали стажировки, проекта по безопасности или сотрудничества...",
      formSubmitBtn: "Создать черновик письма (mailto)",
      formCopyBtn: "Скопировать сообщение",
      directChannelsTitle: "Проверенные публичные профили",
      directChannelsDesc: "Этот статический сайт не использует сторонние сервисы обработки форм и внешний трекинг. Вы можете сформировать локальный черновик mailto или написать напрямую через проверенные профили:",

      errNameRequired: "Пожалуйста, введите ваше имя (минимум 2 символа).",
      errEmailRequired: "Пожалуйста, введите адрес электронной почты.",
      errEmailInvalid: "Введите корректный адрес электронной почты (например, user@domain.com).",
      errMessageRequired: "Пожалуйста, введите текст сообщения (минимум 10 символов).",
      feedbackMailtoOpened: "Проверка пройдена. В почтовом клиенте по умолчанию сформирован черновик письма.",
      feedbackCopied: "Отформатированное сообщение скопировано в буфер обмена. Вы можете вставить его в почтовый клиент или в личное сообщение LinkedIn.",
      feedbackCopyFailed: "Доступ к буферу обмена ограничен. Используйте кнопку открытия черновика письма.",
      mailSubjectTemplate: "Обращение с портфолио: {name}",
      mailBodyHeaderFrom: "Отправитель",
      mailBodyHeaderEmail: "Email для ответа",
      mailBodyHeaderMessage: "Сообщение",

      privacyHeading: "Уведомление о конфиденциальности и безопасности",
      privacyBody: "Это полностью статический веб-сайт, размещённый по протоколу HTTPS. Он не использует отслеживающие cookie-файлы, стороннюю аналитику и серверную аутентификацию. В локальном хранилище браузера (localStorage) сохраняются только выбранная тема оформления и язык (kk/ru/en). Конфиденциальные персональные данные (студенческий ID, номер телефона, домашний адрес и оценки) намеренно исключены.",
      footerCopy: "© 2026 Нурали Жансерикулы · Статический HTML5 / CSS3 / Vanilla JS · UTF-8",

      modalCloseLabel: "Закрыть окно",
      modalCloseBtn: "Закрыть",
      modalScopeHeading: "Технический охват и результаты",
      modalToolsHeading: "Инструменты, протоколы и концепции",

      announceLangChanged: "Язык переключён: Русский",
      announceThemeDark: "Включена тёмная тема",
      announceThemeLight: "Включена светлая тема"
    },

    en: {
      pageTitle: "Nurali Zhanserikuly — Cybersecurity Portfolio",
      metaDescription: "Nurali Zhanserikuly — 3rd-year B.Sc. student in Information Technology & Cybersecurity at KBTU. Portfolio covering defensive security labs, digital forensics, systems hardening, and software engineering.",
      skipToContent: "Skip to main content",
      homeAriaLabel: "Nurali Zhanserikuly Home",
      primaryNavLabel: "Primary Navigation",
      brandHandle: "nurali",
      langGroupLabel: "Language switcher",
      themeToggleLabel: "Toggle color theme",
      mobileMenuOpenLabel: "Open navigation menu",
      mobileMenuCloseLabel: "Close navigation menu",

      navEducation: "Education",
      navWork: "Coursework & Projects",
      navTerminal: "CLI Terminal",
      navSports: "Beyond Code",
      navContact: "Contact",

      heroBadge: "B.Sc. IT & Cybersecurity · 3rd Year · KBTU",
      heroName: "Nurali Zhanserikuly",
      heroRole: "Aspiring Cybersecurity Specialist · Defensive Security, Systems Hardening & Reliable Software Engineering",
      heroBio: "Third-year undergraduate studying Information Technology and Cybersecurity at Kazakh-British Technical University (KBTU). Focused on blue-team investigation workflows, network traffic analysis, Linux hardening, digital forensics, and deterministic validation engineering.",
      linkGithub: "GitHub",
      linkLinkedin: "LinkedIn",
      linkCliCta: "Open CLI",

      educationHeading: "Education",
      educationSubtitle: "Academic foundation in mathematics, computing, and information security.",

      workHeading: "Coursework, Labs & Projects",
      workSubtitle: "Select a category to filter or click any entry to inspect technical details.",
      filterGroupLabel: "Filter coursework, labs, and projects",
      filterAll: "All",
      filterCoursework: "Coursework",
      filterLabs: "Defensive Labs",
      filterProjects: "Projects",
      filterCountTemplate: "Showing {count} items",
      inspectBtn: "Inspect Details →",
      categoryLabels: {
        coursework: "Coursework",
        labs: "Defensive Lab",
        projects: "Project"
      },
      badgeUpcoming: "Upcoming Next Semester",

      terminalHeading: "Interactive CLI Terminal",
      terminalSubtitle: "Query profile records directly in a sanitized browser shell. Type a command or click a chip below.",
      terminalWindowLabel: "Interactive portfolio terminal",
      cliChipsLabel: "Quick terminal commands",
      cliInputLabel: "Enter terminal command",
      cliPlaceholder: "Type 'help' and press Enter...",
      cliRunBtn: "Run",
      cliClearBtn: "Clear",
      cliWelcomeLine1: "Nurali Zhanserikuly — Security Portfolio Shell (UTF-8)",
      cliWelcomeLine2: "Type 'help' to list supported commands.",
      cliUnknownCmd: "Unknown command: '{cmd}'. Type 'help' to see supported commands.",
      cliHelpHeader: "Supported commands:",
      cliHelpItems: [
        "whoami     — Identity, university track, and career focus",
        "skills     — Core cybersecurity and engineering capabilities",
        "education  — Academic timeline (KBTU & Bilim Innovation Lyceum)",
        "sports     — Competitive athletics and extracurricular highlights",
        "contact    — Verified public links (GitHub & LinkedIn)",
        "help       — List all available commands",
        "clear      — Clear terminal output buffer"
      ],
      cliWhoamiLines: [
        "Name       : Nurali Zhanserikuly",
        "University : Kazakh-British Technical University (KBTU), 3rd Year",
        "Program    : B.Sc. Information Technology & Cybersecurity",
        "Objective  : Cybersecurity Specialist (SOC / Blue Team / Systems Security)"
      ],
      cliSkillsLines: [
        "[Defensive Security] TryHackMe labs, SOC investigations, Splunk SPL, Student CTFs",
        "[Networks & OS]      Linux hardening (nftables, systemd), Wireshark, Nmap, Cisco AAA (TACACS+/RADIUS)",
        "[Digital Forensics]  Disk and memory artifact analysis, chain-of-custody workflows",
        "[Cryptography]       Symmetric/asymmetric ciphers, PKI (upcoming next semester)",
        "[Engineering]        Deterministic validation, automated test suites (11/11), threat modeling"
      ],
      cliEducationLines: [
        "2024 – Present : Kazakh-British Technical University (KBTU) — IT & Cybersecurity (3rd Year)",
        "2019 – 2024    : Bilim Innovation Lyceum (BIL), Almaty"
      ],
      cliSportsLines: [
        "• Amateur League Football — Awarded Player of the Tournament",
        "• Basketball — Competitive team play and court coordination",
        "• Skiing — Endurance and alpine winter conditioning"
      ],
      cliContactLines: [
        "GitHub   : https://github.com/Nurali-Zhanserik",
        "LinkedIn : https://www.linkedin.com/in/nurali-zhanserikuly-902563412",
        "Privacy  : Personal phone number, home address, and student ID are intentionally omitted."
      ],

      sportsHeading: "Beyond Code",
      sportsSubtitle: "Competitive team athletics and endurance conditioning outside the terminal.",

      contactHeading: "Contact",
      contactSubtitle: "Reach out regarding cybersecurity internships, SOC analyst roles, or technical collaboration.",
      formNameLabel: "Your Name",
      formNamePlaceholder: "e.g. Aigerim Sadykova",
      formEmailLabel: "Your Email",
      formEmailPlaceholder: "name@organization.com",
      formMessageLabel: "Message",
      formMessagePlaceholder: "Share details about an internship opportunity, security project, or collaboration...",
      formSubmitBtn: "Compose Email Draft",
      formCopyBtn: "Copy Formatted Message",
      directChannelsTitle: "Verified Public Profiles",
      directChannelsDesc: "This static deployment avoids third-party form relays and external tracking endpoints. You can compose a local mailto draft or connect directly via verified public channels:",

      errNameRequired: "Please enter your name (at least 2 characters).",
      errEmailRequired: "Please enter a valid email address.",
      errEmailInvalid: "Please enter a valid email address (e.g., user@domain.com).",
      errMessageRequired: "Please enter a message (at least 10 characters).",
      feedbackMailtoOpened: "Validation passed. A pre-filled email draft has been opened in your default mail client.",
      feedbackCopied: "Formatted inquiry copied to clipboard. Paste it into your email client or a direct LinkedIn message.",
      feedbackCopyFailed: "Clipboard access is restricted in this browser. Please use the Compose Email Draft button.",
      mailSubjectTemplate: "Portfolio Inquiry from {name}",
      mailBodyHeaderFrom: "From",
      mailBodyHeaderEmail: "Reply Email",
      mailBodyHeaderMessage: "Message",

      privacyHeading: "Privacy & Security Notice",
      privacyBody: "This is a 100% static website hosted over HTTPS. It uses zero tracking cookies, zero third-party analytics, and zero backend authentication. Only your selected theme and language (kk/ru/en) are stored locally in browser localStorage. Sensitive personal records (student ID, phone number, home address, and academic grades) are intentionally excluded.",
      footerCopy: "© 2026 Nurali Zhanserikuly · Static HTML5 / CSS3 / Vanilla JS · UTF-8",

      modalCloseLabel: "Close modal",
      modalCloseBtn: "Close",
      modalScopeHeading: "Technical Scope & Outcomes",
      modalToolsHeading: "Tools, Protocols & Concepts",

      announceLangChanged: "Language switched to English",
      announceThemeDark: "Dark theme enabled",
      announceThemeLight: "Light theme enabled"
    }
  };

  function normalizeLang(lang) {
    return SUPPORTED_LANGS.includes(lang) ? lang : "en";
  }

  function t(key, lang) {
    const safeLang = normalizeLang(lang);
    const dict = TRANSLATIONS[safeLang] || TRANSLATIONS.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : TRANSLATIONS.en[key];
  }

  global.PortfolioI18N = {
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    TRANSLATIONS: TRANSLATIONS,
    normalizeLang: normalizeLang,
    t: t
  };
})(window);