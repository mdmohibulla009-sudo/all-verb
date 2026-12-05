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
        heading: "বাক্যের ৪টি ধরন ও মূল গঠন সূত্র",
        content: "যেকোনো Tense-এ আমরা মূলত ৪ ধরনের বাক্য ব্যবহার করি:\n১. Affirmative (হ্যাঁ-বোধক): He goes. (সে যায়।)\n২. Negative (না-বোধক): He does not go. (সে যায় না।)\n৩. Interrogative (প্রশ্নবোধক): Does he go? (সে কি যায়?)\n৪. Negative-Interrogative (না-প্রশ্নবোধক): Does he not go? (সে কি যায় না?)\n\nবাক্য বদলানোর জাদুকরী নিয়ম (Golden Rules):\n• Negative করতে হলে: Auxiliary Verb (am, is, are, was, were, have, has, had, shall, will, do, does, did)-এর ঠিক পরে 'not' বসাতে হয়। যেমন: He does not go.\n• Interrogative করতে হলে: Auxiliary Verb-টিকে সবার আগে অর্থাৎ Subject-এর পূর্বে নিয়ে আসতে হয় এবং শেষে (?) চিহ্ন দিতে হয়। যেমন: Does he go?\n• Negative-Interrogative-এ 'not' বসানোর বিশেষ নিয়ম (খুবই গুরুত্বপূর্ণ): Subject যদি Pronoun (I, we, you, he, she, they) হয়, তবে 'not' তার পরে বসে (যেমন: Does he not go?)। কিন্তু Subject যদি কোনো Noun বা নাম (Rahim, boy, cows) হয়, তবে 'not' তার পূর্বে বসে (যেমন: Does not the boy go?)।",
        formula: "Negative: Sub + Aux + not + Verb | Interrogative: Aux + Sub + Verb?"
      },
      {
        heading: "১. Present Indefinite Tense-এর ব্যবহার",
        content: "এই Tense-এ কোনো সাহায্যকারী ক্রিয়া (Auxiliary Verb) থাকে না, তাই Negative ও Interrogative করতে 'do' বা 'does' আনতে হয়। মনে রাখবে, 'does' বসলে মূল Verb-এর শেষের 's/es' উঠে যায়।",
        examples: [
          { en: "He goes to school.", bn: "সে স্কুলে যায়। (Affirmative)" },
          { en: "He does not go to school.", bn: "সে স্কুলে যায় না। (Negative)" },
          { en: "Does he go to school?", bn: "সে কি স্কুলে যায়? (Interrogative)" },
          { en: "Does he not go to school?", bn: "সে কি স্কুলে যায় না? (Pronoun 'he'-এর পরে not)" },
          { en: "Does not the boy go to school?", bn: "বালকটি কি স্কুলে যায় না? (Noun 'the boy'-এর পূর্বে not)" }
        ]
      },
      {
        heading: "২. Present Continuous Tense-এর ব্যবহার",
        content: "এখানে am, is, are-এর পরে 'not' বসিয়ে Negative এবং এদেরকে বাক্যের শুরুতে এনে Interrogative করা হয়।",
        examples: [
          { en: "He is writing a letter.", bn: "সে চিঠি লিখছে। (Affirmative)" },
          { en: "He is not writing a letter.", bn: "সে চিঠি লিখছে না। (Negative)" },
          { en: "Is he writing a letter?", bn: "সে কি চিঠি লিখছে? (Interrogative)" },
          { en: "Is he not singing?", bn: "সে কি গান গাইছে না? (Pronoun-এর পরে not)" },
          { en: "Is not Jadu fishing in the river?", bn: "যদু কি নদীতে মাছ ধরছে না? (Noun-এর পূর্বে not)" }
        ]
      },
      {
        heading: "৩. Present Perfect Tense-এর ব্যবহার",
        content: "এখানে have বা has-এর পরে 'not' বসিয়ে Negative এবং এদেরকে Subject-এর আগে এনে Interrogative করা হয়।",
        examples: [
          { en: "I have eaten rice.", bn: "আমি ভাত খেয়েছি। (Affirmative)" },
          { en: "I have not eaten rice.", bn: "আমি ভাত খাইনি। (Negative)" },
          { en: "Have I eaten rice?", bn: "আমি কি ভাত খেয়েছি? (Interrogative)" },
          { en: "Has he not written a letter?", bn: "সে কি চিঠি লেখেনি? (Pronoun-এর পরে not)" },
          { en: "Have not the boys done the sums?", bn: "ছেলেরা কি অঙ্ক কষেনি? (Noun-এর পূর্বে not)" }
        ]
      },
      {
        heading: "৪. Present Perfect Continuous Tense-এর ব্যবহার",
        content: "এখানে 'have' বা 'has'-এর ঠিক পরে 'not' বসে (been-এর আগে)।",
        examples: [
          { en: "He has been reading for two hours.", bn: "সে দুই ঘণ্টা ধরে পড়ছে। (Affirmative)" },
          { en: "He has not been reading for two hours.", bn: "সে দুই ঘণ্টা ধরে পড়ছে না। (Negative)" },
          { en: "Has he been reading for two hours?", bn: "সে কি দুই ঘণ্টা ধরে পড়ছে? (Interrogative)" },
          { en: "Has he not been reading since morning?", bn: "সে কি সকাল থেকে পড়ছে না? (Negative-Interrogative)" }
        ]
      },
      {
        heading: "৫. Past Indefinite Tense-এর ব্যবহার",
        content: "এই Tense-কে Negative করতে Verb-এর আগে 'did not' বসে এবং Interrogative করতে বাক্যের শুরুতে 'Did' বসে। মনে রাখবে, 'did' বসলে মূল Verb-টি আর Past রূপে থাকে না, Present রূপে (V1) ফিরে আসে।",
        examples: [
          { en: "Madhu went to Kolkata.", bn: "মধু কলকাতা গিয়েছিল। (Affirmative)" },
          { en: "Madhu did not go to Kolkata.", bn: "মধু কলকাতা যায়নি। (Negative — went বদলে go হয়েছে)" },
          { en: "Did Madhu go to Kolkata?", bn: "মধু কি কলকাতা গিয়েছিল? (Interrogative)" },
          { en: "Did he not come home yesterday?", bn: "সে কি গতকাল বাড়ি আসেনি? (Pronoun-এর পরে not)" },
          { en: "Did not the boys learn their lessons?", bn: "বালকেরা কি তাদের পড়া শেখেনি? (Noun-এর পূর্বে not)" }
        ]
      },
      {
        heading: "৬. Past Continuous Tense-এর ব্যবহার",
        content: "এখানে was বা were-এর পরে 'not' বসিয়ে Negative এবং এদেরকে বাক্যের শুরুতে এনে Interrogative করা হয়।",
        examples: [
          { en: "He was reading a book.", bn: "সে একটি বই পড়ছিল। (Affirmative)" },
          { en: "He was not reading a book.", bn: "সে একটি বই পড়ছিল না। (Negative)" },
          { en: "Was he reading a book?", bn: "সে কি একটি বই পড়ছিল? (Interrogative)" },
          { en: "Were they not going to school?", bn: "তারা কি স্কুলে যাচ্ছিল না? (Pronoun-এর পরে not)" },
          { en: "Were not the cows grazing?", bn: "গরুগুলো কি চরছিল না? (Noun-এর পূর্বে not)" }
        ]
      },
      {
        heading: "৭. Past Perfect Tense-এর ব্যবহার",
        content: "এখানে 'had'-এর পরে 'not' বসিয়ে Negative এবং 'Had'-কে বাক্যের শুরুতে এনে Interrogative করা হয়।",
        examples: [
          { en: "The patient had died before the doctor came.", bn: "ডাক্তার আসার আগে রোগী মারা গিয়েছিল। (Affirmative)" },
          { en: "The patient had not died before the doctor came.", bn: "ডাক্তার আসার আগে রোগী মারা যায়নি। (Negative)" },
          { en: "Had the train started before you reached?", bn: "তুমি পৌঁছানোর আগেই কি ট্রেন ছেড়ে দিয়েছিল? (Interrogative)" },
          { en: "Had not the train started before you reached?", bn: "তুমি পৌঁছানোর আগে কি ট্রেন ছাড়েনি? (Negative-Interrogative)" }
        ]
      },
      {
        heading: "৮. Past Perfect Continuous Tense-এর ব্যবহার",
        content: "এখানে 'had'-এর ঠিক পরে 'not' বসে (been-এর আগে)।",
        examples: [
          { en: "They had been playing before he came.", bn: "সে আসার আগে তারা খেলছিল। (Affirmative)" },
          { en: "They had not been playing before he came.", bn: "সে আসার আগে তারা খেলছিল না। (Negative)" },
          { en: "Had they been playing before he came?", bn: "সে আসার আগে তারা কি খেলছিল? (Interrogative)" },
          { en: "Had they not been playing before he came?", bn: "সে আসার আগে তারা কি খেলছিল না? (Negative-Interrogative)" }
        ]
      },
      {
        heading: "৯. Future Indefinite Tense-এর ব্যবহার",
        content: "এখানে shall বা will-এর পরে 'not' বসিয়ে Negative এবং এদেরকে বাক্যের শুরুতে এনে Interrogative করা হয়।\n\nবিশেষ টিপস: প্রশ্নবোধক বাক্যে 'I' বা 'We'-এর সাথে সাধারণত 'Shall' এবং 'You, He, She, They'-এর সাথে 'Will' ব্যবহার করাই সবচেয়ে প্রচলিত ও সহজ নিয়ম।",
        examples: [
          { en: "I shall go home tomorrow.", bn: "আমি আগামীকাল বাড়ি যাব। (Affirmative)" },
          { en: "I shall not go home tomorrow.", bn: "আমি আগামীকাল বাড়ি যাব না। (Negative)" },
          { en: "Shall I go home?", bn: "আমি কি বাড়ি যাব? (Interrogative)" },
          { en: "Will they come here?", bn: "তারা কি এখানে আসবে? (Interrogative)" },
          { en: "Will not Kamala come here tomorrow?", bn: "কমলা কি আগামীকাল এখানে আসবে না? (Noun-এর পূর্বে not)" }
        ]
      },
      {
        heading: "১০. Future Continuous Tense-এর ব্যবহার",
        content: "এখানে 'shall' বা 'will'-এর ঠিক পরে 'not' বসে (be-এর আগে)।\n\nসময় মনে রাখার টিপস: রাত ১২টা থেকে দুপুর ১২টা পর্যন্ত সময়কে a.m. এবং দুপুর ১২টা থেকে রাত ১২টা পর্যন্ত সময়কে p.m. বলে।",
        examples: [
          { en: "Anjali will be sleeping then.", bn: "অঞ্জলি তখন ঘুমাতে থাকবে। (Affirmative)" },
          { en: "I shall not be reading at night.", bn: "আমি রাতে পড়তে থাকব না। (Negative)" },
          { en: "Will he be doing sums till 4 p.m.?", bn: "সে কি বিকেল ৪টা পর্যন্ত অঙ্ক কষতে থাকবে? (Interrogative)" },
          { en: "Will they not be reading at night?", bn: "তারা কি রাতে পড়তে থাকবে না? (Negative-Interrogative)" }
        ]
      },
      {
        heading: "১১. Future Perfect Tense-এর ব্যবহার",
        content: "এখানে 'shall' বা 'will'-এর ঠিক পরে 'not' বসে (have-এর আগে)।",
        examples: [
          { en: "We shall have reached home before the sun sets.", bn: "সূর্যাস্তের আগে আমরা বাড়ি পৌঁছে যাব। (Affirmative)" },
          { en: "The rain will not have started before we reach.", bn: "আমরা পৌঁছানোর আগে বৃষ্টি শুরু হবে না। (Negative)" },
          { en: "Shall we have reached there by that time?", bn: "আমরা কি ততক্ষণে সেখানে পৌঁছে যাব? (Interrogative)" },
          { en: "Will he not have come before the clock strikes five?", bn: "ঘড়িতে পাঁচটা বাজার আগে কি সে আসবে না? (Negative-Interrogative)" }
        ]
      },
      {
        heading: "১২. Future Perfect Continuous Tense-এর ব্যবহার",
        content: "এখানে 'shall' বা 'will'-এর ঠিক পরে 'not' বসে (have been-এর আগে)।",
        examples: [
          { en: "We shall have been playing before you come.", bn: "তুমি আসার আগে আমরা খেলতে থাকব। (Affirmative)" },
          { en: "We shall not have been playing before you come.", bn: "তুমি আসার আগে আমরা খেলতে থাকব না। (Negative)" },
          { en: "Shall we have been playing before you come?", bn: "তুমি আসার আগে আমরা কি খেলতে থাকব? (Interrogative)" },
          { en: "Will she not have been reading for two hours?", bn: "সে কি দুই ঘণ্টা ধরে পড়তে থাকবে না? (Negative-Interrogative)" }
        ]
      },
      {
        heading: "অনুশীলনী (Exercise): নিজে নিজে ইংরেজি করো",
        content: "এবার নিচের বাংলা বাক্যগুলো দেখে Negative, Interrogative বা Negative-Interrogative নিয়ম মেনে নিজে নিজে ইংরেজিতে অনুবাদ করো:\n\n১. সে (ছেলে) প্রতিদিন চা পান করে না।\n২. তুমি কি এখন বই পড়ছ?\n৩. রহিম কি আজ স্কুলে যায়নি?\n৪. তারা গতকাল ফুটবল খেলেনি।\n৫. মেয়েটি কি গান গাইছিল না?\n৬. আমি আগামীকাল বাজারে যাব না।\n৭. তুমি কি আমাকে সাহায্য করবে?\n৮. পাখিরা কি আকাশে উড়ছে না?\n৯. ডাক্তার আসার আগে কি রোগীটি মারা যায়নি?\n১০. সে (মেয়ে) দুই ঘণ্টা ধরে পড়ছে না।"
      }
    ]
  },
  {
    id: 19,
    title: "Present tense এ 'Be' verb এর ব্যবহার",
    sections: [
      {
        heading: "Present Tense-এ 'Be' Verb কী?",
        content: "বর্তমান কালে কোনো কিছু 'হওয়া' বা কোথাও 'থাকা/আছা' বোঝাতে মূল ক্রিয়া হিসেবে 'Be' verb ব্যবহৃত হয়। Present Tense-এ 'Be' verb-এর তিনটি রূপ রয়েছে: am, is, are।\n\nকোথায় কোনটি বসবে?\n• I-এর সাথে: am বসে (I am = আমি হই বা আছি)\n• He, She, It এবং যেকোনো একটি নাম (Singular)-এর সাথে: is বসে (He is = সে হয় বা আছে)\n• We, You, They এবং একের বেশি নাম (Plural)-এর সাথে: are বসে (They are = তারা হয় বা আছে)\n\nমনে রাখার টিপস: বাংলা বাক্যে অনেক সময় 'হই, হয়, হও' কথাগুলো উহ্য থাকে (যেমন: 'আমি একজন ছাত্র'—এখানে 'হই' উহ্য আছে), কিন্তু ইংরেজি করার সময় অবশ্যই am, is বা are বসাতে হবে।",
        formula: "Subject + am / is / are + Noun / Adjective"
      },
      {
        heading: "১. Affirmative (হ্যাঁ-বোধক বাক্য)",
        content: "সাধারণভাবে কোনো পরিচয় বা অবস্থা বোঝাতে Subject-এর পরে am, is বা are বসে।",
        examples: [
          { en: "I am a student.", bn: "আমি একজন ছাত্র।" },
          { en: "You are kind.", bn: "তুমি দয়ালু।" },
          { en: "He is strong.", bn: "সে বলবান।" },
          { en: "They are honest.", bn: "তারা সৎ।" },
          { en: "I am well.", bn: "আমি ভালো আছি।" },
          { en: "He is in the room.", bn: "সে ঘরে আছে।" }
        ]
      },
      {
        heading: "২. Negative (না-বোধক বাক্য)",
        content: "না-বোধক বাক্য করতে হলে am, is বা are-এর ঠিক পরে 'not' বসাতে হয়।",
        examples: [
          { en: "I am not a student.", bn: "আমি ছাত্র নই।" },
          { en: "You are not kind.", bn: "তুমি দয়ালু নও।" },
          { en: "He is not strong.", bn: "সে বলবান নয়।" },
          { en: "They are not honest.", bn: "তারা সৎ নয়।" },
          { en: "These are not fruits.", bn: "এগুলো ফল নয়।" }
        ]
      },
      {
        heading: "৩. Interrogative (প্রশ্নবোধক বাক্য)",
        content: "প্রশ্নবোধক বাক্য করতে হলে am, is বা are-কে বাক্যের সবার শুরুতে (Subject-এর আগে) নিয়ে আসতে হয়।",
        examples: [
          { en: "Am I a student?", bn: "আমি কি ছাত্র?" },
          { en: "Are you kind?", bn: "তুমি কি দয়ালু?" },
          { en: "Is he strong?", bn: "সে কি বলবান?" },
          { en: "Is Bimal my friend?", bn: "বিমল কি আমার বন্ধু?" },
          { en: "Are these oranges?", bn: "এগুলো কি কমলালেবু?" }
        ]
      },
      {
        heading: "৪. Negative-Interrogative (না-প্রশ্নবোধক বাক্য)",
        content: "এক্ষেত্রে am, is বা are বাক্যের শুরুতে বসে। মনে রাখবে: Subject যদি Pronoun (I, you, he, they) হয় তবে 'not' তার পরে বসে, আর Subject যদি Noun বা নাম (Biren, the man) হয় তবে 'not' তার পূর্বে বসে।",
        examples: [
          { en: "Am I not a student?", bn: "আমি কি ছাত্র নই? (Pronoun-এর পরে not)" },
          { en: "Are you not kind?", bn: "তুমি কি দয়ালু নও?" },
          { en: "Is he not a poet?", bn: "তিনি কি কবি নন?" },
          { en: "Is not Biren strong?", bn: "বীরেন কি বলবান নয়? (Noun-এর পূর্বে not)" }
        ]
      }
    ]
  },
  {
    id: 20,
    title: "Past tense এ 'Be' verb এর ব্যবহার",
    sections: [
      {
        heading: "Past Tense-এ 'Be' Verb কী?",
        content: "অতীত কালে কেউ কিছু 'ছিল' বা কোথাও 'উপস্থিত ছিল' বোঝাতে মূল ক্রিয়া হিসেবে Past Tense-এ 'Be' verb ব্যবহৃত হয়। Past Tense-এ 'Be' verb-এর দুটি রূপ রয়েছে: was এবং were।\n\nকোথায় কোনটি বসবে?\n• I, He, She, It এবং যেকোনো একটি নাম (Singular)-এর সাথে: was বসে (I was = আমি ছিলাম, He was = সে ছিল)\n• We, You, They এবং একের বেশি নাম (Plural)-এর সাথে: were বসে (We were = আমরা ছিলাম, You were = তুমি ছিলে বা তোমরা ছিলে)",
        formula: "Subject + was / were + Noun / Adjective"
      },
      {
        heading: "১. Affirmative (হ্যাঁ-বোধক বাক্য)",
        content: "অতীতের কোনো পরিচয় বা অবস্থা বোঝাতে Subject-এর পরে was বা were বসে।",
        examples: [
          { en: "I was a student.", bn: "আমি একজন ছাত্র ছিলাম।" },
          { en: "You were kind.", bn: "তুমি দয়ালু ছিলে।" },
          { en: "He was strong.", bn: "সে বলবান ছিল।" },
          { en: "They were honest.", bn: "তারা সৎ ছিল।" },
          { en: "He was in the room.", bn: "সে ঘরে ছিল।" }
        ]
      },
      {
        heading: "২. Negative (না-বোধক বাক্য)",
        content: "না-বোধক বাক্য করতে হলে was বা were-এর ঠিক পরে 'not' বসাতে হয়।",
        examples: [
          { en: "I was not a student.", bn: "আমি ছাত্র ছিলাম না।" },
          { en: "You were not kind.", bn: "তুমি দয়ালু ছিলে না।" },
          { en: "He was not strong.", bn: "সে বলবান ছিল না।" },
          { en: "They were not honest.", bn: "তারা সৎ ছিল না।" }
        ]
      },
      {
        heading: "৩. Interrogative (প্রশ্নবোধক বাক্য)",
        content: "প্রশ্নবোধক বাক্য করতে হলে was বা were-কে বাক্যের সবার শুরুতে (Subject-এর আগে) নিয়ে আসতে হয়।",
        examples: [
          { en: "Was I a student?", bn: "আমি কি ছাত্র ছিলাম?" },
          { en: "Were you kind?", bn: "তুমি কি দয়ালু ছিলে?" },
          { en: "Was he strong?", bn: "সে কি বলবান ছিল?" },
          { en: "Was Bimal my friend?", bn: "বিমল কি আমার বন্ধু ছিল?" }
        ]
      },
      {
        heading: "৪. Negative-Interrogative (না-প্রশ্নবোধক বাক্য)",
        content: "এক্ষেত্রে was বা were বাক্যের শুরুতে বসে। আগের মতোই Pronoun-এর পরে এবং Noun-এর পূর্বে 'not' বসে।",
        examples: [
          { en: "Was I not a student?", bn: "আমি কি ছাত্র ছিলাম না? (Pronoun-এর পরে not)" },
          { en: "Were you not kind?", bn: "তুমি কি দয়ালু ছিলে না?" },
          { en: "Was he not a poet?", bn: "তিনি কি কবি ছিলেন না?" },
          { en: "Was not Biren strong?", bn: "বীরেন কি বলবান ছিল না? (Noun-এর পূর্বে not)" }
        ]
      }
    ]
  },
  {
    id: 21,
    title: "Future tense এ 'Be' verb এর ব্যবহার",
    sections: [
      {
        heading: "Future Tense-এ 'Be' Verb কী?",
        content: "ভবিষ্যৎ কালে কেউ কিছু 'হবে' বা কোথাও 'থাকবে' বোঝাতে Future Tense-এ 'Be' verb ব্যবহৃত হয়। Future Tense-এ 'Be' verb-এর রূপ দুটি: shall be এবং will be।\n\nকোথায় কোনটি বসবে?\n• প্রথাগত নিয়মে First Person (I, We)-এর সাথে 'shall be' এবং বাকি সব ক্ষেত্রে (You, He, She, It, They) 'will be' বসে।\n• তবে আধুনিক ইংরেজিতে সব Subject-এর সাথেই নির্দ্বিধায় 'will be' ব্যবহার করা হয়।",
        formula: "Subject + shall be / will be + Noun / Adjective"
      },
      {
        heading: "১. Affirmative (হ্যাঁ-বোধক বাক্য)",
        content: "ভবিষ্যতের কোনো পরিচয় বা অবস্থা বোঝাতে Subject-এর পরে shall be বা will be বসে।",
        examples: [
          { en: "I shall be a doctor.", bn: "আমি একজন ডাক্তার হব।" },
          { en: "You will be happy.", bn: "তুমি সুখী হবে।" },
          { en: "He will be strong.", bn: "সে বলবান হবে।" },
          { en: "They will be honest.", bn: "তারা সৎ হবে।" },
          { en: "He will be in the room.", bn: "সে ঘরে থাকবে।" }
        ]
      },
      {
        heading: "২. Negative (না-বোধক বাক্য)",
        content: "না-বোধক বাক্য করতে হলে 'shall' বা 'will'-এর ঠিক পরে 'not' বসাতে হয় (অর্থাৎ shall not be বা will not be)।",
        examples: [
          { en: "I shall not be a doctor.", bn: "আমি ডাক্তার হব না।" },
          { en: "You will not be happy.", bn: "তুমি সুখী হবে না।" },
          { en: "He will not be strong.", bn: "সে বলবান হবে না।" },
          { en: "They will not be late.", bn: "তাদের দেরি হবে না।" }
        ]
      },
      {
        heading: "৩. Interrogative (প্রশ্নবোধক বাক্য)",
        content: "প্রশ্নবোধক বাক্য করতে হলে শুধু 'Shall' বা 'Will'-কে বাক্যের শুরুতে আনতে হয় এবং 'be' আগের জায়গাতেই (Subject-এর পরে) থাকে।",
        examples: [
          { en: "Shall I be a doctor?", bn: "আমি কি ডাক্তার হব?" },
          { en: "Will you be happy?", bn: "তুমি কি সুখী হবে?" },
          { en: "Will he be strong?", bn: "সে কি বলবান হবে?" },
          { en: "Will Bimal be my friend?", bn: "বিমল কি আমার বন্ধু হবে?" }
        ]
      },
      {
        heading: "৪. Negative-Interrogative (না-প্রশ্নবোধক বাক্য)",
        content: "এক্ষেত্রে Shall বা Will বাক্যের শুরুতে বসে, তারপর Subject ও 'not' (Noun হলে আগে, Pronoun হলে পরে) এবং সবশেষে 'be' বসে।",
        examples: [
          { en: "Shall I not be a doctor?", bn: "আমি কি ডাক্তার হব না? (Pronoun-এর পরে not)" },
          { en: "Will you not be happy?", bn: "তুমি কি সুখী হবে না?" },
          { en: "Will he not be present?", bn: "সে কি উপস্থিত থাকবে না?" },
          { en: "Will not Biren be strong?", bn: "বীরেন কি বলবান হবে না? (Noun-এর পূর্বে not)" }
        ]
      }
    ]
  },

  {
    id: 22,
    title: "Present tense এ 'have' verb এর ব্যবহার",
    sections: [
      {
        heading: "Present Tense-এ 'Have' Verb কী?",
        content: "বর্তমান কালে কারো অধিকারে কোনো কিছু 'আছে' বোঝাতে মূল ক্রিয়া হিসেবে 'have' বা 'has' বসে।\n\nকোথায় have এবং কোথায় has বসবে?\n• I, We, You, They এবং Plural Subject-এর সাথে: have বসে (I have = আমার আছে)।\n• He, She, It এবং যেকোনো একটি নাম (Singular)-এর সাথে: has বসে (He has = তার আছে)।",
        formula: "Subject + have / has + Noun (যার অধিকারে আছে)"
      },
      {
        heading: "১. Affirmative (হ্যাঁ-বোধক বাক্য)",
        content: "কারো কোনো কিছু আছে বোঝাতে Subject-এর পরে have বা has বসে।",
        examples: [
          { en: "I have a pen.", bn: "আমার একটি কলম আছে।" },
          { en: "We have a house.", bn: "আমাদের একটি বাড়ি আছে।" },
          { en: "You have a watch.", bn: "তোমার একটি ঘড়ি আছে।" },
          { en: "He has a ring.", bn: "তার একটি আংটি আছে।" },
          { en: "Jadu has a cap.", bn: "যদুর একটি টুপি আছে।" }
        ]
      },
      {
        heading: "২. Negative (না-বোধক বাক্য — প্রথাগত ও আধুনিক নিয়ম)",
        content: "না-বোধক বাক্য দুইভাবে করা যায়:\n• প্রথাগত নিয়ম: have বা has-এর পরে 'no' বসে (তখন a/an বসে না)। তবে 'not' বসালে তার পরে a/an বসে। যেমন: I have no pen অথবা I have not a pen।\n• আধুনিক ও সবচেয়ে প্রচলিত নিয়ম: বর্তমানে স্পোকেন ও মডার্ন ইংরেজিতে 'do not have' (don't have) বা 'does not have' (doesn't have) ব্যবহার করা সবচেয়ে বেশি জনপ্রিয়। যেমন: I do not have a pen, He does not have a ring।",
        examples: [
          { en: "I have no pen.", bn: "আমার কলম নেই। (প্রথাগত নিয়ম)" },
          { en: "I do not have a pen.", bn: "আমার একটি কলম নেই। (আধুনিক ও প্রচলিত নিয়ম)" },
          { en: "He has no ring.", bn: "তার আংটি নেই। (প্রথাগত নিয়ম)" },
          { en: "He does not have a ring.", bn: "তার একটি আংটি নেই। (আধুনিক নিয়ম)" },
          { en: "Jadu has not a cap.", bn: "যদুর একটি টুপি নেই।" }
        ]
      },
      {
        heading: "৩. Interrogative (প্রশ্নবোধক বাক্য)",
        content: "প্রশ্নবোধক বাক্যও দুইভাবে করা যায়:\n• প্রথাগত নিয়ম: Have বা Has-কে বাক্যের শুরুতে বসিয়ে (যেমন: Have I a pen?)।\n• আধুনিক নিয়ম: বাক্যের শুরুতে Do বা Does বসিয়ে মূল Verb হিসেবে 'have' রাখা (যেমন: Do you have a watch?, Does he have a ring?)।",
        examples: [
          { en: "Have I a pen?", bn: "আমার কি একটি কলম আছে? (প্রথাগত নিয়ম)" },
          { en: "Do you have a watch?", bn: "তোমার কি একটি ঘড়ি আছে? (আধুনিক নিয়ম)" },
          { en: "Has he a ring?", bn: "তার কি একটি আংটি আছে? (প্রথাগত নিয়ম)" },
          { en: "Does Jadu have a cap?", bn: "যদুর কি একটি টুপি আছে? (আধুনিক নিয়ম)" }
        ]
      },
      {
        heading: "৪. Negative-Interrogative (না-প্রশ্নবোধক বাক্য)",
        content: "প্রথাগত নিয়মে Have/Has শুরুতে বসে এবং Pronoun-এর পরে 'no/not' আর Noun-এর পূর্বে 'not' বসে। আধুনিক ইংরেজিতে Do/Does শুরুতে এনেও এটি করা যায়।",
        examples: [
          { en: "Have I no pen?", bn: "আমার কি কলম নেই? (Pronoun-এর পরে no)" },
          { en: "Has he not a ring?", bn: "তার কি একটি আংটি নেই?" },
          { en: "Has not Jadu a cap?", bn: "যদুর কি টুপি নেই? (Noun-এর পূর্বে not)" },
          { en: "Do they not have an umbrella?", bn: "তাদের কি একটি ছাতা নেই? (আধুনিক নিয়ম)" }
        ]
      },
      {
        heading: "অনুশীলনী (Practice): নিজে নিজে ইংরেজি করো",
        content: "নিচের বাংলা বাক্যগুলো প্রথাগত অথবা আধুনিক—যেকোনো নিয়মে ইংরেজিতে অনুবাদ করো:\n\n১. আমাদের একটি সুন্দর বাগান আছে।\n২. গরুর চারটি পা আছে।\n৩. তার কোনো শত্রু নেই।\n৪. রামের কি দুটি কলম আছে?\n৫. হেনার কি পুতুল নেই?"
      }
    ]
  },
  {
    id: 23,
    title: "Past tense এ 'have' verb এর ব্যবহার",
    sections: [
      {
        heading: "Past Tense-এ 'Have' Verb কী?",
        content: "অতীত কালে কারো অধিকারে কোনো কিছু 'ছিল' বোঝাতে মূল ক্রিয়া হিসেবে 'had' বসে। সব Person ও Number-এর ক্ষেত্রেই (I, We, You, He, She, They) শুধু 'had' ব্যবহৃত হয়।",
        formula: "Subject + had + Noun (যার অধিকারে ছিল)"
      },
      {
        heading: "১. Affirmative (হ্যাঁ-বোধক বাক্য)",
        content: "অতীতে কারো কোনো কিছু ছিল বোঝাতে Subject-এর পরে 'had' বসে।",
        examples: [
          { en: "I had a pen.", bn: "আমার একটি কলম ছিল।" },
          { en: "We had a house.", bn: "আমাদের একটি বাড়ি ছিল।" },
          { en: "He had a ring.", bn: "তার একটি আংটি ছিল।" },
          { en: "They had a garden.", bn: "তাদের একটি বাগান ছিল।" }
        ]
      },
      {
        heading: "২. Negative (না-বোধক বাক্য — প্রথাগত ও আধুনিক নিয়ম)",
        content: "অতীতের না-বোধক বাক্যও দুইভাবে করা যায়:\n• প্রথাগত নিয়ম: 'had'-এর পরে 'no' বা 'not a' বসিয়ে (যেমন: I had no pen)।\n• আধুনিক ও প্রচলিত নিয়ম: বর্তমানে 'did not have' (didn't have) ব্যবহার করাই সবচেয়ে সহজ ও জনপ্রিয় (যেমন: I did not have a pen)।",
        examples: [
          { en: "I had no pen.", bn: "আমার কলম ছিল না। (প্রথাগত নিয়ম)" },
          { en: "I did not have a pen.", bn: "আমার একটি কলম ছিল না। (আধুনিক নিয়ম)" },
          { en: "He had no ring.", bn: "তার আংটি ছিল না। (প্রথাগত নিয়ম)" },
          { en: "He did not have a ring.", bn: "তার একটি আংটি ছিল না। (আধুনিক নিয়ম)" }
        ]
      },
      {
        heading: "৩. Interrogative (প্রশ্নবোধক বাক্য)",
        content: "প্রথাগত নিয়মে 'Had' বাক্যের শুরুতে বসে, আর আধুনিক নিয়মে বাক্যের শুরুতে 'Did' বসে এবং মূল Verb হিসেবে 'have' থাকে।",
        examples: [
          { en: "Had I a pen?", bn: "আমার কি একটি কলম ছিল? (প্রথাগত নিয়ম)" },
          { en: "Did you have a watch?", bn: "তোমার কি একটি ঘড়ি ছিল? (আধুনিক নিয়ম)" },
          { en: "Had Jadu a cap?", bn: "যদুর কি একটি টুপি ছিল? (প্রথাগত নিয়ম)" },
          { en: "Did Jadu have a cap?", bn: "যদুর কি একটি টুপি ছিল? (আধুনিক নিয়ম)" }
        ]
      },
      {
        heading: "৪. Negative-Interrogative (না-প্রশ্নবোধক বাক্য)",
        content: "প্রথাগত নিয়মে Had শুরুতে বসে এবং Pronoun-এর পরে no/not ও Noun-এর পূর্বে not বসে। আধুনিক নিয়মে Did শুরুতে এনেও করা যায়।",
        examples: [
          { en: "Had I no pen?", bn: "আমার কি কলম ছিল না? (Pronoun-এর পরে no)" },
          { en: "Had not Jadu a cap?", bn: "যদুর কি টুপি ছিল না? (Noun-এর পূর্বে not)" },
          { en: "Did they not have a horse?", bn: "তাদের কি একটি ঘোড়া ছিল না? (আধুনিক নিয়ম)" }
        ]
      },
      {
        heading: "অনুশীলনী (Practice): নিজে নিজে ইংরেজি করো",
        content: "নিচের বাংলা বাক্যগুলো ইংরেজিতে অনুবাদ করো:\n\n১. আমার একটি লাল সাইকেল ছিল।\n২. তাদের কোনো টাকা ছিল না।\n৩. তোমার কি একটি ঘড়ি ছিল?\n৪. রামের কি বই ছিল না?\n৫. আমাদের গ্রামে একটি পুকুর ছিল।"
      }
    ]
  },
  {
    id: 24,
    title: "Future tense এ 'have' verb এর ব্যবহার",
    sections: [
      {
        heading: "Future Tense-এ 'Have' Verb কী?",
        content: "ভবিষ্যৎ কালে কারো অধিকারে কোনো কিছু 'থাকবে' বোঝাতে 'shall have' বা 'will have' বসে।\n\n• প্রথাগত নিয়মে First Person (I, We)-এর সাথে 'shall have' এবং বাকি সব ক্ষেত্রে 'will have' বসে।\n• তবে আধুনিক ইংরেজিতে সব Subject-এর সাথেই নির্দ্বিধায় 'will have' ব্যবহার করা হয়।",
        formula: "Subject + shall have / will have + Noun (যার অধিকারে থাকবে)"
      },
      {
        heading: "১. Affirmative (হ্যাঁ-বোধক বাক্য)",
        content: "ভবিষ্যতে কারো কোনো কিছু থাকবে বোঝাতে Subject-এর পরে shall have বা will have বসে।",
        examples: [
          { en: "I shall have a car.", bn: "আমার একটি গাড়ি থাকবে। (প্রথাগত নিয়ম)" },
          { en: "I will have a car.", bn: "আমার একটি গাড়ি থাকবে। (আধুনিক নিয়ম)" },
          { en: "You will have a nice house.", bn: "তোমার একটি সুন্দর বাড়ি থাকবে।" },
          { en: "He will have a lot of money.", bn: "তার অনেক টাকা থাকবে।" }
        ]
      },
      {
        heading: "২. Negative (না-বোধক বাক্য)",
        content: "না-বোধক বাক্য করতে হলে 'shall' বা 'will'-এর ঠিক পরে 'not' বসাতে হয় (অর্থাৎ shall not have বা will not have)।",
        examples: [
          { en: "I shall not have time tomorrow.", bn: "আগামীকাল আমার সময় থাকবে না।" },
          { en: "He will not have any problem.", bn: "তার কোনো সমস্যা থাকবে না।" },
          { en: "They will not have a house.", bn: "তাদের কোনো বাড়ি থাকবে না।" }
        ]
      },
      {
        heading: "৩. Interrogative (প্রশ্নবোধক বাক্য)",
        content: "প্রশ্নবোধক বাক্য করতে হলে শুধু 'Shall' বা 'Will'-কে বাক্যের শুরুতে আনতে হয় এবং 'have' Subject-এর পরেই থাকে।",
        examples: [
          { en: "Shall I have a chance?", bn: "আমার কি একটি সুযোগ থাকবে?" },
          { en: "Will you have time tomorrow?", bn: "আগামীকাল কি তোমার সময় থাকবে?" },
          { en: "Will he have a laptop?", bn: "তার কি একটি ল্যাপটপ থাকবে?" }
        ]
      },
      {
        heading: "৪. Negative-Interrogative (না-প্রশ্নবোধক বাক্য)",
        content: "এক্ষেত্রে Shall বা Will বাক্যের শুরুতে বসে, তারপর Subject ও 'not' (Pronoun হলে পরে, Noun হলে আগে) এবং এরপর 'have' বসে।",
        examples: [
          { en: "Will you not have time?", bn: "তোমার কি সময় থাকবে না? (Pronoun-এর পরে not)" },
          { en: "Will not Rahim have a job?", bn: "রহিমের কি একটি চাকরি থাকবে না? (Noun-এর পূর্বে not)" }
        ]
      },
      {
        heading: "অনুশীলনী (Practice): নিজে নিজে ইংরেজি করো",
        content: "নিচের বাংলা বাক্যগুলো ইংরেজিতে অনুবাদ করো:\n\n১. আমার একটি কম্পিউটার থাকবে।\n২. তার কোনো দুঃখ থাকবে না।\n৩. আগামীকাল কি তোমাদের ছুটি থাকবে?\n৪. করিমের কি একটি বাগান থাকবে না?\n৫. আমাদের একটি নতুন স্কুল থাকবে।"
      }
    ]
  },

  {
    id: 25,
    title: "Sequence of tense",
    sections: [
      {
        heading: "Sequence of Tense কী? (সহজ ভাষায়)",
        content: "Sequence কথার অর্থ হলো 'পর্যায়ক্রম' বা 'ধারাবাহিকতা'। যখন দুটি ছোট বাক্য একসাথে যুক্ত হয়ে একটি বড় বাক্য তৈরি করে, তখন প্রথম অংশের Tense অনুযায়ী দ্বিতীয় অংশের Tense কীভাবে বসবে—তার নিয়মকেই Sequence of Tense বলে।\n\nশুরুতেই দুটি সহজ শব্দ জেনে নাও:\n১. Principal Clause (প্রধান অংশ): বড় বাক্যের যে অংশটি নিজের অর্থ নিজেই সম্পূর্ণ প্রকাশ করতে পারে। যেমন: 'He said' (সে বলল)।\n২. Subordinate Clause (নির্ভরশীল অংশ): যে অংশটি সম্পূর্ণ অর্থ প্রকাশের জন্য প্রথম অংশের ওপর নির্ভর করে। যেমন: 'that he would go' (যে সে যাবে)।\n\nসহজ কথায়: প্রথম অংশের ক্রিয়ার কালের ওপর ভিত্তি করে দ্বিতীয় অংশের ক্রিয়ার কাল ঠিক করার নিয়মই হলো Sequence of Tense।"
      },
      {
        heading: "নিয়ম ১: প্রথম অংশ Present বা Future Tense হলে",
        content: "বাক্যের প্রথম অংশ (Principal Clause) যদি Present Tense বা Future Tense-এ থাকে, তবে দ্বিতীয় অংশ (Subordinate Clause) অর্থ অনুযায়ী যেকোনো Tense (Present, Past বা Future) হতে পারে। এতে কোনো বাধা নেই।",
        formula: "1st Part (Present / Future) + 2nd Part (যেকোনো Tense)",
        examples: [
          { en: "He says that he goes home.", bn: "সে বলে যে সে বাড়ি যায়। (Present + Present)" },
          { en: "He says that he went home.", bn: "সে বলে যে সে বাড়ি গিয়েছিল। (Present + Past)" },
          { en: "He says that he will go home.", bn: "সে বলে যে সে বাড়ি যাবে। (Present + Future)" },
          { en: "He will say that Madhu went home.", bn: "সে বলবে যে মধু বাড়ি গিয়েছিল। (Future + Past)" },
          { en: "He will say that Jadu has done this.", bn: "সে বলবে যে যদু ইহা করেছে। (Future + Present Perfect)" }
        ]
      },
      {
        heading: "নিয়ম ২: প্রথম অংশ Past Tense হলে (সবচেয়ে গুরুত্বপূর্ণ)",
        content: "বাক্যের প্রথম অংশ (Principal Clause) যদি Past Tense হয়, তবে বাংলা বাক্যে যা-ই থাকুক না কেন, ইংরেজি করার সময় দ্বিতীয় অংশটিকেও অবশ্যই Past Tense করতে হবে।\n\nকীভাবে পরিবর্তন করবে?\n• দ্বিতীয় অংশে Present Indefinite থাকলে তা Past Indefinite (V2) হবে।\n• Present Continuous থাকলে তা Past Continuous (was/were + ing) হবে।\n• Present Perfect থাকলে তা Past Perfect (had + V3) হবে।\n• Future-এর 'shall/will' থাকলে তা বদলে 'would' হবে।",
        formula: "1st Part (Past Tense) + 2nd Part (অবশ্যই Past Tense)",
        examples: [
          { en: "He said that he did the sum.", bn: "সে বলল যে সে অঙ্কটি করে। (বাংলায় 'করে' থাকলেও ইংরেজিতে Past 'did' হয়েছে)" },
          { en: "He said that Jadu was eating rice.", bn: "সে বলল যে যদু ভাত খাচ্ছে। (was eating)" },
          { en: "He said that Bimal had done it.", bn: "সে বলল যে বিমল ইহা করেছে। (had done)" },
          { en: "He said that Jadu would go there.", bn: "সে বলল যে যদু সেখানে যাবে। (will বদলে would হয়েছে)" }
        ]
      },
      {
        heading: "ব্যতিক্রম: চিরন্তন সত্য বা অভ্যাস বোঝালে",
        content: "প্রথম অংশ Past Tense হওয়া সত্ত্বেও দ্বিতীয় অংশটি যদি কোনো চিরন্তন সত্য (Universal Truth) বা প্রতিদিনের অভ্যাস (Habitual Action) বোঝায়, তবে দ্বিতীয় অংশটির কোনো পরিবর্তন হবে না—তা সব সময় Present Indefinite Tense-ই থাকবে। কারণ চিরন্তন সত্য অতীত, বর্তমান ও ভবিষ্যতে সব সময় একই থাকে।",
        examples: [
          { en: "He said that the earth is round.", bn: "সে বলল যে পৃথিবী গোল। (চিরন্তন সত্য — তাই 'is' বসেছে, 'was' নয়)" },
          { en: "He said that his father reads the Geeta everyday.", bn: "সে বলল যে তার বাবা প্রতিদিন গীতা পাঠ করেন। (প্রতিদিনের অভ্যাস — তাই 'reads' বসেছে)" },
          { en: "Everyone says that honesty is the best policy.", bn: "প্রত্যেকে বলে যে সততাই সর্বোৎকৃষ্ট পন্থা।" }
        ]
      },
      {
        heading: "নিয়ম ৩: তুলনা (than/as) বা পরিচয় (who/where) বোঝালে",
        content: "দ্বিতীয় অংশটি যদি তুলনা বোঝাতে 'than' বা 'as' দিয়ে শুরু হয়, অথবা কোনো ব্যক্তি বা জায়গার পরিচয় বোঝাতে 'who' বা 'where' দিয়ে শুরু হয়, তবে প্রথম অংশ Past বা যেকোনো Tense-এ থাকলেও দ্বিতীয় অংশটি অর্থ অনুযায়ী যেকোনো Tense হতে পারে।",
        examples: [
          { en: "Grandmother loved me more than mother loves me.", bn: "মা আমাকে যতটুকু ভালোবাসেন, ঠাকুরমা আমাকে তার চেয়ে বেশি ভালোবাসতেন।" },
          { en: "I know the man who did the work.", bn: "যে লোক কাজটি করেছিল তাকে আমি চিনি।" },
          { en: "I saw the boy yesterday who will come here.", bn: "যে ছেলেটি এখানে আসবে আমি তাকে গতকাল দেখেছিলাম।" },
          { en: "I went to the place where Madhu will live.", bn: "মধু যে স্থানে বাস করবে আমি সেখানে গিয়েছিলাম।" }
        ]
      }
    ]
  },

  {
    id: 26,
    title: "Use of tenses in active and passive voice",
    sections: [
      {
        heading: "Active ও Passive Voice কী এবং পরিবর্তনের সহজ নিয়ম",
        content: "বাক্যে যখন কর্তা (Subject) নিজে কাজটি করে, তখন তাকে Active Voice বলে (যেমন: আমি ভাত খাই)। আর যখন কাজটিকে গুরুত্ব দিয়ে বলা হয় যে কাজটি করা হয়, তখন তাকে Passive Voice বলে (যেমন: ভাত খাওয়া হয় বা আমার দ্বারা ভাত খাওয়া হয়)।\n\nActive থেকে Passive করার ৫টি সহজ ধাপ:\n১. Active বাক্যের Object-টিকে সবার সামনে Subject বানাতে হবে।\n২. Tense ও নতুন Subject অনুযায়ী সঠিক Auxiliary Verb (am, is, are, was, were, been, being ইত্যাদি) বসাতে হবে।\n৩. মূল Verb-টির সব সময় Past Participle রূপ (V3) বসাতে হবে।\n৪. এরপর একটি 'by' (দ্বারা/কর্তৃক) বসাতে হবে।\n৫. Active বাক্যের Subject-টিকে শেষে Object বানিয়ে বসাতে হবে।\n\nSubject থেকে Object হওয়ার পরিবর্তন:\n• I → me | We → us | You → you\n• He → him | She → her | They → them | It → it (আর কোনো নাম থাকলে নামের পরিবর্তন হয় না)।\n\nখুবই গুরুত্বপূর্ণ টিপস (বাস্তব জীবনে ব্যবহার):\nPassive Voice-এ সব সময় 'by + কর্তা' (কার দ্বারা কাজটি হচ্ছে) উল্লেখ করা জরুরি নয়! কাজটি কে করছে তা যদি অজানা থাকে বা বলার প্রয়োজন না পড়ে, তবে 'by + Object' অংশটি বাদ দিয়েই সুন্দর ও সম্পূর্ণ বাক্য তৈরি করা যায়। যেমন:\n• The moon is seen. (চাঁদ দেখা হয়।)\n• Rice is eaten at 9 PM. (রাত ৯টার দিকে ভাত খাওয়া হয়।)\n• English is spoken all over the world. (সারা বিশ্বে ইংরেজি বলা হয়।)\n\nবিশেষ নোট: মোট ১২টি Tense-এর মধ্যে ৯টি Tense-এর Passive Voice হয়। তিনটি Perfect Continuous Tense (Present, Past ও Future Perfect Continuous)-এর Passive Voice সাধারণত ব্যবহৃত হয় না।",
        formula: "New Subject (Object) + Auxiliary Verb + Verb (V3) + [by + Agent (ঐচ্ছিক)]"
      },
      {
        heading: "১. Present Indefinite Tense",
        content: "গঠন: Subject + am / is / are + Verb (V3) + by + Object",
        examples: [
          { en: "The child sees the moon.", bn: "শিশুটি চাঁদ দেখে। (Active)" },
          { en: "The moon is seen by the child.", bn: "শিশুটি কর্তৃক চাঁদ দৃষ্ট হয়। (Passive)" },
          { en: "Jadu does the sum.", bn: "যদু অঙ্কটি কষে। (Active)" },
          { en: "The sum is done by Jadu.", bn: "যদু কর্তৃক অঙ্কটি কৃত হয়। (Passive)" }
        ]
      },
      {
        heading: "২. Present Continuous Tense",
        content: "গঠন: Subject + am being / is being / are being + Verb (V3) + by + Object",
        examples: [
          { en: "He is reading a book.", bn: "সে একটি বই পড়ছে। (Active)" },
          { en: "A book is being read by him.", bn: "তার দ্বারা একটি বই পঠিত হচ্ছে। (Passive)" },
          { en: "I am doing the sum.", bn: "আমি অঙ্কটি করছি। (Active)" },
          { en: "The sum is being done by me.", bn: "আমার দ্বারা অঙ্কটি করা হচ্ছে। (Passive)" }
        ]
      },
      {
        heading: "৩. Present Perfect Tense",
        content: "গঠন: Subject + have been / has been + Verb (V3) + by + Object",
        examples: [
          { en: "He has bought a pen.", bn: "সে একটি কলম কিনেছে। (Active)" },
          { en: "A pen has been bought by him.", bn: "তার দ্বারা একটি কলম কেনা হয়েছে। (Passive)" },
          { en: "He has seen my friend.", bn: "সে আমার বন্ধুকে দেখেছে। (Active)" },
          { en: "My friend has been seen by him.", bn: "তার দ্বারা আমার বন্ধু দৃষ্ট হয়েছে। (Passive)" }
        ]
      },
      {
        heading: "৪. Past Indefinite Tense",
        content: "গঠন: Subject + was / were + Verb (V3) + by + Object",
        examples: [
          { en: "He wrote a letter.", bn: "সে একটি চিঠি লিখেছিল। (Active)" },
          { en: "A letter was written by him.", bn: "তার দ্বারা একটি চিঠি লেখা হয়েছিল। (Passive)" },
          { en: "Jadu did the work.", bn: "যদু কাজটি করেছিল। (Active)" },
          { en: "The work was done by Jadu.", bn: "যদু কর্তৃক কাজটি করা হয়েছিল। (Passive)" }
        ]
      },
      {
        heading: "৫. Past Continuous Tense",
        content: "গঠন: Subject + was being / were being + Verb (V3) + by + Object",
        examples: [
          { en: "Madhu was reading a book.", bn: "মধু বই পড়ছিল। (Active)" },
          { en: "A book was being read by Madhu.", bn: "মধু কর্তৃক বই পড়া হচ্ছিল। (Passive)" },
          { en: "Anjali was singing a song.", bn: "অঞ্জলি গান গাইছিল। (Active)" },
          { en: "A song was being sung by Anjali.", bn: "অঞ্জলি কর্তৃক গান গাওয়া হচ্ছিল। (Passive)" }
        ]
      },
      {
        heading: "৬. Past Perfect Tense",
        content: "গঠন: Subject + had been + Verb (V3) + by + Object",
        examples: [
          { en: "He had done this work.", bn: "সে এই কাজটি করেছিল। (Active)" },
          { en: "This work had been done by him.", bn: "তার দ্বারা এই কাজটি করা হয়েছিল। (Passive)" },
          { en: "Jadu had beaten Madhu.", bn: "যদু মধুকে প্রহার করেছিল। (Active)" },
          { en: "Madhu had been beaten by Jadu.", bn: "যদু কর্তৃক মধু প্রহৃত হয়েছিল। (Passive)" }
        ]
      },
      {
        heading: "৭. Future Indefinite Tense",
        content: "গঠন: Subject + shall be / will be + Verb (V3) + by + Object",
        examples: [
          { en: "Munni will do the sum.", bn: "মুন্নি অঙ্কটি করবে। (Active)" },
          { en: "The sum will be done by Munni.", bn: "মুন্নি কর্তৃক অঙ্কটি করা হবে। (Passive)" },
          { en: "Titu will catch the ball.", bn: "টিটু বলটি ধরবে। (Active)" },
          { en: "The ball will be caught by Titu.", bn: "টিটু কর্তৃক বলটি ধরা হবে। (Passive)" }
        ]
      },
      {
        heading: "৮. Future Continuous Tense",
        content: "গঠন: Subject + shall be being / will be being + Verb (V3) + by + Object",
        examples: [
          { en: "Grandmother will be reading the Geeta in the morning.", bn: "ঠাকুরমা সকালে গীতা পড়তে থাকবেন। (Active)" },
          { en: "The Geeta will be being read by grandmother in the morning.", bn: "ঠাকুরমা কর্তৃক সকালে গীতা পঠিত হতে থাকবে। (Passive)" }
        ]
      },
      {
        heading: "৯. Future Perfect Tense",
        content: "গঠন: Subject + shall have been / will have been + Verb (V3) + by + Object",
        examples: [
          { en: "I shall have done the sums before father comes.", bn: "বাবা আসার আগে আমি অঙ্কগুলো করে ফেলব। (Active)" },
          { en: "The sums will have been done by me before father comes.", bn: "বাবা আসার আগে আমার দ্বারা অঙ্কগুলো করা হয়ে থাকবে। (Passive)" }
        ]
      }
    ]
  },

  {
    id: 27,
    title: "Conjugation of verb",
    sections: [
      {
        heading: "Conjugation of Verb কী?",
        content: "সময় বা কাল (Tense), Person ও Number ভেদে মূল Verb-এর রূপ পরিবর্তনের নিয়মকেই Conjugation of Verb (বা ক্রিয়ারূপ) বলে।\n\nVerb-এর এই রূপ পরিবর্তনের নিয়ম অনুযায়ী ইংরেজিতে Verb-কে প্রধানত দুই ভাগে ভাগ করা হয়েছে:\n১. Strong Verb (বা Irregular Verb)\n২. Weak Verb (বা Regular ও কিছু বিশেষ Verb)"
      },
      {
        heading: "১. Strong Verb কী ও কীভাবে চিনবে?",
        content: "যেসব Verb-এর ভেতরের Vowel (a, e, i, o, u) পরিবর্তন করে Past Tense গঠন করা হয় এবং Past Participle করার সময় শেষে 'n', 'en' বা 'ne' যোগ হয় (অথবা ভেতরের Vowel বদলায়), তাদেরকে Strong Verb বলে।\n\n• যেমন: Sing (গান গাওয়া) → Sang → Sung (ভেতরের Vowel বদলেছে)\n• Drive (চালানো) → Drove → Driven (ভেতরের Vowel বদলেছে ও শেষে 'en' যুক্ত হয়েছে)\n• Come (আসা) → Came → Come",
        formula: "ভেতরের Vowel বদলায় / শেষে n বা en যুক্ত হয় = Strong Verb"
      },
      {
        heading: "২. Weak Verb কী ও কীভাবে চিনবে?",
        content: "যেসব Verb-এর শেষে সাধারণত 'd', 'ed' বা 't' যোগ করে Past Tense এবং Past Participle গঠন করা হয়, তাদেরকে Weak Verb বলে।\n\nWeak Verb গঠনের ৪টি সহজ নিয়ম নিচে দেখে নাও:\n\nক) শেষে d, ed বা t যোগ করে:\n• Move → Moved → Moved ('d' যোগ হয়েছে)\n• Kill → Killed → Killed ('ed' যোগ হয়েছে)\n• Learn → Learnt → Learnt ('t' যোগ হয়েছে)\n\nখ) ভেতরের Vowel বদলে শেষে d বা t যোগ করে:\n• Teach → Taught → Taught\n• Bring → Brought → Brought\n\nগ) ভেতরের একটি Vowel বাদ দিয়ে (বা সাথে 't' যোগ করে):\n• Feed → Fed → Fed (একটি 'e' বাদ গেছে)\n• Meet → Met → Met (একটি 'e' বাদ গেছে)\n• Sleep → Slept → Slept (একটি 'e' বাদ গিয়ে শেষে 't' যুক্ত হয়েছে)\n\nঘ) তিনটি রূপই এক থাকে (যেসব Verb-এর শেষে 't' বা 'd' থাকে):\n• Cut → Cut → Cut\n• Put → Put → Put\n• Spread → Spread → Spread",
        formula: "শেষে d / ed / t যোগ হয় বা তিনটি রূপই এক থাকে = Weak Verb"
      },
      {
        heading: "সব রকম মিলিয়ে ১২টি গুরুত্বপূর্ণ উদাহরণ (V1 — V2 — V3)",
        content: "নিচে Strong ও Weak Verb-এর সব নিয়ম মিলিয়ে ১২টি গুরুত্বপূর্ণ উদাহরণ দেওয়া হলো (Present — Past — Past Participle)। প্রতিটি লাইনে ক্লিক করে উচ্চারণ শুনে নাও।\n\nবিশেষ টিপস: এই অ্যাপের মূল মেনুর 'Verb List' সেকশনে এরকম শত শত Verb-এর ৫টি রূপ ও বাংলা উচ্চারণসহ পূর্ণাঙ্গ তালিকা দেওয়া আছে!",
        examples: [
          { en: "Arise — Arose — Arisen", bn: "ওঠা (Strong Verb)" },
          { en: "Awake — Awoke — Awoke", bn: "জেগে ওঠা (Strong Verb)" },
          { en: "Come — Came — Come", bn: "আসা (Strong Verb)" },
          { en: "Drive — Drove — Driven", bn: "চালানো (Strong Verb)" },
          { en: "Sing — Sang — Sung", bn: "গান গাওয়া (Strong Verb)" },
          { en: "Move — Moved — Moved", bn: "নড়া বা সরানো (Weak Verb - 'd' যোগ)" },
          { en: "Bathe — Bathed — Bathed", bn: "স্নান করা (Weak Verb - 'd' যোগ)" },
          { en: "Kill — Killed — Killed", bn: "হত্যা করা (Weak Verb - 'ed' যোগ)" },
          { en: "Learn — Learnt — Learnt", bn: "শেখা (Weak Verb - 't' যোগ)" },
          { en: "Teach — Taught — Taught", bn: "শিক্ষা দেওয়া (Weak Verb - Vowel বদলে 't')" },
          { en: "Sleep — Slept — Slept", bn: "ঘুমানো (Weak Verb - Vowel কমে 't')" },
          { en: "Cut — Cut — Cut", bn: "কাটা (Weak Verb - তিনটি রূপই এক)" }
        ]
      }
    ]
  }
];