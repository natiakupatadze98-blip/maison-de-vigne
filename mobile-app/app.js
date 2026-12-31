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
    remoteThread: 'mv_mobile_remote_thread'
  };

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
      navWine: 'ღვინო',
      navChat: 'ჩატი',
      navMore: 'მეტი',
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
      navWine: 'Wine',
      navChat: 'Chat',
      navMore: 'More',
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
    renderWineAndAmenities();
    renderGallery();
    renderFAQ();
    renderQuickChips();
    updateChatStatusUI();
    renderChatMessages();
  }

  // Tabs & hash navigation
  function setTab(tabName, pushHash = true) {
    const valid = ['home', 'rooms', 'wine', 'chat', 'more'];
    const target = valid.includes(tabName) ? tabName : 'home';
    state.tab = target;

    document.querySelectorAll('.tab-view').forEach((v) => {
      v.classList.toggle('active', v.dataset.tab === target);
    });
    document.querySelectorAll('[data-tab-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tabBtn === target);
    });

    document.getElementById('appMain').scrollTop = 0;

    if (pushHash && location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }

    // Video handling on Wine tab
    const video = document.getElementById('heritageVideo');
    if (video && target !== 'wine') video.pause();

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
          if (state.tab === 'wine' && entry.isIntersecting && entry.intersectionRatio >= 0.35) {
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
      navigator.serviceWorker.register('./sw.js').catch(() => {});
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
      if (!document.getElementById('roomSheet').hidden) {
        openRoomSheet(state.selectedRoomIndex);
      }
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
