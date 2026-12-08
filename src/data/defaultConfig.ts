import { BirthdayConfig, QuestProgress } from '../types/birthday';

// Manar's board drawings used as subtle backgrounds
export const MANAR_DRAWING_TREEHOUSE =
  '/assets/aistudio/Screenshot_2026-12-07-23-21-43-81_6012fa4d4ddec268fc5c7112cbb265e7_260229c1.jpg';
export const MANAR_DRAWING_COTTAGE =
  '/assets/aistudio/Screenshot_2026-12-07-23-21-51-36_6012fa4d4ddec268fc5c7112cbb265e7_422879d1.jpg';

// First song (YouTube) played at the start of the celebration, followed by Omar's uploaded MP3
export const FIRST_YOUTUBE_SONG_ID = 'a_vfYHbLr7Y';
export const DEFAULT_ROMANTIC_SONG_URL =
  '/assets/aistudio/mohamed_a7meed1_1796681466662_8efd2efd.mp3';

export const DEFAULT_BIRTHDAY_CONFIG: BirthdayConfig = {
  recipientName: 'منورتي',
  petName: 'ست الناس',
  dateLabel: '١٢ ديسمبر',
  metDateLabel: '01 / 07 / 2025',
  metStoryText:
    'يوم ١/٧/٢٠٢٥.. مكنتش أعرف وقتها إن اليوم ده هيبقى بداية أحلى حاجة حصلتلي، وإن وجودك هيفرق معايا بالشكل ده.',
  heroTitle: 'كل سنة وإنتي طيبة يا منورتي',
  heroSubtitle:
    'عيد ميلاد سعيد يا أجمل وأرق وأحلى وأعظم بنوتة في الدنيا.. النهاردة عيد ميلاد أحسن وأجمل وألطف وأفضل بنوتة، الفاتنة، المتألقة، الأنيقة، البهية، الرقيقة، الراقية، المشرقة، اللامعة، الساحرة، النقية، العذبة، الحنونة، الوفيّة، اللطيفة، المتفردة، المبدعة، الذكية، الصافية، الدافئة، المنيرة، العطوفة، السامية، الجذابة، الفريدة، والأميرة اللي منوّرة أيامي. كل سنة وإنتي طيبة يا منورتي ويا رب سنتك الجديدة كلها فرح وضحك وراحة بال، وتفضلي دايماً قريبة من قلبي ومالية حياتي نور وسعادة، وعقبال مليون سنة وإحنا سوا يا ست الناس!',
  heroImage: MANAR_DRAWING_TREEHOUSE,
  drawingBgPrimary: MANAR_DRAWING_TREEHOUSE,
  drawingBgSecondary: MANAR_DRAWING_COTTAGE,
  wordGameMemoryPhoto:
    '/assets/aistudio/Screenshot_2026-12-07-23-24-22-86_6012fa4d4ddec268fc5c7112cbb265e7_e6ed4ca2.jpg',
  ticketSubtitle: 'جمّعتلك هنا شوية ذكريات وألعاب لينا سوا',
  senderSignature: 'عمر',
  letterTitle: 'كلام من قلبي ليكي',
  letterSalutation: 'حبيبتي منورتي،',
  letterParagraphs: [
    'كل سنة وإنتي طيبة يا أغلى حاجة عندي. من يوم ١/٧/٢٠٢٥ وأنا حاسس إن ربنا عوضني بيكي عن حاجات كتير أوي، ومن أول يوم عرفتك فيه وأنا شايف قد إيه قلبك أبيض ونقي.',
    'بحب كل تفصيلة صغيرة بيننا.. ضحكتك اللي بتخطف قلبي، وصوتك اللي بيريّحني ويهوّن عليا أي تعب، ونظرتك اللي بتخلّيني أنسى الدنيا كلها. إنتي بجد أحلى وأرق حاجة دخلت حياتي، ووجودك فيها مخلي كل أيامي ليها طعم تاني.',
    'أتمنالك سنة جديدة كلها فرح وراحة بال وتحقيقي فيها كل اللي نفسك فيه، ويا رب نفضل دايماً سوا.'
  ],
  poemTitle: 'أبيات شعر مخصوصة ليكي',
  poemVerses: [
    {
      firstHemistich: 'يا مَن أَضاءَ الكَونُ يَومَ مَجِيئِها',
      secondHemistich: 'وَتَبَسَّمَت دُنيايَ حِينَ رَأَيتُها'
    },
    {
      firstHemistich: 'سَمَّوكِ «مَناراً» وَالحَقيقَةُ أَنَّكِ',
      secondHemistich: 'نُورُ العُيُونِ وَبَهجَتي وَسَماؤُها'
    },
    {
      firstHemistich: 'في عَينِكِ الأَحلامُ تَغفُو آمِنَة',
      secondHemistich: 'وَبِصَوتِكِ الأَيَّامُ يَصفُو ماؤُها'
    },
    {
      firstHemistich: 'يا طِفلَةَ القَلبِ النَّقِيِّ وَزَهرَةً',
      secondHemistich: 'يَزهو الفُؤادُ إِذا دَنا إِشراقُها'
    },
    {
      firstHemistich: 'ما زِلتُ أَحمَدُ مَن هَداكِ لِدَربِنا',
      secondHemistich: 'فَالأَرضُ أَنتِ رَبِيعُها وَبَهاؤُها'
    },
    {
      firstHemistich: 'كُلُّ السِّنينَ إِذا مَضَت بِجِوارِكِ',
      secondHemistich: 'عِيدٌ يُرَدِّدُ لَحنَهُ وَغِناؤُها'
    }
  ],
  letterClosing: 'دايماً جنبك،',
  cakeWishPrompt: 'اتمني أمنية حلوة لسنتك الجديدة، واطفي الشمع.',
  cakeRevealedMessage: 'يا رب كل اللي اتمنيتيه يتحقق.. انزلي شوفي الظرف اللي تحت.',
  directorPin: '1212',
  defaultAudioUrl: DEFAULT_ROMANTIC_SONG_URL,
  customAudioDataUrl: null,
  customAudioName: null,
  // 9x9 Challenging Multi-Directional Interlocking RTL Word Search (Horizontal RTL, Reversed LTR, Vertical Down, Vertical Up, Diagonal!)
  wordSearchGrid: [
    ['ع', 'ز', 'ح', 'ل', 'ه', 'ب', 'ن', 'ط', 'ك'],
    ['ج', 'ي', 'ي', 'ف', 'و', 'ك', 'ي', 'ز', 'ت'],
    ['ل', 'ن', 'د', 'ز', 'ة', 'ف', 'د', 'ص', 'ا'],
    ['ا', 'ي', 'س', 'م', 'ي', 'ر', 'م', 'ق', 'ك'],
    ['ش', 'ت', 'ر', 'ن', 'ي', 'ر', 'م', 'ع', 'ي'],
    ['ف', 'ا', 'ن', 'و', 'س', 'ل', 'ح', 'ب', 'ت'],
    ['ع', 'م', 'ش', 'ر', 'م', 'ض', 'ا', 'ن', 'و'],
    ['ت', 'و', 'ر', 'ت', 'ة', 'ن', 'ق', 'د', 'م'],
    ['ح', 'م', 'د', 'ي', 'ع', 'س', 'ر', 'و', 'ب']
  ],
  wordSearchWords: [
    {
      id: 'w-eidmilad',
      word: 'عيدميلاد',
      celebrationNote: 'كل سنة وإنتي طيبة!',
      cells: [
        [0, 0],
        [1, 1],
        [2, 2],
        [3, 3],
        [4, 4],
        [5, 5],
        [6, 6],
        [7, 7]
      ]
    },
    {
      id: 'w-manorty',
      word: 'منورتي',
      celebrationNote: 'أحلى اسم في الدنيا',
      cells: [
        [3, 3],
        [4, 3],
        [5, 3],
        [6, 3],
        [7, 3],
        [8, 3]
      ]
    },
    {
      id: 'w-omar',
      word: 'عمر',
      celebrationNote: 'اسمي طبعاً!',
      cells: [
        [4, 7],
        [4, 6],
        [4, 5]
      ]
    },
    {
      id: 'w-torta',
      word: 'تورتة',
      celebrationNote: 'التورتة مستنياكي تحت!',
      cells: [
        [7, 0],
        [7, 1],
        [7, 2],
        [7, 3],
        [7, 4]
      ]
    },
    {
      id: 'w-shama',
      word: 'شمع',
      celebrationNote: 'شمع عيد ميلادك',
      cells: [
        [6, 2],
        [6, 1],
        [6, 0]
      ]
    },
    {
      id: 'w-portsaid',
      word: 'بورسعيد',
      celebrationNote: 'الصدفة اللي جبتيهالي من هناك لسه عندي',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-17-16-63_6012fa4d4ddec268fc5c7112cbb265e7_a1d14dc3.jpg',
      cells: [
        [8, 8],
        [8, 7],
        [8, 6],
        [8, 5],
        [8, 4],
        [8, 3],
        [8, 2]
      ]
    },
    {
      id: 'w-katakito',
      word: 'كتاكيتو',
      celebrationNote: 'أول شوكولاتة تجيبهالي لما عرفتي إني بحب الكتاكيتو',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-19-44-99_6012fa4d4ddec268fc5c7112cbb265e7_299a57a6.jpg',
      cells: [
        [0, 8],
        [1, 8],
        [2, 8],
        [3, 8],
        [4, 8],
        [5, 8],
        [6, 8]
      ]
    },
    {
      id: 'w-fanous',
      word: 'فانوس',
      celebrationNote: 'الفانوس اللي جبتيهولي وعليه اسمي',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-17-24-52_6012fa4d4ddec268fc5c7112cbb265e7_53aca567.jpg',
      cells: [
        [5, 0],
        [5, 1],
        [5, 2],
        [5, 3],
        [5, 4]
      ]
    },
    {
      id: 'w-ramadan',
      word: 'رمضان',
      celebrationNote: 'فروع النور وأيام رمضان الحلوة',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-21-25-03_6012fa4d4ddec268fc5c7112cbb265e7_1564fbd1.jpg',
      cells: [
        [6, 3],
        [6, 4],
        [6, 5],
        [6, 6],
        [6, 7]
      ]
    },
    {
      id: 'w-gollash',
      word: 'جلاش',
      celebrationNote: 'صينية الجلاش اللي عملتيهالي مخصوص.. تسلم إيدك تعبتك معايا',
      photoUrl: '/assets/aistudio/IMG20261123191649_374e9270.jpg',
      cells: [
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0]
      ]
    },
    {
      id: 'w-sadafa',
      word: 'صدفة',
      celebrationNote: 'الصدفة اللي جبتيهالي من بورسعيد',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-17-16-63_6012fa4d4ddec268fc5c7112cbb265e7_a1d14dc3.jpg',
      cells: [
        [2, 7],
        [2, 6],
        [2, 5],
        [2, 4]
      ]
    },
    {
      id: 'w-ziko',
      word: 'زيكو',
      celebrationNote: 'زيكو',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-14-52-05_6012fa4d4ddec268fc5c7112cbb265e7_3468c448.jpg',
      cells: [
        [1, 7],
        [1, 6],
        [1, 5],
        [1, 4]
      ]
    },
    {
      id: 'w-zizi',
      word: 'زيزي',
      celebrationNote: 'زيزي اللانش بوكس اللي جبتيهولي',
      cells: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4]
      ]
    },
    {
      id: 'w-qamary',
      word: 'قمري',
      celebrationNote: 'قمري اللي منوّرة أيامي',
      cells: [
        [3, 7],
        [3, 6],
        [3, 5],
        [3, 4]
      ]
    },
    {
      id: 'w-teen',
      word: 'تين',
      celebrationNote: 'لا ده التين إنتي بتحبيه فقولت أحطه',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-15-58-28_6012fa4d4ddec268fc5c7112cbb265e7_cdfbf61d.jpg',
      cells: [
        [4, 1],
        [3, 1],
        [2, 1]
      ]
    },
    {
      id: 'w-foll',
      word: 'فل',
      celebrationNote: 'كنت بفرح أوي لما بلاقيكي حاطة الفل قدامك دايماً',
      photoUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-12-00-25_6012fa4d4ddec268fc5c7112cbb265e7_be16ff65.jpg',
      cells: [
        [1, 3],
        [0, 3]
      ]
    }
  ],
  favoriteMessages: [
    {
      id: 'msg-1',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-08-21-47-06-76_40deb401b9ffe8e1df2f1cc5ba480b12_fa13cc13.jpg',
      dateLabel: '6 / 10 / 2026'
    },
    {
      id: 'msg-2',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-08-21-44-45-48_6012fa4d4ddec268fc5c7112cbb265e7_3a3379f1.jpg',
      dateLabel: '16 / 8 / 2026'
    },
    {
      id: 'msg-3',
      imageUrl: '/assets/aistudio/IMG_20261208_214525_3abab09a.jpg'
    },
    {
      id: 'msg-4',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-08-21-46-43-35_40deb401b9ffe8e1df2f1cc5ba480b12_17fecbe4.jpg',
      dateLabel: '20 / 8 / 2026'
    },
    {
      id: 'msg-5',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-08-21-44-23-06_6012fa4d4ddec268fc5c7112cbb265e7_18dfaeb3.jpg',
      dateLabel: '15 / 5 / 2026'
    },
    {
      id: 'msg-6',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-08-21-43-45-96_6012fa4d4ddec268fc5c7112cbb265e7_b86a6f0f.jpg',
      dateLabel: '17 / 1 / 2026'
    }
  ],
  polaroids: [
    {
      id: 'pol-opinion',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-27-38-09_6012fa4d4ddec268fc5c7112cbb265e7_8ee19c52.jpg',
      title: 'لما بتاخدي رأيي في حاجة',
      dateLabel: '٠١',
      location: 'ذوقك',
      category: 'moments',
      backNote:
        'كنت بحب أوي لما بتاخدي رأيي في حاجة.. مع إن أي حاجة بتختاريها بتبقى حلوة عليكي أصلاً.'
    },
    {
      id: 'pol-game',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-24-22-86_6012fa4d4ddec268fc5c7112cbb265e7_e6ed4ca2.jpg',
      title: 'اللعبة اللي كنا بنلعبها سوا',
      dateLabel: '٠٢',
      location: 'لعبتنا',
      category: 'moments',
      backNote:
        'فاكرة لما كنا بنسرح في اللعبة دي سوا؟ كانت من أحلى الأوقات.'
    },
    {
      id: 'pol-stickers',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-23-28-25_6012fa4d4ddec268fc5c7112cbb265e7_498820e1.jpg',
      title: 'لما نزلت أنقي لزق المكاتب',
      dateLabel: '٠٣',
      location: 'المكاتب',
      category: 'moments',
      backNote:
        'لما نزلت ألف وأصوّرلك الأشكال عشان ننقي أحلى لزق للمكاتب.'
    },
    {
      id: 'pol-ramadan-lights',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-21-25-03_6012fa4d4ddec268fc5c7112cbb265e7_1564fbd1.jpg',
      title: 'قبل رمضان وفروع النور',
      dateLabel: '٠٤',
      location: 'رمضان',
      category: 'ramadan',
      backNote:
        'قبل رمضان لما نزلت أشوفلنا فروع نور.. السنة دي كانت منوّرة بيكي قبل أي نور.'
    },
    {
      id: 'pol-gollash',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-20-39-83_6012fa4d4ddec268fc5c7112cbb265e7_0f83d9a8.jpg',
      title: 'أول مرة عملتي جلاش',
      dateLabel: '٠٥',
      location: 'رمضان',
      category: 'ramadan',
      backNote: 'أول مرة عملتي جلاش.'
    },
    {
      id: 'pol-gollash-closeup',
      imageUrl: '/assets/aistudio/IMG20261123191649_374e9270.jpg',
      title: 'صينية الجلاش اللي عملتيهالي مخصوص تسلم إيدك تعبتك معايا',
      dateLabel: '٠٦',
      location: 'تسلم إيدك',
      category: 'ramadan',
      backNote: 'صينية الجلاش اللي عملتيهالي مخصوص.. تسلم إيدك، تعبتك معايا.'
    },
    {
      id: 'pol-lantern',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-17-24-52_6012fa4d4ddec268fc5c7112cbb265e7_53aca567.jpg',
      title: 'الفانوس اللي جبتيهولي',
      dateLabel: '٠٧',
      location: 'هديتك',
      category: 'gifts',
      backNote:
        'الفانوس اللي جبتيهولي وعليه اسمي.. لسه محتفظ بيه قدامي علطول.'
    },
    {
      id: 'pol-shell',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-17-16-63_6012fa4d4ddec268fc5c7112cbb265e7_a1d14dc3.jpg',
      title: 'الصدفة من بورسعيد',
      dateLabel: '٠٨',
      location: 'بورسعيد',
      category: 'gifts',
      backNote:
        'الصدفة اللي جبتيهالي من بورسعيد.. فرحت أوي إنك افتكرتيني وإنتي مسافرة.'
    },
    {
      id: 'pol-chocolate',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-19-44-99_6012fa4d4ddec268fc5c7112cbb265e7_299a57a6.jpg',
      title: 'أول شوكولاتة تجيبهالي',
      dateLabel: '٠٩',
      location: 'كتاكيتو',
      category: 'gifts',
      backNote: 'أول شوكولاتة تجيبهالي لما عرفتي إني بحب الكتاكيتو.'
    },
    {
      id: 'pol-figs',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-15-58-28_6012fa4d4ddec268fc5c7112cbb265e7_cdfbf61d.jpg',
      title: 'التين الشوكي',
      dateLabel: '١٠',
      location: 'بتحبيه',
      category: 'moments',
      backNote: 'لا ده التين إنتي بتحبيه فقولت لازم أحطه هنا.'
    },
    {
      id: 'pol-mousepads',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-15-11-68_6012fa4d4ddec268fc5c7112cbb265e7_c07e65ae.jpg',
      title: 'كنت بنقي البادات لست الناس',
      dateLabel: '١١',
      location: 'ست الناس',
      category: 'gifts',
      backNote:
        'كنت واقف بنقي البادات لست الناس وأدور على أحلى شكل يعجبك.'
    },
    {
      id: 'pol-ziko',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-14-52-05_6012fa4d4ddec268fc5c7112cbb265e7_3468c448.jpg',
      title: 'زيكو',
      dateLabel: '١٢',
      location: 'زيكو',
      category: 'gifts',
      backNote: 'زيكو'
    },
    {
      id: 'pol-twix',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-11-48-28_6012fa4d4ddec268fc5c7112cbb265e7_c5a5d4fb.jpg',
      title: 'الفل من بدايتنا',
      dateLabel: '١٣',
      location: 'البداية',
      category: 'ramadan',
      backNote:
        'من أحلى ذكريات أول الأيام بيننا.. وردة الفل اللي بتفكرني دايماً بقلبك الأبيض.'
    },
    {
      id: 'pol-jasmine-desk',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-12-00-25_6012fa4d4ddec268fc5c7112cbb265e7_be16ff65.jpg',
      title: 'كنت بفرح أوي لما بلاقيكي حاطة الفل قدامك دايماً',
      dateLabel: '١٤',
      location: 'الفل',
      category: 'ramadan',
      backNote:
        'كنت بفرح أوي لما بلاقيكي حاطة الفل قدامك دايماً.. حاجة بسيطة بس كانت بتخلّي يومي حلو.'
    },
    {
      id: 'pol-jasmine-tree',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-10-39-64_6012fa4d4ddec268fc5c7112cbb265e7_6c0d6a52.jpg',
      title: 'شجرة الفل الله يرحمها',
      dateLabel: '١٥',
      location: 'شجرة الفل',
      category: 'ramadan',
      backNote:
        'شجرة الفل الله يرحمها.. كانت شاهدة على بدايتنا وأول وردة فل قطفتها ليكي.'
    }
  ],
  foodMemories: [
    {
      id: 'food-1',
      imageUrl: '/assets/aistudio/IMG-20261108-WA0012_a1329485.jpg',
      restaurantName: 'بيتزا كومباني'
    },
    {
      id: 'food-2',
      imageUrl: '/assets/aistudio/IMG-20261108-WA0011_f3a4e8dc.jpg',
      restaurantName: 'بيتزا كومباني'
    },
    {
      id: 'food-3',
      imageUrl: '/assets/aistudio/IMG-20261108-WA0010_7c16a2f5.jpg',
      restaurantName: 'أفندينا'
    },
    {
      id: 'food-4',
      imageUrl:
        '/assets/aistudio/Screenshot_2026-12-07-23-42-45-65_99c04817c0de5652397fc8b56c3b3817_c2444afe.jpg',
      restaurantName: 'البركة'
    },
    {
      id: 'food-5',
      imageUrl: '/assets/aistudio/IMG-20261108-WA0004_cd0ccc47.jpg',
      restaurantName: 'كفتة'
    }
  ],
  reasons: [
    {
      id: 'r-01',
      number: '٠١',
      title: 'أول يوم قابلتك فيه',
      body: 'يوم ١/٧/٢٠٢٥ كان أحلى صدفة، ومن يومها بقيت بستنى اليوم اللي هشوفك فيه.'
    },
    {
      id: 'r-02',
      number: '٠٢',
      title: 'لما بتاخدي رأيي',
      body: 'بحب لما بتسأليني وبتاخدي رأيي في حاجة.. بحس إن رأيي مهم عندك.'
    },
    {
      id: 'r-03',
      number: '٠٣',
      title: 'قلبك الأبيض',
      body: 'من أول ما عرفتك وأنا متأكد إن مفيش أطيب ولا أنقى من قلبك.'
    },
    {
      id: 'r-04',
      number: '٠٤',
      title: 'رسوماتك على السبورة',
      body: 'الرسمتين اللي رسمتيهم على السبورة.. حبيت أفكرك بيهم هنا.'
    },
    {
      id: 'r-05',
      number: '٠٥',
      title: 'صينية الجلاش',
      body: 'صينية الجلاش اللي عملتيهالي مخصوص.. تسلم إيدك تعبتك معايا.'
    },
    {
      id: 'r-06',
      number: '٠٦',
      title: 'تفاصيلك وهداياك',
      body: 'الفانوس اللي عليه اسمي، والصدفة من بورسعيد، وزيزي.. بتعرفي تفرّحيني بأبسط حاجة.'
    },
    {
      id: 'r-07',
      number: '٠٧',
      title: 'ضحكتك',
      body: 'الضحكة معاكي ليها طعم تاني في كل وقت.'
    },
    {
      id: 'r-08',
      number: '٠٨',
      title: 'أكلاتنا المفضلة',
      body: 'الأكل معاكي أحلى.'
    },
    {
      id: 'r-09',
      number: '٠٩',
      title: 'كلامك اللي بيريّحني',
      body: 'كلامك وصوتك بيهونوا عليا أي تعب في اليوم.'
    },
    {
      id: 'r-10',
      number: '١٠',
      title: 'تفاصيلك الصغيرة',
      body: 'حبك للتفاصيل، وإنك بتفتكري كويس اللي بحبه وبتبعدي عن أي حاجة مبحبهاش.'
    },
    {
      id: 'r-11',
      number: '١١',
      title: 'إني على طبيعتي معاكي',
      body: 'معاكي بحس بالأمان وبكون على طبيعتي من غير أي تكلّف.'
    },
    {
      id: 'r-12',
      number: '١٢',
      title: 'إنك منورتي',
      body: 'ببساطة لأنك إنتي.. ونور حياتي كلها.'
    }
  ]
};

export const INITIAL_QUEST_PROGRESS: QuestProgress = {
  ticketTorn: false,
  unlockedAct: 2,
  foundWordIds: [],
  memoryMatchCompleted: false,
  balloonsCompleted: false,
  flippedPolaroidIds: [],
  revealedReasonIds: [],
  extinguishedCandles: [],
  cakeCompleted: false,
  envelopeOpened: false
};
