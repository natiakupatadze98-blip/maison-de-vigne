(() => {
  'use strict';

  const RATES = { GEL: 1, USD: 0.37, EUR: 0.34 };
  const SYMBOLS = { GEL: '₾', USD: '$', EUR: '€' };
  const STORAGE_KEYS = {
    lang: 'mv_mobile_lang',
    currency: 'mv_mobile_currency',
    apiBase: 'mv_mobile_api_base',
    guest: 'mv_mobile_guest',
    localMessages: 'mv_mobile_local_chat',
    remoteThread: 'mv_mobile_remote_thread',
    geminiKey: 'mv_gemini_api_key',
    calorieLog: 'mv_daily_calorie_log'
  };

  const MENU_CATS = [
    { id: 'all', ka: 'ყველა', en: 'All' },
    { id: 'breakfast', ka: 'საუზმე', en: 'Breakfast' },
    { id: 'mains', ka: 'ძირითადი', en: 'Mains' },
    { id: 'desserts', ka: 'დესერტები', en: 'Desserts' },
    { id: 'wines', ka: 'ღვინო და სასმელები', en: 'Wines & Drinks' }
  ];

  const MENU_ITEMS = [
    { id: 'croissant-honey', cat: 'breakfast', nameKa: 'კრუასანი კახური თაფლითა და კარაქით', nameEn: 'Château Croissant & Kakhetian Honey', descKa: 'თბილი ფრანგული კრუასანი, ფერმის კარაქი და მთის თაფლი.', descEn: 'Warm flaky croissant with farm butter and mountain honey.', priceGel: 18, grams: 140, kcal: 430, protein: 9, carbs: 52, fat: 21 },
    { id: 'truffle-eggs', cat: 'breakfast', nameKa: 'ტრიუფელის ათქვეფილი კვერცხი ბრიოშზე', nameEn: 'Truffle Scrambled Eggs on Brioche', descKa: 'ნაზი კვერცხი, გამომცხვარი ბრიოში და შავი ტრიუფელის არომატი.', descEn: 'Silky eggs over toasted brioche with black truffle oil.', priceGel: 29, grams: 240, kcal: 490, protein: 22, carbs: 34, fat: 29 },
    { id: 'matsoni-bowl', cat: 'breakfast', nameKa: 'მაწვნის თასი ნიგვზითა და ჩურჩხელის კრამბლით', nameEn: 'Kakhetian Matsoni Bowl with Walnuts & Churchkhela', descKa: 'ადგილობრივი მაწონი, კახური ნიგოზი და ბადაგის სეზონური ხილი.', descEn: 'Local matsoni yogurt, Kakhetian walnuts and seasonal berries.', priceGel: 22, grams: 260, kcal: 340, protein: 12, carbs: 38, fat: 15 },
    { id: 'saperavi-toast', cat: 'breakfast', nameKa: 'ფრანგული ტოსტი საფერავის კენკრით', nameEn: 'French Toast with Saperavi Berries', descKa: 'ოქროსფერი ბრიოშის ტოსტი საფერავში მოთუშული კენკრითა და კრემით.', descEn: 'Golden brioche toast with Saperavi-poached berries and cream.', priceGel: 26, grams: 250, kcal: 520, protein: 13, carbs: 68, fat: 21 },
    { id: 'vine-mtsvadi', cat: 'mains', nameKa: 'წალამზე შემწვარი კახური მწვადი', nameEn: 'Kakhetian Vine-Smoked Pork Mtsvadi', descKa: 'ვაზის წალამზე შემწვარი ღორის მწვადი წითელი ხახვითა და ბროწეულით.', descEn: 'Skewered pork grilled over grapevine embers with pomegranate.', priceGel: 46, grams: 280, kcal: 640, protein: 44, carbs: 6, fat: 48 },
    { id: 'duck-confit', cat: 'mains', nameKa: 'იხვის კონფი ტყემლის მინანქრით', nameEn: 'Duck Confit with Tkemali Glaze', descKa: 'ნელ ცეცხლზე მომზადებული იხვის ბარკალი მჟავე ტყემლის სოუსით.', descEn: 'Slow-cooked duck leg finished with tart plum tkemali glaze.', priceGel: 62, grams: 310, kcal: 710, protein: 38, carbs: 24, fat: 51 },
    { id: 'lamb-chakapuli', cat: 'mains', nameKa: 'ბატკნის ჩაქაფული ტარხუნითა და თეთრი ღვინით', nameEn: 'Lamb Chakapuli with Tarragon & White Wine', descKa: 'კახური რქაწითელითა და ტარხუნით მოშუშული ნაზი ბატკნის ხორცი.', descEn: 'Tender lamb braised in dry Rkatsiteli wine with fresh tarragon.', priceGel: 54, grams: 340, kcal: 560, protein: 41, carbs: 12, fat: 36 },
    { id: 'trout-walnut', cat: 'mains', nameKa: 'კალმახი ნიგვზის ბერ-ბლანის სოუსით', nameEn: 'Pan-Seared Trout with Walnut Beurre Blanc', descKa: 'ხრაშუნა მდინარის კალმახი ფრანგული კარაქისა და ნიგვზის სოუსით.', descEn: 'Crispy river trout dressed in roasted walnut beurre blanc.', priceGel: 49, grams: 290, kcal: 480, protein: 39, carbs: 10, fat: 31 },
    { id: 'truffle-khachapuri', cat: 'mains', nameKa: 'შატოს ხაჭაპური სულგუნითა და ტრიუფელით', nameEn: 'Château Sulguni & Truffle Khachapuri', descKa: 'თხელი ცომი, გამდნარი სულგუნი და ტრიუფელის არომატული კარაქი.', descEn: 'Artisan crust filled with melted sulguni and truffle butter.', priceGel: 38, grams: 320, kcal: 780, protein: 29, carbs: 72, fat: 41 },
    { id: 'pelamushi-brulee', cat: 'desserts', nameKa: 'ფელამუშის კრემ-ბრიულე', nameEn: 'Pelamushi Crème Brûlée', descKa: 'კახური ბადაგისა და კარამელიზებული ქერქის ელეგანტური შერწყმა.', descEn: 'Georgian grape-must custard beneath a crisp caramelized crust.', priceGel: 24, grams: 170, kcal: 330, protein: 5, carbs: 49, fat: 12 },
    { id: 'tarte-tatin', cat: 'desserts', nameKa: 'თბილი ვაშლის ტარტ-ტატენი ნაყინით', nameEn: 'Warm Apple Tarte Tatin with Vanilla Ice Cream', descKa: 'კარამელიზებული ვაშლის ფრანგული ღვეზელი ვანილის ნაყინით.', descEn: 'Caramelized upside-down apple tart with vanilla bean gelato.', priceGel: 28, grams: 210, kcal: 460, protein: 5, carbs: 64, fat: 20 },
    { id: 'churchkhela-cheese', cat: 'desserts', nameKa: 'ჩურჩხელა და დაძველებული ყველის ასორტი', nameEn: 'Artisanal Churchkhela & Aged Cheese Plate', descKa: 'სახლის ჩურჩხელა, ქართული და ფრანგული დაძველებული ყველები.', descEn: 'House churchkhela paired with Georgian and French aged cheeses.', priceGel: 34, grams: 190, kcal: 510, protein: 18, carbs: 34, fat: 33 },
    { id: 'qvevri-rkatsiteli', cat: 'wines', nameKa: 'ქვევრის რქაწითელი (150 მლ)', nameEn: 'Qvevri Amber Rkatsiteli (150 ml)', descKa: 'ტრადიციული კახური ქარვისფერი ღვინო მსუბუქი ტანინებით.', descEn: 'Traditional Kakhetian amber skin-contact wine.', priceGel: 22, grams: 150, kcal: 125, protein: 0, carbs: 4, fat: 0 },
    { id: 'tsinandali-white', cat: 'wines', nameKa: 'წინანდალი მშრალი თეთრი (150 მლ)', nameEn: 'Tsinandali Dry White (150 ml)', descKa: 'ცინცხალი, ციტრუსისა და თეთრი ხილის არომატით.', descEn: 'Crisp estate white with citrus and white orchard notes.', priceGel: 20, grams: 150, kcal: 120, protein: 0, carbs: 3, fat: 0 },
    { id: 'barrel-saperavi', cat: 'wines', nameKa: 'კასრში დაძველებული საფერავი (150 მლ)', nameEn: 'Barrel-Aged Saperavi (150 ml)', descKa: 'მდიდარი წითელი ღვინო შავი კენკრისა და მუხის ნოტებით.', descEn: 'Structured red aged in oak with dark berry notes.', priceGel: 26, grams: 150, kcal: 130, protein: 0, carbs: 4, fat: 0 },
    { id: 'grape-infusion', cat: 'wines', nameKa: 'ყურძნისა და პიტნის ნაყენი (უალკოჰოლო)', nameEn: 'Fresh Grape & Mint Infusion (Zero Proof)', descKa: 'ახალი ყურძნის წვენი, პიტნა და ლიმონის ცედრა.', descEn: 'Chilled vineyard grape juice with fresh mint and lemon zest.', priceGel: 14, grams: 250, kcal: 95, protein: 0, carbs: 23, fat: 0 }
  ];

  const EXTRA_FOODS = [
    { id: 'khinkali-5', nameKa: 'ხინკალი (5 ცალი)', nameEn: 'Khinkali (5 pcs)', grams: 350, kcal: 650, protein: 28, carbs: 68, fat: 28 },
    { id: 'adjarian-khachapuri', nameKa: 'აჭარული ხაჭაპური', nameEn: 'Adjarian Khachapuri', grams: 380, kcal: 980, protein: 36, carbs: 88, fat: 52 },
    { id: 'imeretian-khachapuri', nameKa: 'იმერული ხაჭაპური (2 ნაჭერი)', nameEn: 'Imeretian Khachapuri (2 slices)', grams: 220, kcal: 590, protein: 22, carbs: 56, fat: 30 },
    { id: 'lobiani-2', nameKa: 'ლობიანი (2 ნაჭერი)', nameEn: 'Lobiani (2 slices)', grams: 220, kcal: 510, protein: 18, carbs: 72, fat: 16 },
    { id: 'badrijani-4', nameKa: 'ბადრიჯანი ნიგვზით (4 ცალი)', nameEn: 'Eggplant Rolls with Walnut Paste (4 pcs)', grams: 160, kcal: 340, protein: 8, carbs: 14, fat: 29 },
    { id: 'georgian-salad', nameKa: 'ქართული სალათი ნიგვზით', nameEn: 'Georgian Tomato & Cucumber Salad with Walnuts', grams: 240, kcal: 230, protein: 6, carbs: 14, fat: 18 },
    { id: 'caesar-chicken', nameKa: 'სალათი ცეზარი ქათმით', nameEn: 'Chicken Caesar Salad', grams: 280, kcal: 440, protein: 32, carbs: 18, fat: 26 },
    { id: 'avocado-toast', nameKa: 'ავოკადოს ტოსტი კვერცხით', nameEn: 'Avocado Toast with Poached Egg', grams: 210, kcal: 390, protein: 15, carbs: 32, fat: 23 },
    { id: 'oatmeal-fruit', nameKa: 'შვრიის ფაფა ხილით', nameEn: 'Oatmeal Bowl with Fruit', grams: 260, kcal: 290, protein: 9, carbs: 48, fat: 7 },
    { id: 'pizza-margherita', nameKa: 'პიცა მარგარიტა (2 ნაჭერი)', nameEn: 'Pizza Margherita (2 slices)', grams: 240, kcal: 560, protein: 22, carbs: 68, fat: 22 },
    { id: 'cafe-latte', nameKa: 'ყავა ლატე (300 მლ)', nameEn: 'Caffè Latte (300 ml)', grams: 300, kcal: 150, protein: 8, carbs: 14, fat: 7 },
    { id: 'fruit-plate', nameKa: 'ხილის ასორტი', nameEn: 'Fresh Fruit Plate', grams: 220, kcal: 130, protein: 2, carbs: 32, fat: 1 }
  ];

  const DEFAULT_CONFIG = {
    hero: {
      titleKa: 'თქვენი შატო კახეთის ვენახებში',
      titleEn: 'Your château among Kakheti’s vines',
      subtitleKa: 'აღმოაჩინეთ ფრანგული ელეგანტურობისა და ქართული სითბოს ჰარმონია — იქ, სადაც ვენახები ჰორიზონტს ეხება.',
      subtitleEn: 'Discover the harmony of French elegance and Georgian warmth, where the vineyards meet the horizon.',
      image: 'https://www.greatsmallhotels.com/photos/49066_domaine-de-la-tortiniere_.jpg'
    },
    theme: { primary: '#43584a', background: '#f7f3ec' },
    rooms: [
      {
        titleKa: 'ბაღის დელუქსი',
        titleEn: 'Garden Deluxe',
        price: 420,
        image: 'https://www.chateaucolbert.com/cache/img/chambre-prestige-102-pompadour-95630-1920-1080-auto.jpg'
      },
      {
        titleKa: 'ვენახის ჯუნიორ ლუქსი',
        titleEn: 'Vineyard Junior Suite',
        price: 590,
        image: 'https://myfrenchcountryhomemagazine.com/wp-content/uploads/2020/09/Pierre-Frey-Cha%CC%82teau-du-Grands-Luce%CC%81_Paul-Allen-Design_Le-Grand-Luce%CC%81-FR_13_T_PF_SARI_%C2%A9Adam-Lynk.jpg'
      },
      {
        titleKa: 'შატოს გრანდ ლუქსი',
        titleEn: 'Château Grand Suite',
        price: 850,
        image: 'https://images.trvl-media.com/lodging/2000000/1610000/1604300/1604219/a2c4c303.jpg?h=800&impolicy=fcrop&p=1&q=medium&w=1200'
      }
    ],
    amenities: [
      { image: 'https://static.wixstatic.com/media/9c4c1c_66c913cac0e548ccb475f9e2be874912~mv2.jpg/v1/fill/w_980%2Ch_654%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/9c4c1c_66c913cac0e548ccb475f9e2be874912~mv2.jpg' },
      { image: 'https://places.georgia.travel/_next/image?q=75&url=https%3A%2F%2Fapi-places.georgia.travel%2Fstorage%2Fimages%2F970x620%2Fwhatsapp-image-2021-05-30-at-92924-pm.webp&w=3840' },
      { image: 'https://www.yonder.fr/sites/default/files/styles/scale_1100x734/public/destinations/H-Hotel-Chateau-du-Grand-Luce_Vue-aerienne_%C2%A9_Adam-Lynk.jpg?itok=nV0w48v8' }
    ],
    contact: {
      phone: '+995 322 00 12 34',
      email: 'hello@maisondevigne.ge',
      addressKa: 'წინანდლის პარკის მიმდებარედ, შატოს ქუჩა N 7, წინანდალი 2217, საქართველო',
      addressEn: 'Near Tsinandali Park, Chateau Street No. 7, Tsinandali 2217, Georgia'
    }
  };

  const ROOM_EXTRAS = [
    {
      metaKa: 'ბაღის ხედი · 32 მ²',
      metaEn: 'Garden view · 32 m²',
      descKa: 'მყუდრო ოთახი ორადგილიანი საწოლითა და კერძო აივნით.',
      descEn: 'An inviting room with a king bed and a private balcony.',
      featuresKa: ['2 სტუმარი', 'აბაზანა', 'კერძო აივანი', 'Wi-Fi'],
      featuresEn: ['2 guests', 'Soaking tub', 'Private balcony', 'Wi-Fi']
    },
    {
      metaKa: 'ვენახის ხედი · 45 მ²',
      metaEn: 'Vineyard view · 45 m²',
      descKa: 'სინათლით სავსე ლუქსი მოსასვენებელი კუთხითა და პანორამული ხედით.',
      descEn: 'A light-filled suite with a sitting nook and a sweeping view.',
      featuresKa: ['2 სტუმარი', 'აბაზანა', 'პანორამული ხედი', 'Wi-Fi'],
      featuresEn: ['2 guests', 'Soaking tub', 'Panoramic view', 'Wi-Fi']
    },
    {
      metaKa: 'კერძო ტერასა · 68 მ²',
      metaEn: 'Private terrace · 68 m²',
      descKa: 'გამორჩეული სივრცე ბუხრით, ცალკე მისაღებითა და ღვინის ბარით.',
      descEn: 'A signature suite with a fireplace, separate salon and wine bar.',
      featuresKa: ['2 სტუმარი', 'ბუხარი', 'ცალკე მისაღები', 'ღვინის ბარი'],
      featuresEn: ['2 guests', 'Fireplace', 'Separate salon', 'Wine bar']
    }
  ];

  const WINE_STEPS = [
    {
      num: '01',
      titleKa: 'დეგუსტაცია შატოს მარანში',
      titleEn: 'Cellar wine tasting',
      descKa: 'ადგილობრივი ღვინოები, ამბები და მცირე შეხამებები.',
      descEn: 'Local wines, stories and thoughtful pairings.'
    },
    {
      num: '02',
      titleKa: 'ვენახისა და მარნის ტური',
      titleEn: 'Vineyard & cellar walk',
      descKa: 'ვაზი, ქვევრი, კასრი და ღვინის დაძველების პროცესი.',
      descEn: 'The vines, qvevri, barrels and the ageing process.'
    },
    {
      num: '03',
      titleKa: 'რთველი და ყურძნის დაწურვა',
      titleEn: 'Harvest & grape pressing',
      descKa: 'რთველის სეზონზე ნახეთ ან მონაწილეობა მიიღეთ ყურძნის დაწურვასა და ტკბილის ღვინოდ ქცევის პირველ ეტაპებში. სეზონის გარეთ მასპინძელი ღვინის დაყენების პროცესს აგიხსნით.',
      descEn: 'During harvest, watch or join grape pressing and learn how the juice begins its transformation into wine. Outside harvest season, your host explains each step.'
    }
  ];

  const AMENITY_COPY = [
    {
      titleKa: 'ველნეს სივრცე',
      titleEn: 'Wellness',
      descKa: 'საუნა და დასვენების ოთახი',
      descEn: 'Sauna and relaxation room'
    },
    {
      titleKa: 'ღვინის მარანი',
      titleEn: 'Wine cellar',
      descKa: 'დეგუსტაცია ადგილობრივი ღვინოებით',
      descEn: 'Tastings with local wines'
    },
    {
      titleKa: 'შატოს ბაღი',
      titleEn: 'Château gardens',
      descKa: 'ფორმალური ბაღი და სეზონური ყვავილები',
      descEn: 'Formal gardens and seasonal blooms'
    }
  ];

  const GALLERY = [
    {
      src: 'https://www.greatsmallhotels.com/photos/49066_domaine-de-la-tortiniere_.jpg',
      ka: 'შატოს ფასადი და არქიტექტურა (კონცეფციის ნიმუში)',
      en: 'Château façade & architecture (concept visual)'
    },
    {
      src: 'https://www.chateaudesissi.com/fr/img/slideshow_medium/705__79r1491.jpeg',
      ka: 'ნათელი ინტერიერი და საძინებელი',
      en: 'Sunlit château interior & bedroom'
    },
    {
      src: 'https://chateau-simone.fr/media/img/vinification02.jpg',
      ka: 'მარანი და ღვინის ტრადიცია',
      en: 'Wine cellar & winemaking heritage'
    },
    {
      src: 'https://www.chateaucolbert.com/cache/img/chambre-prestige-102-pompadour-95630-1920-1080-auto.jpg',
      ka: 'ბაღის დელუქს ნომერი',
      en: 'Garden Deluxe room'
    },
    {
      src: 'https://images.trvl-media.com/lodging/2000000/1610000/1604300/1604219/a2c4c303.jpg?h=800&impolicy=fcrop&p=1&q=medium&w=1200',
      ka: 'შატოს გრანდ ლუქსი',
      en: 'Château Grand Suite'
    }
  ];

  const FAQS = [
    {
      qKa: 'როდის არის შესვლა და გასვლა?',
      qEn: 'What are check-in and check-out times?',
      aKa: 'შესვლა 15:00 საათიდან, გასვლა კი 12:00 საათამდე. ადრეული შესვლა შესაძლებელია მოთხოვნისა და ხელმისაწვდომობის მიხედვით.',
      aEn: 'Check-in is from 3 pm and check-out by noon. Early arrival can be arranged, subject to availability.'
    },
    {
      qKa: 'შედის თუ არა საუზმე ფასში?',
      qEn: 'Is breakfast included?',
      aKa: 'საუზმის ჩართვა დამოკიდებულია არჩეულ ტარიფზე. დაჯავშნამდე გადაამოწმეთ შეთავაზების პირობები.',
      aEn: 'Breakfast inclusion depends on the selected rate. Please check your offer details before booking.'
    },
    {
      qKa: 'როგორ მივიდე სასტუმრომდე?',
      qEn: 'How do I get to the hotel?',
      aKa: 'სასტუმრო მდებარეობს წინანდალში. ტრანსფერის ორგანიზება შესაძლებელია წინასწარი შეთანხმებით; მისამართი და მარშრუტი ჯავშნის დადასტურებისას გამოგეგზავნებათ.',
      aEn: 'The hotel is in Tsinandali. Transfers can be arranged in advance; directions will be shared with your booking confirmation.'
    },
    {
      qKa: 'რა პირობებია გაუქმებისთვის?',
      qEn: 'What is the cancellation policy?',
      aKa: 'გაუქმების პირობები განსხვავდება ტარიფის მიხედვით და დაჯავშნამდე იქნება ნაჩვენები.',
      aEn: 'Cancellation terms vary by rate and will be shown before you confirm a reservation.'
    }
  ];

  const QUICK_TOPICS = [
    { ka: 'ფასები და ნომრები', en: 'Rates & rooms', qKa: 'რა ღირს ნომრები და ხელმისაწვდომია თუ არა?', qEn: 'What are the room rates and availability?' },
    { ka: 'ღვინის დეგუსტაცია', en: 'Wine tasting', qKa: 'როგორ შევათანხმო ღვინის დეგუსტაცია და მარნის ტური?', qEn: 'How can I book a wine tasting and cellar tour?' },
    { ka: 'რთველი და დაწურვა', en: 'Grape pressing', qKa: 'შესაძლებელია ყურძნის დაწურვაში მონაწილეობა?', qEn: 'Can guests join grape pressing during harvest?' },
    { ka: 'შესვლა / გასვლა', en: 'Check-in / out', qKa: 'როდის არის შესვლა და გასვლა?', qEn: 'What are check-in and check-out times?' },
    { ka: 'ტრანსფერი', en: 'Transfers', qKa: 'გაქვთ თუ არა ტრანსფერი აეროპორტიდან?', qEn: 'Do you arrange airport transfers?' },
    { ka: 'საუზმე', en: 'Breakfast', qKa: 'შედის თუ არა საუზმე ფასში?', qEn: 'Is breakfast included?' }
  ];

  const I18N = {
    ka: {
      heroEyebrow: 'მემკვიდრეობა · ღვინო · სიმშვიდე',
      bookStay: 'დაჯავშნა',
      exploreRooms: 'ოთახების ნახვა',
      stripLocationLabel: 'მდებარეობა',
      stripLocationVal: 'წინანდალი',
      stripCheckinLabel: 'შესვლა / გასვლა',
      stripHeritageLabel: 'ღვინის კულტურა',
      stripHeritageVal: '8 000 წ.',
      stayKicker: 'დარჩით ჩვენს შატოში',
      roomsTitle: 'ოთახები და ლუქსები',
      roomsSub: 'თითოეული ოთახი გამორჩეულია, თუმცა ყველას აერთიანებს ბუნებრივი მასალები, მშვიდი ფერები და ვენახების ხედები.',
      seeAll: 'ყველა →',
      storyBadge: 'დროისგან მოშორებით, ღვინის მხარეში',
      storyKicker: 'ადგილი, რომელსაც თავისი ამბავი აქვს',
      storyTitle: 'ევროპული შარმი. კახური სული.',
      storyCopy: 'Maison de Vigne არის ღვინის მხარეში მოქცეული ბუტიკ სასტუმრო, სადაც ფრანგული შატოს არქიტექტურა ადგილობრივ ტრადიციებს ხვდება. ნელი დილები, გულით მომზადებული სუფრა და ვენახების ხედები — დასვენება, რომელიც თქვენს რიტმს უბრუნდება.',
      storyAction: 'გაეცანით ღვინის გამოცდილებას ↗',
      wineKicker: 'ვენახიდან ჭიქამდე',
      wineTeaserTitle: 'მარნის დეგუსტაცია და რთველი',
      wineTeaserCopy: 'ქვევრი, ვენახის ტური და ყურძნის დაწურვა კახეთის გულში.',
      wineTitle: 'გაიცანით კახური ღვინო იქ, სადაც ის იბადება',
      wineSub: 'მასპინძელთან ერთად გაეცანით ჩვენი მხარის ვაზის კულტურას და ღვინის დაყენების გზას — ვენახის მწკრივებიდან მარანში დაძველებამდე.',
      arrangeWine: 'შეათანხმეთ ღვინის გამოცდილება ↗',
      filmTitle: 'ღვინის ქართული ტრადიცია',
      filmSub: 'ქართული ვაზისა და ღვინის კულტურა 8 000-წლიან ისტორიას ინახავს.',
      amenitiesKicker: 'შატოს სივრცეები',
      amenitiesTitle: 'სერვისები და გარემო',
      galleryKicker: 'ვიზუალური ატმოსფერო',
      galleryTitle: 'გალერეა',
      photoDisclaimer: 'ფოტოები კონცეფციის ვიზუალური ნიმუშებია და არ ასახავს საბოლოო ობიექტს.',
      quoteKicker: 'ჩვენი სტუმართმოყვარეობა',
      quoteText: '„Maison de Vigne აერთიანებს ფრანგული შატოს ელეგანტურობასა და კახეთის ღვინის ტრადიციას.“',
      ratesNote: '*საჩვენებელი ტარიფები — საბოლოო ფასი და ხელმისაწვდომობა დასადასტურებელია.',
      chatTitle: 'სტუმრების კონსიერჟი',
      newChat: 'ახალი',
      guestDetailsOptional: 'სახელი და ელფოსტა (გუნდთან კავშირისთვის)',
      saveGuest: 'შენახვა',
      aboutKicker: 'ჩვენს შესახებ და კონტაქტი',
      moreTitle: 'ინფორმაცია და კავშირი',
      callUs: 'დარეკვა',
      emailUs: 'ელფოსტა',
      installApp: 'დაყენება',
      aboutHeading: 'მასპინძლობა, რომელიც ისტორიას აგრძელებს',
      aboutCopy: 'ჩვენ ვქმნით ბუტიკ სასტუმროს გამოცდილებას, რომელიც ფრანგული შატოს დახვეწილობას კახეთის ღვინის კულტურასა და ქართულ სტუმართმოყვარეობას აერთიანებს.',
      addressLabel: 'მისამართი',
      phoneLabel: 'ტელეფონი',
      emailLabel: 'ელფოსტა',
      hoursLabel: 'სამუშაო საათები',
      hoursValue: 'ყოველდღე · 09:00–21:00',
      faqKicker: 'სასარგებლო ინფორმაცია',
      faqTitle: 'ხშირად დასმული კითხვები',
      newsletterTitle: 'სიახლეები და რთველის სეზონი',
      newsletterCopy: 'მიიღეთ ინფორმაცია სეზონური ღვინის ტურებისა და შეთავაზებების შესახებ.',
      subscribe: 'გამოწერა',
      serverSettingsTitle: 'სერვერთან კავშირი (არასავალდებულო)',
      serverSettingsDesc: 'სტატიკურად (მაგ. GitHub Pages-ზე) აპლიკაცია სრულად დამოუკიდებლად მუშაობს. თუ გაქვთ გაშვებული Maison de Vigne-ის სერვერი (server.js), მიუთითეთ მისი მისამართი ლაივ მონაცემებისა და ადმინ-ჩატის სინქრონიზაციისთვის.',
      saveServer: 'დაკავშირება',
      useStandalone: 'ავტონომიური რეჟიმი',
      conceptNotice: 'საჩვენებელი კონცეფცია · ტარიფები და საკონტაქტო მონაცემები დემონსტრაციულია.',
      navHome: 'მთავარი',
      navRooms: 'ოთახები',
      navMenu: 'მენიუ',
      navWine: 'ღვინო',
      navChat: 'ჩატი',
      navMore: 'მეტი',
      shortcutMenuTitle: 'შატოს მენიუ',
      shortcutMenuSub: 'კერძები, ფასები და კალორიები',
      shortcutCalTitle: 'კალორიების სკანერი',
      shortcutCalSub: 'ფოტო · AI + კალკულატორი',
      subDishes: 'მენიუ',
      subCalories: 'კალორიები',
      subWine: 'ღვინის ტური',
      menuKicker: 'კახურ-ფრანგული სამზარეულო',
      menuTitle: 'შატოს რესტორნის მენიუ',
      menuSub: 'თითოეულ კერძს მითითებული აქვს საჩვენებელი ფასი და კალორაჟი — დაამატეთ დღის კალორიების დღიურში ერთი შეხებით.',
      menuDisclaimer: '*საჩვენებელი მენიუ და ტარიფები · კალორიები სავარაუდოა.',
      calKicker: 'ფოტო · AI + ჩაშენებული',
      calTitle: 'საკვების კალორიების მთვლელი',
      calSub: 'გადაუღეთ საკვებს ფოტო და მიიღეთ სავარაუდო კალორაჟი Gemini AI-ით, ან აირჩიეთ კერძი ჩაშენებული კალკულატორიდან.',
      takePhoto: 'ფოტოს გადაღება',
      pickGallery: 'გალერეიდან',
      analyzeAI: '✨ AI ფოტო-ანალიზი (Gemini)',
      aiKeyTitle: 'Gemini API გასაღები (AI ფოტო-ანალიზისთვის)',
      aiKeyDesc: 'გასაღები ინახება მხოლოდ თქვენს ბრაუზერში (localStorage) და არსად იგზავნება Google Gemini API-ის გარდა.',
      aiKeyLink: 'უფასო გასაღების მიღება (Google AI Studio) ↗',
      saveKey: 'შენახვა',
      clearKey: 'წაშლა',
      manualKicker: 'გასაღების გარეშე',
      manualTitle: 'ჩაშენებული კალორიების კალკულატორი',
      chooseDish: 'აირჩიეთ კერძი',
      portionLabel: 'პორცია',
      addToLog: '+ დღის კალორიებში დამატება',
      logKicker: 'დღევანდელი ჯამი',
      clearLog: 'გასუფთავება',
      kcalUnit: 'კკალ',
      proteinLabel: 'ცილა',
      carbsLabel: 'ნახშირწ.',
      fatLabel: 'ცხიმი',
      gramsUnit: 'გ',
      menuAddBtn: '+ დღიურში',
      groupMenu: 'Maison de Vigne-ის მენიუ',
      groupExtra: 'ქართული და ყოველდღიური კერძები',
      logEmpty: 'დღეს ჯერ არცერთი კერძი არ დაგიმატებიათ.',
      analyzingText: 'ფოტო მუშავდება Gemini AI-ით…',
      needPhotoMsg: 'ჯერ გადაუღეთ ან აირჩიეთ საკვების ფოტო.',
      needKeyMsg: 'AI ამოცნობისთვის ჩაწერეთ უფასო Gemini API გასაღები ქვემოთ — ან გამოიყენეთ ჩაშენებული კალკულატორი.',
      notFoodMsg: 'ფოტოზე საკვები ვერ მოიძებნა. სცადეთ უფრო მკაფიო ფოტო.',
      aiSavedKeyLabel: 'Gemini API გასაღები შენახულია ✓',
      bookThisRoom: 'ამ ნომრის დაჯავშნა',
      bookingKicker: 'ჯავშნის მოთხოვნა',
      bookingTitle: 'დაგეგმეთ თქვენი სტუმრობა',
      checkIn: 'ჩამოსვლა',
      checkOut: 'გამგზავრება',
      selectRoom: 'ნომრის ტიპი',
      guestsLabel: 'სტუმრები',
      roomsCountLabel: 'ოთახები',
      checkAvailability: 'ხელმისაწვდომობის ნახვა',
      askInChat: 'გაგზავნა კონსიერჟის ჩატში',
      installGuideTitle: 'დააყენეთ ტელეფონის ეკრანზე',
      installGuideIntro: 'Maison de Vigne-ის აპლიკაცია პირდაპირ ბრაუზერიდან ყენდება App Store-ისა და Google Play-ს გარეშე.',
      installIOS: 'დააჭირეთ Share (გაზიარება) ღილაკს ეკრანის ქვემოთ → აირჩიეთ „Add to Home Screen“ (მთავარ ეკრანზე დამატება).',
      installAndroid: 'დააჭირეთ მენიუს (⋮) → „Install app“ ან „Add to Home screen“.',
      installNow: 'დაყენება ახლავე',
      perNight: ' / ღამე-დან',
      detailsBtn: 'დეტალები',
      bookBtn: 'დაჯავშნა',
      chatPlaceholder: 'დაწერეთ შეკითხვა…',
      namePlaceholder: 'თქვენი სახელი',
      emailPlaceholder: 'ელფოსტა პასუხისთვის',
      modeLocal: 'ავტონომიური კონსიერჟი (ქარ / EN)',
      modeLive: 'სერვერთან სინქრონიზებული',
      autoTag: 'ავტომატური პასუხი',
      adminTag: 'Maison de Vigne გუნდი',
      welcomeBot: 'გამარჯობა! კეთილი იყოს თქვენი მობრძანება Maison de Vigne-ში. აირჩიეთ თემა ან დაწერეთ შეკითხვა ნომრების, ფასების, ღვინის ტურებისა და სტუმრობის შესახებ.',
      offlineMsg: 'ოფლაინ რეჟიმი — აპლიკაცია და კონსიერჟი მუშაობს ინტერნეტის გარეშეც.',
      estimatePrefix: (n, r) => `${n} ღამე · ${r} ოთახი (სავარაუდო)`
    },
    en: {
      heroEyebrow: 'Heritage · Wine · Stillness',
      bookStay: 'Book stay',
      exploreRooms: 'View rooms',
      stripLocationLabel: 'Location',
      stripLocationVal: 'Tsinandali',
      stripCheckinLabel: 'Check-in / out',
      stripHeritageLabel: 'Wine heritage',
      stripHeritageVal: '8,000 yrs',
      stayKicker: 'Stay at our château',
      roomsTitle: 'Rooms & suites',
      roomsSub: 'Each room has its own character, with natural materials, gentle colours and views across the vines.',
      seeAll: 'All →',
      storyBadge: 'A slower pace in wine country',
      storyKicker: 'A place with a story',
      storyTitle: 'European charm. Kakhetian soul.',
      storyCopy: 'Maison de Vigne is a boutique retreat in Georgia’s wine country, where château-inspired architecture meets local tradition. Slow mornings, thoughtful tables and vineyard views make room to find your own pace again.',
      storyAction: 'Explore wine experiences ↗',
      wineKicker: 'From vine to glass',
      wineTeaserTitle: 'Cellar tastings & harvest',
      wineTeaserCopy: 'Qvevri cellars, vineyard walks and seasonal grape pressing in Kakheti.',
      wineTitle: 'Meet Kakhetian wine where it begins',
      wineSub: 'With a local host, discover the region’s vine-growing traditions and the journey of wine, from vineyard rows to cellar ageing.',
      arrangeWine: 'Arrange your wine experience ↗',
      filmTitle: 'Georgian wine heritage',
      filmSub: 'The culture of Georgian vines and wine carries an 8,000-year history.',
      amenitiesKicker: 'Château spaces',
      amenitiesTitle: 'Amenities & grounds',
      galleryKicker: 'Visual atmosphere',
      galleryTitle: 'Gallery',
      photoDisclaimer: 'Photos are concept visual references and do not depict the finished property.',
      quoteKicker: 'Our way of welcoming',
      quoteText: '“Maison de Vigne brings together château elegance and Kakheti’s wine heritage.”',
      ratesNote: '*Sample rates — final price and availability require confirmation.',
      chatTitle: 'Guest Concierge',
      newChat: 'New',
      guestDetailsOptional: 'Name & email (to reach our team)',
      saveGuest: 'Save',
      aboutKicker: 'About & contact',
      moreTitle: 'Info & contact',
      callUs: 'Call',
      emailUs: 'Email',
      installApp: 'Install',
      aboutHeading: 'Hospitality with a sense of history',
      aboutCopy: 'We create a boutique hotel experience that brings château refinement together with Kakheti’s wine culture and Georgian hospitality.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hoursLabel: 'Hours',
      hoursValue: 'Daily · 9 am–9 pm',
      faqKicker: 'Good to know',
      faqTitle: 'Frequently asked questions',
      newsletterTitle: 'News & harvest season',
      newsletterCopy: 'Receive updates on seasonal vineyard tours and boutique stays.',
      subscribe: 'Subscribe',
      serverSettingsTitle: 'Server connection (optional)',
      serverSettingsDesc: 'When hosted statically (e.g. GitHub Pages), the app runs fully standalone. If you run the Maison de Vigne server (server.js), enter its URL to sync live content and admin chat.',
      saveServer: 'Connect',
      useStandalone: 'Standalone mode',
      conceptNotice: 'Concept preview · sample rates and contact details.',
      navHome: 'Home',
      navRooms: 'Rooms',
      navMenu: 'Menu',
      navWine: 'Wine',
      navChat: 'Chat',
      navMore: 'More',
      shortcutMenuTitle: 'Château Menu',
      shortcutMenuSub: 'Dishes, prices & calories',
      shortcutCalTitle: 'Calorie Scanner',
      shortcutCalSub: 'Photo · AI + calculator',
      subDishes: 'Menu',
      subCalories: 'Calories',
      subWine: 'Wine Tour',
      menuKicker: 'Kakhetian-French cuisine',
      menuTitle: 'Château Restaurant Menu',
      menuSub: 'Each dish shows sample pricing and estimated calories — log any item to your daily tracker in one tap.',
      menuDisclaimer: '*Sample menu and prices · calorie counts are estimates.',
      calKicker: 'Photo · AI + built-in',
      calTitle: 'Food Calorie Estimator',
      calSub: 'Snap a photo of your meal for an AI estimate via Gemini, or pick a dish from the built-in calculator.',
      takePhoto: 'Take photo',
      pickGallery: 'From gallery',
      analyzeAI: '✨ Analyze Photo (Gemini AI)',
      aiKeyTitle: 'Gemini API key (for AI photo analysis)',
      aiKeyDesc: 'Stored only in your browser (localStorage) and sent solely to the Google Gemini API.',
      aiKeyLink: 'Get a free API key (Google AI Studio) ↗',
      saveKey: 'Save',
      clearKey: 'Clear',
      manualKicker: 'No key required',
      manualTitle: 'Built-in Calorie Calculator',
      chooseDish: 'Choose a dish',
      portionLabel: 'Portion',
      addToLog: '+ Add to today’s calories',
      logKicker: 'Today’s total',
      clearLog: 'Clear',
      kcalUnit: 'kcal',
      proteinLabel: 'Protein',
      carbsLabel: 'Carbs',
      fatLabel: 'Fat',
      gramsUnit: 'g',
      menuAddBtn: '+ Log',
      groupMenu: 'Maison de Vigne Menu',
      groupExtra: 'Georgian & Everyday Dishes',
      logEmpty: 'No meals logged yet today.',
      analyzingText: 'Analyzing meal photo with Gemini AI…',
      needPhotoMsg: 'Take or select a meal photo first.',
      needKeyMsg: 'Enter a free Gemini API key below for AI photo recognition — or use the built-in calculator.',
      notFoodMsg: 'No food detected in this photo. Please try a clearer shot.',
      aiSavedKeyLabel: 'Gemini API key saved ✓',
      bookThisRoom: 'Book this room',
      bookingKicker: 'Booking inquiry',
      bookingTitle: 'Plan your stay',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      selectRoom: 'Room type',
      guestsLabel: 'Guests',
      roomsCountLabel: 'Rooms',
      checkAvailability: 'Check availability',
      askInChat: 'Send to concierge chat',
      installGuideTitle: 'Install on your phone',
      installGuideIntro: 'Install Maison de Vigne directly from your browser — no App Store or Google Play required.',
      installIOS: 'Tap the Share button at the bottom of Safari → select “Add to Home Screen”.',
      installAndroid: 'Tap the menu (⋮) in Chrome → “Install app” or “Add to Home screen”.',
      installNow: 'Install now',
      perNight: ' / night',
      detailsBtn: 'Details',
      bookBtn: 'Book',
      chatPlaceholder: 'Ask a question…',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Email for our reply',
      modeLocal: 'Built-in concierge (KA / EN)',
      modeLive: 'Synced with hotel server',
      autoTag: 'Automatic reply',
      adminTag: 'Maison de Vigne Team',
      welcomeBot: 'Welcome to Maison de Vigne! Tap a topic above or ask us about rooms, rates, wine experiences, transfers, or your stay.',
      offlineMsg: 'Offline mode — the app and built-in concierge continue working without internet.',
      estimatePrefix: (n, r) => `${n} night${n > 1 ? 's' : ''} · ${r} room${r > 1 ? 's' : ''} (est.)`
    }
  };

  // Same rule-based engine as website/server.js so standalone GitHub Pages mode matches the backend
  function autoAnswer(message, preferredLang = 'ka') {
    const text = String(message || '').toLowerCase();
    const lang = /[\u10A0-\u10FF]/.test(text) ? 'ka' : (preferredLang === 'en' ? 'en' : 'ka');
    const rules = [
      [/სპეციალურ საჭირო|ადაპტ|ინვალიდ|wheelchair|accessible|accessibility|mobility|disabil/, ['მოგვწერეთ, რა პირობებია თქვენთვის საჭირო. გუნდი შესაბამის ნომერსა და მის ხელმისაწვდომობას გადაამოწმებს.', 'Please tell us what accommodations you need. Our team will check suitable room options and availability.']],
      [/შინაურ ცხოვ|ცხოველ|ძაღლ|კატა|pet|dog|cat|animal/, ['მოგვწერეთ ცხოველის სახეობა და ზომა. გუნდი მიღების პირობებსა და შესაძლო დამატებით გადასახადს დაგიდასტურებთ.', 'Please tell us your pet’s type and size. Our team will confirm the pet policy and any additional fee.']],
      [/ბავშ|საბავშვ|საწოლ|crib|child|children|kid|extra bed|cot/, ['მოგვწერეთ ბავშვების ასაკი და გჭირდებათ თუ არა დამატებითი საწოლი. გუნდი ნომრის შესაძლებლობასა და პირობებს დაგიდასტურებთ.', 'Please tell us the children’s ages and whether you need an extra bed. Our team will confirm the room options and conditions.']],
      [/დაწურვ|ყურძენ|რთველ|press|grape|harvest|crush/, ['ყურძნის დაწურვაში მონაწილეობა რთველის სეზონზეა შესაძლებელი. სხვა დროს მასპინძელი ღვინის დაყენების ეტაპებს აგიხსნით.', 'Grape pressing can be seen or joined during harvest season. At other times, your host can explain the winemaking process.']],
      [/დეგუსტ|ვენახ|მარან|ღვინ|tast|vineyard|cellar|wine|winery|tour/, ['შესაძლებელია ღვინის დეგუსტაციისა და ვენახისა და მარნის ტურის წინასწარ შეთანხმება. სტუმრები გაეცნობიან ადგილობრივ ღვინოსა და მისი დაყენების ტრადიციას.', 'Wine tastings and vineyard and cellar tours can be arranged in advance. Guests can learn about local wine and winemaking traditions.']],
      [/გაუქმ|cancel|refund/, ['გაუქმების პირობები არჩეულ ტარიფზეა დამოკიდებული და დაჯავშნამდე გამოჩნდება. კონკრეტული ჯავშნის შესახებ კითხვით მოგვწერეთ.', 'Cancellation terms depend on the selected rate and are shown before booking. Message us if you have a question about a specific reservation.']],
      [/საუზმე|breakfast/, ['საუზმის ჩართვა არჩეულ ტარიფზეა დამოკიდებული. გთხოვთ, გადაამოწმოთ კონკრეტული შეთავაზების პირობები დაჯავშნამდე.', 'Breakfast depends on the selected rate. Please check the offer details before booking.']],
      [/შესვლა|გასვლა|ჩექ.?ინ|ჩექ.?აუთ|check.?in|check.?out|arrival|departure/, ['შესვლა შესაძლებელია 15:00 საათიდან, გასვლა კი — 12:00 საათამდე. ადრეული შესვლა წინასწარ უნდა შეთანხმდეს და ხელმისაწვდომობაზეა დამოკიდებული.', 'Check-in starts at 3:00 PM and check-out is by 12:00 PM. Early check-in can be requested in advance and depends on availability.']],
      [/ტრანსფერ|აეროპორტ|წამოყვან|transfer|airport|pickup|transport/, ['ტრანსფერის ორგანიზება შესაძლებელია წინასწარი შეთანხმებით. მოგვწერეთ, საიდან და როდის გსურთ წამოსვლა.', 'Transfers can be arranged in advance. Tell us your pickup location and travel time.']],
      [/ფას|ღირს|ხელმისაწვდომ|თავისუფ|ოთახ|ნომერ|დაჯავშ|price|cost|rate|available|availability|room|booking|reserve/, ['საიტზე მოცემულია საჩვენებელი ფასები. საბოლოო ფასი და ნომრის ხელმისაწვდომობა თარიღებსა და არჩეულ ნომერზეა დამოკიდებული. მოგვწერეთ სასურველი თარიღები და სტუმრების რაოდენობა, რომ გუნდმა გადაამოწმოს.', 'Prices shown on the website are sample rates. The final price and availability depend on your dates and room choice. Send us your dates and guest count so our team can confirm.']],
      [/გამარჯ|სალამ|hello|hi\b|hey\b|good morning|good evening/, ['გამარჯობა! მადლობა, რომ Maison de Vigne-ით დაინტერესდით. რით დაგეხმაროთ? შეგიძლიათ გვკითხოთ ნომრების, ფასების, ღვინის გამოცდილებებისა და სტუმრობის პირობების შესახებ.', 'Welcome to Maison de Vigne! How can we help? Ask us about rooms, rates, wine experiences or your stay.']]
    ];
    const match = rules.find(([pattern]) => pattern.test(text));
    if (match) return match[1][lang === 'en' ? 1 : 0];
    return lang === 'en'
      ? 'A team member will help with this question. Add your name and email above, or call +995 322 00 12 34.'
      : 'ამ კითხვაზე ზუსტი პასუხის გასაცემად ჩვენი გუნდის წევრი დაგეხმარებათ. მიუთითეთ სახელი და ელფოსტა ზემოთ ან დაგვირეკეთ: +995 322 00 12 34.';
  }

  // App State
  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) === 'en' ? 'en' : 'ka',
    currency: ['GEL', 'USD', 'EUR'].includes(localStorage.getItem(STORAGE_KEYS.currency))
      ? localStorage.getItem(STORAGE_KEYS.currency)
      : 'GEL',
    tab: 'home',
    menuSub: 'dishes',
    menuCat: 'all',
    photoDataUrl: '',
    photoBase64: '',
    photoThumb: '',
    lastAIResult: null,
    geminiModel: '',
    config: structuredClone(DEFAULT_CONFIG),
    apiBase: '',
    serverOnline: false,
    guest: { name: '', email: '' },
    localMessages: [],
    remoteThread: null,
    pollTimer: null,
    selectedRoomIndex: 0,
    lightboxIndex: 0,
    deferredInstallPrompt: null
  };

  // Safe localStorage helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  // Init API base from query string (?api=...) or localStorage
  const urlParams = new URLSearchParams(location.search);
  const queryApi = urlParams.get('api');
  if (queryApi) {
    state.apiBase = queryApi.replace(/\/+$/, '');
    try { localStorage.setItem(STORAGE_KEYS.apiBase, state.apiBase); } catch {}
  } else {
    state.apiBase = (localStorage.getItem(STORAGE_KEYS.apiBase) || '').replace(/\/+$/, '');
  }

  state.guest = loadJSON(STORAGE_KEYS.guest, { name: '', email: '' });
  state.localMessages = loadJSON(STORAGE_KEYS.localMessages, []);
  state.remoteThread = loadJSON(STORAGE_KEYS.remoteThread, null);

  // Formatting helpers
  const t = (key) => I18N[state.lang][key] ?? key;
  const pick = (ka, en) => (state.lang === 'en' ? en : ka);
  function formatPrice(gelAmount) {
    const val = Number(gelAmount || 0) * RATES[state.currency];
    return SYMBOLS[state.currency] + new Intl.NumberFormat(state.lang === 'en' ? 'en-US' : 'ka-GE', { maximumFractionDigits: 0 }).format(val);
  }
  function isoDate(d) {
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  // Toast
  let toastTimer = null;
  function showToast(ka, en) {
    const el = document.getElementById('toast');
    el.textContent = en ? pick(ka, en) : ka;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  // Apply theme & config-driven content
  function applyThemeAndHero() {
    const cfg = state.config;
    document.documentElement.style.setProperty('--green', cfg.theme?.primary || '#43584a');
    document.documentElement.style.setProperty('--cream', cfg.theme?.background || '#f7f3ec');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', cfg.theme?.primary || '#43584a');

    const heroCard = document.getElementById('heroCard');
    if (heroCard && cfg.hero?.image) {
      heroCard.style.backgroundImage = `url("${cfg.hero.image.replaceAll('"', '%22')}")`;
    }
    document.getElementById('heroTitle').textContent = pick(cfg.hero.titleKa, cfg.hero.titleEn);
    document.getElementById('heroSubtitle').textContent = pick(cfg.hero.subtitleKa, cfg.hero.subtitleEn);

    const address = pick(cfg.contact.addressKa, cfg.contact.addressEn);
    const phoneHref = 'tel:' + cfg.contact.phone.replace(/[^+\d]/g, '');
    const mailHref = 'mailto:' + cfg.contact.email;

    document.getElementById('contactAddress').textContent = address;
    const phoneLink = document.getElementById('contactPhoneLink');
    phoneLink.textContent = cfg.contact.phone;
    phoneLink.href = phoneHref;
    const emailLink = document.getElementById('contactEmailLink');
    emailLink.textContent = cfg.contact.email;
    emailLink.href = mailHref;

    document.getElementById('callTile').href = phoneHref;
    document.getElementById('emailTile').href = mailHref;
  }

  function renderRooms() {
    const carousel = document.getElementById('homeRoomsCarousel');
    const list = document.getElementById('roomsList');
    const roomSelect = document.getElementById('bookRoomSelect');
    const prevSelected = roomSelect.value;

    carousel.replaceChildren();
    list.replaceChildren();
    roomSelect.replaceChildren();

    state.config.rooms.forEach((room, i) => {
      const extra = ROOM_EXTRAS[i] || ROOM_EXTRAS[0];
      const title = pick(room.titleKa, room.titleEn);
      const meta = pick(extra.metaKa, extra.metaEn);
      const desc = pick(extra.descKa, extra.descEn);
      const features = state.lang === 'en' ? extra.featuresEn : extra.featuresKa;
      const priceText = formatPrice(room.price);

      // Carousel card on Home
      const cCard = document.createElement('article');
      cCard.className = 'carousel-room';
      cCard.innerHTML = `
        <img src="${room.image}" alt="${title}" loading="lazy">
        <div class="carousel-room-body">
          <div class="room-meta-line">${meta}</div>
          <h3>${title}</h3>
          <div class="room-price-line">
            <span class="price-val">${priceText}<small>${t('perNight')}</small></span>
            <button type="button" class="text-link">${t('detailsBtn')} →</button>
          </div>
        </div>
      `;
      cCard.addEventListener('click', () => openRoomSheet(i));
      carousel.append(cCard);

      // Full card on Rooms tab
      const fCard = document.createElement('article');
      fCard.className = 'room-full-card';
      fCard.innerHTML = `
        <img src="${room.image}" alt="${title}" loading="lazy">
        <div class="room-full-body">
          <div class="room-meta-line">${meta}</div>
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="feature-pills">${features.map((f) => `<span class="feature-pill">${f}</span>`).join('')}</div>
          <div class="room-card-footer">
            <span class="price-val">${priceText}<small>${t('perNight')}</small></span>
            <div class="room-card-btns">
              <button type="button" class="btn-secondary" data-room-detail="${i}">${t('detailsBtn')}</button>
              <button type="button" class="btn-primary" data-room-book="${i}">${t('bookBtn')}</button>
            </div>
          </div>
        </div>
      `;
      fCard.querySelector('[data-room-detail]').addEventListener('click', () => openRoomSheet(i));
      fCard.querySelector('[data-room-book]').addEventListener('click', () => openBookingSheet(i));
      list.append(fCard);

      // Booking select option
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = `${title} · ${priceText}`;
      roomSelect.append(opt);
    });

    if (prevSelected !== '' && Number(prevSelected) < state.config.rooms.length) {
      roomSelect.value = prevSelected;
    }
    updateBookingEstimate();
  }

  function renderWineAndAmenities() {
    const stepsEl = document.getElementById('wineStepsList');
    stepsEl.replaceChildren();
    WINE_STEPS.forEach((step) => {
      const card = document.createElement('article');
      card.className = 'wine-step-card';
      card.innerHTML = `
        <span class="step-num">${step.num}</span>
        <div>
          <strong>${pick(step.titleKa, step.titleEn)}</strong>
          <p>${pick(step.descKa, step.descEn)}</p>
        </div>
      `;
      stepsEl.append(card);
    });

    const amenEl = document.getElementById('amenitiesList');
    amenEl.replaceChildren();
    AMENITY_COPY.forEach((item, i) => {
      const img = state.config.amenities[i]?.image || DEFAULT_CONFIG.amenities[i].image;
      const card = document.createElement('article');
      card.className = 'amenity-card';
      card.innerHTML = `
        <img src="${img}" alt="${pick(item.titleKa, item.titleEn)}" loading="lazy">
        <div class="amenity-card-body">
          <h3>${pick(item.titleKa, item.titleEn)}</h3>
          <p>${pick(item.descKa, item.descEn)}</p>
        </div>
      `;
      amenEl.append(card);
    });
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    grid.replaceChildren();
    GALLERY.forEach((item, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-tile';
      btn.setAttribute('aria-label', pick(item.ka, item.en));
      btn.innerHTML = `<img src="${item.src}" alt="${pick(item.ka, item.en)}" loading="lazy">`;
      btn.addEventListener('click', () => openLightbox(i));
      grid.append(btn);
    });
  }

  function renderFAQ() {
    const container = document.getElementById('faqList');
    container.replaceChildren();
    FAQS.forEach((f) => {
      const det = document.createElement('details');
      det.className = 'faq-item';
      det.innerHTML = `<summary>${pick(f.qKa, f.qEn)}</summary><p>${pick(f.aKa, f.aEn)}</p>`;
      container.append(det);
    });
  }

  function renderQuickChips() {
    const wrap = document.getElementById('chatQuickChips');
    wrap.replaceChildren();
    QUICK_TOPICS.forEach((topic) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.textContent = pick(topic.ka, topic.en);
      btn.addEventListener('click', () => sendChatMessage(pick(topic.qKa, topic.qEn)));
      wrap.append(btn);
    });
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.getElementById('langToggle').textContent = state.lang === 'ka' ? 'EN' : 'ქარ';
    document.getElementById('currencySelect').value = state.currency;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = I18N[state.lang][key];
      if (typeof val === 'string') el.textContent = val;
    });

    document.getElementById('chatInput').placeholder = t('chatPlaceholder');
    document.getElementById('guestNameInput').placeholder = t('namePlaceholder');
    document.getElementById('guestEmailInput').placeholder = t('emailPlaceholder');
    document.getElementById('newsletterEmail').placeholder = state.lang === 'ka' ? 'ელფოსტა / Email' : 'Email address';
    document.getElementById('offlineBanner').textContent = t('offlineMsg');

    updateGuestSummary();
    applyThemeAndHero();
    renderRooms();
    renderMenu();
    populateDishSelect();
    updateManualEstimate();
    updateGeminiKeyUI();
    renderCalorieLog();
    if (state.lastAIResult) renderAIResult(state.lastAIResult);
    renderWineAndAmenities();
    renderGallery();
    renderFAQ();
    renderQuickChips();
    updateChatStatusUI();
    renderChatMessages();
  }

  // --- Restaurant Menu & Hybrid Photo Calorie Counter ---
  function todayKey() {
    return isoDate(new Date());
  }

  function loadCalorieLog() {
    const all = loadJSON(STORAGE_KEYS.calorieLog, {});
    return Array.isArray(all[todayKey()]) ? all[todayKey()] : [];
  }

  function saveCalorieLog(items) {
    const all = loadJSON(STORAGE_KEYS.calorieLog, {});
    all[todayKey()] = items;
    saveJSON(STORAGE_KEYS.calorieLog, all);
  }

  function addCalorieEntry(entry) {
    const list = loadCalorieLog();
    list.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: entry.name,
      grams: Math.round(Number(entry.grams) || 0),
      kcal: Math.round(Number(entry.kcal) || 0),
      protein: Math.round(Number(entry.protein) || 0),
      carbs: Math.round(Number(entry.carbs) || 0),
      fat: Math.round(Number(entry.fat) || 0),
      thumb: entry.thumb || '',
      at: new Date().toISOString()
    });
    saveCalorieLog(list);
    renderCalorieLog();
    showToast(`დაემატა: ${entry.name} (${Math.round(entry.kcal)} კკალ)`, `Added: ${entry.name} (${Math.round(entry.kcal)} kcal)`);
  }

  function setMenuSub(subName) {
    const valid = ['dishes', 'calories', 'wine'];
    const target = valid.includes(subName) ? subName : 'dishes';
    state.menuSub = target;

    document.querySelectorAll('[data-menu-sub]').forEach((btn) => {
      const active = btn.dataset.menuSub === target;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-subpanel]').forEach((panel) => {
      panel.classList.toggle('active', panel.dataset.subpanel === target);
    });

    const video = document.getElementById('heritageVideo');
    if (video && (state.tab !== 'menu' || target !== 'wine')) video.pause();
  }

  function renderMenu() {
    const chips = document.getElementById('menuCategoryChips');
    const list = document.getElementById('menuItemsList');
    if (!chips || !list) return;

    chips.replaceChildren();
    MENU_CATS.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-chip' + (state.menuCat === cat.id ? ' active' : '');
      btn.textContent = pick(cat.ka, cat.en);
      btn.addEventListener('click', () => {
        state.menuCat = cat.id;
        renderMenu();
      });
      chips.append(btn);
    });

    const filtered = state.menuCat === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((x) => x.cat === state.menuCat);
    list.replaceChildren();
    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'menu-item-card';
      const name = pick(item.nameKa, item.nameEn);
      const desc = pick(item.descKa, item.descEn);
      card.innerHTML = `
        <div class="menu-item-top">
          <div>
            <h3>${name}</h3>
            <p>${desc}</p>
          </div>
          <span class="menu-price-badge">${formatPrice(item.priceGel)}</span>
        </div>
        <div class="menu-item-bottom">
          <div class="menu-macro-line">
            <span class="kcal-tag">${item.kcal} ${t('kcalUnit')}</span>
            <span>${item.grams} ${t('gramsUnit')}</span>
            <span>${t('proteinLabel')} ${item.protein}${t('gramsUnit')}</span>
            <span>${t('carbsLabel')} ${item.carbs}${t('gramsUnit')}</span>
            <span>${t('fatLabel')} ${item.fat}${t('gramsUnit')}</span>
          </div>
          <button type="button" class="mini-add-btn">${t('menuAddBtn')}</button>
        </div>
      `;
      card.querySelector('.mini-add-btn').addEventListener('click', () => {
        addCalorieEntry({
          name,
          grams: item.grams,
          kcal: item.kcal,
          protein: item.protein,
          carbs: item.carbs,
          fat: item.fat
        });
      });
      list.append(card);
    });
  }

  function allFoods() {
    return [...MENU_ITEMS, ...EXTRA_FOODS];
  }

  function populateDishSelect() {
    const sel = document.getElementById('calDishSelect');
    if (!sel) return;
    const prev = sel.value;
    sel.replaceChildren();

    const g1 = document.createElement('optgroup');
    g1.label = t('groupMenu');
    MENU_ITEMS.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = `${pick(item.nameKa, item.nameEn)} (${item.kcal} ${t('kcalUnit')})`;
      g1.append(opt);
    });

    const g2 = document.createElement('optgroup');
    g2.label = t('groupExtra');
    EXTRA_FOODS.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = `${pick(item.nameKa, item.nameEn)} (${item.kcal} ${t('kcalUnit')})`;
      g2.append(opt);
    });

    sel.append(g1, g2);
    if (prev && sel.querySelector(`option[value="${prev}"]`)) sel.value = prev;
  }

  function updateManualEstimate() {
    const sel = document.getElementById('calDishSelect');
    const slider = document.getElementById('calPortionSlider');
    const valEl = document.getElementById('calPortionVal');
    const macrosEl = document.getElementById('calManualMacros');
    if (!sel || !slider || !valEl || !macrosEl) return;

    const dish = allFoods().find((x) => x.id === sel.value) || MENU_ITEMS[0];
    const mult = Number(slider.value) || 1;
    valEl.textContent = `${mult.toFixed(1)}× (${Math.round(dish.grams * mult)} ${t('gramsUnit')})`;

    const kcal = Math.round(dish.kcal * mult);
    const p = Math.round(dish.protein * mult);
    const c = Math.round(dish.carbs * mult);
    const f = Math.round(dish.fat * mult);

    macrosEl.innerHTML = `
      <div class="macro-cell"><strong>${kcal}</strong><span>${t('kcalUnit')}</span></div>
      <div class="macro-cell"><strong>${p}${t('gramsUnit')}</strong><span>${t('proteinLabel')}</span></div>
      <div class="macro-cell"><strong>${c}${t('gramsUnit')}</strong><span>${t('carbsLabel')}</span></div>
      <div class="macro-cell"><strong>${f}${t('gramsUnit')}</strong><span>${t('fatLabel')}</span></div>
    `;
  }

  function renderCalorieLog() {
    const listEl = document.getElementById('calLogList');
    const headingEl = document.getElementById('calLogTotalHeading');
    const summaryEl = document.getElementById('calLogMacros');
    if (!listEl || !headingEl || !summaryEl) return;

    const items = loadCalorieLog();
    const totals = items.reduce((acc, x) => ({
      kcal: acc.kcal + (x.kcal || 0),
      protein: acc.protein + (x.protein || 0),
      carbs: acc.carbs + (x.carbs || 0),
      fat: acc.fat + (x.fat || 0)
    }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });

    headingEl.textContent = `${totals.kcal} ${t('kcalUnit')}`;
    summaryEl.innerHTML = `
      <span><strong>${totals.protein}${t('gramsUnit')}</strong> ${t('proteinLabel')}</span>
      <span><strong>${totals.carbs}${t('gramsUnit')}</strong> ${t('carbsLabel')}</span>
      <span><strong>${totals.fat}${t('gramsUnit')}</strong> ${t('fatLabel')}</span>
    `;

    listEl.replaceChildren();
    if (!items.length) {
      const p = document.createElement('p');
      p.className = 'cal-log-empty';
      p.textContent = t('logEmpty');
      listEl.append(p);
      return;
    }

    items.forEach((entry) => {
      const row = document.createElement('div');
      row.className = 'cal-log-item';
      const thumb = entry.thumb ? `<img class="cal-log-thumb" src="${entry.thumb}" alt="">` : '';
      row.innerHTML = `
        ${thumb}
        <div class="cal-log-meta">
          <strong>${entry.name}</strong>
          <small>${entry.kcal} ${t('kcalUnit')} · ${entry.grams} ${t('gramsUnit')} · ${t('proteinLabel')} ${entry.protein} / ${t('carbsLabel')} ${entry.carbs} / ${t('fatLabel')} ${entry.fat}</small>
        </div>
        <button type="button" class="cal-log-del" aria-label="Remove">×</button>
      `;
      row.querySelector('.cal-log-del').addEventListener('click', () => {
        saveCalorieLog(loadCalorieLog().filter((x) => x.id !== entry.id));
        renderCalorieLog();
      });
      listEl.append(row);
    });
  }

  function updateGeminiKeyUI() {
    const sum = document.getElementById('aiKeySummary');
    const inp = document.getElementById('geminiKeyInput');
    if (!sum || !inp) return;
    const saved = localStorage.getItem(STORAGE_KEYS.geminiKey) || '';
    inp.value = saved;
    sum.textContent = saved ? t('aiSavedKeyLabel') : t('aiKeyTitle');
  }

  function setCalStatus(text, kind = '') {
    const el = document.getElementById('calAIStatus');
    if (!el) return;
    el.textContent = text;
    el.className = 'cal-status' + (kind ? ' ' + kind : '');
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Read failed'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Image decode failed'));
        img.onload = () => {
          const makeResized = (maxEdge, q) => {
            const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL('image/jpeg', q);
          };
          const full = makeResized(1024, 0.82);
          const thumb = makeResized(128, 0.65);
          resolve({ dataUrl: full, base64: full.split(',')[1], thumb });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleFoodFile(file) {
    if (!file) return;
    try {
      const res = await compressImageFile(file);
      state.photoDataUrl = res.dataUrl;
      state.photoBase64 = res.base64;
      state.photoThumb = res.thumb;
      state.lastAIResult = null;
      document.getElementById('calPreviewImg').src = res.dataUrl;
      document.getElementById('calPreviewBox').hidden = false;
      document.getElementById('calResultCard').hidden = true;
      setCalStatus('');
    } catch {
      setCalStatus(pick('ფოტოს წაკითხვა ვერ მოხერხდა.', 'Could not read this photo.'), 'error');
    }
  }

  function renderAIResult(data) {
    const card = document.getElementById('calResultCard');
    if (!card || !data) return;
    const ingredients = Array.isArray(data.ingredients) ? data.ingredients : [];
    card.hidden = false;
    card.innerHTML = `
      <div class="cal-result-head">
        <h3>${data.dishName || pick('ამოცნობილი კერძი', 'Detected meal')}</h3>
        <span class="cal-result-kcal">${Math.round(Number(data.calories) || 0)} ${t('kcalUnit')}</span>
      </div>
      <div class="macro-grid">
        <div class="macro-cell"><strong>${Math.round(Number(data.portionGrams) || 0)}${t('gramsUnit')}</strong><span>${t('portionLabel')}</span></div>
        <div class="macro-cell"><strong>${Math.round(Number(data.proteinG) || 0)}${t('gramsUnit')}</strong><span>${t('proteinLabel')}</span></div>
        <div class="macro-cell"><strong>${Math.round(Number(data.carbsG) || 0)}${t('gramsUnit')}</strong><span>${t('carbsLabel')}</span></div>
        <div class="macro-cell"><strong>${Math.round(Number(data.fatG) || 0)}${t('gramsUnit')}</strong><span>${t('fatLabel')}</span></div>
      </div>
      ${ingredients.length ? `<div class="ing-chips">${ingredients.map((ing) => `<span class="ing-chip">${String(ing)}</span>`).join('')}</div>` : ''}
      ${data.note ? `<p class="cal-result-note">${String(data.note)}</p>` : ''}
      <button type="button" class="btn-primary full-btn" id="calAddAIBtn">${t('addToLog')}</button>
    `;
    card.querySelector('#calAddAIBtn').addEventListener('click', () => {
      addCalorieEntry({
        name: data.dishName || pick('ამოცნობილი კერძი', 'Detected meal'),
        grams: data.portionGrams,
        kcal: data.calories,
        protein: data.proteinG,
        carbs: data.carbsG,
        fat: data.fatG,
        thumb: state.photoThumb
      });
    });
  }

  async function discoverGeminiModels(apiKey) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}&pageSize=100`);
      if (!res.ok) return [];
      const data = await res.json();
      const skip = /embedding|aqa|imagen|veo|tts|audio|live|robotics|computer-use|image-generation|bisheng|gemma/i;
      const names = (data.models || [])
        .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map((m) => String(m.name || '').replace(/^models\//, ''))
        .filter((n) => n.startsWith('gemini-') && !skip.test(n));

      const score = (n) => {
        const verMatch = n.match(/gemini-(\d+(?:\.\d+)?)/);
        const ver = verMatch ? parseFloat(verMatch[1]) : 0;
        const isFlash = /flash/i.test(n) ? 10 : 0;
        const isLite = /lite/i.test(n) ? -1 : 0;
        const isLatest = /latest/i.test(n) ? 2 : 0;
        const isPreview = /preview|exp/i.test(n) ? -2 : 0;
        return isFlash * 100 + ver * 10 + isLatest + isLite + isPreview;
      };
      return [...new Set(names)].sort((a, b) => score(b) - score(a));
    } catch {
      return [];
    }
  }

  function extractJsonObject(rawText) {
    const cleaned = String(rawText || '')
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/, '')
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const m = cleaned.match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
      throw new Error(pick('პასუხის დამუშავება ვერ მოხერხდა.', 'Could not parse AI response.'));
    }
  }

  async function analyzeFoodWithGemini() {
    if (!state.photoBase64) {
      setCalStatus(t('needPhotoMsg'), 'error');
      return;
    }
    const apiKey = (localStorage.getItem(STORAGE_KEYS.geminiKey) || '').trim();
    if (!apiKey) {
      document.getElementById('aiKeyDetails').open = true;
      setCalStatus(t('needKeyMsg'), 'error');
      return;
    }

    const btn = document.getElementById('calAnalyzeBtn');
    btn.disabled = true;
    setCalStatus(t('analyzingText'));

    const langName = state.lang === 'en' ? 'English' : 'Georgian';
    const prompt = `Analyze this food photo and estimate its nutritional values for the visible portion. Return ONLY valid JSON with keys: isFood (boolean), dishName (string in ${langName}), portionGrams (number), calories (number), proteinG (number), carbsG (number), fatG (number), ingredients (array of short strings in ${langName}), note (short disclaimer/tip string in ${langName}). If there is no food, set isFood to false.`;
    const payload = {
      contents: [{
        parts: [
          { text: prompt },
          { inline_data: { mime_type: 'image/jpeg', data: state.photoBase64 } }
        ]
      }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
    };

    try {
      const discovered = await discoverGeminiModels(apiKey);
      const candidates = [...new Set([
        state.geminiModel,
        ...discovered,
        'gemini-flash-latest',
        'gemini-2.5-flash',
        'gemini-2.0-flash'
      ].filter(Boolean))].slice(0, 6);

      let lastErr = '';
      let sawBusy = false;
      let data = null;
      let usedModel = '';

      for (const model of candidates) {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }
        );
        if (res.ok) {
          data = await res.json();
          usedModel = model;
          break;
        }
        let errDetail = '';
        try {
          const errBody = await res.json();
          errDetail = errBody?.error?.message || '';
        } catch {}
        if (res.status === 401 || res.status === 403 || (res.status === 400 && /api[_ ]?key/i.test(errDetail))) {
          throw new Error(pick('API გასაღები არასწორია ან შეზღუდულია.', 'Invalid or restricted Gemini API key.'));
        }
        if (model === state.geminiModel) state.geminiModel = '';
        lastErr = errDetail || `HTTP ${res.status} (${model})`;
        if ([429, 500, 502, 503, 504].includes(res.status)) {
          if (res.status === 429 || res.status === 503) sawBusy = true;
          setCalStatus(pick('სხვა Gemini მოდელზე გადართვა…', 'Trying another Gemini model…'));
          continue;
        }
        if (res.status === 404 || res.status === 400) {
          continue;
        }
        throw new Error(lastErr);
      }

      if (!data) {
        if (sawBusy) {
          throw new Error(pick('Google-ის AI სერვერი წამიერად გადატვირთულია — სცადეთ კიდევ ერთხელ რამდენიმე წამში.', 'Gemini servers are briefly busy — please tap analyze again in a moment.'));
        }
        throw new Error(lastErr || pick('ხელმისაწვდომი Gemini მოდელი ვერ მოიძებნა.', 'No compatible Gemini model found.'));
      }

      state.geminiModel = usedModel;
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = extractJsonObject(rawText);
      if (!parsed || parsed.isFood === false) {
        document.getElementById('calResultCard').hidden = true;
        setCalStatus(t('notFoodMsg'), 'error');
        return;
      }
      state.lastAIResult = parsed;
      renderAIResult(parsed);
      setCalStatus(pick('ანალიზი დასრულდა ✓', 'Analysis complete ✓'), 'ok');
    } catch (err) {
      setCalStatus(err.message || pick('ანალიზი ვერ მოხერხდა — გამოიყენეთ ჩაშენებული კალკულატორი.', 'Analysis failed — please use the built-in calculator.'), 'error');
    } finally {
      btn.disabled = false;
    }
  }

  // Tabs & hash navigation
  function setTab(tabName, pushHash = true) {
    let target = tabName;
    let subTarget = null;
    if (tabName === 'wine') {
      target = 'menu';
      subTarget = 'wine';
    } else if (tabName === 'calories') {
      target = 'menu';
      subTarget = 'calories';
    }

    const valid = ['home', 'rooms', 'menu', 'chat', 'more'];
    target = valid.includes(target) ? target : 'home';
    state.tab = target;

    document.querySelectorAll('.tab-view').forEach((v) => {
      v.classList.toggle('active', v.dataset.tab === target);
    });
    document.querySelectorAll('[data-tab-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tabBtn === target);
    });

    if (target === 'menu') {
      setMenuSub(subTarget || state.menuSub || 'dishes');
    }

    document.getElementById('appMain').scrollTop = 0;

    const hashVal = subTarget && subTarget !== 'dishes' ? subTarget : target;
    if (pushHash && location.hash !== '#' + hashVal) {
      history.replaceState(null, '', '#' + hashVal);
    }

    // Video handling on Wine sub-panel
    const video = document.getElementById('heritageVideo');
    if (video && (target !== 'menu' || state.menuSub !== 'wine')) video.pause();

    // Start polling remote chat only while Chat tab is open
    if (target === 'chat') {
      scrollChatBottom();
      if (state.serverOnline && state.remoteThread) {
        refreshRemoteChat();
        clearInterval(state.pollTimer);
        state.pollTimer = setInterval(refreshRemoteChat, 4500);
      }
    } else {
      clearInterval(state.pollTimer);
    }
  }

  // Sheets
  function openSheet(id) {
    document.getElementById(id).hidden = false;
  }
  function closeSheet(id) {
    document.getElementById(id).hidden = true;
  }

  function openRoomSheet(index) {
    state.selectedRoomIndex = index;
    const room = state.config.rooms[index];
    const extra = ROOM_EXTRAS[index] || ROOM_EXTRAS[0];
    document.getElementById('roomSheetImg').src = room.image;
    document.getElementById('roomSheetImg').alt = pick(room.titleKa, room.titleEn);
    document.getElementById('roomSheetMeta').textContent = pick(extra.metaKa, extra.metaEn);
    document.getElementById('roomSheetTitle').textContent = pick(room.titleKa, room.titleEn);
    document.getElementById('roomSheetDesc').textContent = pick(extra.descKa, extra.descEn);
    const feats = state.lang === 'en' ? extra.featuresEn : extra.featuresKa;
    document.getElementById('roomSheetFeatures').innerHTML = feats.map((f) => `<span class="feature-pill">${f}</span>`).join('');
    document.getElementById('roomSheetPrice').textContent = formatPrice(room.price);
    document.getElementById('roomSheetUnit').textContent = t('perNight');
    openSheet('roomSheet');
  }

  function openBookingSheet(roomIndex = 0) {
    const sel = document.getElementById('bookRoomSelect');
    if (sel.options.length > roomIndex) sel.value = String(roomIndex);
    updateBookingEstimate();
    openSheet('bookingSheet');
  }

  function initBookingDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const ci = document.getElementById('bookCheckin');
    const co = document.getElementById('bookCheckout');
    ci.min = isoDate(today);
    ci.value = isoDate(today);
    co.min = isoDate(tomorrow);
    co.value = isoDate(tomorrow);

    ci.addEventListener('change', () => {
      const next = new Date(ci.value + 'T12:00:00');
      next.setDate(next.getDate() + 1);
      co.min = isoDate(next);
      if (co.value <= ci.value) co.value = isoDate(next);
      updateBookingEstimate();
    });
    co.addEventListener('change', updateBookingEstimate);
    document.getElementById('bookRoomSelect').addEventListener('change', updateBookingEstimate);
    document.getElementById('bookRoomsCount').addEventListener('change', updateBookingEstimate);
  }

  function getBookingSummary() {
    const ci = document.getElementById('bookCheckin').value;
    const co = document.getElementById('bookCheckout').value;
    const roomIdx = Number(document.getElementById('bookRoomSelect').value || 0);
    const roomsCount = Number(document.getElementById('bookRoomsCount').value || 1);
    const guests = Number(document.getElementById('bookGuests').value || 2);
    const room = state.config.rooms[roomIdx] || state.config.rooms[0];
    const diffMs = new Date(co + 'T12:00:00') - new Date(ci + 'T12:00:00');
    const nights = Math.max(1, Math.round(diffMs / 86400000));
    const totalGel = room.price * nights * roomsCount;
    return { ci, co, room, roomsCount, guests, nights, totalGel };
  }

  function updateBookingEstimate() {
    const box = document.getElementById('bookingEstimate');
    if (!box || !state.config.rooms.length) return;
    const { nights, roomsCount, totalGel } = getBookingSummary();
    box.innerHTML = `<span>${I18N[state.lang].estimatePrefix(nights, roomsCount)}</span><strong>${formatPrice(totalGel)}</strong>`;
  }

  // Lightbox
  function openLightbox(index) {
    state.lightboxIndex = (index + GALLERY.length) % GALLERY.length;
    const item = GALLERY[state.lightboxIndex];
    document.getElementById('lightboxImg').src = item.src;
    document.getElementById('lightboxImg').alt = pick(item.ka, item.en);
    document.getElementById('lightboxCaption').textContent = `${state.lightboxIndex + 1} / ${GALLERY.length} · ${pick(item.ka, item.en)}`;
    document.getElementById('lightbox').hidden = false;
  }
  function closeLightbox() {
    document.getElementById('lightbox').hidden = true;
  }

  // Hybrid Chat (Live server.js when connected, otherwise built-in persistent concierge)
  function apiUrl(pathname) {
    return (state.apiBase || '') + pathname;
  }

  function updateGuestSummary() {
    const sum = document.getElementById('guestProfileSummary');
    if (state.guest.name && state.guest.email) {
      sum.textContent = `${state.guest.name} · ${state.guest.email}`;
    } else {
      sum.textContent = t('guestDetailsOptional');
    }
    document.getElementById('guestNameInput').value = state.guest.name || '';
    document.getElementById('guestEmailInput').value = state.guest.email || '';
  }

  function updateChatStatusUI() {
    const dot = document.getElementById('chatStatusDot');
    const label = document.getElementById('chatModeLabel');
    if (state.serverOnline) {
      dot.classList.remove('local');
      label.textContent = t('modeLive');
    } else {
      dot.classList.add('local');
      label.textContent = t('modeLocal');
    }
  }

  function getActiveMessages() {
    if (state.serverOnline && state.remoteThread && Array.isArray(state.remoteThread.messages)) {
      return state.remoteThread.messages;
    }
    if (!state.localMessages.length) {
      return [{ from: 'bot', text: t('welcomeBot'), at: new Date().toISOString(), isWelcome: true }];
    }
    return state.localMessages;
  }

  function renderChatMessages() {
    const wrap = document.getElementById('chatMessages');
    wrap.replaceChildren();
    const list = getActiveMessages();
    list.forEach((m) => {
      const bubble = document.createElement('div');
      bubble.className = 'bubble ' + (m.from === 'guest' ? 'guest' : m.from === 'admin' ? 'admin' : 'bot');

      if (m.from === 'bot' && !m.isWelcome) {
        const tag = document.createElement('span');
        tag.className = 'bubble-tag';
        tag.textContent = t('autoTag');
        bubble.append(tag);
      } else if (m.from === 'admin') {
        const tag = document.createElement('span');
        tag.className = 'bubble-tag';
        tag.textContent = t('adminTag');
        bubble.append(tag);
      }

      const body = document.createElement('span');
      body.textContent = m.text;
      bubble.append(body);

      const time = document.createElement('time');
      time.textContent = new Date(m.at).toLocaleTimeString(state.lang === 'en' ? 'en-US' : 'ka-GE', { hour: '2-digit', minute: '2-digit' });
      bubble.append(time);
      wrap.append(bubble);
    });
    scrollChatBottom();
  }

  function scrollChatBottom() {
    const wrap = document.getElementById('chatMessages');
    requestAnimationFrame(() => { wrap.scrollTop = wrap.scrollHeight; });
  }

  async function refreshRemoteChat() {
    if (!state.serverOnline || !state.remoteThread) return;
    try {
      const res = await fetch(
        apiUrl(`/api/chat/${encodeURIComponent(state.remoteThread.id)}?token=${encodeURIComponent(state.remoteThread.token)}`),
        { cache: 'no-store' }
      );
      if (!res.ok) return;
      const data = await res.json();
      state.remoteThread.messages = data.messages || [];
      saveJSON(STORAGE_KEYS.remoteThread, state.remoteThread);
      renderChatMessages();
    } catch {
      // Keep existing messages silently if network momentarily drops
    }
  }

  async function sendChatMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    // Try live server if connected and guest identity is available
    if (state.serverOnline) {
      if (!state.remoteThread && (!state.guest.name || !state.guest.email)) {
        document.getElementById('guestProfileDetails').open = true;
        showToast('სერვერთან გასაგზავნად მიუთითეთ სახელი და ელფოსტა.', 'Enter your name and email above to message our team.');
      } else {
        try {
          if (!state.remoteThread) {
            const res = await fetch(apiUrl('/api/chat/start'), {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: state.guest.name, email: state.guest.email, message: text, lang: state.lang })
            });
            if (res.ok) {
              const d = await res.json();
              state.remoteThread = { id: d.id, token: d.token, messages: d.messages };
              saveJSON(STORAGE_KEYS.remoteThread, state.remoteThread);
              renderChatMessages();
              return;
            }
          } else {
            const res = await fetch(apiUrl(`/api/chat/${encodeURIComponent(state.remoteThread.id)}`), {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: state.remoteThread.token, message: text, lang: state.lang })
            });
            if (res.ok) {
              await refreshRemoteChat();
              return;
            }
          }
        } catch {
          // Gracefully fall back to built-in concierge below
        }
      }
    }

    // Built-in standalone concierge mode (works offline and on GitHub Pages)
    if (!state.localMessages.length) {
      state.localMessages.push({ from: 'bot', text: t('welcomeBot'), at: new Date().toISOString(), isWelcome: true });
    }
    const now = new Date().toISOString();
    state.localMessages.push({ from: 'guest', text, at: now });
    const reply = autoAnswer(text, state.lang);
    state.localMessages.push({ from: 'bot', text: reply, at: new Date(Date.now() + 150).toISOString() });
    saveJSON(STORAGE_KEYS.localMessages, state.localMessages);
    renderChatMessages();
  }

  // Optional live server config sync
  async function syncServerConfig(explicit = false) {
    // Only probe same-origin /api/public/config if user configured apiBase OR we are on localhost
    const shouldProbe = Boolean(state.apiBase) || ['localhost', '127.0.0.1'].includes(location.hostname);
    if (!shouldProbe) {
      state.serverOnline = false;
      updateChatStatusUI();
      return;
    }
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(apiUrl('/api/public/config'), { cache: 'no-store', signal: controller.signal });
      clearTimeout(timeout);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const remoteCfg = await res.json();
      if (remoteCfg && remoteCfg.hero && Array.isArray(remoteCfg.rooms)) {
        // Resolve relative /media/ paths against apiBase when remote
        if (state.apiBase) {
          const fixImg = (u) => (typeof u === 'string' && u.startsWith('/media/') ? state.apiBase + u : u);
          remoteCfg.hero.image = fixImg(remoteCfg.hero.image);
          remoteCfg.rooms = remoteCfg.rooms.map((r) => ({ ...r, image: fixImg(r.image) }));
          if (Array.isArray(remoteCfg.amenities)) {
            remoteCfg.amenities = remoteCfg.amenities.map((a) => ({ ...a, image: fixImg(a.image) }));
          }
        }
        state.config = remoteCfg;
        state.serverOnline = true;
        applyTranslations();
        if (explicit) showToast('სერვერთან კავშირი დამყარდა!', 'Connected to live hotel server!');
      }
    } catch {
      state.serverOnline = false;
      updateChatStatusUI();
      if (explicit) showToast('სერვერთან დაკავშირება ვერ მოხერხდა — ჩართულია ავტონომიური რეჟიმი.', 'Could not reach server — using standalone mode.');
    }
  }

  // Video Observer (matches website behavior: muted loop while visible)
  function initVideoObserver() {
    const video = document.getElementById('heritageVideo');
    const toggle = document.getElementById('videoToggle');
    if (!video || !toggle) return;

    const updateIcon = () => { toggle.textContent = video.paused ? '▶' : '❚❚'; };
    video.addEventListener('play', updateIcon);
    video.addEventListener('pause', updateIcon);

    toggle.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (state.tab === 'menu' && state.menuSub === 'wine' && entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      }, { threshold: [0, 0.35, 0.7] });
      obs.observe(video);
    }
  }

  // PWA Service Worker & Install Prompt
  function initPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !sessionStorage.getItem('mv_sw_reloaded')) {
          try { sessionStorage.setItem('mv_sw_reloaded', '1'); } catch {}
          location.reload();
        }
      });
      navigator.serviceWorker.register('./sw.js?v=5', { updateViaCache: 'none' })
        .then((reg) => { reg.update().catch(() => {}); })
        .catch(() => {});
    }

    const installBtn = document.getElementById('installBtn');
    const promptBtn = document.getElementById('promptNativeInstallBtn');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      installBtn.hidden = false;
      promptBtn.hidden = false;
    });

    const triggerInstall = async () => {
      if (!state.deferredInstallPrompt) {
        openSheet('installSheet');
        return;
      }
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      installBtn.hidden = true;
      promptBtn.hidden = true;
      closeSheet('installSheet');
    };

    installBtn.addEventListener('click', triggerInstall);
    promptBtn.addEventListener('click', triggerInstall);

    const updateOnline = () => {
      document.getElementById('offlineBanner').hidden = navigator.onLine;
    };
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    updateOnline();
  }

  // Wire up all interactions
  function bindEvents() {
    document.getElementById('langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'ka' ? 'en' : 'ka';
      try { localStorage.setItem(STORAGE_KEYS.lang, state.lang); } catch {}
      applyTranslations();
    });

    document.getElementById('currencySelect').addEventListener('change', (e) => {
      state.currency = e.target.value;
      try { localStorage.setItem(STORAGE_KEYS.currency, state.currency); } catch {}
      renderRooms();
      renderMenu();
      if (!document.getElementById('roomSheet').hidden) {
        openRoomSheet(state.selectedRoomIndex);
      }
    });

    // Menu sub-tabs & Home shortcuts
    document.querySelectorAll('[data-menu-sub]').forEach((btn) => {
      btn.addEventListener('click', () => setMenuSub(btn.dataset.menuSub));
    });
    document.querySelectorAll('[data-go-menu-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.menuSub = btn.dataset.goMenuSub;
        setTab('menu');
        setMenuSub(btn.dataset.goMenuSub);
      });
    });

    // Calorie Counter events
    document.getElementById('calCameraBtn').addEventListener('click', () => document.getElementById('calCameraInput').click());
    document.getElementById('calGalleryBtn').addEventListener('click', () => document.getElementById('calGalleryInput').click());
    document.getElementById('calCameraInput').addEventListener('change', (e) => handleFoodFile(e.target.files?.[0]));
    document.getElementById('calGalleryInput').addEventListener('change', (e) => handleFoodFile(e.target.files?.[0]));
    document.getElementById('calClearPhotoBtn').addEventListener('click', () => {
      state.photoDataUrl = '';
      state.photoBase64 = '';
      state.photoThumb = '';
      state.lastAIResult = null;
      document.getElementById('calPreviewBox').hidden = true;
      document.getElementById('calResultCard').hidden = true;
      document.getElementById('calCameraInput').value = '';
      document.getElementById('calGalleryInput').value = '';
      setCalStatus('');
    });
    document.getElementById('calAnalyzeBtn').addEventListener('click', analyzeFoodWithGemini);

    document.getElementById('geminiKeyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('geminiKeyInput').value.trim();
      if (!val) return;
      try { localStorage.setItem(STORAGE_KEYS.geminiKey, val); } catch {}
      updateGeminiKeyUI();
      document.getElementById('aiKeyDetails').open = false;
      setCalStatus(t('aiSavedKeyLabel'), 'ok');
    });
    document.getElementById('clearGeminiKeyBtn').addEventListener('click', () => {
      try { localStorage.removeItem(STORAGE_KEYS.geminiKey); } catch {}
      updateGeminiKeyUI();
      setCalStatus('');
    });

    document.getElementById('calDishSelect').addEventListener('change', updateManualEstimate);
    document.getElementById('calPortionSlider').addEventListener('input', updateManualEstimate);
    document.getElementById('calAddManualBtn').addEventListener('click', () => {
      const sel = document.getElementById('calDishSelect');
      const mult = Number(document.getElementById('calPortionSlider').value) || 1;
      const dish = allFoods().find((x) => x.id === sel.value) || MENU_ITEMS[0];
      addCalorieEntry({
        name: `${pick(dish.nameKa, dish.nameEn)} (${mult.toFixed(1)}×)`,
        grams: dish.grams * mult,
        kcal: dish.kcal * mult,
        protein: dish.protein * mult,
        carbs: dish.carbs * mult,
        fat: dish.fat * mult,
        thumb: state.photoThumb
      });
    });
    document.getElementById('calClearLogBtn').addEventListener('click', () => {
      saveCalorieLog([]);
      renderCalorieLog();
    });

    // Tab switches
    document.querySelectorAll('[data-tab-btn]').forEach((btn) => {
      btn.addEventListener('click', () => setTab(btn.dataset.tabBtn));
    });
    document.querySelectorAll('[data-go-tab]').forEach((el) => {
      el.addEventListener('click', () => setTab(el.dataset.goTab));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setTab(el.dataset.goTab);
        }
      });
    });

    // Booking sheet triggers
    document.querySelectorAll('[data-open-booking]').forEach((btn) => {
      btn.addEventListener('click', () => openBookingSheet(0));
    });

    document.getElementById('roomSheetBookBtn').addEventListener('click', () => {
      closeSheet('roomSheet');
      openBookingSheet(state.selectedRoomIndex);
    });

    document.getElementById('openInstallGuideBtn').addEventListener('click', () => openSheet('installSheet'));

    // Close sheets via button or backdrop tap
    document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
      btn.addEventListener('click', () => closeSheet(btn.dataset.closeSheet));
    });
    document.querySelectorAll('.sheet-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.hidden = true;
      });
    });

    // Booking submit
    document.getElementById('bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = state.config.contact.phone;
      closeSheet('bookingSheet');
      showToast(
        `მადლობა! ეს დემო ფორმაა — ჯავშნის გასაფორმებლად დაგვიკავშირდით ${phone}.`,
        `Thank you! This is a demo form. To complete a booking, call ${phone}.`
      );
    });

    document.getElementById('sendBookingToChatBtn').addEventListener('click', () => {
      const s = getBookingSummary();
      const roomName = pick(s.room.titleKa, s.room.titleEn);
      const msg = state.lang === 'en'
        ? `Booking inquiry: ${roomName}, ${s.ci} to ${s.co} (${s.nights} nights), ${s.guests} guests, ${s.roomsCount} room(s). Estimated ${formatPrice(s.totalGel)}.`
        : `ჯავშნის მოთხოვნა: ${roomName}, ${s.ci} — ${s.co} (${s.nights} ღამე), ${s.guests} სტუმარი, ${s.roomsCount} ოთახი. სავარაუდო ფასი: ${formatPrice(s.totalGel)}.`;
      closeSheet('bookingSheet');
      setTab('chat');
      sendChatMessage(msg);
    });

    // Wine CTA -> jump to chat with inquiry
    document.getElementById('arrangeWineBtn').addEventListener('click', () => {
      setTab('chat');
      sendChatMessage(
        state.lang === 'en'
          ? 'I would like to arrange a wine tasting and vineyard tour.'
          : 'მსურს ღვინის დეგუსტაციისა და ვენახის ტურის შეთანხმება.'
      );
    });

    // Chat form & guest details
    document.getElementById('chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chatInput');
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      sendChatMessage(val);
    });

    document.getElementById('guestProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.guest = {
        name: document.getElementById('guestNameInput').value.trim(),
        email: document.getElementById('guestEmailInput').value.trim()
      };
      saveJSON(STORAGE_KEYS.guest, state.guest);
      updateGuestSummary();
      document.getElementById('guestProfileDetails').open = false;
      showToast('საკონტაქტო მონაცემები შენახულია.', 'Contact details saved.');
    });

    document.getElementById('resetChatBtn').addEventListener('click', () => {
      state.localMessages = [];
      state.remoteThread = null;
      try {
        localStorage.removeItem(STORAGE_KEYS.localMessages);
        localStorage.removeItem(STORAGE_KEYS.remoteThread);
      } catch {}
      renderChatMessages();
      showToast('დაიწყო ახალი საუბარი.', 'Started a new conversation.');
    });

    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('გმადლობთ გამოწერისთვის!', 'Thank you for subscribing!');
    });

    // Optional Server API settings
    const apiInput = document.getElementById('apiBaseInput');
    apiInput.value = state.apiBase;
    document.getElementById('apiSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.apiBase = apiInput.value.trim().replace(/\/+$/, '');
      try { localStorage.setItem(STORAGE_KEYS.apiBase, state.apiBase); } catch {}
      syncServerConfig(true);
    });
    document.getElementById('clearServerBtn').addEventListener('click', () => {
      state.apiBase = '';
      state.serverOnline = false;
      apiInput.value = '';
      try { localStorage.removeItem(STORAGE_KEYS.apiBase); } catch {}
      state.config = structuredClone(DEFAULT_CONFIG);
      applyTranslations();
      showToast('ჩართულია ავტონომიური რეჟიმი.', 'Switched to standalone mode.');
    });

    // Lightbox controls
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', () => openLightbox(state.lightboxIndex - 1));
    document.getElementById('lightboxNext').addEventListener('click', () => openLightbox(state.lightboxIndex + 1));
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (!document.getElementById('lightbox').hidden) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
      } else if (e.key === 'Escape') {
        document.querySelectorAll('.sheet-backdrop').forEach((s) => { s.hidden = true; });
      }
    });

    window.addEventListener('hashchange', () => {
      const h = location.hash.replace('#', '');
      if (h && h !== state.tab) setTab(h, false);
    });
  }

  // Boot
  initBookingDates();
  bindEvents();
  applyTranslations();
  initVideoObserver();
  initPWA();

  const initialTab = location.hash.replace('#', '');
  setTab(initialTab || 'home', false);
  syncServerConfig(false);
})();
