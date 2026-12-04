// Master of Tense - 27 Chapters Data
const TENSE_CHAPTERS = [
    {
    id: 1,
    title: "Person",
    sections: [
      {
        heading: "Person কী?",
        content: "বাংলা ব্যাকরণে যাকে 'পুরুষ' বলা হয়, ইংরেজি গ্রামারে তাকেই Person বলে। কথা বলার সময় আমরা 'আমি', 'তুমি' বা 'সে'—এভাবে মানুষ বা বস্তুকে আলাদা করে বোঝাই। ব্যাকরণে এই পার্থক্য বোঝানোর নিয়মকেই Person বলে।"
      },
      {
        heading: "Person কত প্রকার ও কী কী?",
        content: "ইংরেজিতে Person মোট তিন প্রকার:\n\n১. First Person (উত্তম পুরুষ): যে কথা বলে, সে-ই First Person। যেমন: I (আমি), We (আমরা)।\n২. Second Person (মধ্যম পুরুষ): যার সাথে সরাসরি কথা বলা হয়, সে Second Person। যেমন: You (তুমি বা তোমরা)।\n৩. Third Person (নাম পুরুষ): আমি আর তুমি ছাড়া পৃথিবীর বাকি সবকিছুই Third Person। যেমন: He (সে - পুরুষ), She (সে - নারী), It (ইহা), They (তারা), Rahim (রহিম), Book (বই), Cow (গরু) ইত্যাদি।"
      },
      {
        heading: "সহজে মনে রাখার কৌশল",
        content: "একদম সহজ হিসাব: 'আমি' ও 'আমরা' হলো First Person, 'তুমি' ও 'তোমরা' হলো Second Person, আর এই দুটো বাদে দুনিয়ার বাকি সব নাম বা জিনিস হলো Third Person।\n\nবিশেষ টিপস: যেকোনো নাম (Noun)—তা মানুষ, প্রাণী, জায়গা বা বস্তু যাই হোক না কেন—সব সময় Third Person হয়।",
        formula: "আমি/আমরা = 1st | তুমি/তোমরা = 2nd | বাকি সব = 3rd Person",
        examples: [
          { en: "I, We", bn: "আমি, আমরা (First Person)" },
          { en: "You", bn: "তুমি, তোমরা (Second Person)" },
          { en: "He, She, It, They", bn: "সে, ইহা, তারা (Third Person)" },
          { en: "Rahim, Boy, Cow, Book", bn: "রহিম, বালক, গরু, বই (Third Person - Noun)" }
        ]
      }
    ]
  },

  {
    id: 2,
    title: "Number",
    sections: [
      {
        heading: "Number কী?",
        content: "বাংলা ব্যাকরণে যাকে 'বচন' বলা হয়, ইংরেজি গ্রামারে তাকেই Number বলে। সহজ কথায়, Number দিয়ে কোনো মানুষ, প্রাণী বা জিনিসের সংখ্যা (একটি নাকি একের বেশি) বোঝানো হয়।"
      },
      {
        heading: "Number কত প্রকার ও কী কী?",
        content: "ইংরেজিতে Number দুই প্রকার:\n\n১. Singular Number (একবচন): কোনো ব্যক্তি, প্রাণী বা বস্তু সংখ্যায় মাত্র 'একটি' বোঝালে তাকে Singular Number বলে।\n\n২. Plural Number (বহুবচন): কোনো ব্যক্তি, প্রাণী বা বস্তু সংখ্যায় 'একের বেশি' (দুই বা ততোধিক) বোঝালে তাকে Plural Number বলে।"
      },
      {
        heading: "সহজ নিয়ম ও উদাহরণ",
        content: "সাধারণত শব্দের শেষে 's' বা 'es' যোগ করে Singular থেকে Plural করা হয়। তবে কিছু শব্দের বানান পুরোপুরি বদলে যায় (যেমন: Man থেকে Men, Child থেকে Children)।",
        formula: "একটি বোঝালে = Singular | একের বেশি বোঝালে = Plural",
        examples: [
          { en: "I — We", bn: "আমি (Singular) — আমরা (Plural)" },
          { en: "He / She — They", bn: "সে (Singular) — তারা (Plural)" },
          { en: "Boy — Boys", bn: "একটি বালক (Singular) — অনেক বালক (Plural)" },
          { en: "Book — Books", bn: "একটি বই (Singular) — অনেক বই (Plural)" },
          { en: "Man — Men", bn: "একজন মানুষ (Singular) — অনেক মানুষ (Plural)" }
        ]
      }
    ]
  },

  {
    id: 3,
    title: "Verb",
    sections: [
      {
        heading: "Verb কী?",
        content: "বাংলা ব্যাকরণে যাকে 'ক্রিয়া' বলে, ইংরেজি গ্রামারে তাকেই Verb বলে। যে শব্দ দিয়ে কোনো কাজ করা, হওয়া বা থাকা বোঝায় (যেমন: খাওয়া, যাওয়া, পড়া, ঘুমানো), তাকেই Verb বলে। সহজ কথায়, বাক্যের কর্তা (Subject) যা করে, তা-ই Verb।"
      },
      {
        heading: "Verb-এর তিনটি প্রধান রূপ",
        content: "সময় বা কাল (Tense) ভেদে প্রতিটি Verb-এর রূপ বদলায়। Tense শেখার জন্য Verb-এর প্রধান তিনটি রূপ জানা সবচেয়ে জরুরি:\n\n১. Present Form (বর্তমান রূপ - V1)\n২. Past Form (অতীত রূপ - V2)\n৩. Past Participle Form (পুরাঘটিত রূপ - V3)\n\nকীভাবে রূপ বদলায়?\n• কিছু Verb-এর শেষে d, ed বা t যোগ হয় (যেমন: Work → Worked)।\n• কিছু Verb-এর ভেতরের Vowel বদলে যায় (যেমন: Come → Came)।\n• আবার কিছু Verb-এর তিনটি রূপই এক থাকে (যেমন: Cut → Cut → Cut)।",
        formula: "Present (V1) — Past (V2) — Past Participle (V3)",
        examples: [
          { en: "Come — Came — Come", bn: "আসা (ভেতরের Vowel বদলেছে)" },
          { en: "Take — Took — Taken", bn: "নেওয়া (তিনটি রূপ আলাদা)" },
          { en: "Work — Worked — Worked", bn: "কাজ করা (শেষে ed যুক্ত হয়েছে)" },
          { en: "Learn — Learnt — Learnt", bn: "শেখা (শেষে t যুক্ত হয়েছে)" },
          { en: "Cut — Cut — Cut", bn: "কাটা (তিনটি রূপই এক)" }
        ]
      },
      {
        heading: "বিশেষ নোট",
        content: "ভালোভাবে Tense আয়ত্ত করতে হলে এই রূপগুলো জানা খুব দরকারি। এই কোর্সের শেষের দিকে (অধ্যায় ২৭: Conjugation of Verb) আমরা এর বিস্তারিত তালিকা ও নিয়ম নিয়ে আলোচনা করব। আপাতত মূল ধারণাটি মনে রাখলেই চলবে।"
      }
    ]
  },

  {
    id: 4,
    title: "Tense",
    sections: [
      {
        heading: "Tense কী?",
        content: "বাংলায় যাকে 'কাল' বা সময় বলে, ইংরেজি গ্রামারে তাকেই Tense বলে। সহজ কথায়, কোনো কাজ কখন ঘটে—বর্তমানে, অতীতে নাকি ভবিষ্যতে—তা বোঝানোর জন্য Verb-এর রূপের যে পরিবর্তন হয়, তাকেই Tense বলে।\n\nযেমন:\n• I go (আমি যাই) — বর্তমান সময়\n• I went (আমি গিয়েছিলাম) — অতীত সময়\n• I will go (আমি যাব) — ভবিষ্যৎ সময়",
        examples: [
          { en: "I go to school now.", bn: "আমি এখন স্কুলে যাই। (Present - বর্তমান)" },
          { en: "I went to school yesterday.", bn: "আমি গতকাল স্কুলে গিয়েছিলাম। (Past - অতীত)" },
          { en: "I will go to school tomorrow.", bn: "আমি আগামীকাল স্কুলে যাব। (Future - ভবিষ্যৎ)" }
        ]
      },
      {
        heading: "Tense প্রধানত তিন প্রকার",
        content: "সময়ের ওপর ভিত্তি করে Tense প্রধানত ৩ প্রকার:\n\n১. Present Tense (বর্তমান কাল): যে কাজ এখন হয় বা চলছে বোঝায়।\n২. Past Tense (অতীত কাল): যে কাজ আগে হয়ে গিয়েছিল বোঝায়।\n৩. Future Tense (ভবিষ্যৎ কাল): যে কাজ সামনে বা ভবিষ্যতে হবে বোঝায়।",
        formula: "Present (বর্তমান) | Past (অতীত) | Future (ভবিষ্যৎ)"
      },
      {
        heading: "মোট ১২টি Tense-এর তালিকা",
        content: "কাজটি ঠিক কোন অবস্থায় আছে (সাধারণ, চলমান, নাকি শেষ হয়ে গেছে), তা আরও পরিষ্কারভাবে বোঝাতে উপরের প্রতিটি Tense-কে আবার ৪ ভাগে ভাগ করা হয়েছে: Indefinite, Continuous, Perfect এবং Perfect Continuous।\n\nফলে Tense-এর মোট রূপ দাঁড়ায় ১২টি:\n\nPresent Tense (বর্তমান):\n১. Present Indefinite Tense\n২. Present Continuous Tense\n৩. Present Perfect Tense\n৪. Present Perfect Continuous Tense\n\nPast Tense (অতীত):\n৫. Past Indefinite Tense\n৬. Past Continuous Tense\n৭. Past Perfect Tense\n৮. Past Perfect Continuous Tense\n\nFuture Tense (ভবিষ্যৎ):\n৯. Future Indefinite Tense\n১০. Future Continuous Tense\n১১. Future Perfect Tense\n১২. Future Perfect Continuous Tense\n\nমনে রাখবে: এইগুলোই হলো মূল Tense। অর্থাৎ পুরো ইংরেজি ভাষা ও গ্রামার এই ১২টি Tense-এর ওপরেই দাঁড়িয়ে আছে! পরবর্তী অধ্যায়গুলোতে আমরা এগুলো একটি একটি করে খুব সহজে শিখব।"
      }
    ]
  },

  {
    id: 5,
    title: "Present indefinite tense",
    sections: [
      {
        heading: "Present Indefinite Tense কী?",
        content: "বর্তমানকালে কোনো কাজ সাধারণভাবে হয় বা হয়ে থাকে, কারো প্রতিদিনের অভ্যাস বা চিরন্তন সত্য বোঝালে তাকে Present Indefinite Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'ই', 'অ', 'এ' বা 'য়' থাকে। যেমন: আমি খাই, তুমি যাও, সে পড়ে, সূর্য ওঠে।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "বাক্য গঠনের নিয়মটি খুবই সহজ। প্রথমে Subject (কর্তা), তারপর মূল Verb-এর Present Form (V1) বসে। যেমন:- I go, He goes \n\nগুরুত্বপূর্ণ নিয়ম:\nSubject যদি Third Person এবং Singular Number (যেমন: He, She, It বা যেকোনো একটি নাম) হয়, তবে মূল Verb-এর শেষে 's' বা 'es' যোগ করতে হয়। বাকি সব ক্ষেত্রে Verb-এর কোনো পরিবর্তন হয় না।",
        formula: "Subject + Verb (V1) + s/es (যদি Subject 3rd Person Singular হয়)",
        examples: [
          { en: "I eat rice.", bn: "আমি ভাত খাই। (সাধারণ কাজ)" },
          { en: "We play football.", bn: "আমরা ফুটবল খেলি।" },
          { en: "He walks every morning.", bn: "সে প্রতিদিন সকালে হাঁটে। (অভ্যাস — Verb-এ 's' যুক্ত হয়েছে)" },
          { en: "She goes to school.", bn: "সে স্কুলে যায়। (Verb-এ 'es' যুক্ত হয়েছে)" },
          { en: "The sun rises in the east.", bn: "সূর্য পূর্ব দিকে ওঠে। (চিরন্তন সত্য)" }
        ]
      }
    ]
  },

  {
    id: 6,
    title: "Present continuous tense",
    sections: [
      {
        heading: "Present Continuous Tense কী?",
        content: "বর্তমানকালে কোনো কাজ এখন চলছে কিন্তু এখনো শেষ হয়নি—এমন বোঝালে তাকে Present Continuous Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'তেছি', 'তেছ', 'তেছে' বা চলিত ভাষায় 'ছি', 'ছ', 'ছে' যুক্ত থাকে। যেমন: আমি পড়ছি (পড়িতেছি), তুমি যাচ্ছ (যাইতেছ), সে খাচ্ছে (খাইতেছে)।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর Subject-এর Person ও Number অনুযায়ী সাহায্যকারী ক্রিয়া (am / is / are), এরপর মূল Verb-এর শেষে 'ing' বসে। যেমন:- I am eating, he is going, you are doing \n\nকোথায় am, is, are বসবে?\n• I-এর সাথে: am বসে (I am)\n• Singular বা একটি নাম বোঝালে (He, She, It, Rahim): is বসে\n• Plural বা একের বেশি বোঝালে এবং You-এর সাথে (We, You, They, Boys): are বসে",
        formula: "Subject + am / is / are + Verb (V1) + ing",
        examples: [
          { en: "I am reading a book.", bn: "আমি একটি বই পড়ছি। (I-এর সাথে am)" },
          { en: "He is eating rice.", bn: "সে ভাত খাচ্ছে। (Singular-এর সাথে is)" },
          { en: "You are doing well.", bn: "তুমি ভালো করছ। (You-এর সাথে are)" },
          { en: "They are playing in the field.", bn: "তারা মাঠে খেলছে। (Plural-এর সাথে are)" }
        ]
      }
    ]
  },

  {
    id: 7,
    title: "Present perfect tense",
    sections: [
      {
        heading: "Present Perfect Tense কী?",
        content: "কোনো কাজ এইমাত্র শেষ হয়েছে, কিন্তু তার ফল এখনো বর্তমান আছে—এমন বোঝালে তাকে Present Perfect Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'ইয়াছি', 'ইয়াছ', 'ইয়াছে' বা চলিত ভাষায় 'এছি', 'এছ', 'এছে' যুক্ত থাকে। যেমন: আমি খেয়েছি (খাইয়াছি), তুমি করেছ (করিয়াছ), সে গিয়েছে (গিয়াছে)।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর Subject-এর Person ও Number অনুযায়ী সাহায্যকারী ক্রিয়া 'have' বা 'has' এবং এরপর মূল Verb-এর Past Participle রূপ (V3) বসে। যেমন:- I have eaten, he has gone", 
      },
      {
        heading: "কোথায় 'have' এবং কোথায় 'has' বসবে? (বিস্তারিত নিয়ম)",
        content: "ইংরেজিতে have ও has বসানোর নিয়মটি খুবই সহজ। নিচের দুটি নিয়ম মনে রাখলেই আর কখনো ভুল হবে না:\n\n১. 'has' কোথায় বসে?\nSubject যদি Third Person এবং Singular Number (অর্থাৎ আমি ও তুমি বাদে যেকোনো 'একজন' ব্যক্তি, 'একটি' প্রাণী বা 'একটি' বস্তু) হয়, তবে তার সাথে has বসে।\n• He has (সে - পুরুষ)\n• She has (সে - নারী)\n• It has (ইহা)\n• Rahim / Boy / Cow has (যেকোনো একটি নাম)\n\n২. 'have' কোথায় বসে?\nSubject যদি Plural Number (অর্থাৎ একের বেশি) হয়, তবে তার সাথে have বসে।\n• We have (আমরা)\n• They have (তারা)\n• Boys / Cows have (একের বেশি নাম)\n\nবিশেষ ব্যতিক্রম (খুবই গুরুত্বপূর্ণ):\n'I' (আমি) এবং 'You' (তুমি) দেখতে Singular (একবচন) হলেও গ্রামারের নিয়ম অনুযায়ী এদের সাথে সব সময় 'have' বসে (কখনোই has বসে না)।\n• I have (আমি)\n• You have (তুমি / তোমরা)",
        formula: "Subject + have / has + Verb-এর Past Participle (V3)",
        examples: [
          { en: "I have eaten rice.", bn: "আমি ভাত খেয়েছি। (ব্যতিক্রম: I-এর সাথে have)" },
          { en: "You have done the work.", bn: "তুমি কাজটি করেছ। (ব্যতিক্রম: You-এর সাথে have)" },
          { en: "He has gone to school.", bn: "সে স্কুলে গিয়েছে। (3rd Person Singular — তাই has)" },
          { en: "Rahim has passed the exam.", bn: "রহিম পরীক্ষায় পাস করেছে। (একটি নাম — তাই has)" },
          { en: "They have come here.", bn: "তারা এখানে এসেছে। (Plural — তাই have)" }
        ]
      }
    ]
  },

  {
    id: 8,
    title: "Present perfect continuous tense",
    sections: [
      {
        heading: "Present Perfect Continuous Tense কী?",
        content: "কোনো কাজ অতীতে (আগে) শুরু হয়ে বর্তমান সময়েও চলছে এবং ভবিষ্যতেও চলতে পারে—এমন বোঝালে তাকে Present Perfect Continuous Tense বলে। এই Tense-এ সব সময় কাজটি কতক্ষণ ধরে বা কখন থেকে চলছে, সেই সময়ের উল্লেখ থাকে।\n\nবাংলায় চেনার উপায়:\nবাংলা বাক্যে সময়ের উল্লেখ (যেমন: দুই ঘণ্টা ধরে, সকাল থেকে, পাঁচ বছর যাবৎ) থাকে এবং ক্রিয়ার শেষে সাধারণত 'তেছি', 'তেছ', 'তেছে' বা 'ছি', 'ছ', 'ছে' যুক্ত থাকে। যেমন: আমি দুই ঘণ্টা ধরে পড়ছি, সকাল থেকে বৃষ্টি হচ্ছে।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর Subject-এর Person ও Number অনুযায়ী সাহায্যকারী ক্রিয়া 'have been' বা 'has been' এবং এরপর মূল Verb-এর শেষে 'ing' বসে। যেমন:- I have been reading, He has been working for two hours, It has been raining since morning.\n\nকোথায় have been এবং কোথায় has been বসবে?\n• I, We, You, They এবং যেকোনো Plural Subject-এর সাথে: have been বসে।\n• He, She, It এবং যেকোনো একটি নাম (Singular Subject)-এর সাথে: has been বসে।",
      },
      {
        heading: "কোথায় 'for' এবং কোথায় 'since' বসবে? (বিস্তারিত নিয়ম)",
        content: "সময়ের আগে 'for' নাকি 'since' বসবে তা বোঝা খুবই সহজ:\n\n১. 'for' কোথায় বসে? (মোট সময় বা Period of time):\nকাজটি কতক্ষণ ধরে বা কত দিন যাবৎ চলছে (মোট সময়ের পরিমাণ) বোঝালে সময়ের আগে 'for' বসে।\n• দুই ঘণ্টা ধরে — for two hours\n• তিন দিন যাবৎ — for three days\n• পাঁচ বছর ধরে — for five years\n\n২. 'since' কোথায় বসে? (নির্দিষ্ট সময় বা Point of time):\nকাজটি ঠিক কোন সময় বা কোন দিন থেকে শুরু হয়েছে (শুরুর নির্দিষ্ট মুহূর্ত) বোঝালে তার আগে 'since' বসে।\n• সকাল থেকে — since morning\n• গত সোমবার থেকে — since Monday last\n• ২০১০ সাল থেকে — since 2010"
      },
      {
        heading: "Present Continuous ও Present Perfect Continuous-এর পার্থক্য",
        content: "অনেকেই এই দুটো Tense গুলিয়ে ফেলেন, কিন্তু পার্থক্যটা একদম সহজ:\n• Present Continuous: কাজটি এই মুহূর্তে চলছে (কিন্তু কখন শুরু হয়েছে তা বলা নেই)। যেমন: I am reading a book. (আমি একটি বই পড়ছি।)\n• Present Perfect Continuous: কাজটি আগে শুরু হয়ে এখনো চলছে এবং সাথে সময়ের উল্লেখ আছে। যেমন: I have been reading a book for three days. (আমি তিন দিন ধরে একটি বই পড়ছি।)",
        formula: "Subject + have been / has been + Verb (V1) + ing + for / since + সময়",
        examples: [
          { en: "He has been reading for two hours.", bn: "সে দুই ঘণ্টা ধরে পড়ছে। (মোট সময় — তাই for)" },
          { en: "I have been reading in this school for five years.", bn: "আমি এই স্কুলে পাঁচ বছর ধরে পড়ছি। (মোট সময় — তাই for)" },
          { en: "They have been living here since Monday last.", bn: "তারা গত সোমবার থেকে এখানে বাস করছে। (নির্দিষ্ট দিন — তাই since)" },
          { en: "It has been raining since morning.", bn: "সকাল থেকে বৃষ্টি হচ্ছে। (নির্দিষ্ট সময় — তাই since)" }
        ]
      },
      {
        heading: "অনুশীলনী (Exercise): নিজে নিজে ইংরেজি করো",
        content: "তুমি এতক্ষণ Present Tense-এর চারটি ভাগই শিখে ফেলেছ। এবার নিচের বাংলা বাক্যগুলো দেখে বোঝার চেষ্টা করো কোনটি কোন Present Tense এবং নিজে নিজে ইংরেজিতে অনুবাদ করো:\n\n১. সে (ছেলে) প্রতিদিন সকালে স্কুলে যায়।\n২. মেয়েটি এখন একটি সুন্দর ছবি আঁকছে।\n৩. আমি এইমাত্র আমার কাজটি শেষ করেছি।\n৪. তারা সকাল থেকে মাঠে ক্রিকেট খেলছে।\n৫. আমরা প্রতিদিন রাতে বই পড়ি।\n৬. বালকেরা পুকুরে সাঁতার কাটছে।\n৭. সে (মেয়ে) একটি মিষ্টি গান গেয়েছে।\n৮. দুই ঘণ্টা ধরে মুষলধারে বৃষ্টি হচ্ছে।\n৯. পাখিরা আকাশে ওড়ে।\n১০. তুমি তোমার কাজটি করেছ।"
      }
    ]
  },

  {
    id: 9,
    title: "Past indefinite tense",
    sections: [
      {
        heading: "Past Indefinite Tense কী?",
        content: "অতীতকালে কোনো কাজ সাধারণভাবে হয়েছিল বা অতীতে নিয়মিত ঘটত এবং যার ফল এখন আর নেই—এমন বোঝালে তাকে Past Indefinite Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'ইয়াছিলাম', 'ইয়াছিলে', 'ইয়াছিল', 'ইত' বা চলিত ভাষায় 'এছিলাম', 'এছিলে', 'এছিল', 'ল', 'লাম', 'ত' যুক্ত থাকে। যেমন: আমি গিয়েছিলাম, সে মেরেছিল, তারা খেলত।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "বাক্য গঠনের নিয়মটি খুবই সহজ। প্রথমে Subject (কর্তা) এবং তারপর সরাসরি মূল Verb-এর Past Form (V2) বসে। যেমন:- I went, He killed, They played.\n\nবিশেষ টিপস:\nএই Tense-এ সব Person ও Number-এর ক্ষেত্রেই Verb-এর শুধু Past Form (V2) বসে। এছাড়া অতীতের অভ্যাস বোঝাতে অর্থাৎ অতীতকালে কোন কাজ ধারাবাহিক ভাবে করা বোঝাতে 'used to + Verb (V1)'-ও ব্যবহার করা হয়। যেমন:- আমি মাঠে খেলতাম (I used to play in the field.)", 
        formula: "Subject + Verb-এর Past Form (V2)",
        examples: [
          { en: "I went home.", bn: "আমি বাড়ি গিয়েছিলাম। (go-এর Past রূপ went)" },
          { en: "He killed a tiger.", bn: "সে একটি বাঘ মেরেছিল। (kill-এর Past রূপ killed)" },
          { en: "We played cricket yesterday.", bn: "আমরা গতকাল ক্রিকেট খেলেছিলাম।" },
          { en: "Bimal walked every morning.", bn: "বিমল প্রতিদিন সকালে হাঁটত। (অতীতের অভ্যাস)" },
          { en: "Bimal used to walk every morning.", bn: "বিমল প্রতিদিন সকালে হাঁটত। (used to ব্যবহার করে)" }
        ]
      }
    ]
  },

  {
    id: 10,
    title: "Past continuous tense",
    sections: [
      {
        heading: "Past Continuous Tense কী?",
        content: "অতীতকালে কোনো কাজ হচ্ছিল বা চলছিল—এমন বোঝালে তাকে Past Continuous Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'তেছিলাম', 'তেছিলে', 'তেছিল' বা চলিত ভাষায় 'ছিলাম', 'ছিলে', 'ছিল' যুক্ত থাকে। যেমন: আমি যাচ্ছিলাম (যাইতেছিলাম), সে পড়ছিল (পড়িতেছিল), তারা খেলছিল (খেলিতেছিল)।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর Subject-এর Person ও Number অনুযায়ী সাহায্যকারী ক্রিয়া 'was' বা 'were' এবং এরপর মূল Verb-এর শেষে 'ing' বসে। যেমন:- I was going, He was reading, They were playing.",
      },
      {
        heading: "কোথায় 'was' এবং কোথায় 'were' বসবে? (সহজ নিয়ম)",
        content: "কোন Subject-এর সাথে was আর কার সাথে were বসবে তা মনে রাখা খুবই সহজ:\n\n১. 'was' কোথায় বসে? (Singular বা একজন বোঝালে):\nI, He, She, It এবং যেকোনো একটি নাম (Singular Subject)-এর সাথে was বসে।\n• I was (আমি)\n• He / She was (সে)\n• Ram was (রাম)\n\n২. 'were' কোথায় বসে? (Plural বা একের বেশি বোঝালে):\nWe, You, They এবং একের বেশি নাম (Plural Subject)-এর সাথে were বসে। মনে রাখবে, 'You' দিয়ে একজন (তুমি) বোঝালেও তার সাথে সব সময় were বসে।\n• We were (আমরা)\n• You were (তুমি / তোমরা)\n• They were (তারা)\n• Ram and Jadu were (রাম এবং যদু)",
        formula: "Subject + was / were + Verb (V1) + ing",
        examples: [
          { en: "I was going to school.", bn: "আমি স্কুলে যাচ্ছিলাম। (I-এর সাথে was)" },
          { en: "He was reading a book.", bn: "সে একটি বই পড়ছিল। (Singular-এর সাথে was)" },
          { en: "You were writing a letter.", bn: "তুমি একটি চিঠি লিখছিলে। (You-এর সাথে were)" },
          { en: "They were playing in the field.", bn: "তারা মাঠে খেলছিল। (Plural-এর সাথে were)" },
          { en: "Jadu was swimming yesterday.", bn: "যদু গতকাল সাঁতার কাটছিল। (একটি নামের সাথে was)" }
        ]
      }
    ]
  },

  {
    id: 11,
    title: "Past perfect tense",
    sections: [
      {
        heading: "Past Perfect Tense কী?",
        content: "অতীতকালে দুটি কাজ সম্পন্ন হয়ে থাকলে, তাদের মধ্যে যে কাজটি 'আগে' হয়েছিল তাকে Past Perfect Tense বলে। আর যে কাজটি 'পরে' হয়েছিল সেটি হয় Past Indefinite Tense।\n\nবাংলায় চেনার উপায়:\nবাক্যে দুটি অতীত ঘটনার উল্লেখ থাকে (যেমন: ডাক্তার আসার আগে রোগী মারা গিয়েছিল)। যে কাজটি আগে ঘটে, তার ক্রিয়ার শেষে সাধারণত 'ইয়াছিলাম', 'ইয়াছিলে', 'ইয়াছিল' বা 'এছিলাম', 'এছিলে', 'এছিল' থাকে।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "সব Person ও Number-এর ক্ষেত্রেই প্রথমে Subject (কর্তা), তারপর সাহায্যকারী ক্রিয়া 'had' এবং এরপর মূল Verb-এর Past Participle রূপ (V3) বসে। যেমন:- The patient had died, He had left, The patient had died before the doctor came, He had left the room before I came.",
      },
      {
        heading: "সহজে 'Before' ও 'After' ব্যবহারের নিয়ম",
        content: "দুটি কাজের মধ্যে কোনটি আগে আর কোনটি পরে তা যুক্ত করতে 'before' (আগে) বা 'after' (পরে) বসে। মনে রাখার সবচেয়ে সহজ কৌশল হলো:\n\n• Before-এর আগে Past Perfect বসে:\n[Past Perfect (had + V3)] + before + [Past Indefinite (V2)]\n\n• After-এর পরে Past Perfect বসে:\n[Past Indefinite (V2)] + after + [Past Perfect (had + V3)]\n\nসহজ টিপস: যে কাজটি আগে ঘটবে, সব সময় তার সাথেই 'had + V3' বসবে—তা বাক্যের শুরুতে থাকুক বা শেষে!",
        formula: "Subject + had + Verb-এর Past Participle (V3)",
        examples: [
          { en: "The patient had died before the doctor came.", bn: "ডাক্তার আসার আগে রোগী মারা গিয়েছিল। (রোগী আগে মারা গেছে — তাই had died)" },
          { en: "The train had started before they reached the station.", bn: "তারা স্টেশনে পৌঁছানোর আগে ট্রেন ছেড়ে দিয়েছিল। (before-এর আগে had started)" },
          { en: "He had left the room before I came.", bn: "আমি আসার আগে সে ঘর থেকে চলে গিয়েছিল।" },
          { en: "The play began after we had reached the field.", bn: "আমরা মাঠে পৌঁছানোর পরে খেলা শুরু হয়েছিল। (after-এর পরে had reached)" },
          { en: "The train started after they had reached the station.", bn: "তারা স্টেশনে পৌঁছানোর পরে ট্রেন ছেড়েছিল।" }
        ]
      }
    ]
  },

  {
    id: 12,
    title: "Past perfect continuous tense",
    sections: [
      {
        heading: "Past Perfect Continuous Tense কী?",
        content: "অতীতকালে কোনো একটি কাজ অন্য একটি কাজ শুরু হওয়ার আগে পর্যন্ত কিছু সময় ধরে চলছিল—এমন বোঝালে তাকে Past Perfect Continuous Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাক্যে সময়ের উল্লেখ থাকে অথবা অতীতের দুটি কাজের মধ্যে আগের কাজটি চলমান অবস্থায় ছিল বোঝায়। ক্রিয়ার শেষে সাধারণত 'তেছিলাম', 'তেছিলে', 'তেছিল' বা 'ছিলাম', 'ছিলে', 'ছিল' যুক্ত থাকে। যেমন: সে আসার আগে আমরা খেলছিলাম, বাবা সাতদিন ধরে জ্বরে ভুগছিলেন।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "সব Person ও Number-এর ক্ষেত্রেই প্রথমে Subject (কর্তা), তারপর সাহায্যকারী ক্রিয়া 'had been' এবং এরপর মূল Verb-এর শেষে 'ing' বসে। যেমন:- I had been reading, We had been playing, He had been working for three hours.\n\nবিশেষ টিপস:\nমোট সময় বোঝালে সময়ের আগে 'for' এবং নির্দিষ্ট সময় বোঝালে 'since' বসে। এছাড়া অতীতের দুটি কাজ থাকলে, যে কাজটি আগে থেকে চলছিল সেটি Past Perfect Continuous (had been + V1 + ing) এবং পরের কাজটি Past Indefinite (V2) হয়।",
      },
      {
        heading: "Past Continuous ও Past Perfect Continuous-এর পার্থক্য",
        content: "দুটোই অতীতের চলমান কাজ বোঝায়, তবে পার্থক্যটি খুবই সহজ:\n• Past Continuous: অতীতে কোনো এক সময় কাজটি চলছিল (সময়ের উল্লেখ বা অন্য কোনো কাজের তুলনা থাকে না)। যেমন: He was reading. (সে পড়ছিল।)\n• Past Perfect Continuous: অতীতে কোনো নির্দিষ্ট সময় ধরে বা অন্য একটি কাজ শুরু হওয়ার আগ পর্যন্ত কাজটি চলছিল। যেমন: He had been reading before his father came. (তার বাবা আসার আগে সে পড়ছিল।)",
        formula: "Subject + had been + Verb (V1) + ing",
        examples: [
          { en: "We had been playing before he came.", bn: "সে আসার আগে আমরা খেলছিলাম।" },
          { en: "I had been reading for two hours before the teacher came.", bn: "শিক্ষক আসার আগে আমি দুই ঘণ্টা ধরে পড়ছিলাম।" },
          { en: "Father had been suffering from fever for seven days.", bn: "বাবা সাতদিন ধরে জ্বরে ভুগছিলেন।" },
          { en: "I had been working when he came.", bn: "তিনি যখন এসেছিলেন, আমি তখন কাজ করছিলাম।" }
        ]
      },
      {
        heading: "অনুশীলনী (Exercise): নিজে নিজে ইংরেজি করো",
        content: "তুমি এতক্ষণ Past Tense-এর চারটি ভাগই শিখে ফেলেছ। এবার নিচের বাংলা বাক্যগুলো দেখে বোঝার চেষ্টা করো কোনটি কোন Past Tense এবং নিজে নিজে ইংরেজিতে অনুবাদ করো:\n\n১. আমি গতকাল একটি চিঠি লিখেছিলাম।\n২. মেয়েটি তখন একটি গল্পের বই পড়ছিল।\n৩. ডাক্তার আসার আগে রোগীটি মারা গিয়েছিল।\n৪. তারা সকাল থেকে মাঠে ফুটবল খেলছিল।\n৫. সে (ছেলে) গত বছর পরীক্ষায় পাস করেছিল।\n৬. বালকেরা নদীতে সাঁতার কাটছিল।\n৭. আমি স্টেশনে পৌঁছানোর আগে ট্রেনটি ছেড়ে দিয়েছিল।\n৮. সে (মেয়ে) দুই ঘণ্টা ধরে রান্না করছিল।\n৯. আমরা বিকেলে বাগানে হাঁটতাম।\n১০. শিক্ষক আসার আগে ছাত্ররা পড়া মুখস্থ করছিল।"
      }
    ]
  },

  {
    id: 13,
    title: "Future indefinite tense",
    sections: [
      {
        heading: "Future Indefinite Tense কী?",
        content: "ভবিষ্যৎকালে কোনো কাজ সাধারণভাবে ঘটবে বা হবে—এমন বোঝালে তাকে Future Indefinite Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'ইব', 'ইবে', 'ইবা' বা চলিত ভাষায় 'ব', 'বে', 'বেন' যুক্ত থাকে। যেমন: আমি যাব (যাইব), তুমি করবে (করিবে), সে খেলবে (খেলিবে)।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর সাহায্যকারী ক্রিয়া 'shall' বা 'will' এবং এরপর মূল Verb-এর Present Form (V1) বসে। যেমন:- I shall go, I will help, He will do, They will play.",
      },
      {
        heading: "কোথায় 'shall' এবং কোথায় 'will' বসবে? (প্রথাগত ও আধুনিক নিয়ম)",
        content: "আধুনিক ইংরেজি (Modern English) ও গ্রামারের নিয়ম—দুটোই খুব সহজ:\n\n১. আধুনিক ও প্রচলিত নিয়ম (সবচেয়ে সহজ):\nবর্তমান যুগের ইংরেজিতে এবং দৈনন্দিন কথা বলায় সব Person-এর সাথেই (I, We, You, He, She, They) নির্দ্বিধায় 'will' ব্যবহার করা হয়। যেমন: I will go (আমি যাব), We will play (আমরা খেলব)। তবে প্রশ্ন করার সময় I এবং We-এর সাথে 'Shall' ব্যবহার করা বেশি ভদ্র ও প্রচলিত (যেমন: Shall we go?)।\n\n২. প্রথাগত গ্রামারের সাধারণ নিয়ম:\n• First Person (I, We)-এর সাথে: shall বসে।\n• Second ও Third Person (You, He, She, It, They)-এর সাথে: will বসে।\n\n৩. বিশেষ জোর বা প্রতিজ্ঞা বোঝালে (নিয়ম উল্টে যায়):\nকোনো কাজে দৃঢ় সংকল্প, প্রতিজ্ঞা, আদেশ বা হুমকি বোঝালে নিয়মটি ঠিক উল্টে যায়—তখন I ও We-এর সাথে 'will' এবং বাকি সব ক্ষেত্রে 'shall' বসে। যেমন: I will help the poor. (আমি গরিবদের সাহায্য করবই - প্রতিজ্ঞা)।",
        formula: "Subject + shall / will + Verb (V1)",
        examples: [
          { en: "I shall go home.", bn: "আমি বাড়ি যাব। (প্রথাগত নিয়ম)" },
          { en: "I will go home.", bn: "আমি বাড়ি যাব। (আধুনিক ও সবচেয়ে প্রচলিত রূপ)" },
          { en: "We will play in the field.", bn: "আমরা মাঠে খেলব।" },
          { en: "He will do the work.", bn: "সে কাজটি করবে।" },
          { en: "I will help the poor.", bn: "আমি গরিবদের সাহায্য করবই। (দৃঢ় প্রতিজ্ঞা)" },
          { en: "You shall not make a noise.", bn: "তোমরা গোলমাল করবে না। (আদেশ)" }
        ]
      }
    ]
  },

  {
    id: 14,
    title: "Future continuous tense",
    sections: [
      {
        heading: "Future Continuous Tense কী?",
        content: "ভবিষ্যৎকালে কোনো কাজ কিছু সময় ধরে চলতে থাকবে—এমন বোঝালে তাকে Future Continuous Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'তে থাকিব', 'তে থাকিবে', 'তে থাকিবা' বা চলিত ভাষায় 'তে থাকব', 'তে থাকবে', 'তে থাকবেন' যুক্ত থাকে। যেমন: আমি পড়তে থাকব, তারা খেলতে থাকবে, পাখিরা গান গাইতে থাকবে।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর Subject-এর Person অনুযায়ী সাহায্যকারী ক্রিয়া 'shall be' বা 'will be' এবং এরপর মূল Verb-এর শেষে 'ing' বসে। যেমন:- I shall be reading, I will be going, They will be playing.\n\nকোথায় shall be এবং কোথায় will be বসবে?\n• প্রথাগত নিয়ম অনুযায়ী First Person (I, We)-এর সাথে 'shall be' এবং বাকি সব Subject-এর সাথে 'will be' বসে।\n• তবে আধুনিক ইংরেজিতে সব Subject-এর সাথেই (I ও We সহ) নির্দ্বিধায় 'will be' ব্যবহার করা হয়।",
        formula: "Subject + shall be / will be + Verb (V1) + ing",
        examples: [
          { en: "I shall be reading at night.", bn: "আমি রাতে পড়তে থাকব। (প্রথাগত নিয়ম)" },
          { en: "I will be going to school.", bn: "আমি স্কুলে যেতে থাকব। (আধুনিক ও প্রচলিত রূপ)" },
          { en: "Then they will be playing.", bn: "তখন তারা খেলতে থাকবে।" },
          { en: "Birds will be singing in the morning.", bn: "পাখিরা ভোরে গান গাইতে থাকবে।" }
        ]
      }
    ]
  },

  {
    id: 15,
    title: "Future perfect tense",
    sections: [
      {
        heading: "Future Perfect Tense কী?",
        content: "ভবিষ্যৎকালে কোনো একটি নির্দিষ্ট সময়ের মধ্যে বা অন্য একটি কাজ ঘটার আগেই কোনো কাজ শেষ হয়ে যাবে—এমন বোঝালে তাকে Future Perfect Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা ক্রিয়ার শেষে সাধারণত 'করিয়া থাকিব', 'করিয়া থাকিবে' বা চলিত ভাষায় 'করে ফেলব', 'করে থাকবে', 'গিয়ে থাকবে' যুক্ত থাকে। যেমন: বাবা আসার আগে আমি পড়া শেষ করে ফেলব।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর সাহায্যকারী ক্রিয়া 'shall have' বা 'will have' এবং এরপর মূল Verb-এর Past Participle রূপ (V3) বসে। যেমন:- I shall have finished, I will have learnt, He will have gone.\n\nকোথায় shall have এবং কোথায় will have বসবে?\n• প্রথাগত নিয়ম অনুযায়ী First Person (I, We)-এর সাথে 'shall have' এবং বাকি সব ক্ষেত্রে 'will have' বসে।\n• তবে আধুনিক ইংরেজিতে সব Subject-এর সাথেই নির্দ্বিধায় 'will have' ব্যবহার করা হয়।",
      },
      {
        heading: "দুটি কাজের ক্ষেত্রে সহজ নিয়ম",
        content: "ভবিষ্যতে দুটি কাজ ঘটলে, যে কাজটি 'আগে' শেষ হবে সেটি Future Perfect Tense (shall/will have + V3) এবং যে কাজটি 'পরে' ঘটবে সেটি সাধারণত Present Indefinite Tense (V1) হয় (অথবা Future Indefinite-ও হতে পারে)।\n\n• [Future Perfect] + before + [Present Indefinite]",
        formula: "Subject + shall have / will have + Verb-এর Past Participle (V3)",
        examples: [
          { en: "I will have finished the work before you come.", bn: "তুমি আসার আগে আমি কাজটি শেষ করে ফেলব। (আগের কাজ — will have finished)" },
          { en: "I shall have learnt my lessons before father comes.", bn: "বাবা আসার আগে আমি পড়া শিখে ফেলব। (আগের কাজ — shall have learnt)" },
          { en: "He will have gone there before the clock strikes five.", bn: "ঘড়িতে পাঁচটা বাজার আগে সে সেখানে চলে যাবে।" },
          { en: "Jadu will have eaten rice.", bn: "যদু ভাত খেয়ে থাকবে। (একক কাজ)" },
          { en: "They will go away when the sun has risen.", bn: "সূর্য ওঠার পর তারা চলে যাবে।" }
        ]
      }
    ]
  },

  {
    id: 16,
    title: "Future perfect continuous tense",
    sections: [
      {
        heading: "Future Perfect Continuous Tense কী?",
        content: "ভবিষ্যৎকালে কোনো একটি কাজ অন্য একটি কাজ শুরু হওয়ার আগ পর্যন্ত কিছু সময় ধরে চলতে থাকবে—এমন বোঝালে তাকে Future Perfect Continuous Tense বলে।\n\nবাংলায় চেনার উপায়:\nবাংলা বাক্যে সময়ের উল্লেখ থাকে অথবা ভবিষ্যতের দুটি কাজের মধ্যে আগের কাজটি চলতে থাকবে বোঝায়। ক্রিয়ার শেষে সাধারণত 'তে থাকিব', 'তে থাকিবে' বা 'তে থাকব', 'তে থাকবে' যুক্ত থাকে। যেমন: তুমি আসার আগে আমরা খেলতে থাকব, আমি দুই ঘণ্টা ধরে বই পড়তে থাকব।"
      },
      {
        heading: "গঠন প্রণালী (Structure)",
        content: "প্রথমে Subject (কর্তা), তারপর সাহায্যকারী ক্রিয়া 'shall have been' বা 'will have been' এবং এরপর মূল Verb-এর শেষে 'ing' বসে। যেমন:- I shall have been reading, We will have been playing, He will have been working.\n\nকোথায় shall have been এবং কোথায় will have been বসবে?\n• প্রথাগত নিয়ম অনুযায়ী First Person (I, We)-এর সাথে 'shall have been' এবং বাকি সব ক্ষেত্রে 'will have been' বসে।\n• তবে আধুনিক ইংরেজিতে সব Subject-এর সাথেই নির্দ্বিধায় 'will have been' ব্যবহার করা হয়।",
        formula: "Subject + shall have been / will have been + Verb (V1) + ing",
        examples: [
          { en: "We shall have been playing before you come.", bn: "তুমি আসার আগে আমরা খেলতে থাকব।" },
          { en: "We will have been reading before the teacher comes.", bn: "শিক্ষক আসার আগ পর্যন্ত আমরা পড়তে থাকব।" },
          { en: "I shall have been reading a book for two hours.", bn: "আমি দুই ঘণ্টা ধরে একটি বই পড়তে থাকব।" },
          { en: "She will have been cooking for an hour.", bn: "সে (মেয়ে) এক ঘণ্টা ধরে রান্না করতে থাকবে।" }
        ]
      },
      {
        heading: "অনুশীলনী (Exercise): নিজে নিজে ইংরেজি করো",
        content: "তুমি এতক্ষণ Future Tense-এর চারটি ভাগই শিখে ফেলেছ। এবার নিচের বাংলা বাক্যগুলো দেখে বোঝার চেষ্টা করো কোনটি কোন Future Tense এবং নিজে নিজে ইংরেজিতে অনুবাদ করো:\n\n১. আমি আগামীকাল বাজারে যাব।\n২. মেয়েটি তখন একটি গান গাইতে থাকবে।\n৩. বাবা আসার আগে সে (ছেলে) তার পড়া শেষ করে ফেলবে।\n৪. তারা সকাল থেকে মাঠে ফুটবল খেলতে থাকবে।\n৫. আমরা বিকেলে নদীতে সাঁতার কাটব।\n৬. সূর্য ওঠার আগে পাখিরা গান গাইতে থাকবে।\n৭. বালকেরা তখন স্কুলে যেতে থাকবে।\n৮. তুমি পৌঁছানোর আগে আমি চিঠিটি লিখে ফেলব।\n৯. সে (মেয়ে) দুই ঘণ্টা ধরে ছবি আঁকতে থাকবে।\n১০. তারা আগামী সপ্তাহে ঢাকায় যাবে।"
      }
    ]
  },

  {
    id: 17,
    title: "The use of 'do' verbs in different sentences",
    sections: [
      {
        heading: "'Do' Verb কী এবং এর রূপগুলো কী কী?",
        content: "ইংরেজিতে 'Do' একটি অত্যন্ত গুরুত্বপূর্ণ ক্রিয়া, যার অর্থ হলো 'করা'। এটি বাক্যে মূল ক্রিয়া (Main Verb) হিসেবে যেমন কাজ করে, তেমনি প্রশ্নবোধক বা না-বোধক বাক্য তৈরিতে সাহায্যকারী ক্রিয়া (Auxiliary Verb) হিসেবেও ব্যবহৃত হয়।\n\nসময় ও অবস্থা ভেদে 'Do' verb-এর রূপগুলো নিচে দেখে নাও:\n• Present Form (V1): Do / Does (করি বা করে)\n• Past Form (V2): Did (করেছিলাম বা করেছিল)\n• Past Participle Form (V3): Done (করা হয়েছে এমন)\n• Continuous Form (-ing): Doing (করছি বা করছে)\n• Future Form: Shall do / Will do (করব বা করবে)",
        formula: "Do / Does (Present) — Did (Past) — Done (Past Participle) — Doing (-ing)"
      },
      {
        heading: "১. Present Tense-এ 'Do' Verb-এর ব্যবহার",
        content: "বর্তমান কালের চারটি রূপে 'Do' verb-এর ব্যবহার:",
        examples: [
          { en: "I do it.", bn: "আমি ইহা করি। (Present Indefinite)" },
          { en: "I am doing it.", bn: "আমি ইহা করছি। (Present Continuous)" },
          { en: "I have done it.", bn: "আমি ইহা করেছি। (Present Perfect)" },
          { en: "I have been doing it for two hours.", bn: "আমি দুই ঘণ্টা ধরে ইহা করছি। (Present Perfect Continuous)" }
        ]
      },
      {
        heading: "২. Past Tense-এ 'Do' Verb-এর ব্যবহার",
        content: "অতীত কালের চারটি রূপে 'Do' verb-এর ব্যবহার:",
        examples: [
          { en: "I did it.", bn: "আমি ইহা করেছিলাম। (Past Indefinite)" },
          { en: "I was doing it.", bn: "আমি ইহা করছিলাম। (Past Continuous)" },
          { en: "I had done it before he came.", bn: "সে আসার আগে আমি ইহা করেছিলাম। (Past Perfect)" },
          { en: "I had been doing it before he came.", bn: "সে আসার আগে আমি ইহা করছিলাম। (Past Perfect Continuous)" }
        ]
      },
      {
        heading: "৩. Future Tense-এ 'Do' Verb-এর ব্যবহার",
        content: "ভবিষ্যৎ কালের চারটি রূপে 'Do' verb-এর ব্যবহার:",
        examples: [
          { en: "I shall do it.", bn: "আমি ইহা করব। (Future Indefinite)" },
          { en: "I shall be doing it.", bn: "আমি ইহা করতে থাকব। (Future Continuous)" },
          { en: "I shall have done it before he comes.", bn: "সে আসার আগে আমি ইহা করে ফেলব। (Future Perfect)" },
          { en: "I shall have been doing it before he comes.", bn: "সে আসার আগ পর্যন্ত আমি ইহা করতে থাকব। (Future Perfect Continuous)" }
        ]
      }
    ]
  },

  {
    id: 18,
    title: "The use of tense in different sentences",
    sections: [
      {
        heading: "অধ্যায় ১৮: The use of tense in different sentences",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 19,
    title: "Present tense এ 'Be' verb এর ব্যবহার",
    sections: [
      {
        heading: "অধ্যায় ১৯: Present tense এ 'Be' verb এর ব্যবহার",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 20,
    title: "Past tense এ 'Be' verb এর ব্যবহার",
    sections: [
      {
        heading: "অধ্যায় ২০: Past tense এ 'Be' verb এর ব্যবহার",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 21,
    title: "Future tense এ 'Be' verb এর ব্যবহার",
    sections: [
      {
        heading: "অধ্যায় ২১: Future tense এ 'Be' verb এর ব্যবহার",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 22,
    title: "Present tense এ 'have' verb এর ব্যবহার",
    sections: [
      {
        heading: "অধ্যায় ২২: Present tense এ 'have' verb এর ব্যবহার",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 23,
    title: "Past tense এ 'have' verb এর ব্যবহার",
    sections: [
      {
        heading: "অধ্যায় ২৩: Past tense এ 'have' verb এর ব্যবহার",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 24,
    title: "Future tense এ 'have' verb এর ব্যবহার",
    sections: [
      {
        heading: "অধ্যায় ২৪: Future tense এ 'have' verb এর ব্যবহার",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 25,
    title: "Sequence of tense",
    sections: [
      {
        heading: "অধ্যায় ২৫: Sequence of tense",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 26,
    title: "Use of tenses in active and passive voice",
    sections: [
      {
        heading: "অধ্যায় ২৬: Use of tenses in active and passive voice",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  },
  {
    id: 27,
    title: "Conjunction of verb",
    sections: [
      {
        heading: "অধ্যায় ২৭: Conjunction of verb",
        content: "বইয়ের লেখা এখানে যুক্ত করা হবে।"
      }
    ]
  }
];