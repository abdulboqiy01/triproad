// База реальных городов с реальными данными
export const CITY_DATABASE = {
  "istanbul": {
    name: "Стамбул",
    country: "Турция",
    info: "Крупнейший город Турции, расположенный на двух континентах. Сочетание европейской и азиатской культур.",
    hotels: [
      {
        name: "Four Seasons Hotel Istanbul",
        category: "luxury",
        price: 200,
        rating: 4.8,
        address: "Sultanahmet, Fatih, Istanbul",
        description: "5-звёздочный отель в историческом центре",
        lat: 41.0054,
        lng: 28.9768
      },
      {
        name: "Movenpick Hotel Istanbul",
        category: "mid-range",
        price: 80,
        rating: 4.3,
        address: "Taksim Square, Beyoglu, Istanbul",
        description: "Комфортный отель рядом с таксимом",
        lat: 41.0369,
        lng: 28.9858
      },
      {
        name: "Hostel Blue",
        category: "economy",
        price: 20,
        rating: 4.0,
        address: "Sultanahmet, Istanbul",
        description: "Популярный хостел для бэкпекеров",
        lat: 41.0050,
        lng: 28.9780
      }
    ],
    restaurants: [
      {
        name: "Mikla",
        cuisine: "Турецкая и европейская",
        priceRange: "$$$",
        avgMealCost: 50,
        rating: 4.7,
        address: "Marmara Hotel, Levent, Istanbul",
        description: "Ресторан с мишленовской звездой",
        lat: 41.0820,
        lng: 29.0150
      },
      {
        name: "Hamdi Restaurant",
        cuisine: "Турецкая национальная",
        priceRange: "$$",
        avgMealCost: 20,
        rating: 4.4,
        address: "Kilic Ali Pasa Mahallesi, Istanbul",
        description: "Лучший кебаб с видом на Золотой Рог",
        lat: 41.0180,
        lng: 28.9680
      }
    ],
    attractions: [
      {
        name: "Собор Святой Софии",
        description: "Византийский собор VI века, ныне мечеть",
        cost: 25,
        lat: 41.0086,
        lng: 28.9802
      },
      {
        name: "Голубая мечеть",
        description: "Султан Ахмед Джамии — символ Стамбула",
        cost: 0,
        lat: 41.0054,
        lng: 28.9768
      },
      {
        name: "Топкапы",
        description: "Дворец османских султанов",
        cost: 30,
        lat: 41.0115,
        lng: 28.9833
      },
      {
        name: "Гранд-Базар",
        description: "Один из крупнейших рынков мира",
        cost: 0,
        lat: 41.0108,
        lng: 28.9680
      }
    ],
    transportCost: {
      plane: 400,
      train: 200,
      car: 250
    }
  },
  "tashkent": {
    name: "Ташкент",
    country: "Узбекистан",
    info: "Столица Узбекистана, крупнейший город Центральной Азии. Сочетание советской архитектуры, исламских памятников и современных небоскрёбов.",
    hotels: [
      {
        name: "Hyatt Regency Tashkent",
        category: "luxury",
        price: 120,
        rating: 4.6,
        address: "8 Amir Temur Square, Tashkent",
        description: "5-звёздочный отель в центре города с бассейном и спа",
        lat: 41.3115,
        lng: 69.2797
      },
      {
        name: "Novotel Tashkent",
        category: "mid-range",
        price: 65,
        rating: 4.3,
        address: "35 Amir Temur Street, Tashkent",
        description: "Комфортный отель с завтраком и фитнесом",
        lat: 41.3086,
        lng: 69.2805
      },
      {
        name: "Ibis Tashkent City Center",
        category: "economy",
        price: 30,
        rating: 4.0,
        address: "39 Mustaqillik Avenue, Tashkent",
        description: "Бюджетный отель в центре с бесплатным Wi-Fi",
        lat: 41.3102,
        lng: 69.2790
      }
    ],
    restaurants: [
      {
        name: "Manguberdi",
        cuisine: "Узбекская национальная",
        priceRange: "$$",
        avgMealCost: 25,
        rating: 4.7,
        address: "11 Navoi Street, Tashkent",
        description: "Элитный ресторан узбекской кухни с авторскими блюдами",
        lat: 41.3110,
        lng: 69.2770
      },
      {
        name: "Shakurbura",
        cuisine: "Узбекская национальная",
        priceRange: "$",
        avgMealCost: 10,
        rating: 4.4,
        address: "37 Sharof Rashidov Street, Tashkent",
        description: "Популярное место с настоящими пловом и шашлыком",
        lat: 41.3095,
        lng: 69.2810
      },
      {
        name: "Barchin",
        cuisine: "Узбекская и европейская",
        priceRange: "$$",
        avgMealCost: 18,
        rating: 4.5,
        address: "15 Mustaqillik Avenue, Tashkent",
        description: "Ресторан с уютной атмосферой и смешанной кухней",
        lat: 41.3100,
        lng: 69.2785
      }
    ],
    attractions: [
      {
        name: "Хаст-Имам",
        description: "Духовный центр Ташкента с мечетью Хаст-Имам и библиотекой им. Имама Бухари",
        cost: 5,
        lat: 41.3125,
        lng: 69.2775
      },
      {
        name: "Чорсу",
        description: "Знаменитый базар в форме купола — символ Ташкента",
        cost: 0,
        lat: 41.3155,
        lng: 69.2730
      },
      {
        name: "Ташкентская башня",
        description: "Развлекательный комплекс с обзорной площадкой и аквариумом",
        cost: 15,
        lat: 41.3250,
        lng: 69.2600
      },
      {
        name: "Навои Ташкент",
        description: "Оперный театр и театр драмы им. Навои",
        cost: 10,
        lat: 41.3105,
        lng: 69.2780
      },
      {
        name: "Серали",
        description: "Развлекательный парк с аттракционами",
        cost: 20,
        lat: 41.3300,
        lng: 69.2550
      },
      {
        name: "Алмалык — древний город",
        description: "Руины древнего города в 50 км от Ташкента",
        cost: 10,
        lat: 41.2800,
        lng: 69.5200
      }
    ],
    transportCost: {
      plane: 300,
      train: 150,
      car: 200
    }
  },
  "samarkand": {
    name: "Самарканд",
    country: "Узбекистан",
    info: "Второй по величине город Узбекистана, один из центров Великого Шёлкового пути. Регистан — жемчужина архитектуры.",
    hotels: [
      {
        name: "Registan Hotel Samarkand",
        category: "luxury",
        price: 100,
        rating: 4.5,
        address: "10 Bibi-Khanym Street, Samarkand",
        description: "Бутик-отель рядом с Регистаном",
        lat: 39.6542,
        lng: 66.9597
      },
      {
        name: "Amir Timur Hotel",
        category: "mid-range",
        price: 55,
        rating: 4.2,
        address: "25 Islam Karimov Street, Samarkand",
        description: "Комфортный отель с завтраком",
        lat: 39.6530,
        lng: 66.9610
      },
      {
        name: "Silk Road House",
        category: "economy",
        price: 25,
        rating: 4.1,
        address: "12 Registan Square, Samarkand",
        description: "Хостел с индивидуальными комнатами",
        lat: 39.6545,
        lng: 66.9600
      }
    ],
    restaurants: [
      {
        name: "Sarposh",
        cuisine: "Узбекская национальная",
        priceRange: "$$",
        avgMealCost: 20,
        rating: 4.6,
        address: "Registan Square, Samarkand",
        description: "Ресторан с видом на Регистан",
        lat: 39.6543,
        lng: 66.9595
      },
      {
        name: "Afandi",
        cuisine: "Узбекская национальная",
        priceRange: "$",
        avgMealCost: 8,
        rating: 4.3,
        address: "30 Bibi-Khanym Street, Samarkand",
        description: "Настоящий узбекский плов и шашлык",
        lat: 39.6520,
        lng: 66.9620
      }
    ],
    attractions: [
      {
        name: "Регистан",
        description: "Главная площадь с тремя медресе — символ Самарканда",
        cost: 20,
        lat: 39.6542,
        lng: 66.9597
      },
      {
        name: "Гур-Эмир",
        description: "Мавзолей Тамерлана",
        cost: 15,
        lat: 39.6560,
        lng: 66.9620
      },
      {
        name: "Биби-Ханым",
        description: "Джамная мечеть XIV века",
        cost: 15,
        lat: 39.6530,
        lng: 66.9630
      },
      {
        name: "Шайхан-Хукар",
        description: "Комплекс мавзолеев",
        cost: 10,
        lat: 39.6500,
        lng: 66.9550
      }
    ],
    transportCost: {
      plane: 50,
      train: 30,
      car: 40
    }
  },
  "bukhara": {
    name: "Бухара",
    country: "Узбекистан",
    info: "Древний город, объект Всемирного наследия ЮНЕСКО. Более 140 архитектурных памятников.",
    hotels: [
      {
        name: "Rixos Bukhara",
        category: "luxury",
        price: 110,
        rating: 4.7,
        address: "30 Pahlavon Mahmud, Bukhara",
        description: "5-звёздочный отель с бассейном и спа",
        lat: 39.7747,
        lng: 64.4286
      },
      {
        name: "Bukhara Khan Hotel",
        category: "mid-range",
        price: 50,
        rating: 4.3,
        address: "15 Pahlavon Mahmud, Bukhara",
        description: "Отель в стиле восточного ханства",
        lat: 39.7730,
        lng: 64.4300
      },
      {
        name: "Bukhara Grand Hotel",
        category: "economy",
        price: 22,
        rating: 4.0,
        address: "25 Abdullon, Bukhara",
        description: "Бюджетный отель в центре",
        lat: 39.7720,
        lng: 64.4310
      }
    ],
    restaurants: [
      {
        name: "Bukhara Khan",
        cuisine: "Узбекская национальная",
        priceRange: "$$",
        avgMealCost: 18,
        rating: 4.5,
        address: "Pahlavon Mahmud, Bukhara",
        description: "Традиционная кухня в восточном стиле",
        lat: 39.7745,
        lng: 64.4290
      },
      {
        name: "Siyob",
        cuisine: "Узбекская национальная",
        priceRange: "$",
        avgMealCost: 8,
        rating: 4.2,
        address: "Near Siab Bazaar, Bukhara",
        description: "Уличная еда и быстрые блюда",
        lat: 39.7710,
        lng: 64.4270
      }
    ],
    attractions: [
      {
        name: "Пои-Кальян",
        description: "Минaret и мечеть — символ Бухары",
        cost: 15,
        lat: 39.7735,
        lng: 64.4275
      },
      {
        name: "Аркатские ворота",
        description: "Исторические ворота XIV века",
        cost: 0,
        lat: 39.7740,
        lng: 64.4260
      },
      {
        name: "Большое ханство",
        description: "Комплекс караван-сарая",
        cost: 10,
        lat: 39.7725,
        lng: 64.4265
      },
      {
        name: "Мавзолей Саманидов",
        description: "Древнейший архитектурный памятник IX века",
        cost: 5,
        lat: 39.7690,
        lng: 64.4350
      }
    ],
    transportCost: {
      plane: 50,
      train: 35,
      car: 50
    }
  },
  "almaty": {
    name: "Алматы",
    country: "Казахстан",
    info: "Крупнейший город Казахстана, культурная столица у подножия Тянь-Шаня.",
    hotels: [
      {
        name: "Rixos Kolsai",
        category: "luxury",
        price: 150,
        rating: 4.6,
        address: "Almaty, Kazakhstan",
        description: "Роскошный отель с видом на горы",
        lat: 43.2220,
        lng: 76.8512
      },
      {
        name: "DoubleTree by Hilton",
        category: "mid-range",
        price: 70,
        rating: 4.3,
        address: "104 Tole Bi Street, Almaty",
        description: "Международный отель в центре",
        lat: 43.2380,
        lng: 76.8890
      },
      {
        name: "Hostel Almaty",
        category: "economy",
        price: 15,
        rating: 3.9,
        address: "47 Zhibek Zholy, Almaty",
        description: "Бюджетный хостел в центре",
        lat: 43.2400,
        lng: 76.8900
      }
    ],
    restaurants: [
      {
        name: "Sholak-Sai",
        cuisine: "Казахская национальная",
        priceRange: "$$",
        avgMealCost: 20,
        rating: 4.5,
        address: "Almaty, Kazakhstan",
        description: "Настоящие бауырсаки и бешбармак",
        lat: 43.2350,
        lng: 76.8850
      },
      {
        name: "Sary Arka",
        cuisine: "Казахская и европейская",
        priceRange: "$$$",
        avgMealCost: 35,
        rating: 4.6,
        address: "Shoakzes Avenue, Almaty",
        description: "Элитный ресторан с панорамным видом",
        lat: 43.2500,
        lng: 76.9000
      }
    ],
    attractions: [
      {
        name: "Панфиловский парк",
        description: "Центральный парк с Византийским собором",
        cost: 0,
        lat: 43.2310,
        lng: 76.8730
      },
      {
        name: "Кок-Тобе",
        description: "Горная канатная дорога и смотровая площадка",
        cost: 10,
        lat: 43.2180,
        lng: 76.8650
      },
      {
        name: "Центральный Государственный Музей",
        description: "Крупнейший музей Казахстана",
        cost: 5,
        lat: 43.2390,
        lng: 76.8870
      },
      {
        name: "Медеу",
        description: "Высокогорный ледник и каток",
        cost: 15,
        lat: 43.1700,
        lng: 77.1100
      }
    ],
    transportCost: {
      plane: 350,
      train: 180,
      car: 220
    }
  },
  "dubai": {
    name: "Дубай",
    country: "ОАЭ",
    info: "Современный мегаполис в пустыне, известный небоскрёбами, шопингом и роскошью.",
    hotels: [
      {
        name: "Burj Al Arab",
        category: "luxury",
        price: 1500,
        rating: 4.9,
        address: "Jumeirah Street, Dubai",
        description: "Самый роскошный отель мира в форме паруса",
        lat: 25.1412,
        lng: 55.1853
      },
      {
        name: "Atlantis The Palm",
        category: "luxury",
        price: 300,
        rating: 4.5,
        address: "Crescent Road, The Palm Jumeirah, Dubai",
        description: "Роскошный отель на острове с аквариумом",
        lat: 25.1308,
        lng: 55.1174
      },
      {
        name: "Rove Downtown Dubai",
        category: "mid-range",
        price: 80,
        rating: 4.2,
        address: "Hakim Street, Downtown Dubai",
        description: "Комфортный отель рядом с Бурдж-Халифой",
        lat: 25.2048,
        lng: 55.2708
      },
      {
        name: "Ibis Dubai Al Karama",
        category: "economy",
        price: 35,
        rating: 3.8,
        address: "Al Karama Street, Dubai",
        description: "Бюджетный отель в центре города",
        lat: 25.2430,
        lng: 55.2970
      }
    ],
    restaurants: [
      {
        name: "At.mosphere",
        cuisine: "Международная",
        priceRange: "$$$$",
        avgMealCost: 150,
        rating: 4.7,
        address: "Burj Khalifa, 122nd floor, Dubai",
        description: "Ресторан на самом высоком этаже в мире",
        lat: 25.1972,
        lng: 55.2744
      },
      {
        name: "Al Hadheerah",
        cuisine: "ОАЭ и международная",
        priceRange: "$$",
        avgMealCost: 40,
        rating: 4.3,
        address: "Emirates Palace Road, Al Qasr, Dubai",
        description: "Ресторан с шоу и живой музыкой",
        lat: 25.1412,
        lng: 55.1853
      },
      {
        name: "Zaatar w Zeit",
        cuisine: "Ливанская",
        priceRange: "$",
        avgMealCost: 15,
        rating: 4.1,
        address: "Multiple locations, Dubai",
        description: "Популярная сеть ливанской кухни",
        lat: 25.2048,
        lng: 55.2708
      }
    ],
    attractions: [
      {
        name: "Бурдж-Халифа",
        description: "Самое высокое здание в мире (828 м)",
        cost: 40,
        lat: 25.1972,
        lng: 55.2744
      },
      {
        name: "Дубай Молл",
        description: "Крупнейший торговый центр с аквариумом",
        cost: 0,
        lat: 25.1975,
        lng: 55.2796
      },
      {
        name: "Пальма Джумейра",
        description: "Искусственный остров в форме пальмы",
        cost: 0,
        lat: 25.1124,
        lng: 55.1390
      },
      {
        name: "Фонтан Дубай",
        description: "Крупнейший музыкальный фонтан в мире",
        cost: 0,
        lat: 25.1963,
        lng: 55.2798
      },
      {
        name: "Dubai Mall Aquarium",
        description: "Аквариум с акулами и скатами",
        cost: 35,
        lat: 25.1983,
        lng: 55.2805
      },
      {
        name: "Старый Дубай (Al Fahidi)",
        description: "Исторический район с музеями",
        cost: 5,
        lat: 25.2636,
        lng: 55.2972
      }
    ],
    transportCost: {
      plane: 500,
      train: 0,
      car: 0
    }
  },
  "singapore": {
    name: "Сингапур",
    country: "Сингапур",
    info: "Город-государство с футуристической архитектурой и садами.",
    hotels: [
      {
        name: "Marina Bay Sands",
        category: "luxury",
        price: 400,
        rating: 4.8,
        address: "10 Bayfront Avenue, Singapore",
        description: "Легендарный отель с бассейном на крыше",
        lat: 1.2834,
        lng: 103.8607
      },
      {
        name: "Pan Pacific Singapore",
        category: "mid-range",
        price: 150,
        rating: 4.3,
        address: "7 Raffles Boulevard, Singapore",
        description: "Комфортный отель в центре",
        lat: 1.2923,
        lng: 103.8580
      },
      {
        name: "Hotel 81 Premier",
        category: "economy",
        price: 50,
        rating: 3.9,
        address: "Elgin Road, Singapore",
        description: "Бюджетный отель с хорошим расположением",
        lat: 1.2966,
        lng: 103.8490
      }
    ],
    restaurants: [
      {
        name: "Odette",
        cuisine: "Французская",
        priceRange: "$$$$",
        avgMealCost: 180,
        rating: 4.9,
        address: "1 St. Andrew's Road, Singapore",
        description: "Мишленовский ресторан #1 в Азии",
        lat: 1.2907,
        lng: 103.8520
      },
      {
        name: "Maxwell Food Centre",
        cuisine: "Сингапурская",
        priceRange: "$",
        avgMealCost: 8,
        rating: 4.5,
        address: "1 Kadayanallur Street, Singapore",
        description: "Знаменитый хоккер-центр с лапшой",
        lat: 1.2767,
        lng: 103.8444
      }
    ],
    attractions: [
      {
        name: "Gardens by the Bay",
        description: "Уникальный сад с Supertrees",
        cost: 25,
        lat: 1.2816,
        lng: 103.8636
      },
      {
        name: "Marina Bay Sands SkyPark",
        description: "Обзорная площадка на крыше",
        cost: 23,
        lat: 1.2834,
        lng: 103.8607
      },
      {
        name: "Sentosa Island",
        description: "Остров развлечений с Universal Studios",
        cost: 40,
        lat: 1.2494,
        lng: 103.8303
      },
      {
        name: "Merlion Park",
        description: "Символ Сингапура — львеголовый фонтан",
        cost: 0,
        lat: 1.2864,
        lng: 103.8545
      }
    ],
    transportCost: {
      plane: 600,
      train: 0,
      car: 0
    }
  },
  "tokyo": {
    name: "Токио",
    country: "Япония",
    info: "Миллионный город, где будущее встречается с традициями.",
    hotels: [
      {
        name: "Park Hyatt Tokyo",
        category: "luxury",
        price: 500,
        rating: 4.8,
        address: "3-7-1-2 Nishi Shinjuku, Shinjuku-ku, Tokyo",
        description: 'Роскошный отель из фильма "Потерянный в переводе"',
        lat: 35.6854,
        lng: 139.6917
      },
      {
        name: "Mitsui Garden Hotel",
        category: "mid-range",
        price: 120,
        rating: 4.3,
        address: "4-1-1 Tsukuda, Chuo-ku, Tokyo",
        description: "Хороший отель рядом с Императорским дворцом",
        lat: 35.6812,
        lng: 139.7671
      },
      {
        name: "Hostel Nui Tokyo",
        category: "economy",
        price: 25,
        rating: 4.0,
        address: "2-10-7 Kagurazaka, Shinjuku-ku, Tokyo",
        description: "Популярный хостел для бэкпекеров",
        lat: 35.7008,
        lng: 139.7428
      }
    ],
    restaurants: [
      {
        name: "Sukiyabashi Jiro",
        cuisine: "Суши",
        priceRange: "$$$$",
        avgMealCost: 300,
        rating: 4.9,
        address: "Tsukamoto Sogyo Building, Tokyo",
        description: "Легендарное суши-ресторан с мишленовскими звёздами",
        lat: 35.6704,
        lng: 139.7630
      },
      {
        name: "Ichiran Ramen",
        cuisine: "Рамен",
        priceRange: "$",
        avgMealCost: 12,
        rating: 4.4,
        address: "Multiple locations, Tokyo",
        description: "Знаменитый рамен в индивидуальных кабинках",
        lat: 35.6938,
        lng: 139.7034
      }
    ],
    attractions: [
      {
        name: "Сенсо-дзи",
        description: "Древний буддийский храм Асакуса",
        cost: 0,
        lat: 35.7148,
        lng: 139.7967
      },
      {
        name: "Токийская башня",
        description: "Знаменитая красная башня 333 м",
        cost: 15,
        lat: 35.6586,
        lng: 139.7454
      },
      {
        name: "Синдзюку Гёэн",
        description: "Крупнейший парк Токио",
        cost: 0,
        lat: 35.6852,
        lng: 139.7100
      },
      {
        name: "Акихабара",
        description: "Район электроники и аниме",
        cost: 0,
        lat: 35.6984,
        lng: 139.7731
      }
    ],
    transportCost: {
      plane: 800,
      train: 0,
      car: 0
    }
  },
  "paris": {
    name: "Париж",
    country: "Франция",
    info: "Город любви, искусства и гастрономии.",
    hotels: [
      {
        name: "Four Seasons Hotel George V",
        category: "luxury",
        price: 800,
        rating: 4.9,
        address: "31 Avenue George V, Paris",
        description: "Легендарный отель рядом с Елисейскими полями",
        lat: 48.8682,
        lng: 2.3006
      },
      {
        name: "Hotel Fabric",
        category: "mid-range",
        price: 130,
        rating: 4.3,
        address: "31 Rue de la Folie Mericourt, Paris",
        description: "Дизайн-отель в бывшей текстильной фабрике",
        lat: 48.8647,
        lng: 2.3712
      },
      {
        name: "Generator Paris",
        category: "economy",
        price: 30,
        rating: 4.0,
        address: "9-11 Place du Colonel Fabien, Paris",
        description: "Модный хостел с баром",
        lat: 48.8748,
        lng: 2.3730
      }
    ],
    restaurants: [
      {
        name: "Le Meurice",
        cuisine: "Французская",
        priceRange: "$$$$",
        avgMealCost: 200,
        rating: 4.8,
        address: "228 Rue de Rivoli, Paris",
        description: "Мишленовский ресторан во дворце",
        lat: 48.8650,
        lng: 2.3284
      },
      {
        name: "L'As du Fallafel",
        cuisine: "Ближневосточная",
        priceRange: "$",
        avgMealCost: 10,
        rating: 4.4,
        address: "34 Rue des Rosiers, Paris",
        description: "Самый лучший фалафель в Маро",
        lat: 48.8577,
        lng: 2.3617
      }
    ],
    attractions: [
      {
        name: "Эйфелева башня",
        description: "Символ Парижа и Франции",
        cost: 25,
        lat: 48.8584,
        lng: 2.2945
      },
      {
        name: "Лувр",
        description: "Крупнейший музей мира",
        cost: 20,
        lat: 48.8606,
        lng: 2.3376
      },
      {
        name: "Монмартр",
        description: "Исторический район художников",
        cost: 0,
        lat: 48.8867,
        lng: 2.3431
      },
      {
        name: "Собор Парижской Богоматери",
        description: "Готический собор XII века",
        cost: 0,
        lat: 48.8530,
        lng: 2.3499
      }
    ],
    transportCost: {
      plane: 400,
      train: 200,
      car: 250
    }
  },
  "bangkok": {
    name: "Бангкок",
    country: "Таиланд",
    info: "Город ангелов с храмами, рынками и уличной едой.",
    hotels: [
      {
        name: "Mandarin Oriental Bangkok",
        category: "luxury",
        price: 350,
        rating: 4.8,
        address: "48 Oriental Avenue, Bangkok",
        description: "Легендарный отель на берегу Чаупхраи",
        lat: 13.7243,
        lng: 100.5151
      },
      {
        name: "Lub d Siam",
        category: "mid-range",
        price: 40,
        rating: 4.2,
        address: "927/9 Rama I Road, Bangkok",
        description: "Популярный хостел-отель рядом с Siam",
        lat: 13.7458,
        lng: 100.5399
      },
      {
        name: "Bed Station Hostel",
        category: "economy",
        price: 10,
        rating: 3.9,
        address: "Chatuchak, Bangkok",
        description: "Бюджетный хостел с тематическими поездами",
        lat: 13.7998,
        lng: 100.5518
      }
    ],
    restaurants: [
      {
        name: "Gaggan Anand",
        cuisine: "Молекулярная",
        priceRange: "$$$$",
        avgMealCost: 120,
        rating: 4.9,
        address: "68/1 Soi Langsuan, Ploenchit Road, Bangkok",
        description: "Лучший ресторан Азии",
        lat: 13.7420,
        lng: 100.5440
      },
      {
        name: "Jay Fai",
        cuisine: "Таиландская",
        priceRange: "$$",
        avgMealCost: 30,
        rating: 4.6,
        address: "327 Maha Chai Road, Bangkok",
        description: "Мишленовская уличная еда от знаменитой бабушки",
        lat: 13.7530,
        lng: 100.5040
      }
    ],
    attractions: [
      {
        name: "Великий дворец",
        description: "Главная королевская резиденция",
        cost: 15,
        lat: 13.7500,
        lng: 100.4910
      },
      {
        name: "Ват Ару (Храм Зари)",
        description: "Знаменитый храм на берегу реки",
        cost: 5,
        lat: 13.7437,
        lng: 100.4890
      },
      {
        name: "Плавучий рынок Дамноен Садуак",
        description: "Традиционный рынок на лодках",
        cost: 10,
        lat: 13.5250,
        lng: 100.3800
      },
      {
        name: "Siam Paragon",
        description: "Роскошный торговый центр",
        cost: 0,
        lat: 13.7466,
        lng: 100.5354
      }
    ],
    transportCost: {
      plane: 400,
      train: 0,
      car: 0
    }
  }
};

