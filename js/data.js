/* ==========================================================================
   Verified Trilingual Portfolio Dataset (kk, ru, en) — FR-02, FR-03, FR-05
   ========================================================================== */
(function (global) {
  "use strict";

  const EDUCATION_DATA = [
    {
      id: "kbtu",
      period: {
        kk: "2024 – Қазіргі уақыт",
        ru: "2024 – Настоящее время",
        en: "2024 – Present"
      },
      institution: {
        kk: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
        ru: "Казахстанско-Британский технический университет (КБТУ)",
        en: "Kazakh-British Technical University (KBTU)"
      },
      program: {
        kk: "Ақпараттық технологиялар және киберқауіпсіздік (Бакалавриат, 3-курс)",
        ru: "Информационные технологии и кибербезопасность (Бакалавриат, 3-й курс)",
        en: "B.Sc. in Information Technology & Cybersecurity (3rd Year)"
      },
      detail: {
        kk: "Операциялық жүйелер қауіпсіздігі, компьютерлік желілер, сандық криминалистика, қолданбалы криптография және бағдарламалық инженерия бойынша тереңдетілген даярлық.",
        ru: "Углублённая подготовка по безопасности операционных систем, компьютерным сетям, цифровой криминалистике, прикладной криптографии и программной инженерии.",
        en: "Focused coursework across operating system security, computer networks, digital forensics, applied cryptography, and software engineering."
      }
    },
    {
      id: "bil",
      period: {
        kk: "2019 – 2024",
        ru: "2019 – 2024",
        en: "2019 – 2024"
      },
      institution: {
        kk: "Білім-Инновация лицейі (БИЛ), Алматы",
        ru: "Лицей «Білім-Инновация» (БИЛ), Алматы",
        en: "Bilim Innovation Lyceum (BIL), Almaty"
      },
      program: {
        kk: "Жаратылыстану-математикалық бағыт · Түлек",
        ru: "Естественно-математическое направление · Выпускник",
        en: "STEM & Quantitative Curriculum · Graduate"
      },
      detail: {
        kk: "Математика, информатика, алгоритмдік ойлау және көптілді (қазақ, орыс, ағылшын) академиялық ортада білім алу.",
        ru: "Фундаментальная подготовка по математике, информатике, алгоритмическому мышлению в трёхъязычной (казахский, русский, английский) академической среде.",
        en: "Strong analytical grounding in mathematics, computer science, and algorithmic problem-solving within a trilingual (Kazakh, Russian, English) environment."
      }
    }
  ];

  const WORK_ITEMS = [
    {
      id: "digital-forensics",
      category: "coursework",
      upcoming: false,
      title: {
        kk: "Сандық криминалистика (Digital Forensics)",
        ru: "Цифровая криминалистика (Digital Forensics)",
        en: "Digital Forensics"
      },
      summary: {
        kk: "Диск және жедел жад артефактілерін талдау, дәлелдемелер тізбегін (chain-of-custody) сақтау және инциденттерді тергеу процестері.",
        ru: "Анализ артефактов дисков и оперативной памяти, соблюдение цепочки сохранности доказательств (chain-of-custody) и процессы расследования инцидентов.",
        en: "Disk and memory artifact analysis, chain-of-custody principles, and structured incident investigation workflows."
      },
      highlights: {
        kk: [
          "Файлдық жүйе метадеректерін, уақыт белгілерін және жойылған жазбалардың қалдықтарын зерттеу.",
          "Операциялық жүйенің жедел жад (RAM) дампынан белсенді процестер мен желілік қосылымдарды бөліп алу.",
          "Дәлелдемелердің тұтастығын криптографиялық хэштеу және chain-of-custody құжаттамасы арқылы қамтамасыз ету."
        ],
        ru: [
          "Исследование метаданных файловых систем, временных меток и остаточных структур удалённых файлов.",
          "Извлечение активных процессов и сетевых соединений из дампов оперативной памяти (RAM).",
          "Обеспечение целостности цифровых улик с помощью криптографического хеширования и протоколов chain-of-custody."
        ],
        en: [
          "Examined filesystem metadata, timeline artifacts, and residual structures from deleted records.",
          "Extracted active process trees and network socket artifacts from volatile memory (RAM) images.",
          "Enforced evidence integrity through cryptographic hashing and strict chain-of-custody documentation."
        ]
      },
      tags: ["Disk Forensics", "Memory Artifacts", "Chain of Custody", "Incident Response"]
    },
    {
      id: "applied-cryptography",
      category: "coursework",
      upcoming: true,
      title: {
        kk: "Қолданбалы криптография (Applied Cryptography)",
        ru: "Прикладная криптография (Applied Cryptography)",
        en: "Applied Cryptography"
      },
      summary: {
        kk: "Симметриялық және асимметриялық шифрлар, ашық кілттер инфрақұрылымы (PKI), криптографиялық хаттамалар және кілттердің өмірлік циклінің қауіпсіздігі.",
        ru: "Симметричные и асимметричные шифры, инфраструктура открытых ключей (PKI), криптографические протоколы и безопасность жизненного цикла ключей.",
        en: "Symmetric and asymmetric ciphers, Public Key Infrastructure (PKI), cryptographic protocols, and key lifecycle security."
      },
      highlights: {
        kk: [
          "Келесі оқу семестрінде жоспарланған таңдаулы университеттік курс.",
          "Заманауи блоктық/ағындық шифрларды, хэш-функцияларды және цифрлық қолтаңба стандарттарын талдау.",
          "TLS/PKI сенім тізбегін және криптографиялық кілттерді қауіпсіз басқару қағидаттарын меңгеру."
        ],
        ru: [
          "Университетский курс по выбору, запланированный на следующий учебный семестр.",
          "Изучение современных блочных и потоковых шифров, криптографических хеш-функций и цифровых подписей.",
          "Анализ инфраструктуры открытых ключей (PKI), цепочек доверия TLS и безопасного управления ключами."
        ],
        en: [
          "Scheduled university elective for the upcoming academic semester.",
          "Covers modern symmetric block/stream ciphers, cryptographic hash functions, and digital signature schemes.",
          "Focuses on PKI trust chains, authenticated key exchange protocols, and secure key lifecycle management."
        ]
      },
      tags: ["Symmetric/Asymmetric", "PKI", "Cryptographic Protocols", "Key Lifecycle"]
    },
    {
      id: "os-sec-networks",
      category: "coursework",
      upcoming: false,
      title: {
        kk: "Операциялық жүйелер қауіпсіздігі және компьютерлік желілер",
        ru: "Безопасность операционных систем и компьютерные сети",
        en: "Security of Operating Systems & Computer Networks"
      },
      summary: {
        kk: "Linux жүйесін нығайту (nftables, systemd), Wireshark арқылы трафикті талдау және Cisco AAA (TACACS+/RADIUS) зертханалық топологиялары.",
        ru: "Харденинг Linux (nftables, systemd), анализ трафика в Wireshark и лабораторные топологии Cisco AAA (TACACS+/RADIUS).",
        en: "Linux hardening (nftables, systemd), Wireshark traffic analysis, and Cisco AAA (TACACS+/RADIUS) lab topologies."
      },
      highlights: {
        kk: [
          "Fedora Linux виртуалды ортасында nftables брандмауэр ережелерін және оқшауланған systemd қызметтерін баптау.",
          "Wireshark пакеттік талдауы арқылы хаттамалық ауытқуларды және желілік байланыстарды диагностикалау.",
          "Cisco маршрутизаторларында TACACS+ және RADIUS серверлері арқылы орталықтандырылған AAA аутентификациясын іске асыру."
        ],
        ru: [
          "Настройка правил межсетевого экрана nftables и изоляции служб systemd в виртуальной среде Fedora Linux.",
          "Пакетный анализ сетевого трафика в Wireshark для диагностики протоколов и выявления аномалий.",
          "Конфигурация и проверка серверной AAA-аутентификации (TACACS+ и RADIUS) на маршрутизаторах Cisco."
        ],
        en: [
          "Configured nftables firewall rulesets and hardened systemd service units in isolated Fedora Linux environments.",
          "Inspected packet captures in Wireshark to diagnose protocol behavior and detect anomalous network flows.",
          "Implemented and verified server-based AAA authentication using TACACS+ and RADIUS across Cisco router topologies."
        ]
      },
      tags: ["Linux Hardening", "nftables", "systemd", "Wireshark", "Cisco AAA", "TACACS+/RADIUS"]
    },
    {
      id: "defensive-labs",
      category: "labs",
      upcoming: false,
      title: {
        kk: "Қорғаныс киберқауіпсіздік зертханалары — TryHackMe және студенттік CTF",
        ru: "Лаборатории защитной безопасности — TryHackMe и студенческие CTF",
        en: "Defensive Security Labs — TryHackMe & Student CTFs"
      },
      summary: {
        kk: "Blue-team SOC тергеулері, Nmap барлау талдауы, Splunk SPL журнал сұраныстары және Linux командалық жол тапсырмалары.",
        ru: "Blue-team SOC-расследования, разведка с помощью Nmap, запросы к логам в Splunk SPL и задачи командной строки Linux.",
        en: "Blue-team SOC investigations, Nmap reconnaissance, Splunk SPL log queries, and Linux CLI challenges."
      },
      highlights: {
        kk: [
          "TryHackMe Pre-Security және Cybersecurity 101 бағыттарында қорғаныс дағдыларын жүйелі түрде пысықтау.",
          "Splunk SPL сұраныстары арқылы жүйелік оқиғалар журналдарын сүзу және шабуыл іздерін анықтау.",
          "Студенттік CTF жарыстарында (StudentCTF, picoCTF) және OverTheWire Bandit зертханаларында Linux CLI есептерін шешу."
        ],
        ru: [
          "Практическая отработка навыков защитной безопасности на треках TryHackMe Pre-Security и Cybersecurity 101.",
          "Поиск индикаторов компрометации и корреляция событий безопасности с помощью запросов Splunk SPL.",
          "Решение задач по безопасности Linux CLI в студенческих CTF-соревнованиях (StudentCTF, picoCTF) и OverTheWire Bandit."
        ],
        en: [
          "Completed hands-on blue-team exercises across TryHackMe Pre-Security and Cybersecurity 101 learning paths.",
          "Authored Splunk SPL queries to filter event logs, correlate alerts, and trace simulated intrusion activity.",
          "Solved Linux command-line and network reconnaissance challenges in student CTFs and OverTheWire Bandit labs."
        ]
      },
      tags: ["TryHackMe", "Blue Team / SOC", "Splunk SPL", "Nmap", "Linux CLI", "CTF"]
    },
    {
      id: "checkout-checker",
      category: "projects",
      upcoming: false,
      title: {
        kk: "Зертханалық жабдықты беру қолжетімділігін тексеру жүйесі (Lab Equipment Checkout Availability Checker)",
        ru: "Система проверки доступности выдачи лабораторного оборудования (Lab Equipment Checkout Availability Checker)",
        en: "Lab Equipment Checkout Availability Checker"
      },
      summary: {
        kk: "Детерминистік үш деңгейлі валидация қозғалтқышы, автоматтандырылған тестілеу жиынтығы (11/11 сәтті), агенттік код шолуы және қауіптерді модельдеу.",
        ru: "Детерминированный трёхуровневый движок валидации, набор автоматических тестов (11/11 пройдено), агентное ревью кода и моделирование угроз.",
        en: "Deterministic three-layer validation engine, automated assertion test suite (11/11 passing), agentic code review, and threat modeling."
      },
      highlights: {
        kk: [
          "Кіріс деректерін, уақыт аралықтарын және жабдық қорын тексеретін детерминистік үш деңгейлі валидация архитектурасы.",
          "Барлық шеткі жағдайларды қамтитын 11/11 автоматтандырылған тестілердің сәтті өтуі.",
          "Агенттік код шолуы (agentic code review) және деректер ағынына қауіптерді модельдеу (threat modeling) жүргізілді."
        ],
        ru: [
          "Детерминированная трёхуровневая архитектура валидации входных параметров, временных слотов и резерва оборудования.",
          "Полное прохождение набора из 11/11 автоматизированных утверждающих тестов (assertion tests).",
          "Проведены агентное ревью кода (agentic code review) и моделирование угроз для критических сценариев выдачи."
        ],
        en: [
          "Engineered a deterministic three-layer validation pipeline enforcing input integrity, time-window bounds, and inventory constraints.",
          "Verified behavioral correctness with an automated assertion test suite achieving 11/11 passing checks.",
          "Conducted structured agentic code review and threat modeling to eliminate booking race conditions and malformed inputs."
        ]
      },
      tags: ["Deterministic Validation", "Test Suite (11/11)", "Threat Modeling", "Agentic Code Review"]
    }
  ];

  const SPORTS_DATA = [
    {
      id: "football",
      award: {
        kk: "Турнирдің үздік ойыншысы",
        ru: "Лучший игрок турнира",
        en: "Player of the Tournament"
      },
      title: {
        kk: "Әуесқой лига футболы",
        ru: "Любительская футбольная лига",
        en: "Amateur League Football"
      },
      description: {
        kk: "Әуесқой лига турнирлерінде тұрақты өнер көрсету; командалық үйлесім мен нәтижелі ойыны үшін «Турнирдің үздік ойыншысы» (Player of the Tournament) атағымен марапатталған.",
        ru: "Регулярные выступления в матчах любительской лиги; удостоен индивидуальной награды «Лучший игрок турнира» (Player of the Tournament) за вклад в командную игру.",
        en: "Competitive amateur league play; recognized with the Player of the Tournament award for tactical awareness, work rate, and team impact."
      }
    },
    {
      id: "basketball",
      award: null,
      title: {
        kk: "Баскетбол",
        ru: "Баскетбол",
        en: "Basketball"
      },
      description: {
        kk: "Жылдам шешім қабылдауға, қорғаныстағы тәртіпке және командалық коммуникацияға бағытталған тұрақты жаттығулар мен ойындар.",
        ru: "Регулярные игры и тренировки, развивающие скорость принятия решений, командную коммуникацию и дисциплину в защите.",
        en: "Regular court sessions focused on fast defensive transitions, spatial communication, and high-tempo decision-making."
      }
    },
    {
      id: "skiing",
      award: null,
      title: {
        kk: "Тау шаңғысы",
        ru: "Горные лыжи",
        en: "Skiing"
      },
      description: {
        kk: "Қысқы маусымда тау беткейлерінде тепе-теңдік, бақылау және физикалық төзімділікті дамыту.",
        ru: "Зимняя спортивная подготовка на горных склонах, развивающая контроль траектории, координацию и выносливость.",
        en: "Seasonal alpine skiing building balance, precision control, and cold-weather endurance."
      }
    }
  ];

  global.PortfolioData = {
    EDUCATION_DATA: EDUCATION_DATA,
    WORK_ITEMS: WORK_ITEMS,
    SPORTS_DATA: SPORTS_DATA
  };
})(window);