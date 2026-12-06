// Basics Grammar - 13 Foundation Topics Data
const GRAMMAR_TOPICS = [
  {
    id: 1,
    titleEn: "The English Alphabet",
    titleBn: "ইংরেজি বর্ণমালা",
    sections: [
      {
        heading: "Letter (বর্ণ) ও Alphabet (বর্ণমালা) কী?",
        content: "আমরা মনের ভাব প্রকাশ করার জন্য মুখে যেসব ধ্বনি বা আওয়াজ উচ্চারণ করি, সেগুলো লিখে প্রকাশ করার জন্য এক-একটি চিহ্ন ব্যবহার করা হয়। এই লিখিত চিহ্নকেই বর্ণ বা অক্ষর (Letter) বলে।\n\nইংরেজি ভাষায় A থেকে Z পর্যন্ত মোট ২৬টি Letter বা বর্ণ আছে। এই ২৬টি বর্ণের সমষ্টিকে একসাথে ইংরেজি বর্ণমালা বা English Alphabet বলে।\n\nজেনে রাখা ভালো: গ্রিক বর্ণমালার প্রথম দুটি বর্ণ 'Alpha' এবং 'Beta'-এর নাম অনুসারেই 'Alphabet' শব্দটি তৈরি হয়েছে।"
      },
      {
        heading: "Vowel (স্বরবর্ণ) ও Consonant (ব্যঞ্জনবর্ণ)",
        content: "বাংলা বর্ণমালায় স্বরবর্ণ ও ব্যঞ্জনবর্ণ আলাদাভাবে সাজানো থাকে, কিন্তু ইংরেজি বর্ণমালায় ২৬টি বর্ণ একই সাথে থাকে। উচ্চারণের ওপর ভিত্তি করে এই ২৬টি বর্ণকে দুই ভাগে ভাগ করা হয়:\n\n১. Vowel (স্বরবর্ণ - ৫টি): A, E, I, O, U — এই ৫টি বর্ণ অন্য কোনো বর্ণের সাহায্য ছাড়াই নিজে নিজে স্পষ্টভাবে উচ্চারিত হতে পারে। মনে রাখবে, এই ৫টি Vowel ছাড়া ইংরেজিতে প্রায় কোনো শব্দই (Word) গঠন করা যায় না।\n\n২. Consonant (ব্যঞ্জনবর্ণ - ২১টি): বাকি ২১টি বর্ণ (B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z) হলো Consonant। এগুলো Vowel-এর সাহায্য ছাড়া স্পষ্টভাবে উচ্চারিত হতে পারে না।",
        formula: "Vowel (5টি): A, E, I, O, U | Consonant (21টি): বাকি সব বর্ণ"
      },
      {
        heading: "Semi-Vowel (অর্ধ-স্বরবর্ণ) কী?",
        content: "Consonant-এর ভেতরের দুটি বর্ণ 'W' এবং 'Y'-কে Semi-Vowel (অর্ধ-স্বরবর্ণ) বলা হয়। কারণ এরা কখনো Consonant-এর মতো, আবার কখনো Vowel-এর মতো কাজ করে!\n\nসহজ নিয়ম:\n• 'W' এবং 'Y' যখন কোনো শব্দের শুরুতে বসে, তখন তারা Consonant (যেমন: Work, Year)।\n• কিন্তু এরা যখন শব্দের মাঝখানে বা শেষে বসে, তখন Vowel-এর মতো উচ্চারিত হয় (যেমন: Cow, Sky, Boy)।"
      }
    ]
  },

  {
    id: 2,
    titleEn: "Word",
    titleBn: "শব্দ বা পদ",
    sections: [
      {
        heading: "Word বা শব্দ কী?",
        content: "দুই বা তার বেশি Letter (বর্ণ) পাশাপাশি বসে যদি কোনো পরিষ্কার অর্থ প্রকাশ করে, তবে বর্ণগুলোর সেই অর্থপূর্ণ সমষ্টিকে Word বা শব্দ বলে।\n\nসহজ কথায়: বর্ণগুলো সাজানোর পর তার একটি মানে থাকতে হবে। যেমন: C + a + t = Cat (বিড়াল)।\n\nখুবই গুরুত্বপূর্ণ শর্ত:\nবর্ণগুলো যদি এলোমেলোভাবে সাজানো হয় এবং তার কোনো অর্থ না দাঁড়ায়, তবে তাকে Word বলা যাবে না। যেমন: 'Cat'-এর বর্ণগুলো উল্টে 'Tac' লিখলে বা 'Red'-কে 'Der' লিখলে কোনো অর্থ হয় না—তাই এগুলো Word নয়।\n\nমনে রাখার টিপস: সাধারণত অন্তত একটি Vowel (a, e, i, o, u) ছাড়া কোনো Word গঠন করা যায় না। তবে 'I' (আমি) এবং 'A' (একটি)—এই দুটি বর্ণ একাই একটি সম্পূর্ণ অর্থ প্রকাশ করে বলে এদেরকে এক বর্ণের Word বলা হয়।",
        formula: "একাধিক Letter + সঠিক অর্থ = Word (শব্দ)",
        examples: [
          { en: "Cat", bn: "বিড়াল (সঠিক Word — কিন্তু 'Tac' কোনো Word নয়)" },
          { en: "Go", bn: "যাওয়া (সঠিক Word — কিন্তু 'Og' কোনো Word নয়)" },
          { en: "Red", bn: "লাল (সঠিক Word — কিন্তু 'Der' কোনো Word নয়)" },
          { en: "Picture", bn: "ছবি (সঠিক Word — কিন্তু 'Rectupi' কোনো Word নয়)" },
          { en: "Book, Pen, Road", bn: "বই, কলম, রাস্তা (অর্থপূর্ণ Word)" }
        ]
      }
    ]
  },

  {
    id: 3,
    titleEn: "English Sentence",
    titleBn: "ইংরেজি বাক্য",
    sections: [
      {
        heading: "Sentence বা বাক্য কী?",
        content: "দুই বা তার বেশি Word (শব্দ) পাশাপাশি বসে যদি বক্তার মনের ভাব সম্পূর্ণরূপে এবং যুক্তিসঙ্গতভাবে প্রকাশ করে, তবে সেই শব্দসমষ্টিকে Sentence বা বাক্য বলে।\n\nদুটি জরুরি শর্ত:\n১. সম্পূর্ণ অর্থ থাকতে হবে: যেমন 'Ram is a boy' (রাম একটি বালক) একটি বাক্য। কিন্তু 'Ram is a' বললে অর্থ অসম্পূর্ণ থাকে, তাই এটি বাক্য নয়।\n২. যুক্তিসঙ্গত অর্থ থাকতে হবে: যেমন 'The cow sings' (গরুটি গান গায়)—এটি গ্রামারের নিয়মে সঠিক হলেও বাস্তবে অসম্ভব ও যুক্তিহীন, তাই এটি সার্থক বাক্য নয়।",
        examples: [
          { en: "Ram is a boy.", bn: "রাম একটি বালক। (সম্পূর্ণ ও সঠিক বাক্য)" },
          { en: "The sky is blue.", bn: "আকাশ নীল। (সম্পূর্ণ ও সঠিক বাক্য)" },
          { en: "The mango is sweet.", bn: "আমটি মিষ্টি। (সম্পূর্ণ ও সঠিক বাক্য)" }
        ]
      },
      {
        heading: "বাক্যের ৩টি প্রধান অংশ (Subject, Verb, Object)",
        content: "একটি সার্থক ইংরেজি বাক্য তৈরি করতে প্রধানত তিনটি জিনিসের ওপর নজর দিতে হয়:\n\n১. Subject (কর্তা): বাক্যে যে কাজটি করে বা যার সম্পর্কে কিছু বলা হয়, তাকে Subject বলে।\n২. Verb (ক্রিয়া): Subject বা কর্তা যা করে (খাওয়া, যাওয়া, খেলা, হওয়া), তাকে Verb বলে।\n৩. Object (কর্ম): Verb বা ক্রিয়াকে 'কী' বা 'কাকে' দিয়ে প্রশ্ন করলে যে উত্তর পাওয়া যায়, তাকে Object বলে।\n\nউদাহরণ: I play cricket. (আমি ক্রিকেট খেলি।)\n• কে খেলে? → I (আমি) = Subject\n• কী কাজ করে? → play (খেলি) = Verb\n• কী খেলে? → cricket (ক্রিকেট) = Object"
      },
      {
        heading: "বাংলা ও ইংরেজি বাক্য গঠনের পার্থক্য (খুবই গুরুত্বপূর্ণ)",
        content: "বাংলা এবং ইংরেজি বাক্য সাজানোর নিয়মে একটি বড় পার্থক্য রয়েছে:\n• বাংলা বাক্যে বসে: কর্তা (Subject) + কর্ম (Object) + ক্রিয়া (Verb)। যেমন: আমি (কর্তা) ভাত (কর্ম) খাই (ক্রিয়া)।\n• ইংরেজি বাক্যে বসে: Subject (কর্তা) + Verb (ক্রিয়া) + Object (কর্ম)। যেমন: I (Subject) eat (Verb) rice (Object)।\n\nমনে রাখবে: ইংরেজিতে শব্দের এই ক্রম উল্টে গেলে অর্থ বদলে যায়। যেমন: 'Ram killed Ravana' (রাম রাবণকে মেরেছিলেন) এর বদলে 'Ravana killed Ram' লিখলে অর্থ উল্টে যাবে!",
        formula: "English Structure: Subject + Verb + Object",
        examples: [
          { en: "I eat rice.", bn: "আমি ভাত খাই। (Subject + Verb + Object)" },
          { en: "You sing songs.", bn: "তুমি গান গাও।" },
          { en: "We play football.", bn: "আমরা ফুটবল খেলি।" },
          { en: "He looks at a picture.", bn: "সে একটি ছবি দেখে।" }
        ]
      },
      {
        heading: "বিশেষ নিয়ম: Verb ছাড়া ইংরেজি বাক্য হয় না",
        content: "বাংলা কথায় আমরা অনেক সময় 'হই', 'হয়' বা 'হও' শব্দগুলো উহ্য রাখি (যেমন: 'আমি একজন ছাত্র'—এখানে 'হই' উহ্য আছে)। কিন্তু ইংরেজি বাক্য শুদ্ধ করতে হলে অবশ্যই একটি Verb (am, is, are) বসাতে হবে।\n• ভুল: I a student. / You sick. / He a boy.\n• সঠিক: I am a student. / You are sick. / He is a boy.",
        examples: [
          { en: "I am a student.", bn: "আমি একজন ছাত্র। (Verb 'am' বসেছে)" },
          { en: "We are students.", bn: "আমরা ছাত্র। (Verb 'are' বসেছে)" },
          { en: "She is intelligent.", bn: "সে বুদ্ধিমতী। (Verb 'is' বসেছে)" }
        ]
      }
    ]
  },

  {
    id: 4,
    titleEn: "Subject and Predicate of a Sentence",
    titleBn: "বাক্যের উদ্দেশ্য ও বিধেয়",
    sections: [
      {
        heading: "Subject (উদ্দেশ্য) ও Predicate (বিধেয়) কী?",
        content: "প্রতিটি সার্থক ইংরেজি বাক্যের (Sentence) দুটি প্রধান অংশ থাকে: Subject এবং Predicate।\n\n১. Subject (উদ্দেশ্য): বাক্যে যে ব্যক্তি, প্রাণী বা বস্তু সম্পর্কে কিছু বলা হয়, তাকে Subject বা উদ্দেশ্য বলে। যেমন: 'Ram is a boy' (রাম একটি বালক)—এখানে 'Ram' সম্পর্কে বলা হয়েছে, তাই 'Ram' হলো Subject।\n\n২. Predicate (বিধেয়): বাক্যে Subject বা উদ্দেশ্য সম্পর্কে যা কিছু বলা হয় (অর্থাৎ Subject বাদে Verb-সহ বাকি সম্পূর্ণ অংশটি), তাকে Predicate বা বিধেয় বলে। যেমন: ওপরের বাক্যে 'is a boy' হলো Predicate।\n\nসহজ সূত্র: যেকোনো বাক্য থেকে শুধু Subject-টিকে আলাদা করলে, Verb-যুক্ত বাকি পুরো অংশটিই হলো Predicate।",
        formula: "Sentence = Subject (যার সম্পর্কে বলা হয়) + Predicate (Verb-সহ বাকি অংশ)"
      },
      {
        heading: "গুরুত্বপূর্ণ নিয়ম: Verb ছাড়া Predicate হয় না",
        content: "বাংলা বাক্যে অনেক সময় ক্রিয়াপদ (Verb) উহ্য থাকে—যেমন: 'যতীন ভালো ছেলে'। কিন্তু ইংরেজিতে প্রতিটি Predicate-এ অবশ্যই একটি করে Verb থাকতে হবে। তাই ইংরেজিতে 'Jatin good boy' লিখলে ভুল হবে, সঠিক বাক্য হবে 'Jatin is a good boy' (এখানে 'is' হলো Verb)।",
        examples: [
          { en: "Ram — is a boy.", bn: "Subject: Ram | Predicate: is a boy" },
          { en: "Soma — is a girl.", bn: "Subject: Soma | Predicate: is a girl" },
          { en: "The horse — is running.", bn: "Subject: The horse | Predicate: is running" },
          { en: "You — go to school.", bn: "Subject: You | Predicate: go to school" },
          { en: "Meera — dances well.", bn: "Subject: Meera | Predicate: dances well" },
          { en: "The sun — shines.", bn: "Subject: The sun | Predicate: shines" }
        ]
      },
      {
        heading: "অনুশীলনী (Practice): নিজে নিজে যাচাই করো",
        content: "তুমি এতক্ষণ Alphabet, Word, Sentence এবং Subject ও Predicate শিখলে। এবার নিচের প্রশ্নগুলো দেখে নিজে নিজে উত্তর বের করার চেষ্টা করো:\n\n১. নিচের কোনগুলো অর্থপূর্ণ Word এবং কোনগুলো Word নয়?\n(ক) Book  (খ) Og  (গ) Pen  (ঘ) Der  (ঙ) Sky\n\n২. নিচের বাক্যগুলো থেকে Subject (উদ্দেশ্য) এবং Predicate (বিধেয়) আলাদা করো:\n(ক) We live in Kolkata. (আমরা কলকাতায় বাস করি।)\n(খ) Horses run fast. (ঘোড়া দ্রুত ছোটে।)\n(গ) The sky is blue. (আকাশ নীল।)\n(ঘ) We drink milk at night. (আমরা রাতে দুধ পান করি।)"
      }
    ]
  },
  
  {
    id: 5,
    titleEn: "Article",
    titleBn: "পদাশ্রিত নির্দেশক (A, An, The)",
    sections: [
      {
        heading: "Article কী ও কত প্রকার?",
        content: "ইংরেজিতে A, An এবং The—এই তিনটি শব্দকে Article বলে। এরা কোনো Noun (নাম)-এর আগে বসে সেই জিনিসটি নির্দিষ্ট নাকি অনির্দিষ্ট তা বুঝিয়ে দেয়।\n\nArticle প্রধানত দুই প্রকার:\n১. Indefinite Article (অনির্দিষ্ট): A এবং An — এরা অনির্দিষ্ট কোনো একটি ব্যক্তি বা বস্তুকে বোঝায়। যেমন: A book (যেকোনো একটি বই), An apple (যেকোনো একটি আপেল)।\n২. Definite Article (নির্দিষ্ট): The — এটি কোনো নির্দিষ্ট ব্যক্তি, বস্তু বা প্রাণীকে বোঝায়। যেমন: The sun (সূর্য), The book (নির্দিষ্ট বইটি)।",
        formula: "Indefinite: A, An (অনির্দিষ্ট একটি) | Definite: The (নির্দিষ্টটি)"
      },
      {
        heading: "১. 'A' এবং 'An' ব্যবহারের মূল নিয়ম",
        content: "সাধারণত একটি (Singular) গণনাযোগ্য নামের (Countable Noun) আগে A বা An বসে:\n• শব্দের প্রথম অক্ষর Consonant হলে তার আগে 'A' বসে (যেমন: a boy, a pen, a tiger)।\n• শব্দের প্রথম অক্ষর Vowel (a, e, i, o, u) হলে তার আগে 'An' বসে (যেমন: an egg, an umbrella, an orange)।\n\nখুবই গুরুত্বপূর্ণ ব্যতিক্রম (অক্ষর নয়, উচ্চারণ দেখো):\n১. শব্দের শুরুতে Vowel (U বা E) থাকলেও তার উচ্চারণ যদি 'ইউ' (Yu)-এর মতো হয়, তবে 'An' না বসে 'A' বসে। যেমন: A university, A European, A useful metal.\n২. শব্দের শুরুতে 'O' থাকলে সাধারণত 'An' বসে (an owl), কিন্তু 'O'-এর উচ্চারণ যদি 'ওয়া' (Wa)-এর মতো হয়, তবে 'A' বসে। যেমন: A one-taka note, A one-eyed man.\n৩. শব্দের শুরুতে Consonant 'H' থাকলেও সেটি যদি অনুচ্চারিত (Silent) থাকে এবং পরের Vowel-এর উচ্চারণ শোনা যায়, তবে 'An' বসে। যেমন: An honest man (অনেস্ট ম্যান), An hour (আওয়ার)।\n৪. সংক্ষিপ্ত উপাধি বা ডিগ্রির (Abbreviation) প্রথম অক্ষর উচ্চারণ করতে শুরুতে Vowel-এর মতো আওয়াজ এলে 'An' বসে। যেমন: An M.A. (এম-এ), An F.R.C.S., কিন্তু A B.A. (বি-এ)।",
        examples: [
          { en: "A book, A pen, A cat", bn: "Consonant দিয়ে শুরু — তাই 'A' বসেছে" },
          { en: "An apple, An umbrella, An egg", bn: "Vowel দিয়ে শুরু — তাই 'An' বসেছে" },
          { en: "A university, A one-taka note", bn: "ব্যতিক্রম: 'ইউ' ও 'ওয়া' উচ্চারণের জন্য 'A' বসেছে" },
          { en: "An honest man, An hour, An M.A.", bn: "ব্যতিক্রম: Vowel-এর মতো উচ্চারণের জন্য 'An' বসেছে" }
        ]
      },
      {
        heading: "২. 'The' ব্যবহারের গুরুত্বপূর্ণ নিয়ম",
        content: "নির্দিষ্ট করে কিছু বোঝাতে 'The' বসে। নিচের জায়গাগুলোতে অবশ্যই 'The' বসাতে হয়:\n• নির্দিষ্ট কোনো ব্যক্তি বা বস্তু বোঝাতে: The boy is honest. (বালকটি সৎ)।\n• পৃথিবীতে একটিমাত্র আছে এমন জিনিসের আগে: The sun (সূর্য), The moon (চাঁদ), The earth (পৃথিবী), The sky (আকাশ)।\n• নদী, সাগর, মহাসাগর, পর্বতমালা ও দ্বীপপুঞ্জের নামের আগে: The Padma, The Bay of Bengal, The Himalayas.\n• ধর্মগ্রন্থ, বিখ্যাত বই ও সংবাদপত্রের নামের আগে: The Geeta, The Quran, The Bible, The Daily Star.\n• দিকের নামের আগে: The east (পূর্ব), The west (পশ্চিম), The north (উত্তর), The south (দক্ষিণ)।\n• তারিখের আগে ও Superlative Degree (সবচেয়ে সেরা বোঝাতে)-এর আগে: The 16th December, He is the best boy in the class.",
        examples: [
          { en: "The sun rises in the east.", bn: "সূর্য পূর্ব দিকে ওঠে। (পৃথিবীতে একটিমাত্র বস্তু ও দিকের নাম)" },
          { en: "The Padma is a big river.", bn: "পদ্মা একটি বড় নদী। (নদীর নামের আগে The)" },
          { en: "He reads the Geeta everyday.", bn: "সে প্রতিদিন গীতা পাঠ করে। (ধর্মগ্রন্থের নামের আগে The)" },
          { en: "She is the best girl in the class.", bn: "সে ক্লাসের সবচেয়ে ভালো মেয়ে। (Superlative Degree)" }
        ]
      },
      {
        heading: "৩. কোথায় Article বসে না? (বিশেষ টিপস)",
        content: "কিছু জায়গায় কখনোই A, An বা The বসানো উচিত নয়:\n• মানুষ বা শহরের নামের আগে: Rahim, Kolkata (কখনো 'The Rahim' হবে না)।\n• দেশের নামের আগে (তবে কিছু সমষ্টিগত দেশ যেমন The USA, The UK ছাড়া): Bangladesh, India.\n• ভাষার নাম, খেলাধুলার নাম ও খাবারের নামের আগে: English, Bengali, Cricket, Football, Breakfast, Lunch.\n• সাধারণভাবে কোনো উপাদান বা বস্তুবাচক নামের (Material Noun) আগে: Gold is precious. (সোনা মূল্যবান), Water is life. (পানিই জীবন)।"
      },
      {
        heading: "অনুশীলনী (Practice): সঠিক Article বসাও (A / An / The)",
        content: "নিচের শূন্যস্থানগুলোতে কোনটিতে A, কোনটিতে An এবং কোনটিতে The বসবে তা নিজে নিজে চিন্তা করো:\n\n১. He is ___ honest man.\n২. I have ___ umbrella.\n৩. ___ moon shines at night.\n৪. She reads in ___ university.\n৫. Give me ___ one-taka note.\n৬. My brother is ___ M.A.\n৭. ___ Ganges is a sacred river.\n৮. I saw ___ elephant in the zoo.\n৯. He is ___ tallest boy in our village.\n১০. ___ earth moves round ___ sun."
      }
    ]
  },

  {
    id: 6,
    titleEn: "Parts of Speech",
    titleBn: "বাক্যের বিভিন্ন অংশ",
    sections: [
      {
        heading: "Parts of Speech কী?",
        content: "আমরা যখন কথা বলি বা কোনো বাক্য (Sentence) লিখি, তখন বাক্যের ভেতরে অনেকগুলো Word বা শব্দ ব্যবহার করি। বাক্যে কাজ ও ব্যবহার অনুযায়ী এই প্রতিটি শব্দকে এক-একটি শ্রেণিতে ভাগ করা হয়। বাক্যের অন্তর্গত এই প্রত্যেকটি অর্থবোধক শব্দকেই Parts of Speech (বাক্যের বিভিন্ন অংশ) বলে।\n\nসহজ উদাহরণ: Ram plays football. (রাম ফুটবল খেলে।)\n• এখানে 'Ram' হলো একজন ছেলের নাম (Noun)।\n• 'plays' দিয়ে কাজ করা বোঝাচ্ছে, তাই এটি ক্রিয়া (Verb)।\n• 'football' হলো একটি খেলার নাম (Noun)।\nএই তিনটি শব্দই বাক্যটির এক-একটি অংশ বা Part of Speech।"
      },
      {
        heading: "Parts of Speech কত প্রকার ও কী কী?",
        content: "কাজ ও ব্যবহার অনুযায়ী ইংরেজিতে Parts of Speech মোট ৮ প্রকার:\n\n১. Noun (বিশেষ্য বা নামপদ): যে শব্দ দিয়ে কোনো ব্যক্তি, বস্তু, প্রাণী, জায়গা বা গুণের নাম বোঝায়। যেমন: Ram, Boy, River, Book, Milk, Joy.\n\n২. Pronoun (সর্বনাম): নামের (Noun) পরিবর্তে যে শব্দ ব্যবহৃত হয়। যেমন: I, We, You, He, She, It, They.\n\n৩. Verb (ক্রিয়াপদ): যে শব্দ দিয়ে কোনো কাজ করা, হওয়া বা থাকা বোঝায়। যেমন: Go, Eat, Play, Read, Do, Sing.\n\n৪. Adjective (বিশেষণ): যে শব্দ Noun বা Pronoun-এর দোষ, গুণ, অবস্থা, সংখ্যা বা পরিমাণ বোঝায়। যেমন: Good, Bad, Old, New, Strong, Hot.\n\n৫. Adverb (ক্রিয়া-বিশেষণ): যে শব্দ Verb (কাজ), Adjective বা অন্য কোনো Adverb-কে বিশেষিত করে (অর্থাৎ কাজটি কীভাবে, কখন বা কোথায় হচ্ছে তা বোঝায়)। যেমন: Fast, Very, Always, Daily, Clearly.\n\n৬. Preposition (সম্বন্ধসূচক অব্যয়): যে শব্দ কোনো Noun বা Pronoun-এর আগে বসে বাক্যের অন্য শব্দের সাথে তার সম্পর্ক বুঝিয়ে দেয়। যেমন: On, In, Under, To, From, With, By.\n\n৭. Conjunction (সংযোজক অব্যয়): যে শব্দ দুটি শব্দ বা দুটি বাক্যকে একসাথে যুক্ত করে। যেমন: And, But, Or, Because.\n\n৮. Interjection (অনুভূতিসূচক অব্যয়): যে শব্দ দিয়ে মনের আকস্মিক আনন্দ, দুঃখ, বিস্ময় বা ঘৃণা প্রকাশ পায়। যেমন: Oh!, Alas!, Hurrah!, Bravo!",
        formula: "Noun | Pronoun | Verb | Adjective | Adverb | Preposition | Conjunction | Interjection",
        examples: [
          { en: "Ram plays football.", bn: "Ram (Noun) + plays (Verb) + football (Noun)" },
          { en: "He is a good boy.", bn: "He (Pronoun) + is (Verb) + good (Adjective) + boy (Noun)" },
          { en: "The horse runs fast.", bn: "horse (Noun) + runs (Verb) + fast (Adverb)" },
          { en: "The book is on the table.", bn: "on (Preposition — বই ও টেবিলের সম্পর্ক বোঝাচ্ছে)" },
          { en: "Hurrah! We have won the game.", bn: "Hurrah! (Interjection — মনের আনন্দ প্রকাশ করছে)" }
        ]
      }
    ]
  },

  {
    id: 7,
    titleEn: "Noun",
    titleBn: "বিশেষ্য বা নামপদ",
    sections: [
      {
        heading: "Noun বা বিশেষ্য কী?",
        content: "যে Word বা শব্দ দিয়ে কোনো ব্যক্তি, প্রাণী, বস্তু, স্থান, সমষ্টি, উপাদান অথবা কোনো দোষ বা গুণের নাম বোঝায়, তাকে Noun বা বিশেষ্য বলে।\n\nসহজ কথায়: পৃথিবীতে যা কিছুর নাম আছে, তা-ই Noun (A noun is a naming word)। ল্যাটিন শব্দ 'Nomen' থেকে Noun কথাটি এসেছে, যার অর্থ হলো 'নাম'।",
        formula: "কোনো কিছুর নাম = Noun (Naming Word)"
      },
      {
        heading: "Noun কত প্রকার ও কী কী?",
        content: "অর্থ ও বৈশিষ্ট্য অনুযায়ী Noun-কে ৫ ভাগে ভাগ করা হয়েছে:\n\n১. Proper Noun (নামবাচক বিশেষ্য):\nযে Noun দিয়ে কোনো একটি 'নির্দিষ্ট' ব্যক্তি, স্থান, নদী, পর্বত, সাগর বা বিখ্যাত বইয়ের নাম বোঝায়, তাকে Proper Noun বলে। মনে রাখবে, Proper Noun-এর প্রথম অক্ষর সব সময় Capital Letter (বড় হাতের) হয়।\n• যেমন: Rabindranath, Subhashchandra, Kolkata, The Ganges, Mount Everest.\n\n২. Common Noun (জাতিবাচক বা সাধারণ বিশেষ্য):\nযে Noun দিয়ে কোনো নির্দিষ্ট ব্যক্তি বা বস্তুকে না বুঝিয়ে এক শ্রেণির সকলকে সাধারণভাবে বোঝায়, তাকে Common Noun বলে।\n• যেমন: Boy (যেকোনো বালক), Girl (বালিকা), River (নদী), Book (বই), Cow (গরু), Flower (ফুল), City (শহর)।\n\n৩. Material Noun (বস্তুবাচক বিশেষ্য):\nযে Noun দিয়ে কোনো উপাদান, ধাতু বা তরল পদার্থের নাম বোঝায় (যা গণনা করা যায় না, ওজন বা পরিমাপ করতে হয়), তাকে Material Noun বলে।\n• যেমন: Gold (সোনা), Iron (লোহা), Steel (ইস্পাত), Water (জল), Milk (দুধ), Oil (তেল), Sugar (চিনি)।\n\n৪. Collective Noun (সমষ্টিবাচক বিশেষ্য):\nযে Noun দিয়ে একজাতীয় অনেকগুলো ব্যক্তি বা প্রাণীর দল বা সমষ্টিকে বোঝায়, তাকে Collective Noun বলে।\n• যেমন: Class (ছাত্রদের শ্রেণি), Army (সৈন্যদল), Flock (ভেড়ার পাল), Herd (মহিষ বা গরুর পাল), Committee (সমিতি), Jury (বিচারক মণ্ডলী)।\n\n৫. Abstract Noun (গুণবাচক বিশেষ্য):\nযে Noun দিয়ে কোনো ব্যক্তির দোষ, গুণ, অবস্থা বা অনুভূতির নাম বোঝায়—যা চোখ দিয়ে দেখা বা হাত দিয়ে ছোঁয়া যায় না, শুধু মন দিয়ে অনুভব করতে হয়, তাকে Abstract Noun বলে।\n• যেমন: Honesty (সততা), Kindness (দয়া), Courage (সাহস), Beauty (সৌন্দর্য), Joy (আনন্দ), Strength (শক্তি)।",
        formula: "Proper Noun | Common Noun | Material Noun | Collective Noun | Abstract Noun"
      },
      {
        heading: "বাক্যে বিভিন্ন শ্রেণির Noun-এর উদাহরণ",
        content: "নিচের বাক্যগুলোতে কোন শব্দটি কোন Noun তা লক্ষ্য করো এবং ক্লিক করে উচ্চারণ শুনে নাও:",
        examples: [
          { en: "Ram is a boy.", bn: "Ram (Proper Noun) — boy (Common Noun)" },
          { en: "The rose is a flower.", bn: "rose (Proper/Special flower) — flower (Common Noun)" },
          { en: "The ring is made of gold.", bn: "ring (Common Noun) — gold (Material Noun)" },
          { en: "The cow gives us milk.", bn: "cow (Common Noun) — milk (Material Noun)" },
          { en: "Class V has many students.", bn: "Class (Collective Noun) — students (Common Noun)" },
          { en: "A flock of sheep.", bn: "flock (Collective Noun) — sheep (Common Noun)" },
          { en: "Honesty is the best policy.", bn: "Honesty (Abstract Noun) — policy (Abstract Noun)" },
          { en: "The soldier has courage.", bn: "soldier (Common Noun) — courage (Abstract Noun)" }
        ]
      }
    ]
  },

  {
    id: 8,
    titleEn: "Pronoun",
    titleBn: "সর্বনাম",
    sections: [
      {
        heading: "Pronoun বা সর্বনাম কী?",
        content: "ইংরেজিতে 'Pro' অর্থ পরিবর্তে এবং 'Noun' অর্থ নাম। অর্থাৎ কোনো Noun (নাম)-কে বারবার ব্যবহার না করে তার পরিবর্তে যে Word বা শব্দ ব্যবহার করা হয়, তাকে Pronoun বা সর্বনাম বলে।\n\nসহজ উদাহরণ: 'রাম ভালো ছেলে। রাম প্রতিদিন স্কুলে যায়।'—এখানে দ্বিতীয়বার 'রাম' না বলে আমরা বলি 'সে প্রতিদিন স্কুলে যায়'। ইংরেজিতে এই 'সে' বা 'He'-ই হলো Pronoun।",
        formula: "Noun-এর পরিবর্তে যে শব্দ বসে = Pronoun"
      },
      {
        heading: "১. Personal Pronoun (ব্যক্তিবাচক সর্বনাম — বিস্তারিত)",
        content: "যে Pronoun কোনো ব্যক্তি, প্রাণী বা বস্তুর নামের পরিবর্তে বসে, তাকে Personal Pronoun বলে। কথা বলায় এরাই সবচেয়ে বেশি ব্যবহৃত হয়। Person অনুযায়ী এদের রূপগুলো নিচে দেখে নাও:\n\nক) First Person (আমি পক্ষ):\n• I (আমি) → Me (আমাকে)\n• We (আমরা) → Us (আমাদেরকে)\n\nখ) Second Person (তুমি পক্ষ):\n• You (তুমি / তোমরা / আপনি) → You (তোমাকে / তোমাদেরকে / আপনাকে)\n(মনে রাখবে: একজন বা একের বেশি, কিংবা কর্তা ও কর্ম—সব ক্ষেত্রেই ইংরেজিতে শুধু 'You' বসে।)\n\nগ) Third Person (সে পক্ষ — মানুষের ক্ষেত্রে):\n• He (সে - পুরুষ) → Him (তাকে - পুরুষ)\n• She (সে - স্ত্রী) → Her (তাকে - স্ত্রী)\n• They (তারা - পুরুষ বা স্ত্রী বহুবচন) → Them (তাদেরকে - বহুবচন)\n\nঘ) Third Person (বস্তু ও ছোট প্রাণীর ক্ষেত্রে):\n• It (এটি বা ইহা - একটি বোঝালে) → It (এটিকে বা ইহাকে)\n• They (ওগুলো - একের বেশি বোঝালে) → Them (ওগুলোকে)",
        examples: [
          { en: "I am Sushanta. Give me a spoon.", bn: "আমি সুশান্ত। আমাকে একটি চামচ দাও। (I → Me)" },
          { en: "We are students. He teaches us English.", bn: "আমরা ছাত্র। তিনি আমাদেরকে ইংরেজি শেখান। (We → Us)" },
          { en: "You are Naren. I shall give you a book.", bn: "তুমি নরেন। আমি তোমাকে একটি বই দেব। (You → You)" },
          { en: "He is my friend. I gave him a letter.", bn: "সে আমার বন্ধু। আমি তাকে একটি চিঠি দিয়েছিলাম। (He → Him)" },
          { en: "She is my sister. I gave her a pen.", bn: "সে আমার বোন। আমি তাকে একটি কলম দিয়েছিলাম। (She → Her)" },
          { en: "They are my classmates. I know them.", bn: "তারা আমার সহপাঠী। আমি তাদেরকে চিনি। (They → Them)" },
          { en: "It is a table. Give it to me.", bn: "এটি একটি টেবিল। আমাকে এটি দাও। (বস্তুর ক্ষেত্রে It)" }
        ]
      },
      {
        heading: "২. Pronoun-এর অন্যান্য বিভাগসমূহ (একনজরে)",
        content: "ওপরে আমরা যেগুলো শিখলাম, সেগুলো শুধু Personal Pronoun। এছাড়াও Pronoun-এর আরও ৮টি ভাগ রয়েছে:\n\n১. Personal Pronoun: I, We, You, He, She, It, They\n২. Possessive Pronoun (অধিকার বোঝাতে): Mine (আমারটি), Yours (তোমারটি), Ours (আমাদেরটি), His (তারটি), Theirs (তাদেরটি)\n৩. Demonstrative Pronoun (নির্দেশ করতে): This (এটি), That (ওটি), These (এগুলো), Those (ওগুলো)\n৪. Reflexive Pronoun (নিজেকে বোঝাতে): Myself (আমি নিজে), Yourself (তুমি নিজে), Himself (সে নিজে), Ourselves (আমরা নিজেরা)\n৫. Interrogative Pronoun (প্রশ্ন করতে): Who? (কে?), Which? (কোনটি?), What? (কী?)\n৬. Relative Pronoun (সম্পর্ক যুক্ত করতে): Who (যে), Which (যেটি), That (যা)\n৭. Indefinite Pronoun (অনির্দিষ্ট বোঝাতে): One, Some, Any, All, None\n৮. Distributive Pronoun (প্রত্যেককে আলাদা বোঝাতে): Each (প্রত্যেক), Either (দুয়ের মধ্যে একটি), Neither (দুয়ের মধ্যে কোনোটিই নয়)\n৯. Reciprocal Pronoun (পারস্পরিক সম্পর্ক): Each other (দুয়ের মধ্যে একে অপরকে), One another (অনেকের মধ্যে একে অপরকে)\n\nবিশেষ টিপস: এই ৯টি বিভাগের কঠিন নামগুলো এখনই মুখস্থ করার কোনো দরকার নেই—শুধু একনজর জেনে রাখা ভালো, যাতে কোনো বাক্যে এই শব্দগুলো দেখলে চিনতে পারো যে এগুলো Pronoun। শুরুতে Personal Pronoun-এর ব্যবহারগুলো ভালোভাবে আয়ত্ত করলেই চলবে!"
      }
    ]
  },

  {
    id: 9,
    titleEn: "Verb",
    titleBn: "ক্রিয়াপদ",
    sections: [
      {
        heading: "Verb বা ক্রিয়াপদ কী?",
        content: "যে Word বা শব্দ দিয়ে কোনো কাজ করা, হওয়া বা থাকা বোঝায়, তাকে Verb বা ক্রিয়াপদ বলে।\n\nসহজ কথায়: বাক্যের কর্তা (Subject) যা করে বা যা হয়, তা-ই Verb। যেমন: Eat (খাওয়া), Go (যাওয়া), Sleep (ঘুমানো), Run (দৌড়ানো)।\n\nসবচেয়ে গুরুত্বপূর্ণ নিয়ম (Verb ছাড়া বাক্য হয় না):\nবাংলায় আমরা অনেক সময় ক্রিয়াপদ উহ্য রাখি—যেমন: 'আমটি মিষ্টি' বা 'ছেলেটি শান্ত' (এখানে 'হয়' শব্দটি উহ্য আছে)। কিন্তু ইংরেজি বাক্য শুদ্ধ করতে হলে অবশ্যই একটি Verb বসাতে হবে। যেমন: The mango is sweet (এখানে 'is' হলো Verb)।",
        formula: "কাজ করা / হওয়া / থাকা = Verb (ক্রিয়াপদ)",
        examples: [
          { en: "The mango is sweet.", bn: "আমটি মিষ্টি। ('is' — হওয়া বোঝাচ্ছে)" },
          { en: "The boy is gentle.", bn: "ছেলেটি শান্ত। ('is' — হওয়া বোঝাচ্ছে)" },
          { en: "I eat rice.", bn: "আমি ভাত খাই। ('eat' — কাজ করা বোঝাচ্ছে)" },
          { en: "You sing a song.", bn: "তুমি গান গাও। ('sing' — কাজ করা বোঝাচ্ছে)" },
          { en: "Birds fly in the sky.", bn: "পাখিরা আকাশে ওড়ে। ('fly' — কাজ করা বোঝাচ্ছে)" }
        ]
      },
      {
        heading: "প্রয়োজনীয় কয়েকটি Verb-এর রূপ (একনজরে বেসিক ধারণা)",
        content: "Person এবং Number ভেদে Verb-এর রূপ কীভাবে বসে তা নিচের উদাহরণগুলো থেকে সহজেই বুঝে নাও:\n\n১. Verb 'To Be' (হওয়া বা থাকা বোঝাতে):\n• I am (আমি হই) | We are (আমরা হই)\n• You are (তুমি হও / তোমরা হও)\n• He / She is (সে হয়) | They are (তারা হয়)\n\n২. Verb 'To Have' (অধিকারে থাকা বোঝাতে):\n• I have (আমার আছে) | We have (আমাদের আছে)\n• You have (তোমার আছে / তোমাদের আছে)\n• He / She has (তার আছে) | They have (তাদের আছে)\n\n৩. সাধারণ ক্রিয়া বা Action Verb (যেমন: See - দেখা, Do - করা, Go - যাওয়া):\n• I see / do / go (আমি দেখি / করি / যাই)\n• You see / do / go (তুমি দেখো / করো / যাও)\n• They see / do / go (তারা দেখে / করে / যায়)\n• He / She sees / does / goes (সে দেখে / করে / যায় — 3rd Person Singular হওয়ায় শেষে s বা es যুক্ত হয়েছে)\n\nবিশেষ টিপস: এই অ্যাপের 'Master of Tense' ও 'Verb List' সেকশনে Verb-এর ব্যবহার ও রূপ নিয়ে আরও বিস্তারিত আলোচনা করা হয়েছে!"
      }
    ]
  },

  {
    id: 10,
    titleEn: "Adjective",
    titleBn: "বিশেষণ",
    sections: [
      {
        heading: "Adjective বা বিশেষণ কী?",
        content: "যে Word বা শব্দ কোনো Noun (বিশেষ্য) বা Pronoun (সর্বনাম)-এর দোষ, গুণ, অবস্থা, সংখ্যা বা পরিমাণ প্রকাশ করে, তাকে Adjective বা বিশেষণ বলে।\n\nসহজ কথায়: 'Adjective' কথার অর্থ হলো 'কিছুতে সংযুক্ত'। এটি Noun-এর আগে বা পরে বসে সেই নামটি কেমন, কতগুলো বা কোন অবস্থায় আছে—তা পরিষ্কারভাবে বুঝিয়ে দেয়।\n• যেমন: A good boy (ভালো ছেলে) — এখানে 'boy' কেমন? উত্তর: 'good' (ভালো)। তাই 'good' হলো Adjective।",
        formula: "Noun / Pronoun কেমন, কতটা বা কোনটি বোঝালে = Adjective"
      },
      {
        heading: "Adjective-এর ৪টি প্রধান বিভাগ (সহজ ব্যাখ্যা)",
        content: "Adjective-এর অনেক ভাগ থাকলেও শুরুতে এই ৪টি প্রধান ভাগ ভালোভাবে জেনে নেওয়া খুব জরুরি:\n\n১. Adjective of Quality (গুণবাচক বিশেষণ):\nযে Adjective কোনো ব্যক্তি বা বস্তুর দোষ, গুণ বা অবস্থা বোঝায়। যেমন: Good (ভালো), Bad (মন্দ), Old (পুরনো), New (নতুন), Hot (গরম), Cold (ঠান্ডা), Strong (শক্তিশালী), Honest (সৎ), Blind (অন্ধ)।\n• বিশেষ নোট (Proper Adjective): অনেক সময় দেশ বা জায়গার নাম থেকেও গুণ বা বৈশিষ্ট্যবাচক Adjective তৈরি হয়। যেমন: Indian tea (ভারতীয় চা), Bengali cooking (বাঙালি রান্না), English literature (ইংরেজি সাহিত্য)।\n\n২. Adjective of Quantity & Number (পরিমাণ ও সংখ্যাবাচক বিশেষণ):\nযে Adjective দিয়ে কোনো কিছুর পরিমাণ বা সংখ্যা বোঝায়। যেমন: Much (অনেক), Many (অনেকগুলো), Some (কিছু), Little (অল্প), Few (কয়েকটি), Ten (দশ), First (প্রথম), Third (তৃতীয়)।\n\n৩. Demonstrative Adjective (নির্দেশক বিশেষণ):\nযে Adjective কোনো ব্যক্তি বা বস্তুকে বিশেষভাবে নির্দেশ করে (এবং ঠিক তার পরেই Noun বসে)। যেমন: This (এই), That (ওই), These (এইগুলো), Those (ওইগুলো)। যেমন: This book (এই বইটি)।\n\n৪. Interrogative Adjective (প্রশ্নবাচক বিশেষণ):\nযে শব্দগুলো Noun-এর ঠিক আগে বসে প্রশ্ন জিজ্ঞাসা করে। যেমন: What, Which, Whose। যেমন: Which pen do you want? (তুমি কোন কলমটি চাও?)"
      },
      {
        heading: "দৈনন্দিন ব্যবহারের প্রয়োজনীয় Adjective ও উদাহরণ",
        content: "নিচে প্রতিদিন ব্যবহৃত হয় এমন কিছু গুরুত্বপূর্ণ Adjective এবং তাদের ব্যবহার দেওয়া হলো। প্রতিটি লাইনে ক্লিক করে সঠিক উচ্চারণ শুনে নাও:",
        examples: [
          { en: "A good boy, Good nature", bn: "একটি ভালো ছেলে, ভালো স্বভাব (Good = ভালো)" },
          { en: "A bad boy, Bad smell", bn: "একটি মন্দ ছেলে, দুর্গন্ধ (Bad = মন্দ/খারাপ)" },
          { en: "A new book, New hope", bn: "একটি নতুন বই, নতুন আশা (New = নতুন)" },
          { en: "An old man, Old clothes", bn: "একজন বৃদ্ধ লোক, পুরনো পোশাক (Old = বৃদ্ধ/পুরনো)" },
          { en: "A strong man, Strong nation", bn: "একজন বলবান মানুষ, শক্তিশালী জাতি (Strong = শক্তিশালী)" },
          { en: "A weak man, Weak protest", bn: "একজন দুর্বল মানুষ, দুর্বল আপত্তি (Weak = দুর্বল)" },
          { en: "A happy family, Happy news", bn: "একটি সুখী পরিবার, সুখের সংবাদ (Happy = সুখী)" },
          { en: "Sad news, Sad thought", bn: "দুঃসংবাদ, দুঃখময় চিন্তা (Sad = দুঃখী/দুঃখময়)" },
          { en: "An obedient child, A disobedient pupil", bn: "একটি বাধ্য সন্তান, একজন অবাধ্য ছাত্র (Obedient = বাধ্য)" },
          { en: "A large city, A big elephant", bn: "একটি বড় শহর, একটি বড় হাতি (Large / Big = বড়)" },
          { en: "Cold wind, Hot milk", bn: "ঠান্ডা বাতাস, গরম দুধ (Cold = ঠান্ডা, Hot = গরম)" },
          { en: "A blind beggar, A ferocious beast", bn: "একজন অন্ধ ভিখারি, একটি হিংস্র জন্তু (Blind = অন্ধ, Ferocious = হিংস্র)" }
        ]
      }
    ]
  },

  {
    id: 11,
    titleEn: "Adverb",
    titleBn: "ক্রিয়া বিশেষণ",
    sections: [
      {
        heading: "Adverb বা ক্রিয়া বিশেষণ কী?",
        content: "যে Word বা শব্দ কোনো Verb (কাজ), Adjective (বিশেষণ) অথবা অন্য কোনো Adverb-এর সম্পর্কে অতিরিক্ত তথ্য দেয় (অর্থাৎ কাজটি কোথায়, কখন, কীভাবে বা কতটুকু হচ্ছে তা বোঝায়), তাকে Adverb বলে।\n\nসহজ উদাহরণ:\n• Verb-কে বিশেষিত করলে: The man walks slowly. (লোকটি ধীরে ধীরে হাঁটে — কীভাবে হাঁটে? ধীরে ধীরে।)\n• Adjective-কে বিশেষিত করলে: He is very honest. (সে খুব সৎ — কতটা সৎ? খুব।)\n• অন্য Adverb-কে বিশেষিত করলে: She sings very sweetly. (সে খুব মিষ্টিভাবে গান গায় — 'sweetly' একটি Adverb, আর 'very' তাকে আরও জোরালো করেছে।)",
        formula: "Verb / Adjective / Adverb সম্পর্কে বাড়তি তথ্য দিলে = Adverb"
      },
      {
        heading: "Adverb চেনার ৩টি সহজ উপায় (কোথায়, কখন, কীভাবে)",
        content: "ক্রিয়া বা Verb-কে নিচের তিনটি প্রশ্ন করলে যে উত্তর পাওয়া যায়, সেগুলোই প্রধান Adverb:\n\n১. Adverb of Place ('কোথায়' দিয়ে প্রশ্ন করলে):\nকাজটি কোন জায়গায় হচ্ছে তা বোঝায়। যেমন: Here (এখানে), There (ওখানে), Where (কোথায়)।\n\n২. Adverb of Time ('কখন' দিয়ে প্রশ্ন করলে):\nকাজটি কোন সময়ে হচ্ছে তা বোঝায়। যেমন: Now (এখন), Soon (শীঘ্রই), When (কখন), Never (কখনোই না), Daily (প্রতিদিন)।\n\n৩. Adverb of Manner ('কীভাবে' দিয়ে প্রশ্ন করলে):\nকাজটি কোন পদ্ধতিতে বা কেমন করে হচ্ছে তা বোঝায়। যেমন: Fast (দ্রুত), Slowly (ধীরে ধীরে), Neatly (পরিষ্কারভাবে), Promptly (তাড়াতাড়ি)।",
        examples: [
          { en: "I live here. / A man is standing there.", bn: "আমি এখানে থাকি। / একজন লোক ওখানে দাঁড়িয়ে আছে। (Adverb of Place)" },
          { en: "He will come soon. / It is ten o'clock now.", bn: "সে শীঘ্রই আসবে। / এখন দশটা বেজেছে। (Adverb of Time)" },
          { en: "The train is running fast.", bn: "রেলগাড়িটি দ্রুত বেগে ছুটছে। (Adverb of Manner)" },
          { en: "He writes neatly.", bn: "সে পরিষ্কারভাবে লেখে। (Adverb of Manner)" },
          { en: "The boy is very sick.", bn: "ছেলেটি খুব অসুস্থ। ('very' হলো Adjective 'sick'-এর Adverb)" }
        ]
      },
      {
        heading: "Adjective থেকে Adverb তৈরির সহজ নিয়ম",
        content: "সাধারণত কোনো Adjective-এর শেষে 'ly' যোগ করে Adverb তৈরি করা হয়:\n• Kind (দয়ালু) + ly = Kindly (দয়ালুভাবে)\n• Neat (পরিষ্কার) + ly = Neatly (পরিষ্কারভাবে)\n• Sweet (মিষ্টি) + ly = Sweetly (মিষ্টিভাবে)\n• Bright (উজ্জ্বল) + ly = Brightly (উজ্জ্বলভাবে)\n• Beautiful + ly = Beautifully (সুন্দরভাবে)\n• Full + y = Fully (সম্পূর্ণভাবে — শেষে 'll' থাকলে শুধু 'y' যোগ হয়)\n\nবিশেষ টিপস (রূপ বদলায় না):\nকিছু শব্দ আছে যাদের শেষে 'ly' যোগ হয় না, বরং বাক্যে ব্যবহার অনুযায়ী তারা কখনো Adjective আবার কখনো Adverb হয়। যেমন: Hard, Well, Daily, Slow।",
        examples: [
          { en: "This is hard work. — He works hard.", bn: "এটি কঠিন কাজ (Adjective)। — সে কঠোর পরিশ্রম করে (Adverb)।" },
          { en: "I am well. — He writes well.", bn: "আমি সুস্থ আছি (Adjective)। — সে ভালোভাবে লেখে (Adverb)।" },
          { en: "He comes here daily.", bn: "সে রোজ এখানে আসে। (Adverb)" }
        ]
      }
    ]
  },

  {
    id: 12,
    titleEn: "Preposition",
    titleBn: "সম্বন্ধ সূচক অব্যয়",
    sections: [
      {
        heading: "Preposition কী?",
        content: "ইংরেজিতে 'Pre' অর্থ পূর্বে এবং 'Position' অর্থ অবস্থান। যে Word বা শব্দ কোনো Noun বা Pronoun-এর আগে বসে বাক্যের অন্য শব্দের সাথে তার সম্পর্ক বা সম্বন্ধ বুঝিয়ে দেয়, তাকে Preposition বলে।\n\nসহজ উদাহরণ: Put the book on the table. (বইটি টেবিলের ওপর রাখো।)\n• এখানে 'on' শব্দটি 'table'-এর আগে বসে বই (book) এবং টেবিলের (table) মধ্যে সম্পর্ক তৈরি করেছে। তাই 'on' হলো একটি Preposition।",
        formula: "Preposition + Noun / Pronoun (সম্পর্ক তৈরি করে)",
        examples: [
          { en: "Put the book on the table.", bn: "বইটি টেবিলের ওপর রাখো। (on = ওপরে)" },
          { en: "The cat is under the cot.", bn: "বিড়ালটি খাটের নিচে। (under = নিচে)" },
          { en: "The birds are flying in the sky.", bn: "পাখিগুলো আকাশে উড়ছে। (in = ভেতরে/মধ্যে)" },
          { en: "Come with me.", bn: "তুমি আমার সঙ্গে এসো। (with = সঙ্গে)" },
          { en: "The fruit fell from the tree.", bn: "ফলটি গাছ থেকে পড়ল। (from = থেকে)" },
          { en: "The bridge is across the river.", bn: "সেতুটি নদীর এপার-ওপার। (across = আড়াআড়ি)" }
        ]
      },
      {
        heading: "১. At এবং In-এর ব্যবহার (স্থান ও সময়)",
        content: "• ছোট স্থান বা গ্রামের নামের আগে 'at' এবং বড় শহর বা দেশের নামের আগে 'in' বসে। যেমন: at Domjur, in Mumbai, in Kolkata।\n• নির্দিষ্ট ঘড়ির সময় বা ছোট সময়ের আগে 'at' এবং বড় সময় (সকাল, বিকেল, মাস, বছর)-এর আগে 'in' বসে।\n\nসময় মনে রাখার সহজ চার্ট:\n• At noon (দুপুরে), At night (রাতে), At dawn (ভোরে), At dusk (গোধূলিতে), At midnight (মধ্যরাতে), At 6 o'clock (৬টার সময়)।\n• In the morning (সকালে), In the evening (সন্ধ্যায়), In a month (এক মাসের মধ্যে), Within a year (এক বছরের ভেতরে)।",
        examples: [
          { en: "We live at Domjur. / Sujan lives in Mumbai.", bn: "আমরা ডোমজুড়ে থাকি (ছোট স্থান)। / সুজন মুম্বাইয়ে থাকে (বড় শহর)।" },
          { en: "I get up at six in the morning.", bn: "আমি প্রতিদিন সকাল ৬টায় ঘুম থেকে উঠি।" },
          { en: "Do not go out at night.", bn: "রাতে বাইরে যেও না।" }
        ]
      },
      {
        heading: "২. In, To এবং Into-এর ব্যবহার",
        content: "• In (স্থির অবস্থা): আগে থেকেই কোনো কিছুর ভেতরে আছে বোঝালে 'in' বসে।\n• To (গতি বা দিক): এক জায়গা থেকে অন্য জায়গায় যাওয়া বোঝালে 'to' বসে। এছাড়া বাংলা ক্রিয়ার শেষে 'তে' থাকলে (খেতে, যেতে, আঁকতে) Verb-এর আগে 'to' বসে (যেমন: to eat, to go)।\n• Into (বাইরে থেকে ভেতরে): বাইরে থেকে ভেতরে প্রবেশ করা বা গতিশীল অবস্থায় ঢোকা বোঝালে 'into' বসে।",
        examples: [
          { en: "The girl is in the garden.", bn: "মেয়েটি বাগানে (ভেতরে) রয়েছে।" },
          { en: "The girl is coming into the garden.", bn: "মেয়েটি বাইরে থেকে বাগানে ঢুকছে।" },
          { en: "He goes to Kolkata daily.", bn: "তিনি প্রতিদিন কলকাতায় যান।" },
          { en: "He likes to draw pictures.", bn: "সে ছবি আঁকতে ভালোবাসে।" }
        ]
      },
      {
        heading: "৩. By এবং With-এর ব্যবহার",
        content: "• কোনো 'ব্যক্তি' বা কর্তার দ্বারা কাজ করা হলে 'by' বসে (যেমন: by Rabindranath)। এছাড়া যানবাহনে চড়ে যাওয়া (by bus, by train, by car), পাশে বোঝাতে (by the river) এবং নির্দিষ্ট সময়ের মধ্যে বোঝাতে (by tomorrow) 'by' বসে।\n• কোনো 'যন্ত্র' বা হাতিয়ার দিয়ে কাজ করা হলে 'with' বসে (যেমন: with a knife, with a pen)।",
        examples: [
          { en: "Gitanjali was composed by Rabindranath.", bn: "গীতাঞ্জলি রবীন্দ্রনাথ কর্তৃক রচিত হয়েছিল। (ব্যক্তি — তাই by)" },
          { en: "Samir cut his finger with a knife.", bn: "সমীর ছুরি দিয়ে তার আঙুল কেটেছিল। (যন্ত্র — তাই with)" },
          { en: "We went to Puri by train.", bn: "আমরা ট্রেনে করে পুরী গিয়েছিলাম। (যানবাহন — তাই by)" },
          { en: "The house stood by the river.", bn: "বাড়িটি নদীর ধারে অবস্থিত ছিল। (পাশে — তাই by)" }
        ]
      },
      {
        heading: "৪. Beside / Besides এবং On / Over / Above",
        content: "• Beside অর্থ 'পাশে', আর Besides অর্থ 'ছাড়াও' বা 'অতিরিক্ত'। যেমন: Beside our house (আমাদের বাড়ির পাশে), Besides Ratan (রতন ছাড়াও)।\n• On: কোনো কিছুর ওপর স্পর্শ করে লেগে থাকলে 'on' বসে (যেমন: বইটি টেবিলের ওপর — on the table)।\n• Over / Above: স্পর্শ না করে মাথার ওপর বা উঁচুতে থাকলে 'over' বা 'above' বসে (যেমন: মাথার ওপর আকাশ — above our head)।",
        examples: [
          { en: "There is a pond beside our house.", bn: "আমাদের বাড়ির পাশে একটি পুকুর আছে। (Beside = পাশে)" },
          { en: "Many boys besides Ratan were present.", bn: "রতন ছাড়াও আরও অনেক বালক উপস্থিত ছিল। (Besides = ছাড়াও)" },
          { en: "Arrange the books on the shelf.", bn: "তাকের ওপর বইগুলো সাজিয়ে রাখো। (স্পর্শ করে আছে — on)" },
          { en: "The sky above our head is blue.", bn: "আমাদের মাথার ওপর আকাশ নীল। (স্পর্শহীন উঁচুতে — above)" }
        ]
      },
      {
        heading: "৫. Since, For এবং From-এর ব্যবহার (সময়)",
        content: "• Since: অতীতের কোনো নির্দিষ্ট সময় বা দিন থেকে কাজ শুরু হয়ে এখনো চলছে বোঝালে 'since' বসে (যেমন: since Friday last)।\n• From: অতীত, বর্তমান বা ভবিষ্যতের যেকোনো নির্দিষ্ট সময় থেকে শুরু বোঝাতে 'from' বসে (যেমন: from tomorrow, from 1939 to 1945)।\n• For: মোট কতক্ষণ বা কত দিন ধরে কাজটি চলছে (সময়ের দৈর্ঘ্য) বোঝালে 'for' বসে (যেমন: for three days)।\n\nবিশেষ টিপস: এই সবগুলো নিয়ম একসাথে মুখস্থ করার কোনো দরকার নেই! শুধু একনজর জেনে রাখো—নিয়মিত ইংরেজি পড়তে ও অনুশীলন করতে করতে এগুলো আপনা-আপনিই তোমার আয়ত্তে চলে আসবে।",
        examples: [
          { en: "He has been suffering from fever since Friday last.", bn: "গত শুক্রবার থেকে তিনি জ্বরে ভুগছেন। (নির্দিষ্ট দিন — since)" },
          { en: "It has been raining for three days.", bn: "তিন দিন ধরে বৃষ্টি পড়ছে। (মোট সময় — for)" },
          { en: "Our examination will start from tomorrow.", bn: "আগামীকাল থেকে আমাদের পরীক্ষা শুরু হবে। (ভবিষ্যতের সময় — from)" }
        ]
      }
    ]
  },

  {
    id: 13,
    titleEn: "Conjunction",
    titleBn: "সংযোজক অব্যয়",
    sections: [
      {
        heading: "Conjunction বা সংযোজক অব্যয় কী?",
        content: "যে Word বা শব্দ দুটি শব্দ (Word) অথবা দুটি বাক্যকে (Sentence) একসাথে যুক্ত করে, তাকে Conjunction বা সংযোজক অব্যয় বলে।\n\nসহজ উদাহরণ:\n• আলাদা বাক্য: Ram goes to school. Jadu goes to school.\n• যুক্ত বাক্য: Ram and Jadu go to school. (রাম এবং যদু স্কুলে যায়।)\nএখানে 'and' শব্দটি দুটি নাম ও বাক্যকে একসাথে জুড়ে দিয়েছে, তাই 'and' হলো একটি Conjunction।",
        formula: "Word / Sentence + Conjunction + Word / Sentence"
      },
      {
        heading: "১. প্রধান তিনটি Conjunction (And, But, Or)-এর ব্যবহার",
        content: "কথা বলা ও লেখায় এই তিনটি Conjunction সবচেয়ে বেশি ব্যবহৃত হয়:\n\n• And (এবং / ও): একই ধরনের দুটি জিনিস বা সমজাতীয় ভাবকে যুক্ত করতে 'and' বসে।\n• But (কিন্তু / তবুও): দুটি বিপরীতধর্মী বা ভিন্ন ভাবের বাক্যকে যুক্ত করতে 'but' বসে।\n• Or (অথবা / নতুবা): দুটি বিকল্প বা পছন্দের মধ্যে যেকোনো একটি বোঝাতে 'or' বসে।",
        examples: [
          { en: "Ram and Jadu go to school.", bn: "রাম এবং যদু স্কুলে যায়। (And = এবং)" },
          { en: "Football and cricket are good games.", bn: "ফুটবল এবং ক্রিকেট ভালো খেলা।" },
          { en: "Sanat is young but intelligent.", bn: "সনৎ অল্পবয়স্ক কিন্তু বুদ্ধিমান। (But = কিন্তু)" },
          { en: "The worker was sick but worked hard.", bn: "শ্রমিকটি অসুস্থ ছিল কিন্তু কঠোর পরিশ্রম করেছিল।" },
          { en: "Take rice or go without food.", bn: "হয় ভাত খাও, নয়তো উপবাস করো। (Or = অথবা/নয়তো)" }
        ]
      },
      {
        heading: "২. জোড়ায় জোড়ায় ব্যবহৃত সব গুরুত্বপূর্ণ Conjunction (Pairs)",
        content: "ইংরেজিতে কিছু বিশেষ Conjunction আছে যেগুলো সব সময় জোড়ায় জোড়ায় বসে বাক্যকে অনেক সুন্দর ও শক্তিশালী করে তোলে:\n\n• Either ... or = হয় ... অথবা\n• Neither ... nor = এটিও নয় ... ওটিও নয় (দুটোর কোনোটাই নয়)\n• Both ... and = উভয়ই ... এবং\n• Not only ... but also = শুধু তা-ই নয় ... বরং আরও\n• Though / Although ... yet = যদিও ... তথাপি\n• Whether ... or = কিনা (হোক বা না হোক)\n• So ... that = এতই ... যে\n• As ... as = মতো (তুলনা বোঝাতে)\n• No sooner had ... than = হতে না হতেই / যেতে না যেতেই",
        examples: [
          { en: "Either take it, or leave it.", bn: "হয় এটি নাও, নয়তো এটি ছেড়ে দাও। (Either ... or)" },
          { en: "Neither Jadu nor Ram went there.", bn: "যদু বা রাম কেউই সেখানে যায়নি। (Neither ... nor)" },
          { en: "Both Mathematics and English are in our syllabus.", bn: "অঙ্ক এবং ইংরেজি উভয়ই আমাদের পাঠ্যতালিকায় আছে। (Both ... and)" },
          { en: "He is not only intelligent, but also diligent.", bn: "সে শুধু বুদ্ধিমান নয়, অত্যন্ত পরিশ্রমীও। (Not only ... but also)" },
          { en: "Though he is poor, yet he never borrows.", bn: "যদিও সে দরিদ্র, তথাপি সে কখনো ঋণ করে না। (Though ... yet)" },
          { en: "Whether you want it or not, it does not matter.", bn: "তুমি এটি চাও বা না চাও, তাতে কিছু যায় আসে না। (Whether ... or)" },
          { en: "He is so weak that he cannot walk.", bn: "সে এতই দুর্বল যে হাঁটতে পারে না। (So ... that)" },
          { en: "No sooner had we reached the station than the train left.", bn: "আমরা স্টেশনে পৌঁছাতে না পৌঁছাতেই ট্রেনটি ছেড়ে দিল। (No sooner had ... than)" }
        ]
      },
      {
        heading: "৩. দৈনন্দিন ব্যবহারের আরও কিছু প্রয়োজনীয় Conjunction",
        content: "নিচে প্রতিদিন কথা বলায় ও লেখায় ব্যবহৃত হয় এমন সব গুরুত্বপূর্ণ Conjunction-এর বাংলা অর্থ দেখে নাও:\n\n• Because / As / Since = কারণ বা যেহেতু\n• If = যদি\n• Unless = যদি না\n• So / Therefore = সুতরাং বা অতএব\n• Till / Until = পর্যন্ত বা যতক্ষণ না\n• While = যখন বা যে সময়ে\n• Before / After = আগে / পরে\n• Otherwise = নতুবা বা অন্যথায়\n• Except = ছাড়া বা ব্যতীত\n• Yet = তবুও বা তথাপি\n• Lest = পাছে (ভয় হয় যে)\n\nবিশেষ টিপস: এই সবগুলো শব্দ একসাথে মুখস্থ করার কোনো দরকার নেই! শুধু একনজর অর্থগুলো জেনে রাখো—নিয়মিত ইংরেজি পড়তে ও অনুশীলন করতে করতে এগুলো আপনা-আপনিই তোমার আয়ত্তে চলে আসবে।",
        examples: [
          { en: "He could not come because he was ill.", bn: "সে আসতে পারেনি কারণ সে অসুস্থ ছিল। (Because = কারণ)" },
          { en: "As he was ill, he could not come.", bn: "যেহেতু সে অসুস্থ ছিল, সে আসতে পারেনি। (As = যেহেতু)" },
          { en: "If you come, come soon.", bn: "যদি আসো, শীঘ্র আসবে। (If = যদি)" },
          { en: "You will fail unless you study hard.", bn: "তুমি অকৃতকার্য হবে যদি না কঠোর পড়াশোনা করো। (Unless = যদি না)" },
          { en: "He was ill, so he could not come.", bn: "সে অসুস্থ ছিল, সুতরাং সে আসতে পারেনি। (So = সুতরাং)" },
          { en: "Wait here till I return.", bn: "আমার ফেরা পর্যন্ত এখানে অপেক্ষা করো। (Till = পর্যন্ত)" },
          { en: "Read attentively, otherwise you will fail.", bn: "মনোযোগ দিয়ে পড়ো, নতুবা তুমি ফেল করবে। (Otherwise = নতুবা)" },
          { en: "He had left early, lest he should miss the train.", bn: "সে তাড়াতাড়ি বেরিয়েছিল, পাছে ট্রেনটি মিস করে। (Lest = পাছে)" }
        ]
      }
    ]
  },

  {
    id: 14,
    titleEn: "Interjection",
    titleBn: "অনুভূতি বা আবেগসূচক অব্যয়",
    sections: [
      {
        heading: "Interjection বা আবেগসূচক অব্যয় কী?",
        content: "যে Word বা শব্দ দিয়ে মনের আকস্মিক আনন্দ, দুঃখ, বিস্ময়, ঘৃণা, লজ্জা বা উৎসাহ প্রকাশ পায়, তাকে Interjection বা আবেগসূচক অব্যয় বলে।\n\nগুরুত্বপূর্ণ বৈশিষ্ট্য:\n• Interjection সাধারণত বাক্যের একদম শুরুতে বসে এবং এর ঠিক পরেই একটি বিস্ময়সূচক চিহ্ন (!) বসে।\n• মূল বাক্যের বাকি শব্দগুলোর সাথে এর কোনো ব্যাকরণগত (grammatical) সম্পর্ক থাকে না—এটি শুধু মনের তীব্র অনুভূতি প্রকাশের জন্য বাক্যের শুরুতে যুক্ত হয়।",
        formula: "Interjection (!) + মূল Sentence"
      },
      {
        heading: "প্রচলিত কিছু Interjection ও তাদের বাংলা অর্থ",
        content: "নিচে প্রতিদিন ব্যবহৃত হয় এমন কিছু গুরুত্বপূর্ণ Interjection ও Phrase-এর অর্থ দেখে নাও:\n\n• Hurrah! = কী আনন্দ! বা বাহবা! (আনন্দ প্রকাশ করতে)\n• Alas! = হায়! (দুঃখ বা বিষাদ প্রকাশ করতে)\n• Bravo! = সাবাস! (উৎসাহ বা প্রশংসা করতে)\n• Oh! = আহা! বা ওহ! (বিস্ময় বা ব্যথা প্রকাশ করতে)\n• Fie! / Shame on you! = ধিক! বা ছিঃ! / কী লজ্জা! (ঘৃণা বা লজ্জা প্রকাশ করতে)\n• Hush! = চুপ! (নীরবতা বোঝাতে)\n• Hello! = আরে! বা ওহে! (কাউকে ডাকতে বা দৃষ্টি আকর্ষণ করতে)\n• Dear me! / Goodness gracious! = বলো কী! বা হায় ভগবান! (অবাক হওয়া বোঝাতে)",
        examples: [
          { en: "Hurrah! We have won!", bn: "কী আনন্দ! আমরা জিতেছি! (Hurrah! = আনন্দ)" },
          { en: "Alas! He is no more.", bn: "হায়! তিনি আর বেঁচে নেই। (Alas! = দুঃখ)" },
          { en: "Bravo! You have acted courageously.", bn: "সাবাস! তুমি বীরের মতো কাজ করেছ। (Bravo! = প্রশংসা)" },
          { en: "Oh! What a fine view.", bn: "আহা! কী সুন্দর দৃশ্য। (Oh! = বিস্ময়)" },
          { en: "Fie! He is a heartless man.", bn: "ধিক্! সে একজন হৃদয়হীন লোক। (Fie! = ঘৃণা)" },
          { en: "Shame on you! You should not lie.", bn: "কী লজ্জা! তোমার মিথ্যা বলা উচিত নয়। (Shame on you! = লজ্জা)" },
          { en: "Hush! The baby is sleeping.", bn: "চুপ! শিশুটি ঘুমাচ্ছে। (Hush! = নীরবতা)" }
        ]
      },
      {
        heading: "অনুশীলনী (Practice): নিজে নিজে যাচাই করো",
        content: "অভিনন্দন! তুমি Basics Grammar-এর সবগুলো অধ্যায় শেষ করেছ। এবার নিচের বাক্যগুলোতে কোন শব্দটি কোন Parts of Speech তা নিজে নিজে চেনার চেষ্টা করো:\n\n১. Hurrah! We have won the match. (এখানে 'Hurrah!' কী?)\n২. She is an honest girl. (এখানে 'honest' এবং 'an' কী?)\n৩. The cat is under the table. (এখানে 'under' কী?)\n৪. He runs very fast. (এখানে 'fast' এবং 'very' কী?)\n৫. Ram and Shyam are good friends. (এখানে 'and' কী?)"
      }
    ]
  }
];