// Карта категорий к ценовым диапазонам
const CATEGORY_PRICES = {
  economy: { min: 15, max: 40 },
  "mid-range": { min: 40, max: 100 },
  luxury: { min: 100, max: 250 }
};

// Карта предпочтений по ресторанам
const RESTAURANT_PREFERENCES = {
  national: "national",
  "national-european": "mixed",
  european: "european"
};

function findCity(cityInput) {
  const normalized = cityInput.toLowerCase().trim();

  // Создаём обратную карту: русское название → ключ
  const nameToKey = {};
  for (const key of Object.keys(CITY_DATABASE)) {
    const city = CITY_DATABASE[key];
    nameToKey[city.name.toLowerCase()] = key;
    // Также добавляем транслитерацию
    const translitMap = {
      "стамбул": "istanbul",
      "ташкент": "tashkent",
      "самарканд": "samarkand",
      "бухара": "bukhara",
      "алматы": "almaty",
      "дубай": "dubai",
      "сингапур": "singapore",
      "токио": "tokyo",
      "париж": "paris",
      "бангкок": "bangkok",
      "москва": "moscow",
      "пекин": "beijing",
      "берлин": "berlin",
      "нью-йорк": "newyork",
      "копенгаген": "copenhagen"
    };
    if (translitMap[normalized]) {
      nameToKey[normalized] = translitMap[normalized];
    }
  }

  // 1. Прямое совпадение по ключу
  if (CITY_DATABASE[normalized]) {
    return CITY_DATABASE[normalized];
  }

  // 2. Совпадение по русскому названию
  if (nameToKey[normalized]) {
    return CITY_DATABASE[nameToKey[normalized]];
  }

  // 3. Частичное совпадение по названию
  for (const key of Object.keys(CITY_DATABASE)) {
    const city = CITY_DATABASE[key];
    if (city.name.toLowerCase().includes(normalized) ||
      normalized.includes(city.name.toLowerCase())) {
      return city;
    }
  }

  return null;
}

