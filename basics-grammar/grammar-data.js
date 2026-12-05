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
    titleEn: "Parts of Speech",
    titleBn: "বাক্যের বিভিন্ন অংশ",
    sections: [
      {
        heading: "অধ্যায় ৫: Parts of Speech (বাক্যের বিভিন্ন অংশ)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 6,
    titleEn: "Noun",
    titleBn: "বিশেষ্য",
    sections: [
      {
        heading: "অধ্যায় ৬: Noun (বিশেষ্য)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 7,
    titleEn: "Pronoun",
    titleBn: "সর্বনাম",
    sections: [
      {
        heading: "অধ্যায় ৭: Pronoun (সর্বনাম)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 8,
    titleEn: "Verb",
    titleBn: "ক্রিয়াপদ",
    sections: [
      {
        heading: "অধ্যায় ৮: Verb (ক্রিয়াপদ)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 9,
    titleEn: "Adjective",
    titleBn: "বিশেষণ",
    sections: [
      {
        heading: "অধ্যায় ৯: Adjective (বিশেষণ)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 10,
    titleEn: "Adverb",
    titleBn: "ক্রিয়া বিশেষণ",
    sections: [
      {
        heading: "অধ্যায় ১০: Adverb (ক্রিয়া বিশেষণ)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 11,
    titleEn: "Preposition",
    titleBn: "সম্বন্ধ সূচক অব্যয়",
    sections: [
      {
        heading: "অধ্যায় ১১: Preposition (সম্বন্ধ সূচক অব্যয়)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 12,
    titleEn: "Conjunction",
    titleBn: "সংযোজক অব্যয়",
    sections: [
      {
        heading: "অধ্যায় ১২: Conjunction (সংযোজক অব্যয়)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 13,
    titleEn: "Interjection",
    titleBn: "অনুভূতি সূচক অব্যয়",
    sections: [
      {
        heading: "অধ্যায় ১৩: Interjection (অনুভূতি সূচক অব্যয়)",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  }
];