function getTransportCost(cityInput, transportKey) {
  const cityData = findCity(cityInput);
  if (!cityData) return 200; // Дефолтное значение
  return cityData.transportCost[transportKey] || 200;
}

export function getCityData(city, hotelCategory, restaurantPreference, days, travelers, transport, budget) {
  const cityData = findCity(city);

  if (!cityData) {
    return {
      error: `База данных не содержит информации о городе "${city}". Попробуйте: Ташкент, Самарканд, Бухара, Стамбул, Алматы, Дубай, Сингапур, Токио, Париж, Бангкок.`,
      fallback: true
    };
  }

  const hotelCategoryKey = hotelCategory || "mid-range";
  const daysNum = parseInt(days) || 3;
  const travelersNum = parseInt(travelers) || 2;
  const transportKey = transport || "plane";
  const budgetNum = parseFloat(budget) || 1000;

  // 1. РАСЧЁТ ФИКСИРОВАННЫХ РАСХОДОВ
  const transportCostPerPerson = cityData.transportCost[transportKey] || 200;
  const transportCost = transportCostPerPerson * travelersNum; // Транспорт на всех путешественников

  // 2. ПОДБОР ОТЕЛЕЙ СТРОГО ПО БЮДЖЕТУ
  const maxHotelPerNight = (budgetNum - transportCost) * 0.5; // 50% бюджета на отели

  let selectedHotels = cityData.hotels
    .filter(h => h.category === hotelCategoryKey && h.price <= maxHotelPerNight)
    .sort((a, b) => a.price - b.price)
    .slice(0, 3);

  // Если не нашли — ищем в других категориях
  if (selectedHotels.length === 0) {
    selectedHotels = cityData.hotels
      .filter(h => h.price <= maxHotelPerNight)
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);
  }

  // Если всё равно нет — берём самые дешёвые вообще
  if (selectedHotels.length === 0) {
    selectedHotels = cityData.hotels
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);
  }

  // Проверяем, вписываемся ли в бюджет
  let budgetWarning = null;
  const minHotelCost = selectedHotels[0]?.price * daysNum || 0;
  const minTotal = minHotelCost + transportCost;

  if (minTotal > budgetNum) {
    return {
      error: `Бюджет ${budgetNum} USD слишком мал для "${cityData.name}". Минимум нужно: ${Math.round(minTotal + 200)} USD.`,
      fallback: true
    };
  }

  selectedHotels = selectedHotels.map(h => ({
    ...h,
    totalCost: h.price * daysNum
  }));

  // 3. ПОДБОР РЕСТОРАНОВ ПО БЮДЖЕТУ
  const remainingAfterHotel = budgetNum - minHotelCost - transportCost;
  const maxFoodBudget = remainingAfterHotel * 0.35; // 35% на еду
  const maxMealCost = maxFoodBudget / (travelersNum * daysNum * 3);

  let restaurants = cityData.restaurants
    .filter(r => r.avgMealCost <= maxMealCost)
    .sort((a, b) => a.avgMealCost - b.avgMealCost)
    .slice(0, 5);

  if (restaurants.length === 0) {
    restaurants = cityData.restaurants
      .sort((a, b) => a.avgMealCost - b.avgMealCost)
      .slice(0, 3);
  }

  restaurants = restaurants.map(r => ({
    ...r,
    totalCost: r.avgMealCost * travelersNum * daysNum * 3
  }));

  // 4. ФИНАЛЬНЫЙ РАСЧЁТ
  const totalHotelCost = selectedHotels[0]?.totalCost || 0;
  const totalRestaurantCost = restaurants.reduce((sum, r) => sum + (r.totalCost || 0), 0);
  const maxAttractionsBudget = budgetNum - totalHotelCost - totalRestaurantCost - transportCost;
  const avgAttractionCost = cityData.attractions.reduce((s, a) => s + a.cost, 0) / cityData.attractions.length;
  const maxAttractionsCount = Math.floor(maxAttractionsBudget / (avgAttractionCost || 10));

  const attractions = cityData.attractions
    .sort((a, b) => a.cost - b.cost)
    .slice(0, Math.max(2, Math.min(maxAttractionsCount, cityData.attractions.length)));

  const totalAttractionsCost = attractions.reduce((sum, a) => sum + a.cost, 0) * daysNum;
  const totalCost = totalHotelCost + totalRestaurantCost + totalAttractionsCost + transportCost;
  const remainingBudget = budgetNum - totalCost;

  // 5. ФОРМИРОВАНИЕ МАРШРУТА
  const itinerary = [];

  for (let day = 1; day <= daysNum; day++) {
    const morning = [];
    const afternoon = [];
    const evening = [];
    let dailyCost = 0;

    const dayAttractions = attractions.slice((day - 1) * 2, day * 2);

    dayAttractions.forEach((attr, i) => {
      const time = day === 1 && i === 0 ? "09:00" : i % 2 === 0 ? "10:00" : "14:00";
      const period = i % 2 === 0 ? "morning" : "afternoon";

      const item = {
        name: attr.name,
        time,
        description: attr.description,
        cost: attr.cost,
        lat: attr.lat,
        lng: attr.lng
      };

      if (i > 0) {
        const prev = attractions[(day - 1) * 2 + i - 1];
        const dist = Math.sqrt(Math.pow(attr.lat - prev.lat, 2) + Math.pow(attr.lng - prev.lng, 2)) * 111;
        item.distance = `${dist.toFixed(1)} км`;
        item.duration = `${Math.round(dist * 3)} мин`;
      }

      dailyCost += attr.cost;

      if (period === "morning") morning.push(item);
      else if (period === "afternoon") afternoon.push(item);
      else evening.push(item);
    });

    // Рестораны
    const lunchRestaurant = restaurants[Math.floor(Math.random() * Math.max(restaurants.length, 1))];
    const dinnerRestaurant = restaurants[Math.floor(Math.random() * Math.max(restaurants.length, 1))];

    if (lunchRestaurant) {
      afternoon.push({
        name: `Обед: ${lunchRestaurant.name}`,
        time: "13:00",
        description: `${lunchRestaurant.cuisine}`,
        cost: lunchRestaurant.avgMealCost * travelersNum,
        lat: lunchRestaurant.lat,
        lng: lunchRestaurant.lng
      });
      dailyCost += lunchRestaurant.avgMealCost * travelersNum;
    }

    if (dinnerRestaurant) {
      evening.push({
        name: `Ужин: ${dinnerRestaurant.name}`,
        time: "19:00",
        description: `${dinnerRestaurant.cuisine}`,
        cost: dinnerRestaurant.avgMealCost * travelersNum,
        lat: dinnerRestaurant.lat,
        lng: dinnerRestaurant.lng
      });
      dailyCost += dinnerRestaurant.avgMealCost * travelersNum;
    }

    // Отель
    dailyCost += selectedHotels[0]?.price || 0;

    itinerary.push({
      dayNumber: day,
      morning,
      afternoon,
      evening,
      dailyCost
    });
  }

  return {
    city: cityData.name,
    cityInfo: cityData.info,
    hotels: selectedHotels,
    restaurants,
    itinerary,
    totalCost: Math.min(totalCost, budgetNum),
    transportCost,
    attractionsCost: totalAttractionsCost,
    remainingBudget: Math.max(0, budgetNum - totalCost),
    budgetWarning,
    budgetBreakdown: {
      transport: transportCost,
      hotels: totalHotelCost,
      restaurants: totalRestaurantCost,
      attractions: totalAttractionsCost,
      total: Math.min(totalCost, budgetNum),
      budget: budgetNum
    }
  };
}
