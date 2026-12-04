// Verbs database (Regular & Irregular patterns)
const VERBS_DATA = [
  {
    word: "abash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone feel embarrassed or ashamed",
    meaningBn: "লজ্জিত বা অপ্রস্তুত করা",
    forms: {
      base: { en: "abash", bn: "অ্যা-ব্যাশ" },
      past: { en: "abashed", bn: "অ্যা-ব্যাশড" },
      participle: { en: "abashed", bn: "অ্যা-ব্যাশড" },
      third: { en: "abashes", bn: "অ্যা-ব্যাশেস" },
      ing: { en: "abashing", bn: "অ্যা-ব্যাশিং" }
    }
  },
  {
    word: "abate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become less intense or widespread",
    meaningBn: "কমানো বা প্রশমিত হওয়া",
    forms: {
      base: { en: "abate", bn: "অ্যা-বেট" },
      past: { en: "abated", bn: "অ্যা-বেটেড" },
      participle: { en: "abated", bn: "অ্যা-বেটেড" },
      third: { en: "abates", bn: "অ্যা-বেটস" },
      ing: { en: "abating", bn: "অ্যা-বেটিং" }
    }
  },
  {
    word: "abide",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to tolerate or follow a rule",
    meaningBn: "মেনে চলা বা সহ্য করা",
    forms: {
      base: { en: "abide", bn: "অ্যা-বাইড" },
      past: { en: "abode", bn: "অ্যা-বোড" },
      participle: { en: "abode", bn: "অ্যা-বোড" },
      third: { en: "abides", bn: "অ্যা-বাইডস" },
      ing: { en: "abiding", bn: "অ্যা-বাইডিং" }
    }
  },
  {
    word: "absorb",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take in or soak up energy or liquid",
    meaningBn: "শুষে নেওয়া বা শোষণ করা",
    forms: {
      base: { en: "absorb", bn: "অ্যাব-জর্ব" },
      past: { en: "absorbed", bn: "অ্যাব-জর্বড" },
      participle: { en: "absorbed", bn: "অ্যাব-জর্বড" },
      third: { en: "absorbs", bn: "অ্যাব-জর্বস" },
      ing: { en: "absorbing", bn: "অ্যাব-জর্বিং" }
    }
  },
  {
    word: "abuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to use something to bad effect or treat cruelly",
    meaningBn: "গালিগালাজ করা বা অপব্যবহার করা",
    forms: {
      base: { en: "abuse", bn: "অ্যা-বিউজ" },
      past: { en: "abused", bn: "অ্যা-বিউজড" },
      participle: { en: "abused", bn: "অ্যা-বিউজড" },
      third: { en: "abuses", bn: "অ্যা-বিউজেস" },
      ing: { en: "abusing", bn: "অ্যা-বিউজিং" }
    }
  },
  {
    word: "abandon",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to leave someone or something permanently",
    meaningBn: "পরিত্যাগ করা বা ছেড়ে দেওয়া",
    forms: {
      base: { en: "abandon", bn: "অ্যা-ব্যান-ডন" },
      past: { en: "abandoned", bn: "অ্যা-ব্যান-ডনড" },
      participle: { en: "abandoned", bn: "অ্যা-ব্যান-ডনড" },
      third: { en: "abandons", bn: "অ্যা-ব্যান-ডনস" },
      ing: { en: "abandoning", bn: "অ্যা-ব্যান-ডনিং" }
    }
  },
  {
    word: "abolish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to formally put an end to a system or law",
    meaningBn: "বিলুপ্ত বা বাতিল করা",
    forms: {
      base: { en: "abolish", bn: "অ্যা-ব-লিশ" },
      past: { en: "abolished", bn: "অ্যা-ব-লিশড" },
      participle: { en: "abolished", bn: "অ্যা-ব-লিশড" },
      third: { en: "abolishes", bn: "অ্যা-ব-লিশেস" },
      ing: { en: "abolishing", bn: "অ্যা-ব-লিশিং" }
    }
  },
  {
    word: "accept",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to agree to receive or take",
    meaningBn: "গ্রহণ করা বা মেনে নেওয়া",
    forms: {
      base: { en: "accept", bn: "অ্যাক-সেপ্ট" },
      past: { en: "accepted", bn: "অ্যাক-সেপ্টেড" },
      participle: { en: "accepted", bn: "অ্যাক-সেপ্টেড" },
      third: { en: "accepts", bn: "অ্যাক-সেপ্টস" },
      ing: { en: "accepting", bn: "অ্যাক-সেপ্টিং" }
    }
  },
  {
    word: "accompany",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go somewhere with someone as a companion",
    meaningBn: "সঙ্গ দেওয়া বা সাথে যাওয়া",
    forms: {
      base: { en: "accompany", bn: "অ্যা-কম্পানি" },
      past: { en: "accompanied", bn: "অ্যা-কম্পানিড" },
      participle: { en: "accompanied", bn: "অ্যা-কম্পানিড" },
      third: { en: "accompanies", bn: "অ্যা-কম্পানিজ" },
      ing: { en: "accompanying", bn: "অ্যা-কম্পানিং" }
    }
  },
  {
    word: "ache",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to suffer from a continuous dull pain",
    meaningBn: "ব্যথা করা বা যন্ত্রণা হওয়া",
    forms: {
      base: { en: "ache", bn: "এইক" },
      past: { en: "ached", bn: "এইকড" },
      participle: { en: "ached", bn: "এইকড" },
      third: { en: "aches", bn: "এইকস" },
      ing: { en: "aching", bn: "এইকিং" }
    }
  },
  {
    word: "achieve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to successfully reach a desired objective",
    meaningBn: "অর্জন করা বা সফল হওয়া",
    forms: {
      base: { en: "achieve", bn: "অ্যা-চিভ" },
      past: { en: "achieved", bn: "অ্যা-চিভড" },
      participle: { en: "achieved", bn: "অ্যা-চিভড" },
      third: { en: "achieves", bn: "অ্যা-চিভস" },
      ing: { en: "achieving", bn: "অ্যা-চিভিং" }
    }
  },
  {
    word: "acquire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to buy or obtain an object or skill",
    meaningBn: "লাভ করা বা অর্জন করা",
    forms: {
      base: { en: "acquire", bn: "অ্যা-কোয়ায়ার" },
      past: { en: "acquired", bn: "অ্যা-কোয়ায়ার্ড" },
      participle: { en: "acquired", bn: "অ্যা-কোয়ায়ার্ড" },
      third: { en: "acquires", bn: "অ্যা-কোয়ায়ার্স" },
      ing: { en: "acquiring", bn: "অ্যা-কোয়ায়ারিং" }
    }
  },
  {
    word: "act",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take action or perform in a play or film",
    meaningBn: "কাজ করা বা অভিনয় করা",
    forms: {
      base: { en: "act", bn: "অ্যাক্ট" },
      past: { en: "acted", bn: "অ্যাক্টেড" },
      participle: { en: "acted", bn: "অ্যাক্টেড" },
      third: { en: "acts", bn: "অ্যাক্টস" },
      ing: { en: "acting", bn: "অ্যাক্টিং" }
    }
  },
  {
    word: "access",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to obtain, examine, or retrieve data or a place",
    meaningBn: "প্রবেশ করা বা ব্যবহারের সুযোগ পাওয়া",
    forms: {
      base: { en: "access", bn: "অ্যাক-সেস" },
      past: { en: "accessed", bn: "অ্যাক-সেসড" },
      participle: { en: "accessed", bn: "অ্যাক-সেসড" },
      third: { en: "accesses", bn: "অ্যাক-সেসেস" },
      ing: { en: "accessing", bn: "অ্যাক-সেসিং" }
    }
  },
  {
    word: "accuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to charge someone with an offense or crime",
    meaningBn: "অভিযুক্ত করা বা দোষারোপ করা",
    forms: {
      base: { en: "accuse", bn: "অ্যা-কিউজ" },
      past: { en: "accused", bn: "অ্যা-কিউজড" },
      participle: { en: "accused", bn: "অ্যা-কিউজড" },
      third: { en: "accuses", bn: "অ্যা-কিউজেস" },
      ing: { en: "accusing", bn: "অ্যা-কিউজিং" }
    }
  },
  {
    word: "add",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to join something to something else",
    meaningBn: "যোগ করা বা যুক্ত করা",
    forms: {
      base: { en: "add", bn: "অ্যাড" },
      past: { en: "added", bn: "অ্যাডেড" },
      participle: { en: "added", bn: "অ্যাডেড" },
      third: { en: "adds", bn: "অ্যাডস" },
      ing: { en: "adding", bn: "অ্যাডিং" }
    }
  },
  {
    word: "address",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to speak to a person or assembly",
    meaningBn: "সম্বোধন করা বা ভাষণ দেওয়া",
    forms: {
      base: { en: "address", bn: "অ্যা-ড্রেস" },
      past: { en: "addressed", bn: "অ্যা-ড্রেসড" },
      participle: { en: "addressed", bn: "অ্যা-ড্রেসড" },
      third: { en: "addresses", bn: "অ্যা-ড্রেসেস" },
      ing: { en: "addressing", bn: "অ্যা-ড্রেসিং" }
    }
  },
  {
    word: "adjust",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to alter or move slightly to achieve a fit",
    meaningBn: "মানিয়ে নেওয়া বা ঠিকঠাক করা",
    forms: {
      base: { en: "adjust", bn: "অ্যাড-জাস্ট" },
      past: { en: "adjusted", bn: "অ্যাড-জাস্টেড" },
      participle: { en: "adjusted", bn: "অ্যাড-জাস্টেড" },
      third: { en: "adjusts", bn: "অ্যাড-জাস্টস" },
      ing: { en: "adjusting", bn: "অ্যাড-জাস্টিং" }
    }
  },
    {
    word: "admire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to regard with respect or warm approval",
    meaningBn: "প্রশংসা করা বা শ্রদ্ধা করা",
    forms: {
      base: { en: "admire", bn: "অ্যাড-মায়ার" },
      past: { en: "admired", bn: "অ্যাড-মায়ার্ড" },
      participle: { en: "admired", bn: "অ্যাড-মায়ার্ড" },
      third: { en: "admires", bn: "অ্যাড-মায়ার্স" },
      ing: { en: "admiring", bn: "অ্যাড-মায়ারিং" }
    }
  },
  {
    word: "admit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to confess to be true or allow entry",
    meaningBn: "স্বীকার করা বা ভর্তি করা",
    forms: {
      base: { en: "admit", bn: "অ্যাড-মিট" },
      past: { en: "admitted", bn: "অ্যাড-মিটেড" },
      participle: { en: "admitted", bn: "অ্যাড-মিটেড" },
      third: { en: "admits", bn: "অ্যাড-মিটস" },
      ing: { en: "admitting", bn: "অ্যাড-মিটিং" }
    }
  },
  {
    word: "advise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to offer suggestions about the best course of action",
    meaningBn: "উপদেশ বা পরামর্শ দেওয়া",
    forms: {
      base: { en: "advise", bn: "অ্যাড-ভাইজ" },
      past: { en: "advised", bn: "অ্যাড-ভাইজড" },
      participle: { en: "advised", bn: "অ্যাড-ভাইজড" },
      third: { en: "advises", bn: "অ্যাড-ভাইজেস" },
      ing: { en: "advising", bn: "অ্যাড-ভাইজিং" }
    }
  },
  {
    word: "adapt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become adjusted to new conditions",
    meaningBn: "খাপ খাইয়ে নেওয়া বা মানিয়ে নেওয়া",
    forms: {
      base: { en: "adapt", bn: "অ্যা-ডাপ্ট" },
      past: { en: "adapted", bn: "অ্যা-ডাপ্টেড" },
      participle: { en: "adapted", bn: "অ্যা-ডাপ্টেড" },
      third: { en: "adapts", bn: "অ্যা-ডাপ্টস" },
      ing: { en: "adapting", bn: "অ্যা-ডাপ্টিং" }
    }
  },
  {
    word: "adopt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to legally take another's child or choose a method",
    meaningBn: "দত্তক নেওয়া বা গ্রহণ করা",
    forms: {
      base: { en: "adopt", bn: "অ্যা-ডপ্ট" },
      past: { en: "adopted", bn: "অ্যা-ডপ্টেড" },
      participle: { en: "adopted", bn: "অ্যা-ডপ্টেড" },
      third: { en: "adopts", bn: "অ্যা-ডপ্টস" },
      ing: { en: "adopting", bn: "অ্যা-ডপ্টিং" }
    }
  },
  {
    word: "afford",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have enough money or time to pay for",
    meaningBn: "সামর্থ্য থাকা বা জোগাড় করতে পারা",
    forms: {
      base: { en: "afford", bn: "অ্যা-ফোর্ড" },
      past: { en: "afforded", bn: "অ্যা-ফোর্ডেড" },
      participle: { en: "afforded", bn: "অ্যা-ফোর্ডেড" },
      third: { en: "affords", bn: "অ্যা-ফোর্ডস" },
      ing: { en: "affording", bn: "অ্যা-ফোর্ডিং" }
    }
  },
  {
    word: "affect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have an effect on or make a difference to",
    meaningBn: "প্রভাবিত করা বা ক্ষতি করা",
    forms: {
      base: { en: "affect", bn: "অ্যা-ফেক্ট" },
      past: { en: "affected", bn: "অ্যা-ফেক্টেড" },
      participle: { en: "affected", bn: "অ্যা-ফেক্টেড" },
      third: { en: "affects", bn: "অ্যা-ফেক্টস" },
      ing: { en: "affecting", bn: "অ্যা-ফেক্টিং" }
    }
  },
  {
    word: "agree",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have the same opinion about something",
    meaningBn: "রাজি হওয়া বা একমত হওয়া",
    forms: {
      base: { en: "agree", bn: "অ্যা-গ্রি" },
      past: { en: "agreed", bn: "অ্যা-গ্রিড" },
      participle: { en: "agreed", bn: "অ্যা-গ্রিড" },
      third: { en: "agrees", bn: "অ্যা-গ্রিজ" },
      ing: { en: "agreeing", bn: "অ্যা-গ্রিয়িং" }
    }
  },
  {
    word: "alight",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to descend from a train, bus, or other form of transport",
    meaningBn: "গাড়ি বা যানবাহন থেকে নামা",
    forms: {
      base: { en: "alight", bn: "অ্যা-লাইট" },
      past: { en: "alit", bn: "অ্যা-লিট" },
      participle: { en: "alit", bn: "অ্যা-লিট" },
      third: { en: "alights", bn: "অ্যা-লাইটস" },
      ing: { en: "alighting", bn: "অ্যা-লাইটিং" }
    }
  },
  {
    word: "allow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give someone permission to do something",
    meaningBn: "অনুমতি দেওয়া",
    forms: {
      base: { en: "allow", bn: "অ্যা-লাউ" },
      past: { en: "allowed", bn: "অ্যা-লাউড" },
      participle: { en: "allowed", bn: "অ্যা-লাউড" },
      third: { en: "allows", bn: "অ্যা-লাউজ" },
      ing: { en: "allowing", bn: "অ্যা-লাউইং" }
    }
  },
  {
    word: "animate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring to life or give movement to",
    meaningBn: "প্রাণবন্ত বা সজীব করা",
    forms: {
      base: { en: "animate", bn: "অ্যা-নি-মেট" },
      past: { en: "animated", bn: "অ্যা-নি-মেটেড" },
      participle: { en: "animated", bn: "অ্যা-নি-মেটেড" },
      third: { en: "animates", bn: "অ্যা-নি-মেটস" },
      ing: { en: "animating", bn: "অ্যা-নি-মেটিং" }
    }
  },
  {
    word: "announce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a public and typically formal declaration",
    meaningBn: "ঘোষণা করা",
    forms: {
      base: { en: "announce", bn: "অ্যা-নাউন্স" },
      past: { en: "announced", bn: "অ্যা-নাউন্সড" },
      participle: { en: "announced", bn: "অ্যা-নাউন্সড" },
      third: { en: "announces", bn: "অ্যা-নাউন্সেস" },
      ing: { en: "announcing", bn: "অ্যা-নাউন্সিং" }
    }
  },
  {
    word: "answer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to say or write something in response to a question",
    meaningBn: "উত্তর বা জবাব দেওয়া",
    forms: {
      base: { en: "answer", bn: "অ্যান-সার" },
      past: { en: "answered", bn: "অ্যান-সার্ড" },
      participle: { en: "answered", bn: "অ্যান-সার্ড" },
      third: { en: "answers", bn: "অ্যান-সার্স" },
      ing: { en: "answering", bn: "অ্যান-সারিং" }
    }
  },
  {
    word: "apologise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express regret for something that one has done wrong",
    meaningBn: "ক্ষমা চাওয়া বা দুঃখ প্রকাশ করা",
    forms: {
      base: { en: "apologise", bn: "অ্যা-পলো-জাইজ" },
      past: { en: "apologised", bn: "অ্যা-পলো-জাইজড" },
      participle: { en: "apologised", bn: "অ্যা-পলো-জাইজড" },
      third: { en: "apologises", bn: "অ্যা-পলো-জাইজেস" },
      ing: { en: "apologising", bn: "অ্যা-পলো-জাইজিং" }
    }
  },
  {
    word: "appear",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come into sight or become visible",
    meaningBn: "হাজির হওয়া বা দৃশ্যমান হওয়া",
    forms: {
      base: { en: "appear", bn: "অ্যা-পিয়ার" },
      past: { en: "appeared", bn: "অ্যা-পিয়ার্ড" },
      participle: { en: "appeared", bn: "অ্যা-পিয়ার্ড" },
      third: { en: "appears", bn: "অ্যা-পিয়ার্স" },
      ing: { en: "appearing", bn: "অ্যা-পিয়ারিং" }
    }
  },
  {
    word: "applaud",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to show approval or praise by clapping",
    meaningBn: "হাততালি দিয়ে প্রশংসা করা",
    forms: {
      base: { en: "applaud", bn: "অ্যা-প্লড" },
      past: { en: "applauded", bn: "অ্যা-প্লডেড" },
      participle: { en: "applauded", bn: "অ্যা-প্লডেড" },
      third: { en: "applauds", bn: "অ্যা-প্লডস" },
      ing: { en: "applauding", bn: "অ্যা-প্লডিং" }
    }
  },
  {
    word: "apply",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a formal application or request",
    meaningBn: "আবেদন করা বা প্রয়োগ করা",
    forms: {
      base: { en: "apply", bn: "অ্যা-প্লাই" },
      past: { en: "applied", bn: "অ্যা-প্লাইড" },
      participle: { en: "applied", bn: "অ্যা-প্লাইড" },
      third: { en: "applies", bn: "অ্যা-প্লাইজ" },
      ing: { en: "applying", bn: "অ্যা-প্লাইং" }
    }
  },
  {
    word: "approach",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come near or nearer to something",
    meaningBn: "কাছে আসা বা অগ্রসর হওয়া",
    forms: {
      base: { en: "approach", bn: "অ্যা-প্রোচ" },
      past: { en: "approached", bn: "অ্যা-প্রোচড" },
      participle: { en: "approached", bn: "অ্যা-প্রোচড" },
      third: { en: "approaches", bn: "অ্যা-প্রোচেস" },
      ing: { en: "approaching", bn: "অ্যা-প্রোচিং" }
    }
  },
  {
    word: "approve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to officially agree to or accept as satisfactory",
    meaningBn: "অনুমোদন বা মঞ্জুর করা",
    forms: {
      base: { en: "approve", bn: "অ্যা-প্রুভ" },
      past: { en: "approved", bn: "অ্যা-প্রুভড" },
      participle: { en: "approved", bn: "অ্যা-প্রুভড" },
      third: { en: "approves", bn: "অ্যা-প্রুভস" },
      ing: { en: "approving", bn: "অ্যা-প্রুভিং" }
    }
  },
  {
    word: "argue",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to exchange or express diverging or opposite views",
    meaningBn: "তর্ক করা বা যুক্তি দেখানো",
    forms: {
      base: { en: "argue", bn: "আর-গিউ" },
      past: { en: "argued", bn: "আর-গিউড" },
      participle: { en: "argued", bn: "আর-গিউড" },
      third: { en: "argues", bn: "আর-গিউস" },
      ing: { en: "arguing", bn: "আর-গিউইং" }
    }
  },
  {
    word: "arrange",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put things in a neat, attractive, or required order",
    meaningBn: "সাজানো বা ব্যবস্থা করা",
    forms: {
      base: { en: "arrange", bn: "অ্যা-রেঞ্জ" },
      past: { en: "arranged", bn: "অ্যা-রেঞ্জড" },
      participle: { en: "arranged", bn: "অ্যা-রেঞ্জড" },
      third: { en: "arranges", bn: "অ্যা-রেঞ্জেস" },
      ing: { en: "arranging", bn: "অ্যা-রেঞ্জিং" }
    }
  },
  {
    word: "arrest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to seize someone by legal authority and take into custody",
    meaningBn: "গ্রেপ্তার করা",
    forms: {
      base: { en: "arrest", bn: "অ্যা-রেস্ট" },
      past: { en: "arrested", bn: "অ্যা-রেস্টেড" },
      participle: { en: "arrested", bn: "অ্যা-রেস্টেড" },
      third: { en: "arrests", bn: "অ্যা-রেস্টস" },
      ing: { en: "arresting", bn: "অ্যা-রেস্টিং" }
    }
  },
  {
    word: "arise",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to come into being or wake up",
    meaningBn: "ওঠা বা উদ্ভূত হওয়া",
    forms: {
      base: { en: "arise", bn: "অ্যা-রাইজ" },
      past: { en: "arose", bn: "অ্যা-রোজ" },
      participle: { en: "arisen", bn: "অ্যা-রিজেন" },
      third: { en: "arises", bn: "অ্যা-রাইজেস" },
      ing: { en: "arising", bn: "অ্যা-রাইজিং" }
    }
  },
  {
    word: "arrive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to reach a place at the end of a journey",
    meaningBn: "পৌঁছানো বা আগমন করা",
    forms: {
      base: { en: "arrive", bn: "অ্যা-রাইভ" },
      past: { en: "arrived", bn: "অ্যা-রাইভড" },
      participle: { en: "arrived", bn: "অ্যা-রাইভড" },
      third: { en: "arrives", bn: "অ্যা-রাইভস" },
      ing: { en: "arriving", bn: "অ্যা-রাইভিং" }
    }
  },
  {
    word: "ask",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to say something in order to obtain an answer",
    meaningBn: "জিজ্ঞাসা করা বা চাওয়া",
    forms: {
      base: { en: "ask", bn: "আস্ক" },
      past: { en: "asked", bn: "আস্কড" },
      participle: { en: "asked", bn: "আস্কড" },
      third: { en: "asks", bn: "আস্কস" },
      ing: { en: "asking", bn: "আস্কিং" }
    }
  },
  {
    word: "assert",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to state a fact or belief confidently",
    meaningBn: "দৃঢ়ভাবে ঘোষণা বা দাবি করা",
    forms: {
      base: { en: "assert", bn: "অ্যা-সার্ট" },
      past: { en: "asserted", bn: "অ্যা-সার্টেড" },
      participle: { en: "asserted", bn: "অ্যা-সার্টেড" },
      third: { en: "asserts", bn: "অ্যা-সার্টস" },
      ing: { en: "asserting", bn: "অ্যা-সার্টং" }
    }
  },
  {
    word: "assort",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to place in a group or classify by type",
    meaningBn: "শ্রেণীবদ্ধ করা বা সাজানো",
    forms: {
      base: { en: "assort", bn: "অ্যা-সর্ট" },
      past: { en: "assorted", bn: "অ্যা-সর্টেড" },
      participle: { en: "assorted", bn: "অ্যা-সর্টেড" },
      third: { en: "assorts", bn: "অ্যা-সর্টস" },
      ing: { en: "assorting", bn: "অ্যা-সর্টিং" }
    }
  },
  {
    word: "astonish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to surprise or impress someone greatly",
    meaningBn: "বিস্মিত বা অবাক করা",
    forms: {
      base: { en: "astonish", bn: "অ্যাস-টো-নিশ" },
      past: { en: "astonished", bn: "অ্যাস-টো-নিশড" },
      participle: { en: "astonished", bn: "অ্যাস-টো-নিশড" },
      third: { en: "astonishes", bn: "অ্যাস-টো-নিশেস" },
      ing: { en: "astonishing", bn: "অ্যাস-টো-নিশিং" }
    }
  },
  {
    word: "attack",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take aggressive action against someone",
    meaningBn: "আক্রমণ করা",
    forms: {
      base: { en: "attack", bn: "অ্যা-ট্যাক" },
      past: { en: "attacked", bn: "অ্যা-ট্যাকড" },
      participle: { en: "attacked", bn: "অ্যা-ট্যাকড" },
      third: { en: "attacks", bn: "অ্যা-ট্যাকস" },
      ing: { en: "attacking", bn: "অ্যা-ট্যাকিং" }
    }
  },
  {
    word: "attend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be present at an event or pay attention",
    meaningBn: "উপস্থিত থাকা বা যোগ দেওয়া",
    forms: {
      base: { en: "attend", bn: "অ্যা-টেন্ড" },
      past: { en: "attended", bn: "অ্যা-টেন্ডেড" },
      participle: { en: "attended", bn: "অ্যা-টেন্ডেড" },
      third: { en: "attends", bn: "অ্যা-টেন্ডস" },
      ing: { en: "attending", bn: "অ্যা-টেন্ডিং" }
    }
  },
  {
    word: "attract",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause to come to a place or draw interest",
    meaningBn: "আকর্ষণ করা",
    forms: {
      base: { en: "attract", bn: "অ্যা-ট্র্যাক্ট" },
      past: { en: "attracted", bn: "অ্যা-ট্র্যাক্টেড" },
      participle: { en: "attracted", bn: "অ্যা-ট্র্যাক্টেড" },
      third: { en: "attracts", bn: "অ্যা-ট্র্যাক্টস" },
      ing: { en: "attracting", bn: "অ্যা-ট্র্যাক্টিং" }
    }
  },
  {
    word: "audit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to conduct an official financial inspection",
    meaningBn: "হিসাব পরীক্ষা বা নিরীক্ষা করা",
    forms: {
      base: { en: "audit", bn: "অ-ডিট" },
      past: { en: "audited", bn: "অ-ডিটেড" },
      participle: { en: "audited", bn: "অ-ডিটেড" },
      third: { en: "audits", bn: "অ-ডিটস" },
      ing: { en: "auditing", bn: "অ-ডিটিং" }
    }
  },
  {
    word: "avoid",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep away from or stop oneself from doing",
    meaningBn: "এড়িয়ে চলা বা পরিহার করা",
    forms: {
      base: { en: "avoid", bn: "অ্যা-ভয়েড" },
      past: { en: "avoided", bn: "অ্যা-ভয়েডেড" },
      participle: { en: "avoided", bn: "অ্যা-ভয়েডেড" },
      third: { en: "avoids", bn: "অ্যা-ভয়েডস" },
      ing: { en: "avoiding", bn: "অ্যা-ভয়েডিং" }
    }
  },
  {
    word: "awake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to stop sleeping or wake from sleep",
    meaningBn: "জেগে ওঠা বা জাগানো",
    forms: {
      base: { en: "awake", bn: "অ্যা-ওয়েক" },
      past: { en: "awoke", bn: "অ্যা-ওক" },
      participle: { en: "awoken", bn: "অ্যা-ওকেন" },
      third: { en: "awakes", bn: "অ্যা-ওয়েকস" },
      ing: { en: "awaking", bn: "অ্যা-ওয়েকিং" }
    }
  },
  // === B ===
    {
    word: "bake",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cook food by dry heat in an oven",
    meaningBn: "সেঁকা বা ওভেনে রান্না করা",
    forms: {
      base: { en: "bake", bn: "বেক" },
      past: { en: "baked", bn: "বেকড" },
      participle: { en: "baked", bn: "বেকড" },
      third: { en: "bakes", bn: "বেকস" },
      ing: { en: "baking", bn: "বেকিং" }
    }
  },
  {
    word: "bang",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strike or put down forcefully and noisily",
    meaningBn: "জোরে আঘাত করা বা ধাক্কা দেওয়া",
    forms: {
      base: { en: "bang", bn: "ব্যাং" },
      past: { en: "banged", bn: "ব্যাংড" },
      participle: { en: "banged", bn: "ব্যাংড" },
      third: { en: "bangs", bn: "ব্যাংস" },
      ing: { en: "banging", bn: "ব্যাংগিং" }
    }
  },
  {
    word: "banish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to send someone away from a country or place as punishment",
    meaningBn: "নির্বাসিত করা বা তাড়িয়ে দেওয়া",
    forms: {
      base: { en: "banish", bn: "ব্যা-নিশ" },
      past: { en: "banished", bn: "ব্যা-নিশড" },
      participle: { en: "banished", bn: "ব্যা-নিশড" },
      third: { en: "banishes", bn: "ব্যা-নিশেস" },
      ing: { en: "banishing", bn: "ব্যা-নিশিং" }
    }
  },
  {
    word: "bash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strike hard and violently",
    meaningBn: "সজোরে আঘাত করা বা পেটানো",
    forms: {
      base: { en: "bash", bn: "ব্যাশ" },
      past: { en: "bashed", bn: "ব্যাশড" },
      participle: { en: "bashed", bn: "ব্যাশড" },
      third: { en: "bashes", bn: "ব্যাশেস" },
      ing: { en: "bashing", bn: "ব্যাশিং" }
    }
  },
  {
    word: "bat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to hit a ball with a bat in cricket or baseball",
    meaningBn: "ব্যাট করা বা আঘাত করা",
    forms: {
      base: { en: "bat", bn: "ব্যাট" },
      past: { en: "batted", bn: "ব্যাটেড" },
      participle: { en: "batted", bn: "ব্যাটেড" },
      third: { en: "bats", bn: "ব্যাটস" },
      ing: { en: "batting", bn: "ব্যাটিং" }
    }
  },
  {
    word: "balance",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep or put something in a steady position",
    meaningBn: "ভারসাম্য রক্ষা করা",
    forms: {
      base: { en: "balance", bn: "ব্যা-ল্যান্স" },
      past: { en: "balanced", bn: "ব্যা-ল্যান্সড" },
      participle: { en: "balanced", bn: "ব্যা-ল্যান্সড" },
      third: { en: "balances", bn: "ব্যা-ল্যান্সেস" },
      ing: { en: "balancing", bn: "ব্যা-ল্যান্সিং" }
    }
  },
  {
    word: "ban",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to officially or legally prohibit something",
    meaningBn: "নিষিদ্ধ করা",
    forms: {
      base: { en: "ban", bn: "ব্যান" },
      past: { en: "banned", bn: "ব্যানড" },
      participle: { en: "banned", bn: "ব্যানড" },
      third: { en: "bans", bn: "ব্যানস" },
      ing: { en: "banning", bn: "ব্যানিং" }
    }
  },
  {
    word: "bark",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make the sharp explosive cry of a dog",
    meaningBn: "ঘেউ ঘেউ করা",
    forms: {
      base: { en: "bark", bn: "বার্ক" },
      past: { en: "barked", bn: "বার্কড" },
      participle: { en: "barked", bn: "বার্কড" },
      third: { en: "barks", bn: "বার্কস" },
      ing: { en: "barking", bn: "বার্কিং" }
    }
  },
  {
    word: "be",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to exist or occur",
    meaningBn: "হওয়া বা থাকা",
    forms: {
      base: { en: "be", bn: "বি" },
      past: { en: "was / were", bn: "ওয়াজ / ওয়্যার" },
      participle: { en: "been", bn: "বিন" },
      third: { en: "is", bn: "ইজ" },
      ing: { en: "being", bn: "বিয়িং" }
    }
  },
  {
    word: "bear",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to carry, support, or endure something",
    meaningBn: "সহ্য করা বা বহন করা",
    forms: {
      base: { en: "bear", bn: "বেয়ার" },
      past: { en: "bore", bn: "বোর" },
      participle: { en: "borne", bn: "বোর্ন" },
      third: { en: "bears", bn: "বেয়ার্স" },
      ing: { en: "bearing", bn: "বেয়ারিং" }
    }
  },
  {
    word: "beat",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "Base = Past, Participle different",
    meaningEn: "to strike repeatedly or defeat someone",
    meaningBn: "প্রহার করা বা পরাজিত করা",
    forms: {
      base: { en: "beat", bn: "বিট" },
      past: { en: "beat", bn: "বিট" },
      participle: { en: "beaten", bn: "বিটেন" },
      third: { en: "beats", bn: "বিটস" },
      ing: { en: "beating", bn: "বিটিং" }
    }
  },
  {
    word: "beautify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to improve the appearance of something",
    meaningBn: "সুন্দর বা সুশোভিত করা",
    forms: {
      base: { en: "beautify", bn: "বিউ-টি-ফাই" },
      past: { en: "beautified", bn: "বিউ-টি-ফাইড" },
      participle: { en: "beautified", bn: "বিউ-টি-ফাইড" },
      third: { en: "beautifies", bn: "বিউ-টি-ফাইজ" },
      ing: { en: "beautifying", bn: "বিউ-টি-ফাইং" }
    }
  },
  {
    word: "befall",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to happen to someone, especially something bad",
    meaningBn: "ঘটা বা আপতিত হওয়া",
    forms: {
      base: { en: "befall", bn: "বি-ফল" },
      past: { en: "befell", bn: "বি-ফেল" },
      participle: { en: "befallen", bn: "বি-ফলেন" },
      third: { en: "befalls", bn: "বি-ফলস" },
      ing: { en: "befalling", bn: "বি-ফলিং" }
    }
  },
  {
    word: "beg",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ask someone earnestly or humbly for something",
    meaningBn: "ভিক্ষা করা বা মিনতি করা",
    forms: {
      base: { en: "beg", bn: "বেগ" },
      past: { en: "begged", bn: "বেগড" },
      participle: { en: "begged", bn: "বেগড" },
      third: { en: "begs", bn: "বেগস" },
      ing: { en: "begging", bn: "বেগিং" }
    }
  },
  {
    word: "beget",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to bring a child into existence or cause something",
    meaningBn: "জন্ম দেওয়া বা উৎপাদন করা",
    forms: {
      base: { en: "beget", bn: "বি-গেট" },
      past: { en: "begot", bn: "বি-গট" },
      participle: { en: "begotten", bn: "বি-গটেন" },
      third: { en: "begets", bn: "বি-গেটস" },
      ing: { en: "begetting", bn: "বি-গেটিং" }
    }
  },
  {
    word: "behave",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to act or conduct oneself in a specified way",
    meaningBn: "আচরণ বা ব্যবহার করা",
    forms: {
      base: { en: "behave", bn: "বি-হেভ" },
      past: { en: "behaved", bn: "বি-হেভড" },
      participle: { en: "behaved", bn: "বি-হেভড" },
      third: { en: "behaves", bn: "বি-হেভস" },
      ing: { en: "behaving", bn: "বি-হেভিং" }
    }
  },
  {
    word: "behold",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to see or observe someone or something remarkable",
    meaningBn: "তাকানো বা দর্শন করা",
    forms: {
      base: { en: "behold", bn: "বি-হোল্ড" },
      past: { en: "beheld", bn: "বি-হেল্ড" },
      participle: { en: "beheld", bn: "বি-হেল্ড" },
      third: { en: "beholds", bn: "বি-হোল্ডস" },
      ing: { en: "beholding", bn: "বি-হোল্ডিং" }
    }
  },
  {
    word: "believe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to accept that something is true",
    meaningBn: "বিশ্বাস করা",
    forms: {
      base: { en: "believe", bn: "বি-লিভ" },
      past: { en: "believed", bn: "বি-লিভড" },
      participle: { en: "believed", bn: "বি-লিভড" },
      third: { en: "believes", bn: "বি-লিভস" },
      ing: { en: "believing", bn: "বি-লিভিং" }
    }
  },
  {
    word: "belong",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be the property of or be a member of",
    meaningBn: "অধীনে থাকা বা অন্তর্ভুক্ত হওয়া",
    forms: {
      base: { en: "belong", bn: "বি-লং" },
      past: { en: "belonged", bn: "বি-লংড" },
      participle: { en: "belonged", bn: "বি-লংড" },
      third: { en: "belongs", bn: "বি-লংস" },
      ing: { en: "belonging", bn: "বি-লংগিং" }
    }
  },
  {
    word: "bend",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to shape or force something straight into a curve",
    meaningBn: "বাঁকানো বা নত হওয়া",
    forms: {
      base: { en: "bend", bn: "বেন্ড" },
      past: { en: "bent", bn: "বেন্ট" },
      participle: { en: "bent", bn: "বেন্ট" },
      third: { en: "bends", bn: "বেন্ডস" },
      ing: { en: "bending", bn: "বেন্ডিং" }
    }
  },
  {
    word: "bereave",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to be deprived of a loved one through death",
    meaningBn: "স্বজনহারা বা বঞ্চিত করা",
    forms: {
      base: { en: "bereave", bn: "বি-রিভ" },
      past: { en: "bereft", bn: "বি-রেফট" },
      participle: { en: "bereft", bn: "বি-রেফট" },
      third: { en: "bereaves", bn: "বি-রিভস" },
      ing: { en: "bereaving", bn: "বি-রিভিং" }
    }
  },
  {
    word: "beseech",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to ask someone urgently and fervently to do something",
    meaningBn: "আকুল মিনতি বা প্রার্থনা করা",
    forms: {
      base: { en: "beseech", bn: "বি-সিচ" },
      past: { en: "besought", bn: "বি-সট" },
      participle: { en: "besought", bn: "বি-সট" },
      third: { en: "beseeches", bn: "বি-সিচেস" },
      ing: { en: "beseeching", bn: "বি-সিচিং" }
    }
  },
  {
    word: "bet",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to risk a sum of money against someone else's on a result",
    meaningBn: "বাজি ধরা",
    forms: {
      base: { en: "bet", bn: "বেট" },
      past: { en: "bet", bn: "বেট" },
      participle: { en: "bet", bn: "বেট" },
      third: { en: "bets", bn: "বেটস" },
      ing: { en: "betting", bn: "বেটিং" }
    }
  },
  {
    word: "become",
    type: "irregular",
    pattern: "v1-v3-same",
    patternLabel: "Base = Past participle",
    meaningEn: "to begin to be something",
    meaningBn: "হওয়া বা পরিণত হওয়া",
    forms: {
      base: { en: "become", bn: "বি-কাম" },
      past: { en: "became", bn: "বি-কেম" },
      participle: { en: "become", bn: "বি-কাম" },
      third: { en: "becomes", bn: "বি-কামস" },
      ing: { en: "becoming", bn: "বি-কামিং" }
    }
  },
  {
    word: "begin",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to start doing something",
    meaningBn: "শুরু করা",
    forms: {
      base: { en: "begin", bn: "বি-গিন" },
      past: { en: "began", bn: "বি-গ্যান" },
      participle: { en: "begun", bn: "বি-গান" },
      third: { en: "begins", bn: "বি-গিনস" },
      ing: { en: "beginning", bn: "বি-গিনিং" }
    }
  },
  {
    word: "betray",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be disloyal to someone who trusts you",
    meaningBn: "বিশ্বাসঘাতকতা করা",
    forms: {
      base: { en: "betray", bn: "বি-ট্রে" },
      past: { en: "betrayed", bn: "বি-ট্রেড" },
      participle: { en: "betrayed", bn: "বি-ট্রেড" },
      third: { en: "betrays", bn: "বি-ট্রেজ" },
      ing: { en: "betraying", bn: "বি-ট্রেয়িং" }
    }
  },
  {
    word: "bid",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to offer a certain price for something or command",
    meaningBn: "নিলামে দাম হাঁকা বা আদেশ করা",
    forms: {
      base: { en: "bid", bn: "বিড" },
      past: { en: "bid", bn: "বিড" },
      participle: { en: "bid", bn: "বিড" },
      third: { en: "bids", bn: "বিডস" },
      ing: { en: "bidding", bn: "বিডিং" }
    }
  },
  {
    word: "bind",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to tie or fasten something tightly together",
    meaningBn: "বাঁধা বা আবদ্ধ করা",
    forms: {
      base: { en: "bind", bn: "বাইন্ড" },
      past: { en: "bound", bn: "বাউন্ড" },
      participle: { en: "bound", bn: "বাউন্ড" },
      third: { en: "binds", bn: "বাইন্ডস" },
      ing: { en: "binding", bn: "বাইন্ডিং" }
    }
  },
  {
    word: "bite",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to use the teeth to cut into something",
    meaningBn: "কামড়ানো",
    forms: {
      base: { en: "bite", bn: "বাইট" },
      past: { en: "bit", bn: "বিট" },
      participle: { en: "bitten", bn: "বিটেন" },
      third: { en: "bites", bn: "বাইটস" },
      ing: { en: "biting", bn: "বাইটিং" }
    }
  },
  {
    word: "bleed",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to lose blood from the body",
    meaningBn: "রক্তপাত হওয়া বা রক্ত ঝরা",
    forms: {
      base: { en: "bleed", bn: "ব্লিড" },
      past: { en: "bled", bn: "ব্লেড" },
      participle: { en: "bled", bn: "ব্লেড" },
      third: { en: "bleeds", bn: "ব্লিডস" },
      ing: { en: "bleeding", bn: "ব্লিডিং" }
    }
  },
  {
    word: "bless",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ask God to protect or favor someone",
    meaningBn: "আশীর্বাদ করা",
    forms: {
      base: { en: "bless", bn: "ব্লেস" },
      past: { en: "blessed", bn: "ব্লেসড" },
      participle: { en: "blessed", bn: "ব্লেসড" },
      third: { en: "blesses", bn: "ব্লেসেস" },
      ing: { en: "blessing", bn: "ব্লেসিং" }
    }
  },
  {
    word: "blossom",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to produce flowers or develop in a promising way",
    meaningBn: "ফুল ফোটা বা বিকশিত হওয়া",
    forms: {
      base: { en: "blossom", bn: "ব্ল-সম" },
      past: { en: "blossomed", bn: "ব্ল-সমড" },
      participle: { en: "blossomed", bn: "ব্ল-সমড" },
      third: { en: "blossoms", bn: "ব্ল-সমস" },
      ing: { en: "blossoming", bn: "ব্ল-সমিং" }
    }
  },
  {
    word: "blow",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to move creating an air current or expel air",
    meaningBn: "বাতাস বওয়া বা ফুঁ দেওয়া",
    forms: {
      base: { en: "blow", bn: "ব্লো" },
      past: { en: "blew", bn: "ব্লিউ" },
      participle: { en: "blown", bn: "ব্লোন" },
      third: { en: "blows", bn: "ব্লোজ" },
      ing: { en: "blowing", bn: "ব্লোয়িং" }
    }
  },
  {
    word: "blur",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become unclear or less distinct",
    meaningBn: "ঝাপসা বা অস্পষ্ট করা",
    forms: {
      base: { en: "blur", bn: "ব্লার" },
      past: { en: "blurred", bn: "ব্লার্ড" },
      participle: { en: "blurred", bn: "ব্লার্ড" },
      third: { en: "blurs", bn: "ব্লার্স" },
      ing: { en: "blurring", bn: "ব্লারিং" }
    }
  },
  {
    word: "blush",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become red in the face from shyness or embarrassment",
    meaningBn: "লজ্জায় মুখ লাল হওয়া",
    forms: {
      base: { en: "blush", bn: "ব্লাশ" },
      past: { en: "blushed", bn: "ব্লাশড" },
      participle: { en: "blushed", bn: "ব্লাশড" },
      third: { en: "blushes", bn: "ব্লাশেস" },
      ing: { en: "blushing", bn: "ব্লাশিং" }
    }
  },
  {
    word: "blame",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to assign responsibility for a fault or wrong",
    meaningBn: "দোষারোপ করা বা দায়ী করা",
    forms: {
      base: { en: "blame", bn: "ব্লেম" },
      past: { en: "blamed", bn: "ব্লেমড" },
      participle: { en: "blamed", bn: "ব্লেমড" },
      third: { en: "blames", bn: "ব্লেমস" },
      ing: { en: "blaming", bn: "ব্লেমিং" }
    }
  },
  {
    word: "blink",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shut and open the eyes quickly",
    meaningBn: "চোখের পলক ফেলা বা মিটমিট করা",
    forms: {
      base: { en: "blink", bn: "ব্লিংক" },
      past: { en: "blinked", bn: "ব্লিংকড" },
      participle: { en: "blinked", bn: "ব্লিংকড" },
      third: { en: "blinks", bn: "ব্লিংকস" },
      ing: { en: "blinking", bn: "ব্লিংকিং" }
    }
  },
  {
    word: "block",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make movement or flow difficult or impossible",
    meaningBn: "বাধা দেওয়া বা আটকে দেওয়া",
    forms: {
      base: { en: "block", bn: "ব্লক" },
      past: { en: "blocked", bn: "ব্লকড" },
      participle: { en: "blocked", bn: "ব্লকড" },
      third: { en: "blocks", bn: "ব্লকস" },
      ing: { en: "blocking", bn: "ব্লকিং" }
    }
  },
  {
    word: "board",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to get on or into a ship, aircraft, or vehicle",
    meaningBn: "যানবাহনে ওঠা বা আরোহণ করা",
    forms: {
      base: { en: "board", bn: "বোর্ড" },
      past: { en: "boarded", bn: "বোর্ডেড" },
      participle: { en: "boarded", bn: "বোর্ডেড" },
      third: { en: "boards", bn: "বোর্ডস" },
      ing: { en: "boarding", bn: "বোর্ডিং" }
    }
  },
  {
    word: "boast",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to talk with excessive pride about achievements",
    meaningBn: "গর্ব করা বা বড়াই করা",
    forms: {
      base: { en: "boast", bn: "বোস্ট" },
      past: { en: "boasted", bn: "বোস্টেড" },
      participle: { en: "boasted", bn: "বোস্টেড" },
      third: { en: "boasts", bn: "বোস্টস" },
      ing: { en: "boasting", bn: "বোস্টিং" }
    }
  },
  {
    word: "boil",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to reach the temperature at which liquid bubbles",
    meaningBn: "ফোটানো বা সেদ্ধ করা",
    forms: {
      base: { en: "boil", bn: "বয়েল" },
      past: { en: "boiled", bn: "বয়েলড" },
      participle: { en: "boiled", bn: "বয়েলড" },
      third: { en: "boils", bn: "বয়েলস" },
      ing: { en: "boiling", bn: "বয়েলিং" }
    }
  },
  {
    word: "borrow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take and use something belonging to someone else",
    meaningBn: "ধার নেওয়া",
    forms: {
      base: { en: "borrow", bn: "ব-রো" },
      past: { en: "borrowed", bn: "ব-রোড" },
      participle: { en: "borrowed", bn: "ব-রোড" },
      third: { en: "borrows", bn: "ব-রোজ" },
      ing: { en: "borrowing", bn: "ব-রোয়িং" }
    }
  },
  {
    word: "bow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bend the head or upper body as a sign of respect",
    meaningBn: "মাথা নত করা বা অভিবাদন জানানো",
    forms: {
      base: { en: "bow", bn: "বাউ" },
      past: { en: "bowed", bn: "বাউড" },
      participle: { en: "bowed", bn: "বাউড" },
      third: { en: "bows", bn: "বাউজ" },
      ing: { en: "bowing", bn: "বাউইং" }
    }
  },
  {
    word: "box",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fight an opponent using fists with padded gloves",
    meaningBn: "মুষ্টিযুদ্ধ করা বা বাক্সবন্দী করা",
    forms: {
      base: { en: "box", bn: "বক্স" },
      past: { en: "boxed", bn: "বক্সড" },
      participle: { en: "boxed", bn: "বক্সড" },
      third: { en: "boxes", bn: "বক্সেস" },
      ing: { en: "boxing", bn: "বক্সিং" }
    }
  },
  {
    word: "bounce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move quickly up, back, or away after hitting a surface",
    meaningBn: "লাফিয়ে ওঠা বা ধাক্কা খেয়ে ফিরে আসা",
    forms: {
      base: { en: "bounce", bn: "বাউন্স" },
      past: { en: "bounced", bn: "বাউন্সড" },
      participle: { en: "bounced", bn: "বাউন্সড" },
      third: { en: "bounces", bn: "বাউন্সেস" },
      ing: { en: "bouncing", bn: "বাউন্সিং" }
    }
  },
  {
    word: "bray",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make the loud harsh cry of a donkey",
    meaningBn: "গাধার মতো ডাকা",
    forms: {
      base: { en: "bray", bn: "ব্রে" },
      past: { en: "brayed", bn: "ব্রেড" },
      participle: { en: "brayed", bn: "ব্রেড" },
      third: { en: "brays", bn: "ব্রেজ" },
      ing: { en: "braying", bn: "ব্রেয়িং" }
    }
  },
  {
    word: "break",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to separate into pieces as a result of a blow or shock",
    meaningBn: "ভাঙা বা নষ্ট করা",
    forms: {
      base: { en: "break", bn: "ব্রেক" },
      past: { en: "broke", bn: "ব্রোক" },
      participle: { en: "broken", bn: "ব্রোকেন" },
      third: { en: "breaks", bn: "ব্রেকস" },
      ing: { en: "breaking", bn: "ব্রেকিং" }
    }
  },
  {
    word: "breathe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take air into the lungs and expel it",
    meaningBn: "শ্বাস নেওয়া বা নিঃশ্বাস ফেলা",
    forms: {
      base: { en: "breathe", bn: "ব্রিদ" },
      past: { en: "breathed", bn: "ব্রিদড" },
      participle: { en: "breathed", bn: "ব্রিদড" },
      third: { en: "breathes", bn: "ব্রিদস" },
      ing: { en: "breathing", bn: "ব্রিদিং" }
    }
  },
  {
    word: "breed",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to mate and produce offspring or rear animals",
    meaningBn: "প্রজনন করা বা প্রতিপালন করা",
    forms: {
      base: { en: "breed", bn: "ব্রিড" },
      past: { en: "bred", bn: "ব্রেড" },
      participle: { en: "bred", bn: "ব্রেড" },
      third: { en: "breeds", bn: "ব্রিডস" },
      ing: { en: "breeding", bn: "ব্রিডিং" }
    }
  },
  {
    word: "bring",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to take or go with someone or something to a place",
    meaningBn: "আনা বা নিয়ে আসা",
    forms: {
      base: { en: "bring", bn: "ব্রিং" },
      past: { en: "brought", bn: "ব্রট" },
      participle: { en: "brought", bn: "ব্রট" },
      third: { en: "brings", bn: "ব্রিংস" },
      ing: { en: "bringing", bn: "ব্রিংগিং" }
    }
  },
  {
    word: "broadcast",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to transmit a program or information by radio or TV",
    meaningBn: "সম্প্রচার বা প্রচার করা",
    forms: {
      base: { en: "broadcast", bn: "ব্রড-কাস্ট" },
      past: { en: "broadcast", bn: "ব্রড-কাস্ট" },
      participle: { en: "broadcast", bn: "ব্রড-কাস্ট" },
      third: { en: "broadcasts", bn: "ব্রড-কাস্টস" },
      ing: { en: "broadcasting", bn: "ব্রড-কাস্টিং" }
    }
  },
  {
    word: "brush",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to clean, smooth, or sweep with a brush",
    meaningBn: "ব্রাশ করা বা ঝাড়া",
    forms: {
      base: { en: "brush", bn: "ব্রাশ" },
      past: { en: "brushed", bn: "ব্রাশড" },
      participle: { en: "brushed", bn: "ব্রাশড" },
      third: { en: "brushes", bn: "ব্রাশেস" },
      ing: { en: "brushing", bn: "ব্রাশিং" }
    }
  },
  {
    word: "build",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to construct by putting parts together",
    meaningBn: "নির্মাণ করা বা গড়া",
    forms: {
      base: { en: "build", bn: "বিল্ড" },
      past: { en: "built", bn: "বিল্ট" },
      participle: { en: "built", bn: "বিল্ট" },
      third: { en: "builds", bn: "বিল্ডস" },
      ing: { en: "building", bn: "বিল্ডিং" }
    }
  },
  {
    word: "buy",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to obtain in exchange for payment",
    meaningBn: "কেনা বা ক্রয় করা",
    forms: {
      base: { en: "buy", bn: "বাই" },
      past: { en: "bought", bn: "বট" },
      participle: { en: "bought", bn: "বট" },
      third: { en: "buys", bn: "বাইস" },
      ing: { en: "buying", bn: "বাইং" }
    }
  },
  {
    word: "bounce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move quickly up, back, or away after hitting a surface",
    meaningBn: "লাফিয়ে ওঠা বা ধাক্কা খেয়ে ফিরে আসা",
    forms: {
      base: { en: "bounce", bn: "বাউন্স" },
      past: { en: "bounced", bn: "বাউন্সড" },
      participle: { en: "bounced", bn: "বাউন্সড" },
      third: { en: "bounces", bn: "বাউন্সেস" },
      ing: { en: "bouncing", bn: "বাউন্সিং" }
    }
  },
  {
    word: "burn",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to be on fire or destroy with heat",
    meaningBn: "পোড়া বা জ্বালানো",
    forms: {
      base: { en: "burn", bn: "বার্ন" },
      past: { en: "burnt", bn: "বার্ন্ট" },
      participle: { en: "burnt", bn: "বার্ন্ট" },
      third: { en: "burns", bn: "বার্নস" },
      ing: { en: "burning", bn: "বার্নিং" }
    }
  },
  {
    word: "burst",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to break open or apart suddenly and violently",
    meaningBn: "ফেটে যাওয়া বা বিস্ফোরিত হওয়া",
    forms: {
      base: { en: "burst", bn: "বার্স্ট" },
      past: { en: "burst", bn: "বার্স্ট" },
      participle: { en: "burst", bn: "বার্স্ট" },
      third: { en: "bursts", bn: "বার্স্টস" },
      ing: { en: "bursting", bn: "বার্স্টিং" }
    }
  },
  {
    word: "bury",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put or hide under ground",
    meaningBn: "কবর দেওয়া বা মাটির নিচে চাপা দেওয়া",
    forms: {
      base: { en: "bury", bn: "বেরি" },
      past: { en: "buried", bn: "বেরিড" },
      participle: { en: "buried", bn: "বেরিড" },
      third: { en: "buries", bn: "বেরিজ" },
      ing: { en: "burying", bn: "বেরিয়িং" }
    }
  },
  {
    word: "bust",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to break, split, or burst",
    meaningBn: "ভেঙে ফেলা বা ফেটে যাওয়া",
    forms: {
      base: { en: "bust", bn: "বাস্ট" },
      past: { en: "bust", bn: "বাস্ট" },
      participle: { en: "bust", bn: "বাস্ট" },
      third: { en: "busts", bn: "বাস্টস" },
      ing: { en: "busting", bn: "বাস্টিং" }
    }
  },
  {
    word: "buzz",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a low, continuous humming sound like a bee",
    meaningBn: "গুনগুন করা বা ভোঁ ভোঁ শব্দ করা",
    forms: {
      base: { en: "buzz", bn: "বাজ" },
      past: { en: "buzzed", bn: "বাজড" },
      participle: { en: "buzzed", bn: "বাজড" },
      third: { en: "buzzes", bn: "বাজেস" },
      ing: { en: "buzzing", bn: "বাজিং" }
    }
  },
  // === C ===
  {
    word: "calculate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to determine the amount or number mathematically",
    meaningBn: "হিসাব বা গণনা করা",
    forms: {
      base: { en: "calculate", bn: "ক্যাল-কিউ-লেট" },
      past: { en: "calculated", bn: "ক্যাল-কিউ-লেটেড" },
      participle: { en: "calculated", bn: "ক্যাল-কিউ-লেটেড" },
      third: { en: "calculates", bn: "ক্যাল-কিউ-লেটস" },
      ing: { en: "calculating", bn: "ক্যাল-কিউ-লেটিং" }
    }
  },
  {
    word: "canvass",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to solicit votes or opinions from people",
    meaningBn: "ভোট বা সমর্থন চাওয়া",
    forms: {
      base: { en: "canvass", bn: "ক্যান-ভাস" },
      past: { en: "canvassed", bn: "ক্যান-ভাসড" },
      participle: { en: "canvassed", bn: "ক্যান-ভাসড" },
      third: { en: "canvasses", bn: "ক্যান-ভাসেস" },
      ing: { en: "canvassing", bn: "ক্যান-ভাসিং" }
    }
  },
  {
    word: "caress",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to touch or stroke gently or lovingly",
    meaningBn: "আদর করা বা স্নেহভরে স্পর্শ করা",
    forms: {
      base: { en: "caress", bn: "ক্যা-রেস" },
      past: { en: "caressed", bn: "ক্যা-রেসড" },
      participle: { en: "caressed", bn: "ক্যা-রেসড" },
      third: { en: "caresses", bn: "ক্যা-রেসেস" },
      ing: { en: "caressing", bn: "ক্যা-রেসিং" }
    }
  },
  {
    word: "call",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cry out or summon",
    meaningBn: "ডাকা বা ফোন করা",
    forms: {
      base: { en: "call", bn: "কল" },
      past: { en: "called", bn: "কলড" },
      participle: { en: "called", bn: "কলড" },
      third: { en: "calls", bn: "কলস" },
      ing: { en: "calling", bn: "কলিং" }
    }
  },
  {
    word: "carry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to support and move someone or something from one place to another",
    meaningBn: "বহন করা বা বয়ে নিয়ে যাওয়া",
    forms: {
      base: { en: "carry", bn: "ক্যারি" },
      past: { en: "carried", bn: "ক্যারিড" },
      participle: { en: "carried", bn: "ক্যারিড" },
      third: { en: "carries", bn: "ক্যারিজ" },
      ing: { en: "carrying", bn: "ক্যারিং" }
    }
  },
  {
    word: "carve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cut a hard material to produce an object or design",
    meaningBn: "খোদাই করা বা কেটে নকশা তৈরি করা",
    forms: {
      base: { en: "carve", bn: "কার্ভ" },
      past: { en: "carved", bn: "কার্ভড" },
      participle: { en: "carved", bn: "কার্ভড" },
      third: { en: "carves", bn: "কার্ভস" },
      ing: { en: "carving", bn: "কার্ভিং" }
    }
  },
  {
    word: "cash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give or obtain notes or coins for a check",
    meaningBn: "নগদ টাকায় ভাঙানো",
    forms: {
      base: { en: "cash", bn: "ক্যাশ" },
      past: { en: "cashed", bn: "ক্যাশড" },
      participle: { en: "cashed", bn: "ক্যাশড" },
      third: { en: "cashes", bn: "ক্যাশেস" },
      ing: { en: "cashing", bn: "ক্যাশিং" }
    }
  },
  {
    word: "cast",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to throw something forcefully in a specified direction",
    meaningBn: "নিক্ষেপ করা বা ছোড়া",
    forms: {
      base: { en: "cast", bn: "কাস্ট" },
      past: { en: "cast", bn: "কাস্ট" },
      participle: { en: "cast", bn: "কাস্ট" },
      third: { en: "casts", bn: "কাস্টস" },
      ing: { en: "casting", bn: "কাস্টিং" }
    }
  },
  {
    word: "catch",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to intercept and hold something that has been thrown",
    meaningBn: "ধরা বা লুফে নেওয়া",
    forms: {
      base: { en: "catch", bn: "ক্যাচ" },
      past: { en: "caught", bn: "কট" },
      participle: { en: "caught", bn: "কট" },
      third: { en: "catches", bn: "ক্যাচেস" },
      ing: { en: "catching", bn: "ক্যাচিং" }
    }
  },
  {
    word: "cause",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something happen",
    meaningBn: "কারণ হওয়া বা ঘটানো",
    forms: {
      base: { en: "cause", bn: "কজ" },
      past: { en: "caused", bn: "কজড" },
      participle: { en: "caused", bn: "কজড" },
      third: { en: "causes", bn: "কজেস" },
      ing: { en: "causing", bn: "কজিং" }
    }
  },
  {
    word: "cease",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring or come to an end",
    meaningBn: "থামা বা বন্ধ করা",
    forms: {
      base: { en: "cease", bn: "সিজ" },
      past: { en: "ceased", bn: "সিজড" },
      participle: { en: "ceased", bn: "সিজড" },
      third: { en: "ceases", bn: "সিজেস" },
      ing: { en: "ceasing", bn: "সিজিং" }
    }
  },
  {
    word: "celebrate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to acknowledge a happy day or event with an enjoyable activity",
    meaningBn: "উদযাপন বা আনন্দ অনুষ্ঠান করা",
    forms: {
      base: { en: "celebrate", bn: "সে-লি-ব্রেট" },
      past: { en: "celebrated", bn: "সে-লি-ব্রেটেড" },
      participle: { en: "celebrated", bn: "সে-লি-ব্রেটেড" },
      third: { en: "celebrates", bn: "সে-লি-ব্রেটস" },
      ing: { en: "celebrating", bn: "সে-লি-ব্রেটিং" }
    }
  },
  {
    word: "challenge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to invite someone to engage in a contest",
    meaningBn: "আহ্বান বা চ্যালেঞ্জ জানানো",
    forms: {
      base: { en: "challenge", bn: "চ্যা-লেঞ্জ" },
      past: { en: "challenged", bn: "চ্যা-লেঞ্জড" },
      participle: { en: "challenged", bn: "চ্যা-লেঞ্জড" },
      third: { en: "challenges", bn: "চ্যা-লেঞ্জেস" },
      ing: { en: "challenging", bn: "চ্যা-লেঞ্জিং" }
    }
  },
  {
    word: "change",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become different",
    meaningBn: "পরিবর্তন করা বা বদলানো",
    forms: {
      base: { en: "change", bn: "চেঞ্জ" },
      past: { en: "changed", bn: "চেঞ্জড" },
      participle: { en: "changed", bn: "চেঞ্জড" },
      third: { en: "changes", bn: "চেঞ্জেস" },
      ing: { en: "changing", bn: "চেঞ্জিং" }
    }
  },
  {
    word: "charge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to demand an amount as a price or accuse formally",
    meaningBn: "দাম চাওয়া বা অভিযুক্ত করা",
    forms: {
      base: { en: "charge", bn: "চার্জ" },
      past: { en: "charged", bn: "চার্জড" },
      participle: { en: "charged", bn: "চার্জড" },
      third: { en: "charges", bn: "চার্জেস" },
      ing: { en: "charging", bn: "চার্জিং" }
    }
  },
  {
    word: "chase",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pursue in order to catch or catch up with",
    meaningBn: "তাড়া করা বা পিছু নেওয়া",
    forms: {
      base: { en: "chase", bn: "চেজ" },
      past: { en: "chased", bn: "চেজড" },
      participle: { en: "chased", bn: "চেজড" },
      third: { en: "chases", bn: "চেজেস" },
      ing: { en: "chasing", bn: "চেজিং" }
    }
  },
  {
    word: "chat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to talk in a friendly and informal way",
    meaningBn: "গল্পগুজব বা আড্ডা দেওয়া",
    forms: {
      base: { en: "chat", bn: "চ্যাট" },
      past: { en: "chatted", bn: "চ্যাটেড" },
      participle: { en: "chatted", bn: "চ্যাটেড" },
      third: { en: "chats", bn: "চ্যাটস" },
      ing: { en: "chatting", bn: "চ্যাটিং" }
    }
  },
  {
    word: "check",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to examine something in order to determine its accuracy",
    meaningBn: "পরীক্ষা করা বা যাচাই করা",
    forms: {
      base: { en: "check", bn: "চেক" },
      past: { en: "checked", bn: "চেকড" },
      participle: { en: "checked", bn: "চেকড" },
      third: { en: "checks", bn: "চেকস" },
      ing: { en: "checking", bn: "চেকিং" }
    }
  },
  {
    word: "cheer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shout for joy or in praise or encouragement",
    meaningBn: "আনন্দধ্বনি করা বা উৎসাহ দেওয়া",
    forms: {
      base: { en: "cheer", bn: "চিয়ার" },
      past: { en: "cheered", bn: "চিয়ার্ড" },
      participle: { en: "cheered", bn: "চিয়ার্ড" },
      third: { en: "cheers", bn: "চিয়ার্স" },
      ing: { en: "cheering", bn: "চিয়ারিং" }
    }
  },
  {
    word: "chew",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bite and work food in the mouth with the teeth",
    meaningBn: "চিবানো",
    forms: {
      base: { en: "chew", bn: "চিউ" },
      past: { en: "chewed", bn: "চিউড" },
      participle: { en: "chewed", bn: "চিউড" },
      third: { en: "chews", bn: "চিউজ" },
      ing: { en: "chewing", bn: "চিউইং" }
    }
  },
    {
    word: "chide",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to scold or rebuke someone gently",
    meaningBn: "তিরস্কার বা বকুনি দেওয়া",
    forms: {
      base: { en: "chide", bn: "চাইড" },
      past: { en: "chid", bn: "চিড" },
      participle: { en: "chidden", bn: "চিডেন" },
      third: { en: "chides", bn: "চাইডস" },
      ing: { en: "chiding", bn: "চাইডিং" }
    }
  },
  {
    word: "chip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cut or break a small piece from a hard material",
    meaningBn: "টুকরো করে কাটা বা ভেঙে ফেলা",
    forms: {
      base: { en: "chip", bn: "চিপ" },
      past: { en: "chipped", bn: "চিপড" },
      participle: { en: "chipped", bn: "চিপড" },
      third: { en: "chips", bn: "চিপস" },
      ing: { en: "chipping", bn: "চিপিং" }
    }
  },
  {
    word: "choke",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have severe difficulty in breathing",
    meaningBn: "শ্বাসরোধ হওয়া বা গলা আটকে যাওয়া",
    forms: {
      base: { en: "choke", bn: "চোক" },
      past: { en: "choked", bn: "চোকড" },
      participle: { en: "choked", bn: "চোকড" },
      third: { en: "chokes", bn: "চোকস" },
      ing: { en: "choking", bn: "চোকিং" }
    }
  },
  {
    word: "choose",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to pick out or select as the best option",
    meaningBn: "বেছে নেওয়া বা পছন্দ করা",
    forms: {
      base: { en: "choose", bn: "চুজ" },
      past: { en: "chose", bn: "চোজ" },
      participle: { en: "chosen", bn: "চোজেন" },
      third: { en: "chooses", bn: "চুজেস" },
      ing: { en: "choosing", bn: "চুজিং" }
    }
  },
  {
    word: "claim",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to state or assert that something is the case",
    meaningBn: "দাবি করা",
    forms: {
      base: { en: "claim", bn: "ক্লেইম" },
      past: { en: "claimed", bn: "ক্লেইমড" },
      participle: { en: "claimed", bn: "ক্লেইমড" },
      third: { en: "claims", bn: "ক্লেইমস" },
      ing: { en: "claiming", bn: "ক্লেইমিং" }
    }
  },
  {
    word: "classify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange a group of things in classes or categories",
    meaningBn: "শ্রেণীবিভাগ করা",
    forms: {
      base: { en: "classify", bn: "ক্ল্যাসি-ফাই" },
      past: { en: "classified", bn: "ক্ল্যাসি-ফাইড" },
      participle: { en: "classified", bn: "ক্ল্যাসি-ফাইড" },
      third: { en: "classifies", bn: "ক্ল্যাসি-ফাইজ" },
      ing: { en: "classifying", bn: "ক্ল্যাসি-ফাইং" }
    }
  },
  {
    word: "clean",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something free of dirt or marks",
    meaningBn: "পরিষ্কার করা",
    forms: {
      base: { en: "clean", bn: "ক্লিন" },
      past: { en: "cleaned", bn: "ক্লিনড" },
      participle: { en: "cleaned", bn: "ক্লিনড" },
      third: { en: "cleans", bn: "ক্লিনস" },
      ing: { en: "cleaning", bn: "ক্লিনিং" }
    }
  },
  {
    word: "cleave",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to split or sever something along a natural line",
    meaningBn: "চিরে ফেলা বা দ্বিখণ্ডিত করা",
    forms: {
      base: { en: "cleave", bn: "ক্লিভ" },
      past: { en: "clove", bn: "ক্লোভ" },
      participle: { en: "cloven", bn: "ক্লোভেন" },
      third: { en: "cleaves", bn: "ক্লিভস" },
      ing: { en: "cleaving", bn: "ক্লিভিং" }
    }
  },
  {
    word: "click",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a short sharp sound or press a mouse button",
    meaningBn: "ক্লিক করা বা টিক শব্দ করা",
    forms: {
      base: { en: "click", bn: "ক্লিক" },
      past: { en: "clicked", bn: "ক্লিকড" },
      participle: { en: "clicked", bn: "ক্লিকড" },
      third: { en: "clicks", bn: "ক্লিকস" },
      ing: { en: "clicking", bn: "ক্লিকিং" }
    }
  },
  {
    word: "climb",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go or come up a slope, stairs, or tree",
    meaningBn: "আরোহণ করা বা বেয়ে ওঠা",
    forms: {
      base: { en: "climb", bn: "ক্লাইম্ব" },
      past: { en: "climbed", bn: "ক্লাইম্বড" },
      participle: { en: "climbed", bn: "ক্লাইম্বড" },
      third: { en: "climbs", bn: "ক্লাইম্বস" },
      ing: { en: "climbing", bn: "ক্লাইম্বিং" }
    }
  },
  {
    word: "cling",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to hold on tightly to someone or something",
    meaningBn: "আঁকড়ে ধরা বা লেগে থাকা",
    forms: {
      base: { en: "cling", bn: "ক্লিং" },
      past: { en: "clung", bn: "ক্লাং" },
      participle: { en: "clung", bn: "ক্লাং" },
      third: { en: "clings", bn: "ক্লিংস" },
      ing: { en: "clinging", bn: "ক্লিংগিং" }
    }
  },
  {
    word: "close",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move something so as to cover an opening",
    meaningBn: "বন্ধ করা",
    forms: {
      base: { en: "close", bn: "ক্লোজ" },
      past: { en: "closed", bn: "ক্লোজড" },
      participle: { en: "closed", bn: "ক্লোজড" },
      third: { en: "closes", bn: "ক্লোজেস" },
      ing: { en: "closing", bn: "ক্লোজিং" }
    }
  },
  {
    word: "clothe",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to put clothes on oneself or someone else",
    meaningBn: "পোশাক পরানো বা আচ্ছাদিত করা",
    forms: {
      base: { en: "clothe", bn: "ক্লোদ" },
      past: { en: "clad", bn: "ক্ল্যাড" },
      participle: { en: "clad", bn: "ক্ল্যাড" },
      third: { en: "clothes", bn: "ক্লোদস" },
      ing: { en: "clothing", bn: "ক্লোদিং" }
    }
  },
  {
    word: "clutch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to grasp or seize something tightly or eagerly",
    meaningBn: "খামচে ধরা বা শক্ত করে ধরা",
    forms: {
      base: { en: "clutch", bn: "ক্লাচ" },
      past: { en: "clutched", bn: "ক্লাচড" },
      participle: { en: "clutched", bn: "ক্লাচড" },
      third: { en: "clutches", bn: "ক্লাচেস" },
      ing: { en: "clutching", bn: "ক্লাচিং" }
    }
  },
  {
    word: "co-operate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to work jointly toward the same end",
    meaningBn: "সহযোগিতা করা",
    forms: {
      base: { en: "co-operate", bn: "কো-অপা-রেট" },
      past: { en: "co-operated", bn: "কো-অপা-রেটেড" },
      participle: { en: "co-operated", bn: "কো-অপা-রেটেড" },
      third: { en: "co-operates", bn: "কো-অপা-রেটস" },
      ing: { en: "co-operating", bn: "কো-অপা-রেটিং" }
    }
  },
  {
    word: "collapse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fall down or in suddenly",
    meaningBn: "ধসে পড়া বা ভেঙে পড়া",
    forms: {
      base: { en: "collapse", bn: "ক-ল্যাপস" },
      past: { en: "collapsed", bn: "ক-ল্যাপসড" },
      participle: { en: "collapsed", bn: "ক-ল্যাপসড" },
      third: { en: "collapses", bn: "ক-ল্যাপসেস" },
      ing: { en: "collapsing", bn: "ক-ল্যাপসিং" }
    }
  },
  {
    word: "collect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring or gather together things from various places",
    meaningBn: "সংগ্রহ করা বা জড়ো করা",
    forms: {
      base: { en: "collect", bn: "কা-লেক্ট" },
      past: { en: "collected", bn: "কা-লেক্টেড" },
      participle: { en: "collected", bn: "কা-লেক্টেড" },
      third: { en: "collects", bn: "কা-লেক্টস" },
      ing: { en: "collecting", bn: "কা-লেক্টিং" }
    }
  },
  {
    word: "colour",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to change the colour of something by painting or dyeing",
    meaningBn: "রঙ করা বা রঞ্জিত করা",
    forms: {
      base: { en: "colour", bn: "কা-লার" },
      past: { en: "coloured", bn: "কা-লার্ড" },
      participle: { en: "coloured", bn: "কা-লার্ড" },
      third: { en: "colours", bn: "কা-লার্স" },
      ing: { en: "colouring", bn: "কা-লারিং" }
    }
  },
  {
    word: "comment",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express an opinion or reaction in speech or writing",
    meaningBn: "মন্তব্য করা",
    forms: {
      base: { en: "comment", bn: "ক-মেন্ট" },
      past: { en: "commented", bn: "ক-মেন্টেড" },
      participle: { en: "commented", bn: "ক-মেন্টেড" },
      third: { en: "comments", bn: "ক-মেন্টস" },
      ing: { en: "commenting", bn: "ক-মেন্টিং" }
    }
  },
  {
    word: "compare",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to estimate or note the similarity or dissimilarity between",
    meaningBn: "তুলনা করা",
    forms: {
      base: { en: "compare", bn: "কম-পেয়ার" },
      past: { en: "compared", bn: "কম-পেয়ার্ড" },
      participle: { en: "compared", bn: "কম-পেয়ার্ড" },
      third: { en: "compares", bn: "কম-পেয়ার্স" },
      ing: { en: "comparing", bn: "কম-পেয়ারিং" }
    }
  },
  {
    word: "compel",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to force or oblige someone to do something",
    meaningBn: "বাধ্য করা",
    forms: {
      base: { en: "compel", bn: "কম-পেল" },
      past: { en: "compelled", bn: "কম-পেলড" },
      participle: { en: "compelled", bn: "কম-পেলড" },
      third: { en: "compels", bn: "কম-পেলস" },
      ing: { en: "compelling", bn: "কম-পেলিং" }
    }
  },
  {
    word: "come",
    type: "irregular",
    pattern: "v1-v3-same",
    patternLabel: "Base = Past participle",
    meaningEn: "to move toward the speaker",
    meaningBn: "আসা",
    forms: {
      base: { en: "come", bn: "কাম" },
      past: { en: "came", bn: "কেম" },
      participle: { en: "come", bn: "কাম" },
      third: { en: "comes", bn: "কামস" },
      ing: { en: "coming", bn: "কামিং" }
    }
  },
    {
    word: "compete",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strive to gain or win something by defeating others",
    meaningBn: "প্রতিযোগিতা করা",
    forms: {
      base: { en: "compete", bn: "কম-পিট" },
      past: { en: "competed", bn: "কম-পিটেড" },
      participle: { en: "competed", bn: "কম-পিটেড" },
      third: { en: "competes", bn: "কম-পিটস" },
      ing: { en: "competing", bn: "কম-পিটিং" }
    }
  },
  {
    word: "complain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express dissatisfaction or annoyance about something",
    meaningBn: "অভিযোগ করা",
    forms: {
      base: { en: "complain", bn: "কম-প্লেইন" },
      past: { en: "complained", bn: "কম-প্লেইনড" },
      participle: { en: "complained", bn: "কম-প্লেইনড" },
      third: { en: "complains", bn: "কম-প্লেইনস" },
      ing: { en: "complaining", bn: "কম-প্লেইনিং" }
    }
  },
  {
    word: "complete",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to finish making or doing something",
    meaningBn: "সম্পূর্ণ বা শেষ করা",
    forms: {
      base: { en: "complete", bn: "কম-প্লিট" },
      past: { en: "completed", bn: "কম-প্লিটেড" },
      participle: { en: "completed", bn: "কম-প্লিটেড" },
      third: { en: "completes", bn: "কম-প্লিটস" },
      ing: { en: "completing", bn: "কম-প্লিটিং" }
    }
  },
  {
    word: "conclude",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring or come to an end",
    meaningBn: "উপসংহার টানা বা শেষ করা",
    forms: {
      base: { en: "conclude", bn: "কন-ক্লুড" },
      past: { en: "concluded", bn: "কন-ক্লুডেড" },
      participle: { en: "concluded", bn: "কন-ক্লুডেড" },
      third: { en: "concludes", bn: "কন-ক্লুডস" },
      ing: { en: " concluding", bn: "কন-ক্লুডিং" }
    }
  },
  {
    word: "conduct",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to organize and carry out an activity",
    meaningBn: "পরিচালনা করা",
    forms: {
      base: { en: "conduct", bn: "কন-ডাক্ট" },
      past: { en: "conducted", bn: "কন-ডাক্টেড" },
      participle: { en: "conducted", bn: "কন-ডাক্টেড" },
      third: { en: "conducts", bn: "কন-ডাক্টস" },
      ing: { en: "conducting", bn: "কন-ডাক্টিং" }
    }
  },
  {
    word: "confess",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to admit that one has committed a crime or done wrong",
    meaningBn: "দোষ স্বীকার করা",
    forms: {
      base: { en: "confess", bn: "কন-ফেস" },
      past: { en: "confessed", bn: "কন-ফেসড" },
      participle: { en: "confessed", bn: "কন-ফেসড" },
      third: { en: "confesses", bn: "কন-ফেসেস" },
      ing: { en: "confessing", bn: "কন-ফেসিং" }
    }
  },
  {
    word: "confine",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep or restrict someone or something within certain limits",
    meaningBn: "সীমাবদ্ধ বা আবদ্ধ রাখা",
    forms: {
      base: { en: "confine", bn: "কন-ফাইন" },
      past: { en: "confined", bn: "কন-ফাইনড" },
      participle: { en: "confined", bn: "কন-ফাইনড" },
      third: { en: "confines", bn: "কন-ফাইনস" },
      ing: { en: "confining", bn: "কন-ফাইনিং" }
    }
  },
  {
    word: "confiscate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take or seize someone's property with authority",
    meaningBn: "বাজেয়াপ্ত করা বা জব্দ করা",
    forms: {
      base: { en: "confiscate", bn: "কন-ফিস-কেট" },
      past: { en: "confiscated", bn: "কন-ফিস-কেটেড" },
      participle: { en: "confiscated", bn: "কন-ফিস-কেটেড" },
      third: { en: "confiscates", bn: "কন-ফিস-কেটস" },
      ing: { en: "confiscating", bn: "কন-ফিস-কেটিং" }
    }
  },
  {
    word: "confuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone bewildered or perplexed",
    meaningBn: "বিভ্রান্ত বা গুলিয়ে ফেলা",
    forms: {
      base: { en: "confuse", bn: "কন-ফিউজ" },
      past: { en: "confused", bn: "কন-ফিউজড" },
      participle: { en: "confused", bn: "কন-ফিউজড" },
      third: { en: "confuses", bn: "কন-ফিউজেস" },
      ing: { en: "confusing", bn: "কন-ফিউজিং" }
    }
  },
  {
    word: "congratulate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give someone good wishes on a special occasion or success",
    meaningBn: "অভিনন্দন জানানো",
    forms: {
      base: { en: "congratulate", bn: "কন-গ্র্যা-চু-লেট" },
      past: { en: "congratulated", bn: "কন-গ্র্যা-চু-লেটেড" },
      participle: { en: "congratulated", bn: "কন-গ্র্যা-চু-লেটেড" },
      third: { en: "congratulates", bn: "কন-গ্র্যা-চু-লেটস" },
      ing: { en: "congratulating", bn: "কন-গ্র্যা-চু-লেটিং" }
    }
  },
  {
    word: "connect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring together or into contact so that a link is established",
    meaningBn: "সংযুক্ত করা বা জোড়া লাগানো",
    forms: {
      base: { en: "connect", bn: "কা-নেক্ট" },
      past: { en: "connected", bn: "কা-নেক্টেড" },
      participle: { en: "connected", bn: "কা-নেক্টেড" },
      third: { en: "connects", bn: "কা-নেক্টস" },
      ing: { en: "connecting", bn: "কা-নেক্টিং" }
    }
  },
  {
    word: "connote",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to imply or suggest an idea or feeling in addition to literal meaning",
    meaningBn: "অন্তর্নিহিত অর্থ বোঝানো",
    forms: {
      base: { en: "connote", bn: "ক-নোট" },
      past: { en: "connoted", bn: "ক-নোটেড" },
      participle: { en: "connoted", bn: "ক-নোটেড" },
      third: { en: "connotes", bn: "ক-নোটস" },
      ing: { en: "connoting", bn: "ক-নোটিং" }
    }
  },
  {
    word: "conquer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to overcome and take control of a place or people by force",
    meaningBn: "জয় করা বা অধিকার করা",
    forms: {
      base: { en: "conquer", bn: "কন-কার" },
      past: { en: "conquered", bn: "কন-কার্ড" },
      participle: { en: "conquered", bn: "কন-কার্ড" },
      third: { en: "conquers", bn: "কন-কার্স" },
      ing: { en: "conquering", bn: "কন-কারিং" }
    }
  },
  {
    word: "consecrate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or declare something sacred",
    meaningBn: "পবিত্র করা বা উৎসর্গ করা",
    forms: {
      base: { en: "consecrate", bn: "কন-সি-ক্রেট" },
      past: { en: "consecrated", bn: "কন-সি-ক্রেটেড" },
      participle: { en: "consecrated", bn: "কন-সি-ক্রেটেড" },
      third: { en: "consecrates", bn: "কন-সি-ক্রেটস" },
      ing: { en: "consecrating", bn: "কন-সি-ক্রেটিং" }
    }
  },
  {
    word: "consent",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give permission for something to happen",
    meaningBn: "সম্মতি বা মত দেওয়া",
    forms: {
      base: { en: "consent", bn: "কন-সেন্ট" },
      past: { en: "consented", bn: "কন-সেন্টেড" },
      participle: { en: "consented", bn: "কন-সেন্টেড" },
      third: { en: "consents", bn: "কন-সেন্টস" },
      ing: { en: "consenting", bn: "কন-সেন্টিং" }
    }
  },
  {
    word: "conserve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to protect something from harm or destruction",
    meaningBn: "সংরক্ষণ বা রক্ষা করা",
    forms: {
      base: { en: "conserve", bn: "কন-সার্ভ" },
      past: { en: "conserved", bn: "কন-সার্ভড" },
      participle: { en: "conserved", bn: "কন-সার্ভড" },
      third: { en: "conserves", bn: "কন-সার্ভস" },
      ing: { en: "conserving", bn: "কন-সার্ভিং" }
    }
  },
  {
    word: "consign",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deliver something to a person's custody",
    meaningBn: "হস্তান্তর করা বা পাঠিয়ে দেওয়া",
    forms: {
      base: { en: "consign", bn: "কন-সাইন" },
      past: { en: "consigned", bn: "কন-সাইনড" },
      participle: { en: "consigned", bn: "কন-সাইনড" },
      third: { en: "consigns", bn: "কন-সাইনস" },
      ing: { en: "consigning", bn: "কন-সাইনিং" }
    }
  },
  {
    word: "consist",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be composed or made up of",
    meaningBn: "গঠিত হওয়া বা নিহিত থাকা",
    forms: {
      base: { en: "consist", bn: "কন-সিস্ট" },
      past: { en: "consisted", bn: "কন-সিস্টেড" },
      participle: { en: "consisted", bn: "কন-সিস্টেড" },
      third: { en: "consists", bn: "কন-সিস্টস" },
      ing: { en: "consisting", bn: "কন-সিস্টিং" }
    }
  },
    {
    word: "console",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to comfort someone at a time of grief or disappointment",
    meaningBn: "সান্ত্বনা দেওয়া",
    forms: {
      base: { en: "console", bn: "কন-সোল" },
      past: { en: "consoled", bn: "কন-সোলড" },
      participle: { en: "consoled", bn: "কন-সোলড" },
      third: { en: "consoles", bn: "কন-সোলস" },
      ing: { en: "consoling", bn: "কন-সোলিং" }
    }
  },
  {
    word: "consort",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to habitually associate with someone",
    meaningBn: "মেলামেশা করা বা সঙ্গ দেওয়া",
    forms: {
      base: { en: "consort", bn: "কন-সর্ট" },
      past: { en: "consorted", bn: "কন-সর্টেড" },
      participle: { en: "consorted", bn: "কন-সর্টেড" },
      third: { en: "consorts", bn: "কন-সর্টস" },
      ing: { en: "consorting", bn: "কন-সর্টিং" }
    }
  },
  {
    word: "conspire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make secret plans jointly to commit an unlawful act",
    meaningBn: "ষড়যন্ত্র বা চক্রান্ত করা",
    forms: {
      base: { en: "conspire", bn: "কন-স্পায়ার" },
      past: { en: "conspired", bn: "কন-স্পায়ার্ড" },
      participle: { en: "conspired", bn: "কন-স্পায়ার্ড" },
      third: { en: "conspires", bn: "কন-স্পায়ার্স" },
      ing: { en: "conspiring", bn: "কন-স্পায়ারিং" }
    }
  },
  {
    word: "constitute",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be a part of a whole or establish formally",
    meaningBn: "গঠন করা বা স্থাপন করা",
    forms: {
      base: { en: "constitute", bn: "কন-স্টি-টিউট" },
      past: { en: "constituted", bn: "কন-স্টি-টিউটেড" },
      participle: { en: "constituted", bn: "কন-স্টি-টিউটেড" },
      third: { en: "constitutes", bn: "কন-স্টি-টিউটস" },
      ing: { en: "constituting", bn: "কন-স্টি-টিউটিং" }
    }
  },
  {
    word: "constrain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to severely restrict the scope, extent, or activity of",
    meaningBn: "বাধ্য করা বা সীমাবদ্ধ রাখা",
    forms: {
      base: { en: "constrain", bn: "কন-স্ট্রেইন" },
      past: { en: "constrained", bn: "কন-স্ট্রেইনড" },
      participle: { en: "constrained", bn: "কন-স্ট্রেইনড" },
      third: { en: "constrains", bn: "কন-স্ট্রেইনস" },
      ing: { en: "constraining", bn: "কন-স্ট্রেইনিং" }
    }
  },
  {
    word: "construct",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to build or erect something, typically a building or road",
    meaningBn: "নির্মাণ করা বা গঠন করা",
    forms: {
      base: { en: "construct", bn: "কন-স্ট্রাক্ট" },
      past: { en: "constructed", bn: "কন-স্ট্রাক্টেড" },
      participle: { en: "constructed", bn: "কন-স্ট্রাক্টেড" },
      third: { en: "constructs", bn: "কন-স্ট্রাক্টস" },
      ing: { en: "constructing", bn: "কন-স্ট্রাক্টিং" }
    }
  },
  {
    word: "construe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to interpret a word or action in a particular way",
    meaningBn: "ব্যাখ্যা করা বা অর্থ করা",
    forms: {
      base: { en: "construe", bn: "কন-স্ট্রু" },
      past: { en: "construed", bn: "কন-স্ট্রুড" },
      participle: { en: "construed", bn: "কন-স্ট্রুড" },
      third: { en: "construes", bn: "কন-স্ট্রুজ" },
      ing: { en: "construing", bn: "কন-স্ট্রুইং" }
    }
  },
  {
    word: "consult",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to seek information or advice from someone",
    meaningBn: "পরামর্শ নেওয়া বা আলোচনা করা",
    forms: {
      base: { en: "consult", bn: "কন-সাল্ট" },
      past: { en: "consulted", bn: "কন-সাল্টেড" },
      participle: { en: "consulted", bn: "কন-সাল্টেড" },
      third: { en: "consults", bn: "কন-সাল্টস" },
      ing: { en: "consulting", bn: "কন-সাল্টিং" }
    }
  },
  {
    word: "contain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have or hold someone or something within",
    meaningBn: "ধারণ করা বা ভেতরে থাকা",
    forms: {
      base: { en: "contain", bn: "কন-টেইন" },
      past: { en: "contained", bn: "কন-টেইনড" },
      participle: { en: "contained", bn: "কন-টেইনড" },
      third: { en: "contains", bn: "কন-টেইনস" },
      ing: { en: "containing", bn: "কন-টেইনিং" }
    }
  },
  {
    word: "contemn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to treat or regard with contempt or disdain",
    meaningBn: "ঘৃণা বা অবজ্ঞা করা",
    forms: {
      base: { en: "contemn", bn: "কন-টেম" },
      past: { en: "contemned", bn: "কন-টেমড" },
      participle: { en: "contemned", bn: "কন-টেমড" },
      third: { en: "contemns", bn: "কন-টেমস" },
      ing: { en: "contemning", bn: "কন-টেমিং" }
    }
  },
  {
    word: "contend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to struggle to surmount a difficulty or assert a position",
    meaningBn: "প্রতিদ্বন্দ্বিতা বা সংগ্রাম করা",
    forms: {
      base: { en: "contend", bn: "কন-টেন্ড" },
      past: { en: "contended", bn: "কন-টেন্ডেড" },
      participle: { en: "contended", bn: "কন-টেন্ডেড" },
      third: { en: "contends", bn: "কন-টেন্ডস" },
      ing: { en: "contending", bn: "কন-টেন্ডিং" }
    }
  },
  {
    word: "contest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to engage in competition to attain a position of power",
    meaningBn: "প্রতিদ্বন্দ্বিতা করা বা বিরোধিতা করা",
    forms: {
      base: { en: "contest", bn: "কন-টেস্ট" },
      past: { en: "contested", bn: "কন-টেস্টেড" },
      participle: { en: "contested", bn: "কন-টেস্টেড" },
      third: { en: "contests", bn: "কন-টেস্টস" },
      ing: { en: "contesting", bn: "কন-টেস্টিং" }
    }
  },
  {
    word: "continue",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to persist in an activity or process",
    meaningBn: "চালিয়ে যাওয়া বা অব্যাহত রাখা",
    forms: {
      base: { en: "continue", bn: "কন-টি-নিউ" },
      past: { en: "continued", bn: "কন-টি-নিউড" },
      participle: { en: "continued", bn: "কন-টি-নিউড" },
      third: { en: "continues", bn: "কন-টি-নিউজ" },
      ing: { en: "continuing", bn: "কন-টি-নিউইং" }
    }
  },
  {
    word: "contract",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to decrease in size, number, or range, or enter an agreement",
    meaningBn: "সংকুচিত হওয়া বা চুক্তি করা",
    forms: {
      base: { en: "contract", bn: "কন-ট্র্যাক্ট" },
      past: { en: "contracted", bn: "কন-ট্র্যাক্টেড" },
      participle: { en: "contracted", bn: "কন-ট্র্যাক্টেড" },
      third: { en: "contracts", bn: "কন-ট্র্যাক্টস" },
      ing: { en: "contracting", bn: "কন-ট্র্যাক্টিং" }
    }
  },
  {
    word: "contradict",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deny the truth of a statement by asserting the opposite",
    meaningBn: "বিরোধিতা করা বা অস্বীকার করা",
    forms: {
      base: { en: "contradict", bn: "কন-ট্রা-ডিক্ট" },
      past: { en: "contradicted", bn: "কন-ট্রা-ডিক্টেড" },
      participle: { en: "contradicted", bn: "কন-ট্রা-ডিক্টেড" },
      third: { en: "contradicts", bn: "কন-ট্রা-ডিক্টস" },
      ing: { en: "contradicting", bn: "কন-ট্রা-ডিক্টিং" }
    }
  },
  {
    word: "contrast",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to compare in such a way as to emphasize differences",
    meaningBn: "বৈসাদৃশ্য বা পার্থক্য দেখানো",
    forms: {
      base: { en: "contrast", bn: "কন-ট্রাস্ট" },
      past: { en: "contrasted", bn: "কন-ট্রাস্টেড" },
      participle: { en: "contrasted", bn: "কন-ট্রাস্টেড" },
      third: { en: "contrasts", bn: "কন-ট্রাস্টস" },
      ing: { en: "contrasting", bn: "কন-ট্রাস্টিং" }
    }
  },
  {
    word: "contribute",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give something in order to help achieve or provide something",
    meaningBn: "অবদান রাখা বা দান করা",
    forms: {
      base: { en: "contribute", bn: "কন-ট্রি-বিউট" },
      past: { en: "contributed", bn: "কন-ট্রি-বিউটেড" },
      participle: { en: "contributed", bn: "কন-ট্রি-বিউটেড" },
      third: { en: "contributes", bn: "কন-ট্রি-বিউটস" },
      ing: { en: "contributing", bn: "কন-ট্রি-বিউটিং" }
    }
  },
  {
    word: "contrive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to create or bring about an object or a situation by deliberate use of skill",
    meaningBn: "কৌশল উদ্ভাবন করা বা পরিকল্পনা করা",
    forms: {
      base: { en: "contrive", bn: "কন-ট্রাইভ" },
      past: { en: "contrived", bn: "কন-ট্রাইভড" },
      participle: { en: "contrived", bn: "কন-ট্রাইভড" },
      third: { en: "contrives", bn: "কন-ট্রাইভস" },
      ing: { en: "contriving", bn: "কন-ট্রাইভিং" }
    }
  },
  {
    word: "control",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to determine the behavior or supervise the running of",
    meaningBn: "নিয়ন্ত্রণ করা বা পরিচালনা করা",
    forms: {
      base: { en: "control", bn: "কন-ট্রোল" },
      past: { en: "controlled", bn: "কন-ট্রোলড" },
      participle: { en: "controlled", bn: "কন-ট্রোলড" },
      third: { en: "controls", bn: "কন-ট্রোলস" },
      ing: { en: "controlling", bn: "কন-ট্রোলিং" }
    }
  },
  {
    word: "converge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to tend to meet at a point",
    meaningBn: "একই বিন্দুতে মিলিত হওয়া",
    forms: {
      base: { en: "converge", bn: "কন-ভার্জ" },
      past: { en: "converged", bn: "কন-ভার্জড" },
      participle: { en: "converged", bn: "কন-ভার্জড" },
      third: { en: "converges", bn: "কন-ভার্জেস" },
      ing: { en: "converging", bn: "কন-ভার্জিং" }
    }
  },
    {
    word: "converse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to engage in conversation",
    meaningBn: "কথোপকথন বা আলাপ করা",
    forms: {
      base: { en: "converse", bn: "কন-ভার্স" },
      past: { en: "conversed", bn: "কন-ভার্সড" },
      participle: { en: "conversed", bn: "কন-ভার্সড" },
      third: { en: "converses", bn: "কন-ভার্সেস" },
      ing: { en: "conversing", bn: "কন-ভার্সিং" }
    }
  },
  {
    word: "convert",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to change the form, character, or function of something",
    meaningBn: "রূপান্তরিত করা বা বদলানো",
    forms: {
      base: { en: "convert", bn: "কন-ভার্ট" },
      past: { en: "converted", bn: "কন-ভার্টেড" },
      participle: { en: "converted", bn: "কন-ভার্টেড" },
      third: { en: "converts", bn: "কন-ভার্টস" },
      ing: { en: "converting", bn: "কন-ভার্টিং" }
    }
  },
  {
    word: "convey",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to transport or communicate a message or idea",
    meaningBn: "বহন করা বা বার্তা পৌঁছে দেওয়া",
    forms: {
      base: { en: "convey", bn: "কন-ভে" },
      past: { en: "conveyed", bn: "কন-ভেড" },
      participle: { en: "conveyed", bn: "কন-ভেড" },
      third: { en: "conveys", bn: "কন-ভেজ" },
      ing: { en: "conveying", bn: "কন-ভেয়িং" }
    }
  },
  {
    word: "convict",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to declare someone guilty of a criminal offense",
    meaningBn: "দোষী সাব্যস্ত করা",
    forms: {
      base: { en: "convict", bn: "কন-ভিক্ট" },
      past: { en: "convicted", bn: "কন-ভিক্টেড" },
      participle: { en: "convicted", bn: "কন-ভিক্টেড" },
      third: { en: "convicts", bn: "কন-ভিক্টস" },
      ing: { en: "convicting", bn: "কন-ভিক্টিং" }
    }
  },
  {
    word: "convince",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause someone to believe firmly in the truth of something",
    meaningBn: "রাজি করানো বা বিশ্বাস জন্মানো",
    forms: {
      base: { en: "convince", bn: "কন-ভিন্স" },
      past: { en: "convinced", bn: "কন-ভিন্সড" },
      participle: { en: "convinced", bn: "কন-ভিন্সড" },
      third: { en: "convinces", bn: "কন-ভিন্সেস" },
      ing: { en: "convincing", bn: "কন-ভিন্সিং" }
    }
  },
  {
    word: "coo",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a soft murmuring sound like a dove",
    meaningBn: "কূজন করা বা ঘুঘুর মতো ডাকা",
    forms: {
      base: { en: "coo", bn: "কু" },
      past: { en: "cooed", bn: "কুড" },
      participle: { en: "cooed", bn: "কুড" },
      third: { en: "coos", bn: "কুজ" },
      ing: { en: "cooing", bn: "কুয়িং" }
    }
  },
  {
    word: "cook",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to prepare food by mixing and heating ingredients",
    meaningBn: "রান্না করা",
    forms: {
      base: { en: "cook", bn: "কুক" },
      past: { en: "cooked", bn: "কুকড" },
      participle: { en: "cooked", bn: "কুকড" },
      third: { en: "cooks", bn: "কুকস" },
      ing: { en: "cooking", bn: "কুকিং" }
    }
  },
  {
    word: "cool",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become or cause to become less hot",
    meaningBn: "ঠান্ডা করা বা জুড়ানো",
    forms: {
      base: { en: "cool", bn: "কুল" },
      past: { en: "cooled", bn: "কুলড" },
      participle: { en: "cooled", bn: "কুলড" },
      third: { en: "cools", bn: "কুলস" },
      ing: { en: "cooling", bn: "কুলিং" }
    }
  },
  {
    word: "cope",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deal effectively with something difficult",
    meaningBn: "মানিয়ে চলা বা সামলে নেওয়া",
    forms: {
      base: { en: "cope", bn: "কোপ" },
      past: { en: "coped", bn: "কোপড" },
      participle: { en: "coped", bn: "কোপড" },
      third: { en: "copes", bn: "কোপস" },
      ing: { en: "coping", bn: "কোপিং" }
    }
  },
  {
    word: "copy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a similar or identical version of something",
    meaningBn: "নকল করা বা অনুলিপি করা",
    forms: {
      base: { en: "copy", bn: "কপি" },
      past: { en: "copied", bn: "কপিড" },
      participle: { en: "copied", bn: "কপিড" },
      third: { en: "copies", bn: "কপিজ" },
      ing: { en: "copying", bn: "কপিয়িং" }
    }
  },
  {
    word: "correct",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put right an error or fault",
    meaningBn: "সংশোধন করা বা ঠিক করা",
    forms: {
      base: { en: "correct", bn: "কা-রেক্ট" },
      past: { en: "corrected", bn: "কা-রেক্টেড" },
      participle: { en: "corrected", bn: "কা-রেক্টেড" },
      third: { en: "corrects", bn: "কা-রেক্টস" },
      ing: { en: "correcting", bn: "কা-রেক্টিং" }
    }
  },
  {
    word: "correspond",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have a close similarity or communicate by letters",
    meaningBn: "মিল থাকা বা চিঠিপত্রে যোগাযোগ করা",
    forms: {
      base: { en: "correspond", bn: "ক-রেস-পন্ড" },
      past: { en: "corresponded", bn: "ক-রেস-পন্ডেড" },
      participle: { en: "corresponded", bn: "ক-রেস-পন্ডেড" },
      third: { en: "corresponds", bn: "ক-রেস-পন্ডস" },
      ing: { en: "corresponding", bn: "ক-রেস-পন্ডিং" }
    }
  },
  {
    word: "corrode",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to destroy or damage metal or stone slowly by chemical action",
    meaningBn: "ক্ষয় করা বা মরিচা ধরা",
    forms: {
      base: { en: "corrode", bn: "ক-রোড" },
      past: { en: "corroded", bn: "ক-রোডেড" },
      participle: { en: "corroded", bn: "ক-রোডেড" },
      third: { en: "corrodes", bn: "ক-রোডস" },
      ing: { en: "corroding", bn: "ক-রোডিং" }
    }
  },
  {
    word: "corrupt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause to act dishonestly in return for money or gain",
    meaningBn: "দুর্নীতিগ্রস্ত করা বা নষ্ট করা",
    forms: {
      base: { en: "corrupt", bn: "কা-রাপ্ট" },
      past: { en: "corrupted", bn: "কা-রাপ্টেড" },
      participle: { en: "corrupted", bn: "কা-রাপ্টেড" },
      third: { en: "corrupts", bn: "কা-রাপ্টস" },
      ing: { en: "corrupting", bn: "কা-রাপ্টিং" }
    }
  },
  {
    word: "cost",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to require the payment of a specified sum of money",
    meaningBn: "দাম বা খরচ হওয়া",
    forms: {
      base: { en: "cost", bn: "কস্ট" },
      past: { en: "cost", bn: "কস্ট" },
      participle: { en: "cost", bn: "কস্ট" },
      third: { en: "costs", bn: "কস্টস" },
      ing: { en: "costing", bn: "কস্টিং" }
    }
  },
  {
    word: "cough",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to expel air from the lungs with a sudden sharp sound",
    meaningBn: "কাশি দেওয়া",
    forms: {
      base: { en: "cough", bn: "কফ" },
      past: { en: "coughed", bn: "কফড" },
      participle: { en: "coughed", bn: "কফড" },
      third: { en: "coughs", bn: "কফস" },
      ing: { en: "coughing", bn: "কফিং" }
    }
  },
  {
    word: "counsel",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give professional help and advice to someone",
    meaningBn: "পরামর্শ বা উপদেশ দেওয়া",
    forms: {
      base: { en: "counsel", bn: "কাউন-সেল" },
      past: { en: "counselled", bn: "কাউন-সেলড" },
      participle: { en: "counselled", bn: "কাউন-সেলড" },
      third: { en: "counsels", bn: "কাউন-সেলস" },
      ing: { en: "counselling", bn: "কাউন-সেলিং" }
    }
  },
  {
    word: "count",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to determine the total number of items",
    meaningBn: "গণনা করা বা গোনা",
    forms: {
      base: { en: "count", bn: "কাউন্ট" },
      past: { en: "counted", bn: "কাউন্টেড" },
      participle: { en: "counted", bn: "কাউন্টেড" },
      third: { en: "counts", bn: "কাউন্টস" },
      ing: { en: "counting", bn: "কাউন্টিং" }
    }
  },
  {
    word: "course",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move swiftly without obstruction",
    meaningBn: "দ্রুত প্রবাহিত হওয়া বা ধাবিত হওয়া",
    forms: {
      base: { en: "course", bn: "কোর্স" },
      past: { en: "coursed", bn: "কোর্সড" },
      participle: { en: "coursed", bn: "কোর্সড" },
      third: { en: "courses", bn: "কোর্সেস" },
      ing: { en: "coursing", bn: "কোর্সিং" }
    }
  },
  {
    word: "cover",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put something on top of or in front of something to protect",
    meaningBn: "ঢাকা দেওয়া বা আচ্ছাদন করা",
    forms: {
      base: { en: "cover", bn: "কা-ভার" },
      past: { en: "covered", bn: "কা-ভার্ড" },
      participle: { en: "covered", bn: "কা-ভার্ড" },
      third: { en: "covers", bn: "কা-ভার্স" },
      ing: { en: "covering", bn: "কা-ভারিং" }
    }
  },
    {
    word: "cower",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to crouch down in fear",
    meaningBn: "ভয়ে জড়সড় হওয়া বা কুঁকড়ে যাওয়া",
    forms: {
      base: { en: "cower", bn: "কা-ওয়ার" },
      past: { en: "cowered", bn: "কা-ওয়ার্ড" },
      participle: { en: "cowered", bn: "কা-ওয়ার্ড" },
      third: { en: "cowers", bn: "কা-ওয়ার্স" },
      ing: { en: "cowering", bn: "কা-ওয়ারিং" }
    }
  },
  {
    word: "crack",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to break or cause to break without complete separation",
    meaningBn: "ফাটল ধরা বা চিড় ধরা",
    forms: {
      base: { en: "crack", bn: "ক্র্যাক" },
      past: { en: "cracked", bn: "ক্র্যাকড" },
      participle: { en: "cracked", bn: "ক্র্যাকড" },
      third: { en: "cracks", bn: "ক্র্যাকস" },
      ing: { en: "cracking", bn: "ক্র্যাকিং" }
    }
  },
  {
    word: "crackle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a rapid succession of slight cracking noises",
    meaningBn: "চটপট বা কড়মড় শব্দ করা",
    forms: {
      base: { en: "crackle", bn: "ক্র্যা-কল" },
      past: { en: "crackled", bn: "ক্র্যা-কলড" },
      participle: { en: "crackled", bn: "ক্র্যা-কলড" },
      third: { en: "crackles", bn: "ক্র্যা-কলস" },
      ing: { en: "crackling", bn: "ক্র্যা-কলিং" }
    }
  },
  {
    word: "crash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to collide violently with an obstacle or vehicle",
    meaningBn: "ধাক্কা খাওয়া বা বিধ্বস্ত হওয়া",
    forms: {
      base: { en: "crash", bn: "ক্র্যাশ" },
      past: { en: "crashed", bn: "ক্র্যাশড" },
      participle: { en: "crashed", bn: "ক্র্যাশড" },
      third: { en: "crashes", bn: "ক্র্যাশেস" },
      ing: { en: "crashing", bn: "ক্র্যাশিং" }
    }
  },
  {
    word: "create",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring something into existence",
    meaningBn: "সৃষ্টি করা বা তৈরি করা",
    forms: {
      base: { en: "create", bn: "ক্রি-য়েট" },
      past: { en: "created", bn: "ক্রি-য়েটেড" },
      participle: { en: "created", bn: "ক্রি-য়েটেড" },
      third: { en: "creates", bn: "ক্রি-য়েটস" },
      ing: { en: "creating", bn: "ক্রি-য়েটিং" }
    }
  },
  {
    word: "creep",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move slowly and carefully to avoid being heard",
    meaningBn: "হামাগুড়ি দেওয়া বা নিঃশব্দে চলা",
    forms: {
      base: { en: "creep", bn: "ক্রিপ" },
      past: { en: "crept", bn: "ক্রেপ্ট" },
      participle: { en: "crept", bn: "ক্রেপ্ট" },
      third: { en: "creeps", bn: "ক্রিপস" },
      ing: { en: "creeping", bn: "ক্রিপিং" }
    }
  },
  {
    word: "crib",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to copy another person's work illicitly or complain",
    meaningBn: "নকল করা বা অভিযোগ করা",
    forms: {
      base: { en: "crib", bn: "ক্রিব" },
      past: { en: "cribbed", bn: "ক্রিবড" },
      participle: { en: "cribbed", bn: "ক্রিবড" },
      third: { en: "cribs", bn: "ক্রিবস" },
      ing: { en: "cribbing", bn: "ক্রিবিং" }
    }
  },
  {
    word: "cross",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go or extend across or to the other side of",
    meaningBn: "পার হওয়া বা অতিক্রম করা",
    forms: {
      base: { en: "cross", bn: "ক্রস" },
      past: { en: "crossed", bn: "ক্রসড" },
      participle: { en: "crossed", bn: "ক্রসড" },
      third: { en: "crosses", bn: "ক্রসেস" },
      ing: { en: "crossing", bn: "ক্রসিং" }
    }
  },
  {
    word: "crowd",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fill a space almost completely leaving little room",
    meaningBn: "ভিড় করা বা জড়ো হওয়া",
    forms: {
      base: { en: "crowd", bn: "ক্রাউড" },
      past: { en: "crowded", bn: "ক্রাউডেড" },
      participle: { en: "crowded", bn: "ক্রাউডেড" },
      third: { en: "crowds", bn: "ক্রাউডস" },
      ing: { en: "crowding", bn: "ক্রাউডিং" }
    }
  },
  {
    word: "crush",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to press or squeeze something with force so it breaks",
    meaningBn: "পিষে ফেলা বা চূর্ণ করা",
    forms: {
      base: { en: "crush", bn: "ক্রাশ" },
      past: { en: "crushed", bn: "ক্রাশড" },
      participle: { en: "crushed", bn: "ক্রাশড" },
      third: { en: "crushes", bn: "ক্রাশেস" },
      ing: { en: "crushing", bn: "ক্রাশিং" }
    }
  },
  {
    word: "cry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shed tears in distress, pain, or sorrow",
    meaningBn: "কান্না করা বা চিৎকার করা",
    forms: {
      base: { en: "cry", bn: "ক্রাই" },
      past: { en: "cried", bn: "ক্রাইড" },
      participle: { en: "cried", bn: "ক্রাইড" },
      third: { en: "cries", bn: "ক্রাইজ" },
      ing: { en: "crying", bn: "ক্রাইং" }
    }
  },
  {
    word: "curb",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to restrain or keep in check",
    meaningBn: "দমন করা বা নিয়ন্ত্রণে রাখা",
    forms: {
      base: { en: "curb", bn: "কার্ব" },
      past: { en: "curbed", bn: "কার্বড" },
      participle: { en: "curbed", bn: "কার্বড" },
      third: { en: "curbs", bn: "কার্বস" },
      ing: { en: "curbing", bn: "কার্বিং" }
    }
  },
  {
    word: "cure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to relieve a person of the symptoms of a disease",
    meaningBn: "আরোগ্য করা বা সুস্থ করা",
    forms: {
      base: { en: "cure", bn: "কিউর" },
      past: { en: "cured", bn: "কিউর্ড" },
      participle: { en: "cured", bn: "কিউর্ড" },
      third: { en: "cures", bn: "কিউর্স" },
      ing: { en: "curing", bn: "কিউরিং" }
    }
  },
  {
    word: "curve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to form or cause to form a curved shape",
    meaningBn: "বাঁকানো বা বক্র হওয়া",
    forms: {
      base: { en: "curve", bn: "কার্ভ" },
      past: { en: "curved", bn: "কার্ভড" },
      participle: { en: "curved", bn: "কার্ভড" },
      third: { en: "curves", bn: "কার্ভস" },
      ing: { en: "curving", bn: "কার্ভিং" }
    }
  },
  {
    word: "cut",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to divide with a sharp tool",
    meaningBn: "কাটা",
    forms: {
      base: { en: "cut", bn: "কাট" },
      past: { en: "cut", bn: "কাট" },
      participle: { en: "cut", bn: "কাট" },
      third: { en: "cuts", bn: "কাটস" },
      ing: { en: "cutting", bn: "কাটিং" }
    }
  },
  {
    word: "cycle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ride a bicycle",
    meaningBn: "সাইকেল চালানো",
    forms: {
      base: { en: "cycle", bn: "সাই-কেল" },
      past: { en: "cycled", bn: "সাই-কেলড" },
      participle: { en: "cycled", bn: "সাই-কেলড" },
      third: { en: "cycles", bn: "সাই-কেলস" },
      ing: { en: "cycling", bn: "সাই-ক্লিং" }
    }
  },
  // === D ===
  {
    word: "damage",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to inflict physical harm on something so as to impair its value",
    meaningBn: "ক্ষতি করা বা নষ্ট করা",
    forms: {
      base: { en: "damage", bn: "ড্যা-মেজ" },
      past: { en: "damaged", bn: "ড্যা-মেজড" },
      participle: { en: "damaged", bn: "ড্যা-মেজড" },
      third: { en: "damages", bn: "ড্যা-মেজেস" },
      ing: { en: "damaging", bn: "ড্যা-মেজিং" }
    }
  },
  {
    word: "damp",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something slightly wet or reduce intensity",
    meaningBn: "ভেজানো বা স্যাঁতসেঁতে করা",
    forms: {
      base: { en: "damp", bn: "ড্যাম্প" },
      past: { en: "damped", bn: "ড্যাম্পড" },
      participle: { en: "damped", bn: "ড্যাম্পড" },
      third: { en: "damps", bn: "ড্যাম্পস" },
      ing: { en: "damping", bn: "ড্যাম্পিং" }
    }
  },
  {
    word: "dance",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move rhythmically to music",
    meaningBn: "নাচা বা নৃত্য করা",
    forms: {
      base: { en: "dance", bn: "ড্যান্স" },
      past: { en: "danced", bn: "ড্যান্সড" },
      participle: { en: "danced", bn: "ড্যান্সড" },
      third: { en: "dances", bn: "ড্যান্সেস" },
      ing: { en: "dancing", bn: "ড্যান্সিং" }
    }
  },
  {
    word: "dare",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have the courage to do something",
    meaningBn: "সাহস করা বা স্পর্ধা দেখানো",
    forms: {
      base: { en: "dare", bn: "ডেয়ার" },
      past: { en: "dared", bn: "ডেয়ার্ড" },
      participle: { en: "dared", bn: "ডেয়ার্ড" },
      third: { en: "dares", bn: "ডেয়ার্স" },
      ing: { en: "daring", bn: "ডেয়ারিং" }
    }
  },
  {
    word: "dazzle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to blind temporarily with bright light or amaze",
    meaningBn: "চোখ ধাঁধানো বা চমৎকৃত করা",
    forms: {
      base: { en: "dazzle", bn: "ড্যা-জল" },
      past: { en: "dazzled", bn: "ড্যা-জলড" },
      participle: { en: "dazzled", bn: "ড্যা-জলড" },
      third: { en: "dazzles", bn: "ড্যা-জলস" },
      ing: { en: "dazzling", bn: "ড্যা-জলিং" }
    }
  },
  {
    word: "deal",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to distribute or take part in commercial trading",
    meaningBn: "ব্যবসা করা বা আচরণ করা",
    forms: {
      base: { en: "deal", bn: "ডিল" },
      past: { en: "dealt", bn: "ডেল্ট" },
      participle: { en: "dealt", bn: "ডেল্ট" },
      third: { en: "deals", bn: "ডিলস" },
      ing: { en: "dealing", bn: "ডিলিং" }
    }
  },
  {
    word: "decay",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to rot or decompose through the action of bacteria",
    meaningBn: "পচে যাওয়া বা ক্ষয়প্রাপ্ত হওয়া",
    forms: {
      base: { en: "decay", bn: "ডি-কে" },
      past: { en: "decayed", bn: "ডি-কেড" },
      participle: { en: "decayed", bn: "ডি-কেড" },
      third: { en: "decays", bn: "ডি-কেজ" },
      ing: { en: "decaying", bn: "ডি-কেয়িং" }
    }
  },
  {
    word: "decide",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come to a resolution in the mind as a result of consideration",
    meaningBn: "সিদ্ধান্ত নেওয়া বা স্থির করা",
    forms: {
      base: { en: "decide", bn: "ডি-সাইড" },
      past: { en: "decided", bn: "ডি-সাইডেড" },
      participle: { en: "decided", bn: "ডি-সাইডেড" },
      third: { en: "decides", bn: "ডি-সাইডস" },
      ing: { en: "deciding", bn: "ডি-সাইডিং" }
    }
  },
  {
    word: "declare",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to say something in a solemn and emphatic manner",
    meaningBn: "ঘোষণা করা",
    forms: {
      base: { en: "declare", bn: "ডি-ক্লেয়ার" },
      past: { en: "declared", bn: "ডি-ক্লেয়ার্ড" },
      participle: { en: "declared", bn: "ডি-ক্লেয়ার্ড" },
      third: { en: "declares", bn: "ডি-ক্লেয়ার্স" },
      ing: { en: "declaring", bn: "ডি-ক্লেয়ারিং" }
    }
  },
  {
    word: "decorate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something look more attractive by adding extra items",
    meaningBn: "সাজানো বা অলঙ্কৃত করা",
    forms: {
      base: { en: "decorate", bn: "ডে-কো-রেট" },
      past: { en: "decorated", bn: "ডে-কো-রেটেড" },
      participle: { en: "decorated", bn: "ডে-কো-রেটেড" },
      third: { en: "decorates", bn: "ডে-কো-রেটস" },
      ing: { en: "decorating", bn: "ডে-কো-রেটিং" }
    }
  },
  {
    word: "decrease",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become smaller or fewer in size or amount",
    meaningBn: "কমানো বা হ্রাস পাওয়া",
    forms: {
      base: { en: "decrease", bn: "ডি-ক্রিজ" },
      past: { en: "decreased", bn: "ডি-ক্রিজড" },
      participle: { en: "decreased", bn: "ডি-ক্রিজড" },
      third: { en: "decreases", bn: "ডি-ক্রিজেস" },
      ing: { en: "decreasing", bn: "ডি-ক্রিজিং" }
    }
  },
  {
    word: "dedicate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to devote time, effort, or oneself to a particular task or purpose",
    meaningBn: "উৎসর্গ করা বা নিবেদন করা",
    forms: {
      base: { en: "dedicate", bn: "ডে-ডি-কেট" },
      past: { en: "dedicated", bn: "ডে-ডি-কেটেড" },
      participle: { en: "dedicated", bn: "ডে-ডি-কেটেড" },
      third: { en: "dedicates", bn: "ডে-ডি-কেটস" },
      ing: { en: "dedicating", bn: "ডে-ডি-কেটিং" }
    }
  },
  {
    word: "delay",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone or something late or slow",
    meaningBn: "দেরি করা বা বিলম্ব করা",
    forms: {
      base: { en: "delay", bn: "ডি-লে" },
      past: { en: "delayed", bn: "ডি-লেড" },
      participle: { en: "delayed", bn: "ডি-লেড" },
      third: { en: "delays", bn: "ডি-লেজ" },
      ing: { en: "delaying", bn: "ডি-লেয়িং" }
    }
  },
  {
    word: "delete",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remove or obliterate written or printed matter",
    meaningBn: "মুছে ফেলা বা বাদ দেওয়া",
    forms: {
      base: { en: "delete", bn: "ডি-লিট" },
      past: { en: "deleted", bn: "ডি-লিটেড" },
      participle: { en: "deleted", bn: "ডি-লিটেড" },
      third: { en: "deletes", bn: "ডি-লিটস" },
      ing: { en: "deleting", bn: "ডি-লিটিং" }
    }
  },
  {
    word: "deny",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to state that one refuses to admit the truth or existence of",
    meaningBn: "অস্বীকার করা বা প্রত্যাখ্যান করা",
    forms: {
      base: { en: "deny", bn: "ডি-নাই" },
      past: { en: "denied", bn: "ডি-নাইড" },
      participle: { en: "denied", bn: "ডি-নাইড" },
      third: { en: "denies", bn: "ডি-নাইজ" },
      ing: { en: "denying", bn: "ডি-নাইং" }
    }
  },
  {
    word: "depend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be controlled or determined by or rely on",
    meaningBn: "নির্ভর করা",
    forms: {
      base: { en: "depend", bn: "ডি-পেন্ড" },
      past: { en: "depended", bn: "ডি-পেন্ডেড" },
      participle: { en: "depended", bn: "ডি-পেন্ডেড" },
      third: { en: "depends", bn: "ডি-পেন্ডস" },
      ing: { en: "depending", bn: "ডি-পেন্ডিং" }
    }
  },
  {
    word: "deprive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deny a person or place the possession or use of something",
    meaningBn: "বঞ্চিত করা",
    forms: {
      base: { en: "deprive", bn: "ডি-প্রাইভ" },
      past: { en: "deprived", bn: "ডি-প্রাইভড" },
      participle: { en: "deprived", bn: "ডি-প্রাইভড" },
      third: { en: "deprives", bn: "ডি-প্রাইভস" },
      ing: { en: "depriving", bn: "ডি-প্রাইভিং" }
    }
  },
  {
    word: "derive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to obtain something from a specified source",
    meaningBn: "উৎপন্ন হওয়া বা লাভ করা",
    forms: {
      base: { en: "derive", bn: "ডি-রাইভ" },
      past: { en: "derived", bn: "ডি-রাইভড" },
      participle: { en: "derived", bn: "ডি-রাইভড" },
      third: { en: "derives", bn: "ডি-রাইভস" },
      ing: { en: "deriving", bn: "ডি-রাইভিং" }
    }
  },
  {
    word: "describe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give an account in words of someone or something",
    meaningBn: "বর্ণনা করা",
    forms: {
      base: { en: "describe", bn: "ডেস-ক্রাইব" },
      past: { en: "described", bn: "ডেস-ক্রাইবড" },
      participle: { en: "described", bn: "ডেস-ক্রাইবড" },
      third: { en: "describes", bn: "ডেস-ক্রাইবস" },
      ing: { en: "describing", bn: "ডেস-ক্রাইবিং" }
    }
  },
  {
    word: "design",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to decide upon the look and functioning of a building or object",
    meaningBn: "নকশা করা বা পরিকল্পনা করা",
    forms: {
      base: { en: "design", bn: "ডি-জাইন" },
      past: { en: "designed", bn: "ডি-জাইনড" },
      participle: { en: "designed", bn: "ডি-জাইনড" },
      third: { en: "designs", bn: "ডি-জাইনস" },
      ing: { en: "designing", bn: "ডি-জাইনিং" }
    }
  },
    {
    word: "desire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strongly wish for or want something",
    meaningBn: "ইচ্ছা করা বা কামনা করা",
    forms: {
      base: { en: "desire", bn: "ডি-জায়ার" },
      past: { en: "desired", bn: "ডি-জায়ার্ড" },
      participle: { en: "desired", bn: "ডি-জায়ার্ড" },
      third: { en: "desires", bn: "ডি-জায়ার্স" },
      ing: { en: "desiring", bn: "ডি-জায়ারিং" }
    }
  },
  {
    word: "destroy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put an end to the existence of something by damaging it",
    meaningBn: "ধ্বংস করা বা নষ্ট করা",
    forms: {
      base: { en: "destroy", bn: "ডেস-ট্রয়" },
      past: { en: "destroyed", bn: "ডেস-ট্রয়েড" },
      participle: { en: "destroyed", bn: "ডেস-ট্রয়েড" },
      third: { en: "destroys", bn: "ডেস-ট্রয়েজ" },
      ing: { en: "destroying", bn: "ডেস-ট্রয়িং" }
    }
  },
  {
    word: "detach",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to disengage and remove something from something else",
    meaningBn: "আলাদা বা বিচ্ছিন্ন করা",
    forms: {
      base: { en: "detach", bn: "ডি-ট্যাচ" },
      past: { en: "detached", bn: "ডি-ট্যাচড" },
      participle: { en: "detached", bn: "ডি-ট্যাচড" },
      third: { en: "detaches", bn: "ডি-ট্যাচেস" },
      ing: { en: "detaching", bn: "ডি-ট্যাচিং" }
    }
  },
  {
    word: "detect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to discover or identify the presence or existence of",
    meaningBn: "শনাক্ত করা বা খুঁজে বের করা",
    forms: {
      base: { en: "detect", bn: "ডি-টেক্ট" },
      past: { en: "detected", bn: "ডি-টেক্টেড" },
      participle: { en: "detected", bn: "ডি-টেক্টেড" },
      third: { en: "detects", bn: "ডি-টেক্টস" },
      ing: { en: "detecting", bn: "ডি-টেক্টিং" }
    }
  },
  {
    word: "determine",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause something to occur in a particular way or decide firmly",
    meaningBn: "নির্ধারণ করা বা দৃঢ়সংকল্প করা",
    forms: {
      base: { en: "determine", bn: "ডি-টার-মাইন" },
      past: { en: "determined", bn: "ডি-টার-মাইনড" },
      participle: { en: "determined", bn: "ডি-টার-মাইনড" },
      third: { en: "determines", bn: "ডি-টার-মাইনস" },
      ing: { en: "determining", bn: "ডি-টার-মাইনিং" }
    }
  },
  {
    word: "develop",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to grow or cause to grow and become more mature or advanced",
    meaningBn: "উন্নতি করা বা বিকশিত হওয়া",
    forms: {
      base: { en: "develop", bn: "ডে-ভে-লপ" },
      past: { en: "developed", bn: "ডে-ভে-লপড" },
      participle: { en: "developed", bn: "ডে-ভে-লপড" },
      third: { en: "develops", bn: "ডে-ভে-লপস" },
      ing: { en: "developing", bn: "ডে-ভে-লপিং" }
    }
  },
  {
    word: "die",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to stop living",
    meaningBn: "মারা যাওয়া বা মৃত্যুবরণ করা",
    forms: {
      base: { en: "die", bn: "ডাই" },
      past: { en: "died", bn: "ডাইড" },
      participle: { en: "died", bn: "ডাইড" },
      third: { en: "dies", bn: "ডাইজ" },
      ing: { en: "dying", bn: "ডাইং" }
    }
  },
  {
    word: "differ",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be unlike or dissimilar",
    meaningBn: "ভিন্ন হওয়া বা মতভেদ হওয়া",
    forms: {
      base: { en: "differ", bn: "ডি-ফার" },
      past: { en: "differed", bn: "ডি-ফার্ড" },
      participle: { en: "differed", bn: "ডি-ফার্ড" },
      third: { en: "differs", bn: "ডি-ফার্স" },
      ing: { en: "differing", bn: "ডি-ফারিং" }
    }
  },
  {
    word: "dig",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to break up and move earth with a tool or hands",
    meaningBn: "খনন করা বা মাটি খোঁড়া",
    forms: {
      base: { en: "dig", bn: "ডিগ" },
      past: { en: "dug", bn: "ডাগ" },
      participle: { en: "dug", bn: "ডাগ" },
      third: { en: "digs", bn: "ডিগস" },
      ing: { en: "digging", bn: "ডিগিং" }
    }
  },
  {
    word: "digest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to break down food in the stomach",
    meaningBn: "হজম করা",
    forms: {
      base: { en: "digest", bn: "ডাই-জেস্ট" },
      past: { en: "digested", bn: "ডাই-জেস্টেড" },
      participle: { en: "digested", bn: "ডাই-জেস্টেড" },
      third: { en: "digests", bn: "ডাই-জেস্টস" },
      ing: { en: "digesting", bn: "ডাই-জেস্টিং" }
    }
  },
  {
    word: "dim",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become less bright or distinct",
    meaningBn: "ম্লান বা আবছা করা",
    forms: {
      base: { en: "dim", bn: "ডিম" },
      past: { en: "dimmed", bn: "ডিমড" },
      participle: { en: "dimmed", bn: "ডিমড" },
      third: { en: "dims", bn: "ডিমস" },
      ing: { en: "dimming", bn: "ডিমিং" }
    }
  },
  {
    word: "diminish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become less",
    meaningBn: "কমানো বা হ্রাস করা",
    forms: {
      base: { en: "diminish", bn: "ডি-মি-নিশ" },
      past: { en: "diminished", bn: "ডি-মি-নিশড" },
      participle: { en: "diminished", bn: "ডি-মি-নিশড" },
      third: { en: "diminishes", bn: "ডি-মি-নিশেস" },
      ing: { en: "diminishing", bn: "ডি-মি-নিশিং" }
    }
  },
  {
    word: "dine",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to eat dinner",
    meaningBn: "রাতের খাবার খাওয়া বা ভোজন করা",
    forms: {
      base: { en: "dine", bn: "ডাইন" },
      past: { en: "dined", bn: "ডাইনড" },
      participle: { en: "dined", bn: "ডাইনড" },
      third: { en: "dines", bn: "ডাইনস" },
      ing: { en: "dining", bn: "ডাইনিং" }
    }
  },
  {
    word: "dip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put or let something down quickly into liquid",
    meaningBn: "ডোবানো বা নিমজ্জিত করা",
    forms: {
      base: { en: "dip", bn: "ডিপ" },
      past: { en: "dipped", bn: "ডিপড" },
      participle: { en: "dipped", bn: "ডিপড" },
      third: { en: "dips", bn: "ডিপস" },
      ing: { en: "dipping", bn: "ডিপিং" }
    }
  },
  {
    word: "direct",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to control the operations of or show the way",
    meaningBn: "পরিচালনা করা বা পথ দেখানো",
    forms: {
      base: { en: "direct", bn: "ডাই-রেক্ট" },
      past: { en: "directed", bn: "ডাই-রেক্টেড" },
      participle: { en: "directed", bn: "ডাই-রেক্টেড" },
      third: { en: "directs", bn: "ডাই-রেক্টস" },
      ing: { en: "directing", bn: "ডাই-রেক্টিং" }
    }
  },
  {
    word: "disappear",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cease to be visible",
    meaningBn: "অদৃশ্য হওয়া বা হারিয়ে যাওয়া",
    forms: {
      base: { en: "disappear", bn: "ডিস-অ্যা-পিয়ার" },
      past: { en: "disappeared", bn: "ডিস-অ্যা-পিয়ার্ড" },
      participle: { en: "disappeared", bn: "ডিস-অ্যা-পিয়ার্ড" },
      third: { en: "disappears", bn: "ডিস-অ্যা-পিয়ার্স" },
      ing: { en: "disappearing", bn: "ডিস-অ্যা-পিয়ারিং" }
    }
  },
  {
    word: "discover",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to find unexpectedly or during a search",
    meaningBn: "আবিষ্কার করা বা খুঁজে পাওয়া",
    forms: {
      base: { en: "discover", bn: "ডিস-কা-ভার" },
      past: { en: "discovered", bn: "ডিস-কা-ভার্ড" },
      participle: { en: "discovered", bn: "ডিস-কা-ভার্ড" },
      third: { en: "discovers", bn: "ডিস-কা-ভার্স" },
      ing: { en: "discovering", bn: "ডিস-কা-ভারিং" }
    }
  },
  {
    word: "discuss",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to talk about something with a person or people",
    meaningBn: "আলোচনা করা",
    forms: {
      base: { en: "discuss", bn: "ডিস-কাস" },
      past: { en: "discussed", bn: "ডিস-কাসড" },
      participle: { en: "discussed", bn: "ডিস-কাসড" },
      third: { en: "discusses", bn: "ডিস-কাসেস" },
      ing: { en: "discussing", bn: "ডিস-কাসিং" }
    }
  },
  {
    word: "disobey",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fail to obey rules, command, or someone in authority",
    meaningBn: "অমান্য করা বা অবাধ্য হওয়া",
    forms: {
      base: { en: "disobey", bn: "ডিস-ও-বে" },
      past: { en: "disobeyed", bn: "ডিস-ও-বেড" },
      participle: { en: "disobeyed", bn: "ডিস-ও-বেড" },
      third: { en: "disobeys", bn: "ডিস-ও-বেজ" },
      ing: { en: "disobeying", bn: "ডিস-ও-বেয়িং" }
    }
  },
  {
    word: "display",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a prominent exhibition of something in a place",
    meaningBn: "প্রদর্শন করা বা দেখানো",
    forms: {
      base: { en: "display", bn: "ডিস-প্লে" },
      past: { en: "displayed", bn: "ডিস-প্লেড" },
      participle: { en: "displayed", bn: "ডিস-প্লেড" },
      third: { en: "displays", bn: "ডিস-প্লেজ" },
      ing: { en: "displaying", bn: "ডিস-প্লেয়িং" }
    }
  },
  {
    word: "dispose",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to get rid of by throwing away or giving or selling",
    meaningBn: "নিষ্পত্তি করা বা ফেলে দেওয়া",
    forms: {
      base: { en: "dispose", bn: "ডিস-পোজ" },
      past: { en: "disposed", bn: "ডিস-পোজড" },
      participle: { en: "disposed", bn: "ডিস-পোজড" },
      third: { en: "disposes", bn: "ডিস-পোজেস" },
      ing: { en: "disposing", bn: "ডিস-পোজিং" }
    }
  },
    {
    word: "distribute",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give shares of something or deal out",
    meaningBn: "বিতরণ করা বা ভাগ করে দেওয়া",
    forms: {
      base: { en: "distribute", bn: "ডিস-ট্রি-বিউট" },
      past: { en: "distributed", bn: "ডিস-ট্রি-বিউটেড" },
      participle: { en: "distributed", bn: "ডিস-ট্রি-বিউটেড" },
      third: { en: "distributes", bn: "ডিস-ট্রি-বিউটস" },
      ing: { en: "distributing", bn: "ডিস-ট্রি-বিউটিং" }
    }
  },
  {
    word: "disturb",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to interfere with the normal arrangement or functioning of",
    meaningBn: "বিরক্ত করা বা ব্যাঘাত ঘটানো",
    forms: {
      base: { en: "disturb", bn: "ডিস-টার্ব" },
      past: { en: "disturbed", bn: "ডিস-টার্বড" },
      participle: { en: "disturbed", bn: "ডিস-টার্বড" },
      third: { en: "disturbs", bn: "ডিস-টার্বস" },
      ing: { en: "disturbing", bn: "ডিস-টার্বিং" }
    }
  },
  {
    word: "disuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to stop using something",
    meaningBn: "ব্যবহার বন্ধ করা বা অপ্রচলিত হওয়া",
    forms: {
      base: { en: "disuse", bn: "ডিস-ইউজ" },
      past: { en: "disused", bn: "ডিস-ইউজড" },
      participle: { en: "disused", bn: "ডিস-ইউজড" },
      third: { en: "disuses", bn: "ডিস-ইউজেস" },
      ing: { en: "disusing", bn: "ডিস-ইউজিং" }
    }
  },
  {
    word: "dive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to plunge head first into water",
    meaningBn: "ডুব দেওয়া বা ঝাঁপ দেওয়া",
    forms: {
      base: { en: "dive", bn: "ডাইভ" },
      past: { en: "dived", bn: "ডাইভড" },
      participle: { en: "dived", bn: "ডাইভড" },
      third: { en: "dives", bn: "ডাইভস" },
      ing: { en: "diving", bn: "ডাইভিং" }
    }
  },
  {
    word: "divide",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to separate or be separated into parts",
    meaningBn: "ভাগ করা বা বিভক্ত করা",
    forms: {
      base: { en: "divide", bn: "ডি-ভাইড" },
      past: { en: "divided", bn: "ডি-ভাইডেড" },
      participle: { en: "divided", bn: "ডি-ভাইডেড" },
      third: { en: "divides", bn: "ডি-ভাইডস" },
      ing: { en: "dividing", bn: "ডি-ভাইডিং" }
    }
  },
  {
    word: "donate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give money or goods for a good cause",
    meaningBn: "দান করা",
    forms: {
      base: { en: "donate", bn: "ডো-নেট" },
      past: { en: "donated", bn: "ডো-নেটেড" },
      participle: { en: "donated", bn: "ডো-নেটেড" },
      third: { en: "donates", bn: "ডো-নেটস" },
      ing: { en: "donating", bn: "ডো-নেটিং" }
    }
  },
  {
    word: "download",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to copy data from one computer system to another",
    meaningBn: "ডাউনলোড করা বা নামানো",
    forms: {
      base: { en: "download", bn: "ডাউন-লোড" },
      past: { en: "downloaded", bn: "ডাউন-লোডেড" },
      participle: { en: "downloaded", bn: "ডাউন-লোডেড" },
      third: { en: "downloads", bn: "ডাউন-লোডস" },
      ing: { en: "downloading", bn: "ডাউন-লোডিং" }
    }
  },
  {
    word: "do",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to perform an action",
    meaningBn: "করা",
    forms: {
      base: { en: "do", bn: "ডু" },
      past: { en: "did", bn: "ডিড" },
      participle: { en: "done", bn: "ডান" },
      third: { en: "does", bn: "ডাজ" },
      ing: { en: "doing", bn: "ডুইং" }
    }
  },
  {
    word: "drag",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pull someone or something along forcefully or with difficulty",
    meaningBn: "টেনে নিয়ে যাওয়া বা হিঁচড়ে টানা",
    forms: {
      base: { en: "drag", bn: "ড্র্যাগ" },
      past: { en: "dragged", bn: "ড্র্যাগড" },
      participle: { en: "dragged", bn: "ড্র্যাগড" },
      third: { en: "drags", bn: "ড্র্যাগস" },
      ing: { en: "dragging", bn: "ড্র্যাগিং" }
    }
  },
  {
    word: "draw",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to produce a picture or diagram by making lines",
    meaningBn: "আঁকা বা টানা",
    forms: {
      base: { en: "draw", bn: "ড্র" },
      past: { en: "drew", bn: "ড্রিউ" },
      participle: { en: "drawn", bn: "ড্রন" },
      third: { en: "draws", bn: "ড্রজ" },
      ing: { en: "drawing", bn: "ড্রয়িং" }
    }
  },
  {
    word: "dream",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to experience thoughts and images during sleep",
    meaningBn: "স্বপ্ন দেখা",
    forms: {
      base: { en: "dream", bn: "ড্রিম" },
      past: { en: "dreamt", bn: "ড্রেম্ট" },
      participle: { en: "dreamt", bn: "ড্রেম্ট" },
      third: { en: "dreams", bn: "ড্রিমস" },
      ing: { en: "dreaming", bn: "ড্রিমিং" }
    }
  },
  {
    word: "dress",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put on one's clothes",
    meaningBn: "পোশাক পরা বা সাজানো",
    forms: {
      base: { en: "dress", bn: "ড্রেস" },
      past: { en: "dressed", bn: "ড্রেসড" },
      participle: { en: "dressed", bn: "ড্রেসড" },
      third: { en: "dresses", bn: "ড্রেসেস" },
      ing: { en: "dressing", bn: "ড্রেসিং" }
    }
  },
  {
    word: "drill",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a hole in something with a drill or train intensively",
    meaningBn: "ছিদ্র করা বা অনুশীলন করা",
    forms: {
      base: { en: "drill", bn: "ড্রিল" },
      past: { en: "drilled", bn: "ড্রিলড" },
      participle: { en: "drilled", bn: "ড্রিলড" },
      third: { en: "drills", bn: "ড্রিলস" },
      ing: { en: "drilling", bn: "ড্রিলিং" }
    }
  },
  {
    word: "drop",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to let or make something fall vertically",
    meaningBn: "ফেলে দেওয়া বা ঝরে পড়া",
    forms: {
      base: { en: "drop", bn: "ড্রপ" },
      past: { en: "dropped", bn: "ড্রপড" },
      participle: { en: "dropped", bn: "ড্রপড" },
      third: { en: "drops", bn: "ড্রপস" },
      ing: { en: "dropping", bn: "ড্রপিং" }
    }
  },
  {
    word: "dry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become or make free from moisture or liquid",
    meaningBn: "শুকানো",
    forms: {
      base: { en: "dry", bn: "ড্রাই" },
      past: { en: "dried", bn: "ড্রাইড" },
      participle: { en: "dried", bn: "ড্রাইড" },
      third: { en: "dries", bn: "ড্রাইজ" },
      ing: { en: "drying", bn: "ড্রাইং" }
    }
  },
  {
    word: "drink",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to take liquid into the mouth",
    meaningBn: "পান করা",
    forms: {
      base: { en: "drink", bn: "ড্রিংক" },
      past: { en: "drank", bn: "ড্র্যাংক" },
      participle: { en: "drunk", bn: "ড্রাংক" },
      third: { en: "drinks", bn: "ড্রিংকস" },
      ing: { en: "drinking", bn: "ড্রিংকিং" }
    }
  },
  {
    word: "dump",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deposit or dispose of rubbish or unwanted material",
    meaningBn: "আবর্জনা ফেলা বা স্তূপ করা",
    forms: {
      base: { en: "dump", bn: "ডাম্প" },
      past: { en: "dumped", bn: "ডাম্পড" },
      participle: { en: "dumped", bn: "ডাম্পড" },
      third: { en: "dumps", bn: "ডাম্পস" },
      ing: { en: "dumping", bn: "ডাম্পিং" }
    }
  },
  {
    word: "dwell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to live in or at a specified place",
    meaningBn: "বসবাস করা বা থাকা",
    forms: {
      base: { en: "dwell", bn: "ডুয়েল" },
      past: { en: "dwelt", bn: "ডুয়েল্ট" },
      participle: { en: "dwelt", bn: "ডুয়েল্ট" },
      third: { en: "dwells", bn: "ডুয়েলস" },
      ing: { en: "dwelling", bn: "ডুয়েলিং" }
    }
  },
  {
    word: "dye",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to add a colour to or change the colour of something",
    meaningBn: "রঙ করা বা ছোপানো",
    forms: {
      base: { en: "dye", bn: "ডাই" },
      past: { en: "dyed", bn: "ডাইড" },
      participle: { en: "dyed", bn: "ডাইড" },
      third: { en: "dyes", bn: "ডাইজ" },
      ing: { en: "dyeing", bn: "ডাইং" }
    }
  },
  // === E ===
  {
    word: "eat",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to put food into the mouth and swallow",
    meaningBn: "খাওয়া",
    forms: {
      base: { en: "eat", bn: "ইট" },
      past: { en: "ate", bn: "এইট" },
      participle: { en: "eaten", bn: "ইটেন" },
      third: { en: "eats", bn: "ইটস" },
      ing: { en: "eating", bn: "ইটিং" }
    }
  },
  {
    word: "earn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to obtain money in return for labour or services",
    meaningBn: "উপার্জন বা আয় করা",
    forms: {
      base: { en: "earn", bn: "আর্ন" },
      past: { en: "earned", bn: "আর্নড" },
      participle: { en: "earned", bn: "আর্নড" },
      third: { en: "earns", bn: "আর্নস" },
      ing: { en: "earning", bn: "আর্নিং" }
    }
  },
  {
    word: "educate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give intellectual, moral, and social instruction",
    meaningBn: "শিক্ষিত করা বা শিক্ষা দেওয়া",
    forms: {
      base: { en: "educate", bn: "এ-ডু-কেট" },
      past: { en: "educated", bn: "এ-ডু-কেটেড" },
      participle: { en: "educated", bn: "এ-ডু-কেটেড" },
      third: { en: "educates", bn: "এ-ডু-কেটস" },
      ing: { en: "educating", bn: "এ-ডু-কেটিং" }
    }
  },
  {
    word: "empty",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remove all the contents from a container",
    meaningBn: "খালি করা বা শূন্য করা",
    forms: {
      base: { en: "empty", bn: "এম্প-টি" },
      past: { en: "emptied", bn: "এম্প-টিড" },
      participle: { en: "emptied", bn: "এম্প-টিড" },
      third: { en: "empties", bn: "এম্প-টিজ" },
      ing: { en: "emptying", bn: "এম্প-টিয়িং" }
    }
  },
  {
    word: "empower",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give someone the authority or power to do something",
    meaningBn: "ক্ষমতায়ন করা বা ক্ষমতা দেওয়া",
    forms: {
      base: { en: "empower", bn: "এম-পা-ওয়ার" },
      past: { en: "empowered", bn: "এম-পা-ওয়ার্ড" },
      participle: { en: "empowered", bn: "এম-পা-ওয়ার্ড" },
      third: { en: "empowers", bn: "এম-পা-ওয়ার্স" },
      ing: { en: "empowering", bn: "এম-পা-ওয়ারিং" }
    }
  },
  {
    word: "encircle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to form a circle around or surround",
    meaningBn: "ঘিরে ফেলা বা বেষ্টন করা",
    forms: {
      base: { en: "encircle", bn: "এন-সার-কেল" },
      past: { en: "encircled", bn: "এন-সার-কেলড" },
      participle: { en: "encircled", bn: "এন-সার-কেলড" },
      third: { en: "encircles", bn: "এন-সার-কেলস" },
      ing: { en: "encircling", bn: "এন-সার-ক্লিং" }
    }
  },
  {
    word: "encourage",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give support, confidence, or hope to someone",
    meaningBn: "উৎসাহিত করা বা সাহস দেওয়া",
    forms: {
      base: { en: "encourage", bn: "এন-কা-রেজ" },
      past: { en: "encouraged", bn: "এন-কা-রেজড" },
      participle: { en: "encouraged", bn: "এন-কা-রেজড" },
      third: { en: "encourages", bn: "এন-কা-রেজেস" },
      ing: { en: "encouraging", bn: "এন-কা-রেজিং" }
    }
  },
  {
    word: "encroach",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to intrude on a person's territory, rights, or personal life",
    meaningBn: "অনধিকার প্রবেশ করা বা দখল করা",
    forms: {
      base: { en: "encroach", bn: "এন-ক্রোচ" },
      past: { en: "encroached", bn: "এন-ক্রোচড" },
      participle: { en: "encroached", bn: "এন-ক্রোচড" },
      third: { en: "encroaches", bn: "এন-ক্রোচেস" },
      ing: { en: "encroaching", bn: "এন-ক্রোচিং" }
    }
  },
  {
    word: "endanger",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put someone or something at risk or in danger",
    meaningBn: "বিপন্ন করা বা বিপদে ফেলা",
    forms: {
      base: { en: "endanger", bn: "এন-ডেন-জার" },
      past: { en: "endangered", bn: "এন-ডেন-জার্ড" },
      participle: { en: "endangered", bn: "এন-ডেন-জার্ড" },
      third: { en: "endangers", bn: "এন-ডেন-জার্স" },
      ing: { en: "endangering", bn: "এন-ডেন-জারিং" }
    }
  },
  {
    word: "endorse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to declare one's public approval or support of",
    meaningBn: "সমর্থন করা বা অনুমোদন করা",
    forms: {
      base: { en: "endorse", bn: "এন-ডোর্স" },
      past: { en: "endorsed", bn: "এন-ডোর্সড" },
      participle: { en: "endorsed", bn: "এন-ডোর্সড" },
      third: { en: "endorses", bn: "এন-ডোর্সেস" },
      ing: { en: "endorsing", bn: "এন-ডোর্সিং" }
    }
  },
  {
    word: "endure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to suffer something painful or difficult patiently",
    meaningBn: "সহ্য করা বা টিকে থাকা",
    forms: {
      base: { en: "endure", bn: "এন-ডিউর" },
      past: { en: "endured", bn: "এন-ডিউর্ড" },
      participle: { en: "endured", bn: "এন-ডিউর্ড" },
      third: { en: "endures", bn: "এন-ডিউর্স" },
      ing: { en: "enduring", bn: "এন-ডিউরিং" }
    }
  },
  {
    word: "engrave",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cut or carve a text or design on a hard surface",
    meaningBn: "খোদাই করা",
    forms: {
      base: { en: "engrave", bn: "এন-গ্রেভ" },
      past: { en: "engraved", bn: "এন-গ্রেভড" },
      participle: { en: "engraved", bn: "এন-গ্রেভড" },
      third: { en: "engraves", bn: "এন-গ্রেভস" },
      ing: { en: "engraving", bn: "এন-গ্রেভিং" }
    }
  },
  {
    word: "enjoy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take delight or pleasure in an activity or occasion",
    meaningBn: "উপভোগ করা বা আনন্দ পাওয়া",
    forms: {
      base: { en: "enjoy", bn: "এন-জয়" },
      past: { en: "enjoyed", bn: "এন-জয়েড" },
      participle: { en: "enjoyed", bn: "এন-জয়েড" },
      third: { en: "enjoys", bn: "এন-জয়েজ" },
      ing: { en: "enjoying", bn: "এন-জয়িং" }
    }
  },
  {
    word: "enlarge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become larger or more extensive",
    meaningBn: "বড় করা বা প্রসারিত করা",
    forms: {
      base: { en: "enlarge", bn: "এন-লার্জ" },
      past: { en: "enlarged", bn: "এন-লার্জড" },
      participle: { en: "enlarged", bn: "এন-লার্জড" },
      third: { en: "enlarges", bn: "এন-লার্জেস" },
      ing: { en: "enlarging", bn: "এন-লার্জিং" }
    }
  },
  {
    word: "enlighten",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give someone greater knowledge and understanding",
    meaningBn: "আলোকিত করা বা জ্ঞান দান করা",
    forms: {
      base: { en: "enlighten", bn: "এন-লাই-টেন" },
      past: { en: "enlightened", bn: "এন-লাই-টেনড" },
      participle: { en: "enlightened", bn: "এন-লাই-টেনড" },
      third: { en: "enlightens", bn: "এন-লাই-টেনস" },
      ing: { en: "enlightening", bn: "এন-লাই-টেনিং" }
    }
  },
  {
    word: "enter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come or go into a place",
    meaningBn: "প্রবেশ করা বা ভেতরে ঢোকা",
    forms: {
      base: { en: "enter", bn: "এন-টার" },
      past: { en: "entered", bn: "এন-টার্ড" },
      participle: { en: "entered", bn: "এন-টার্ড" },
      third: { en: "enters", bn: "এন-টার্স" },
      ing: { en: "entering", bn: "এন-টারিং" }
    }
  },
  {
    word: "envy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to desire to have a quality or possession belonging to someone else",
    meaningBn: "ঈর্ষা বা হিংসা করা",
    forms: {
      base: { en: "envy", bn: "এন-ভি" },
      past: { en: "envied", bn: "এন-ভিড" },
      participle: { en: "envied", bn: "এন-ভিড" },
      third: { en: "envies", bn: "এন-ভিজ" },
      ing: { en: "envying", bn: "এন-ভিয়িং" }
    }
  },
  {
    word: "erase",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to rub out or remove writing or marks",
    meaningBn: "মুছে ফেলা",
    forms: {
      base: { en: "erase", bn: "ই-রেজ" },
      past: { en: "erased", bn: "ই-রেজড" },
      participle: { en: "erased", bn: "ই-রেজড" },
      third: { en: "erases", bn: "ই-রেজেস" },
      ing: { en: "erasing", bn: "ই-রেজিং" }
    }
  },
  {
    word: "escape",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to break free from confinement or control",
    meaningBn: "পালিয়ে যাওয়া বা রক্ষা পাওয়া",
    forms: {
      base: { en: "escape", bn: "এস-কেপ" },
      past: { en: "escaped", bn: "এস-কেপড" },
      participle: { en: "escaped", bn: "এস-কেপড" },
      third: { en: "escapes", bn: "এস-কেপস" },
      ing: { en: "escaping", bn: "এস-কেপিং" }
    }
  },
  {
    word: "evaporate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to turn from liquid into vapor",
    meaningBn: "বাষ্পীভূত হওয়া বা উবে যাওয়া",
    forms: {
      base: { en: "evaporate", bn: "ই-ভ্যা-পো-রেট" },
      past: { en: "evaporated", bn: "ই-ভ্যা-পো-রেটেড" },
      participle: { en: "evaporated", bn: "ই-ভ্যা-পো-রেটেড" },
      third: { en: "evaporates", bn: "ই-ভ্যা-পো-রেটস" },
      ing: { en: "evaporating", bn: "ই-ভ্যা-পো-রেটিং" }
    }
  },
  {
    word: "exchange",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give something and receive something of the same kind in return",
    meaningBn: "বিনিময় করা বা অদলবদল করা",
    forms: {
      base: { en: "exchange", bn: "এক্স-চেঞ্জ" },
      past: { en: "exchanged", bn: "এক্স-চেঞ্জড" },
      participle: { en: "exchanged", bn: "এক্স-চেঞ্জড" },
      third: { en: "exchanges", bn: "এক্স-চেঞ্জেস" },
      ing: { en: "exchanging", bn: "এক্স-চেঞ্জিং" }
    }
  },
    {
    word: "exclaim",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cry out suddenly in surprise, strong emotion, or pain",
    meaningBn: "বিস্ময়ে বা আবেগে চিৎকার করে ওঠা",
    forms: {
      base: { en: "exclaim", bn: "এক্স-ক্লেইম" },
      past: { en: "exclaimed", bn: "এক্স-ক্লেইমড" },
      participle: { en: "exclaimed", bn: "এক্স-ক্লেইমড" },
      third: { en: "exclaims", bn: "এক্স-ক্লেইমস" },
      ing: { en: "exclaiming", bn: "এক্স-ক্লেইমিং" }
    }
  },
  {
    word: "exclude",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deny someone access to a place, group, or privilege",
    meaningBn: "বাদ দেওয়া বা বর্জন করা",
    forms: {
      base: { en: "exclude", bn: "এক্স-ক্লুড" },
      past: { en: "excluded", bn: "এক্স-ক্লুডেড" },
      participle: { en: "excluded", bn: "এক্স-ক্লুডেড" },
      third: { en: "excludes", bn: "এক্স-ক্লুডস" },
      ing: { en: "excluding", bn: "এক্স-ক্লুডিং" }
    }
  },
  {
    word: "exist",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have objective reality or being",
    meaningBn: "অস্তিত্ব থাকা বা বেঁচে থাকা",
    forms: {
      base: { en: "exist", bn: "এগ-জিস্ট" },
      past: { en: "existed", bn: "এগ-জিস্টেড" },
      participle: { en: "existed", bn: "এগ-জিস্টেড" },
      third: { en: "exists", bn: "এগ-জিস্টস" },
      ing: { en: "existing", bn: "এগ-জিস্টিং" }
    }
  },
  {
    word: "expand",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become or make larger or more extensive",
    meaningBn: "প্রসারিত করা বা বাড়ানো",
    forms: {
      base: { en: "expand", bn: "এক্স-প্যান্ড" },
      past: { en: "expanded", bn: "এক্স-প্যান্ডেড" },
      participle: { en: "expanded", bn: "এক্স-প্যান্ডেড" },
      third: { en: "expands", bn: "এক্স-প্যান্ডস" },
      ing: { en: "expanding", bn: "এক্স-প্যান্ডিং" }
    }
  },
  {
    word: "expect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to regard something as likely to happen",
    meaningBn: "প্রত্যাশা করা বা আশা করা",
    forms: {
      base: { en: "expect", bn: "এক্স-পেক্ট" },
      past: { en: "expected", bn: "এক্স-পেক্টেড" },
      participle: { en: "expected", bn: "এক্স-পেক্টেড" },
      third: { en: "expects", bn: "এক্স-পেক্টস" },
      ing: { en: "expecting", bn: "এক্স-পেক্টিং" }
    }
  },
  {
    word: "explain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make an idea or situation clear by describing it in detail",
    meaningBn: "ব্যাখ্যা করা বা বুঝিয়ে বলা",
    forms: {
      base: { en: "explain", bn: "এক্স-প্লেইন" },
      past: { en: "explained", bn: "এক্স-প্লেইনড" },
      participle: { en: "explained", bn: "এক্স-প্লেইনড" },
      third: { en: "explains", bn: "এক্স-প্লেইনস" },
      ing: { en: "explaining", bn: "এক্স-প্লেইনিং" }
    }
  },
  {
    word: "explore",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to travel through an unfamiliar area in order to learn about it",
    meaningBn: "অন্বেষণ করা বা ঘুরে দেখা",
    forms: {
      base: { en: "explore", bn: "এক্স-প্লোর" },
      past: { en: "explored", bn: "এক্স-প্লোর্ড" },
      participle: { en: "explored", bn: "এক্স-প্লোর্ড" },
      third: { en: "explores", bn: "এক্স-প্লোর্স" },
      ing: { en: "exploring", bn: "এক্স-প্লোরিং" }
    }
  },
  {
    word: "express",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to convey a thought or feeling in words or by gestures",
    meaningBn: "প্রকাশ করা বা ব্যক্ত করা",
    forms: {
      base: { en: "express", bn: "এক্স-প্রেস" },
      past: { en: "expressed", bn: "এক্স-প্রেসড" },
      participle: { en: "expressed", bn: "এক্স-প্রেসড" },
      third: { en: "expresses", bn: "এক্স-প্রেসেস" },
      ing: { en: "expressing", bn: "এক্স-প্রেসিং" }
    }
  },
  {
    word: "extend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause to cover a wider area or make longer",
    meaningBn: "বর্ধিত করা বা বাড়ানো",
    forms: {
      base: { en: "extend", bn: "এক্স-টেন্ড" },
      past: { en: "extended", bn: "এক্স-টেন্ডেড" },
      participle: { en: "extended", bn: "এক্স-টেন্ডেড" },
      third: { en: "extends", bn: "এক্স-টেন্ডস" },
      ing: { en: "extending", bn: "এক্স-টেন্ডিং" }
    }
  },
  {
    word: "eye",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look at or watch closely or with interest",
    meaningBn: "নজর রাখা বা তাকিয়ে দেখা",
    forms: {
      base: { en: "eye", bn: "আই" },
      past: { en: "eyed", bn: "আইড" },
      participle: { en: "eyed", bn: "আইড" },
      third: { en: "eyes", bn: "আইজ" },
      ing: { en: "eyeing", bn: "আইং" }
    }
  },
  // === F ===
  {
    word: "face",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to confront and deal with or accept a difficult situation",
    meaningBn: "মুখোমুখি হওয়া বা মোকাবিলা করা",
    forms: {
      base: { en: "face", bn: "ফেস" },
      past: { en: "faced", bn: "ফেসড" },
      participle: { en: "faced", bn: "ফেসড" },
      third: { en: "faces", bn: "ফেসেস" },
      ing: { en: "facing", bn: "ফেসিং" }
    }
  },
  {
    word: "fail",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be unsuccessful in achieving one's goal",
    meaningBn: "ব্যর্থ হওয়া বা অকৃতকার্য হওয়া",
    forms: {
      base: { en: "fail", bn: "ফেইল" },
      past: { en: "failed", bn: "ফেইলড" },
      participle: { en: "failed", bn: "ফেইলড" },
      third: { en: "fails", bn: "ফেইলস" },
      ing: { en: "failing", bn: "ফেইলিং" }
    }
  },
  {
    word: "faint",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to lose consciousness for a short time",
    meaningBn: "অজ্ঞান হওয়া বা মূর্ছা যাওয়া",
    forms: {
      base: { en: "faint", bn: "ফেইন্ট" },
      past: { en: "fainted", bn: "ফেইন্টেড" },
      participle: { en: "fainted", bn: "ফেইন্টেড" },
      third: { en: "faints", bn: "ফেইন্টস" },
      ing: { en: "fainting", bn: "ফেইন্টিং" }
    }
  },
  {
    word: "fall",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to move downward, typically rapidly and freely",
    meaningBn: "পড়ে যাওয়া বা পতিত হওয়া",
    forms: {
      base: { en: "fall", bn: "ফল" },
      past: { en: "fell", bn: "ফেল" },
      participle: { en: "fallen", bn: "ফলেন" },
      third: { en: "falls", bn: "ফলস" },
      ing: { en: "falling", bn: "ফলিং" }
    }
  },
  {
    word: "fan",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cool someone or something by waving a fan",
    meaningBn: "বাতাস করা বা পাখা দিয়ে হাওয়া করা",
    forms: {
      base: { en: "fan", bn: "ফ্যান" },
      past: { en: "fanned", bn: "ফ্যানড" },
      participle: { en: "fanned", bn: "ফ্যানড" },
      third: { en: "fans", bn: "ফ্যানস" },
      ing: { en: "fanning", bn: "ফ্যানিং" }
    }
  },
  {
    word: "fancy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel a desire or liking for something",
    meaningBn: "পছন্দ করা বা কল্পনা করা",
    forms: {
      base: { en: "fancy", bn: "ফ্যান্সি" },
      past: { en: "fancied", bn: "ফ্যান্সিড" },
      participle: { en: "fancied", bn: "ফ্যান্সিড" },
      third: { en: "fancies", bn: "ফ্যান্সিজ" },
      ing: { en: "fancying", bn: "ফ্যান্সিয়িং" }
    }
  },
  {
    word: "favour",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel or show approval or preference for",
    meaningBn: "অনুগ্রহ করা বা পক্ষপাতিত্ব করা",
    forms: {
      base: { en: "favour", bn: "ফে-ভার" },
      past: { en: "favoured", bn: "ফে-ভার্ড" },
      participle: { en: "favoured", bn: "ফে-ভার্ড" },
      third: { en: "favours", bn: "ফে-ভার্স" },
      ing: { en: "favouring", bn: "ফে-ভারিং" }
    }
  },
  {
    word: "fax",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to send a document electronically via telephone line",
    meaningBn: "ফ্যাক্স করা বা নথি পাঠানো",
    forms: {
      base: { en: "fax", bn: "ফ্যাক্স" },
      past: { en: "faxed", bn: "ফ্যাক্সড" },
      participle: { en: "faxed", bn: "ফ্যাক্সড" },
      third: { en: "faxes", bn: "ফ্যাক্সেস" },
      ing: { en: "faxing", bn: "ফ্যাক্সিং" }
    }
  },
  {
    word: "fear",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be afraid of someone or something as likely to be dangerous",
    meaningBn: "ভয় পাওয়া বা শঙ্কিত হওয়া",
    forms: {
      base: { en: "fear", bn: "ফিয়ার" },
      past: { en: "feared", bn: "ফিয়ার্ড" },
      participle: { en: "feared", bn: "ফিয়ার্ড" },
      third: { en: "fears", bn: "ফিয়ার্স" },
      ing: { en: "fearing", bn: "ফিয়ারিং" }
    }
  },
  {
    word: "feed",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to give food to a person or animal",
    meaningBn: "খাওয়ানো বা খাদ্য দেওয়া",
    forms: {
      base: { en: "feed", bn: "ফিড" },
      past: { en: "fed", bn: "ফেড" },
      participle: { en: "fed", bn: "ফেড" },
      third: { en: "feeds", bn: "ফিডস" },
      ing: { en: "feeding", bn: "ফিডিং" }
    }
  },
  {
    word: "feel",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to experience an emotion or physical sensation",
    meaningBn: "অনুভব করা বা স্পর্শ করা",
    forms: {
      base: { en: "feel", bn: "ফিল" },
      past: { en: "felt", bn: "ফেল্ট" },
      participle: { en: "felt", bn: "ফেল্ট" },
      third: { en: "feels", bn: "ফিলস" },
      ing: { en: "feeling", bn: "ফিলিং" }
    }
  },
  {
    word: "ferry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to transport from one place to another on short or regular trips",
    meaningBn: "নৌকা বা গাড়িতে পারাপার করা",
    forms: {
      base: { en: "ferry", bn: "ফেরি" },
      past: { en: "ferried", bn: "ফেরিড" },
      participle: { en: "ferried", bn: "ফেরিড" },
      third: { en: "ferries", bn: "ফেরিজ" },
      ing: { en: "ferrying", bn: "ফেরিয়িং" }
    }
  },
  {
    word: "fetch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go for and then bring back someone or something",
    meaningBn: "গিয়ে নিয়ে আসা",
    forms: {
      base: { en: "fetch", bn: "ফেচ" },
      past: { en: "fetched", bn: "ফেচড" },
      participle: { en: "fetched", bn: "ফেচড" },
      third: { en: "fetches", bn: "ফেচেস" },
      ing: { en: "fetching", bn: "ফেচিং" }
    }
  },
  {
    word: "fight",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to take part in a violent struggle involving physical force",
    meaningBn: "লড়াই করা বা যুদ্ধ করা",
    forms: {
      base: { en: "fight", bn: "ফাইট" },
      past: { en: "fought", bn: "ফট" },
      participle: { en: "fought", bn: "ফট" },
      third: { en: "fights", bn: "ফাইটস" },
      ing: { en: "fighting", bn: "ফাইটিং" }
    }
  },
  {
    word: "fill",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause a space or container to become full",
    meaningBn: "ভর্তি করা বা পূরণ করা",
    forms: {
      base: { en: "fill", bn: "ফিল" },
      past: { en: "filled", bn: "ফিলড" },
      participle: { en: "filled", bn: "ফিলড" },
      third: { en: "fills", bn: "ফিলস" },
      ing: { en: "filling", bn: "ফিলিং" }
    }
  },
  {
    word: "finish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring a task or activity to an end",
    meaningBn: "শেষ করা বা সমাপ্ত করা",
    forms: {
      base: { en: "finish", bn: "ফি-নিশ" },
      past: { en: "finished", bn: "ফি-নিশড" },
      participle: { en: "finished", bn: "ফি-নিশড" },
      third: { en: "finishes", bn: "ফি-নিশেস" },
      ing: { en: "finishing", bn: "ফি-নিশিং" }
    }
  },
  {
    word: "fish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to try to catch fish",
    meaningBn: "মাছ ধরা",
    forms: {
      base: { en: "fish", bn: "ফিশ" },
      past: { en: "fished", bn: "ফিশড" },
      participle: { en: "fished", bn: "ফিশড" },
      third: { en: "fishes", bn: "ফিশেস" },
      ing: { en: "fishing", bn: "ফিশিং" }
    }
  },
  {
    word: "fit",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to be of the right shape and size for someone or something",
    meaningBn: "মানানসই হওয়া বা ঠিকমতো লাগা",
    forms: {
      base: { en: "fit", bn: "ফিট" },
      past: { en: "fit", bn: "ফিট" },
      participle: { en: "fit", bn: "ফিট" },
      third: { en: "fits", bn: "ফিটস" },
      ing: { en: "fitting", bn: "ফিটিং" }
    }
  },
  {
    word: "fix",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fasten something securely or repair",
    meaningBn: "মেরামত করা বা ঠিক করা",
    forms: {
      base: { en: "fix", bn: "ফিক্স" },
      past: { en: "fixed", bn: "ফিক্সড" },
      participle: { en: "fixed", bn: "ফিক্সড" },
      third: { en: "fixes", bn: "ফিক্সেস" },
      ing: { en: "fixing", bn: "ফিক্সিং" }
    }
  },
  {
    word: "fizz",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to produce bubbles of gas and make a hissing sound",
    meaningBn: "ফোঁস ফোঁস শব্দ করা বা বুদবুদ ওঠা",
    forms: {
      base: { en: "fizz", bn: "ফিজ" },
      past: { en: "fizzed", bn: "ফিজড" },
      participle: { en: "fizzed", bn: "ফিজড" },
      third: { en: "fizzes", bn: "ফিজেস" },
      ing: { en: "fizzing", bn: "ফিজিং" }
    }
  },
  {
    word: "find",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to discover or locate",
    meaningBn: "খুঁজে পাওয়া",
    forms: {
      base: { en: "find", bn: "ফাইন্ড" },
      past: { en: "found", bn: "ফাউন্ড" },
      participle: { en: "found", bn: "ফাউন্ড" },
      third: { en: "finds", bn: "ফাইন্ডস" },
      ing: { en: "finding", bn: "ফাইন্ডিং" }
    }
  },
    {
    word: "flap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move wings or arms up and down",
    meaningBn: "ডানা ঝাপটানো বা পতপত করা",
    forms: {
      base: { en: "flap", bn: "ফ্ল্যাপ" },
      past: { en: "flapped", bn: "ফ্ল্যাপড" },
      participle: { en: "flapped", bn: "ফ্ল্যাপড" },
      third: { en: "flaps", bn: "ফ্ল্যাপস" },
      ing: { en: "flapping", bn: "ফ্ল্যাপিং" }
    }
  },
  {
    word: "flash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shine in a bright but brief or sudden way",
    meaningBn: "ঝলসে ওঠা বা চমকানো",
    forms: {
      base: { en: "flash", bn: "ফ্ল্যাশ" },
      past: { en: "flashed", bn: "ফ্ল্যাশড" },
      participle: { en: "flashed", bn: "ফ্ল্যাশড" },
      third: { en: "flashes", bn: "ফ্ল্যাশেস" },
      ing: { en: "flashing", bn: "ফ্ল্যাশিং" }
    }
  },
  {
    word: "flee",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to run away from a place or situation of danger",
    meaningBn: "পালিয়ে যাওয়া বা পলায়ন করা",
    forms: {
      base: { en: "flee", bn: "ফ্লি" },
      past: { en: "fled", bn: "ফ্লেড" },
      participle: { en: "fled", bn: "ফ্লেড" },
      third: { en: "flees", bn: "ফ্লিজ" },
      ing: { en: "fleeing", bn: "ফ্লিয়িং" }
    }
  },
  {
    word: "fling",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to throw or hurl forcefully",
    meaningBn: "সজোরে ছুড়ে ফেলা বা নিক্ষেপ করা",
    forms: {
      base: { en: "fling", bn: "ফ্লিং" },
      past: { en: "flung", bn: "ফ্লাং" },
      participle: { en: "flung", bn: "ফ্লাং" },
      third: { en: "flings", bn: "ফ্লিংস" },
      ing: { en: "flinging", bn: "ফ্লিংগিং" }
    }
  },
  {
    word: "float",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to rest or move on or near the surface of a liquid without sinking",
    meaningBn: "ভাসা বা ভেসে থাকা",
    forms: {
      base: { en: "float", bn: "ফ্লোট" },
      past: { en: "floated", bn: "ফ্লোটেড" },
      participle: { en: "floated", bn: "ফ্লোটেড" },
      third: { en: "floats", bn: "ফ্লোটস" },
      ing: { en: "floating", bn: "ফ্লোটিং" }
    }
  },
  {
    word: "flop",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fall, move, or hang in a heavy, loose, and ungainly way",
    meaningBn: "ধপ করে পড়ে যাওয়া বা ব্যর্থ হওয়া",
    forms: {
      base: { en: "flop", bn: "ফ্লপ" },
      past: { en: "flopped", bn: "ফ্লপড" },
      participle: { en: "flopped", bn: "ফ্লপড" },
      third: { en: "flops", bn: "ফ্লপস" },
      ing: { en: "flopping", bn: "ফ্লপিং" }
    }
  },
  {
    word: "fly",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to move through the air using wings or an aircraft",
    meaningBn: "ওড়া বা উড়ে যাওয়া",
    forms: {
      base: { en: "fly", bn: "ফ্লাই" },
      past: { en: "flew", bn: "ফ্লিউ" },
      participle: { en: "flown", bn: "ফ্লোন" },
      third: { en: "flies", bn: "ফ্লাইজ" },
      ing: { en: "flying", bn: "ফ্লাইং" }
    }
  },
  {
    word: "fold",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bend something flexible over on itself",
    meaningBn: "ভাজ করা বা গুটানো",
    forms: {
      base: { en: "fold", bn: "ফোল্ড" },
      past: { en: "folded", bn: "ফোল্ডেড" },
      participle: { en: "folded", bn: "ফোল্ডেড" },
      third: { en: "folds", bn: "ফোল্ডস" },
      ing: { en: "folding", bn: "ফোল্ডিং" }
    }
  },
  {
    word: "follow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go or come after a person or thing proceeding ahead",
    meaningBn: "অনুসরণ করা বা মেনে চলা",
    forms: {
      base: { en: "follow", bn: "ফ-লো" },
      past: { en: "followed", bn: "ফ-লোড" },
      participle: { en: "followed", bn: "ফ-লোড" },
      third: { en: "follows", bn: "ফ-লোজ" },
      ing: { en: "following", bn: "ফ-লোয়িং" }
    }
  },
  {
    word: "forbid",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to refuse to allow something",
    meaningBn: "নিষেধ করা বা বারণ করা",
    forms: {
      base: { en: "forbid", bn: "ফর-বিড" },
      past: { en: "forbade", bn: "ফর-বেড" },
      participle: { en: "forbidden", bn: "ফর-বিডেন" },
      third: { en: "forbids", bn: "ফর-বিডস" },
      ing: { en: "forbidding", bn: "ফর-বিডিং" }
    }
  },
  {
    word: "force",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone do something against their will",
    meaningBn: "জোর করা বা বাধ্য করা",
    forms: {
      base: { en: "force", bn: "ফোর্স" },
      past: { en: "forced", bn: "ফোর্সড" },
      participle: { en: "forced", bn: "ফোর্সড" },
      third: { en: "forces", bn: "ফোর্সেস" },
      ing: { en: "forcing", bn: "ফোর্সিং" }
    }
  },
  {
    word: "forecast",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to predict or estimate a future event or trend",
    meaningBn: "পূর্বাভাস দেওয়া বা ভবিষ্যদ্বাণী করা",
    forms: {
      base: { en: "forecast", bn: "ফোর-কাস্ট" },
      past: { en: "forecast", bn: "ফোর-কাস্ট" },
      participle: { en: "forecast", bn: "ফোর-কাস্ট" },
      third: { en: "forecasts", bn: "ফোর-কাস্টস" },
      ing: { en: "forecasting", bn: "ফোর-কাস্টিং" }
    }
  },
  {
    word: "foresee",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to be aware of beforehand or predict",
    meaningBn: "আগে থেকে দেখতে পাওয়া বা অনুমান করা",
    forms: {
      base: { en: "foresee", bn: "ফোর-সি" },
      past: { en: "foresaw", bn: "ফোর-স" },
      participle: { en: "foreseen", bn: "ফোর-সিন" },
      third: { en: "foresees", bn: "ফোর-সিজ" },
      ing: { en: "foreseeing", bn: "ফোর-সিয়িং" }
    }
  },
  {
    word: "foretell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to predict the future or a future event",
    meaningBn: "ভবিষ্যদ্বাণী করা বা আগে থেকে বলা",
    forms: {
      base: { en: "foretell", bn: "ফোর-টেল" },
      past: { en: "foretold", bn: "ফোর-টোল্ড" },
      participle: { en: "foretold", bn: "ফোর-টোল্ড" },
      third: { en: "foretells", bn: "ফোর-টেলস" },
      ing: { en: "foretelling", bn: "ফোর-টেলিং" }
    }
  },
  {
    word: "forget",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to fail to remember",
    meaningBn: "ভুলে যাওয়া",
    forms: {
      base: { en: "forget", bn: "ফর-গেট" },
      past: { en: "forgot", bn: "ফর-গট" },
      participle: { en: "forgotten", bn: "ফর-গটেন" },
      third: { en: "forgets", bn: "ফর-গেটস" },
      ing: { en: "forgetting", bn: "ফর-গেটিং" }
    }
  },
  {
    word: "forgive",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to stop feeling angry or resentful toward someone for an offense",
    meaningBn: "ক্ষমা করা বা মাফ করা",
    forms: {
      base: { en: "forgive", bn: "ফর-গিভ" },
      past: { en: "forgave", bn: "ফর-গেভ" },
      participle: { en: "forgiven", bn: "ফর-গিভেন" },
      third: { en: "forgives", bn: "ফর-গিভস" },
      ing: { en: "forgiving", bn: "ফর-গিভিং" }
    }
  },
  {
    word: "form",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring together parts or combine to create something",
    meaningBn: "গঠন করা বা তৈরি করা",
    forms: {
      base: { en: "form", bn: "ফর্ম" },
      past: { en: "formed", bn: "ফর্মড" },
      participle: { en: "formed", bn: "ফর্মড" },
      third: { en: "forms", bn: "ফর্মস" },
      ing: { en: "forming", bn: "ফর্মিং" }
    }
  },
  {
    word: "forsake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to abandon or leave someone",
    meaningBn: "পরিত্যাগ করা বা ত্যাগ করা",
    forms: {
      base: { en: "forsake", bn: "ফর-সেক" },
      past: { en: "forsook", bn: "ফর-সুক" },
      participle: { en: "forsaken", bn: "ফর-সেকেন" },
      third: { en: "forsakes", bn: "ফর-সেকস" },
      ing: { en: "forsaking", bn: "ফর-সেকিং" }
    }
  },
  {
    word: "found",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to establish or originate an institution or organization",
    meaningBn: "প্রতিষ্ঠা করা বা স্থাপন করা",
    forms: {
      base: { en: "found", bn: "ফাউন্ড" },
      past: { en: "founded", bn: "ফাউন্ডেড" },
      participle: { en: "founded", bn: "ফাউন্ডেড" },
      third: { en: "founds", bn: "ফাউন্ডস" },
      ing: { en: "founding", bn: "ফাউন্ডিং" }
    }
  },
  {
    word: "frame",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to place a picture or photograph in a frame or formulate",
    meaningBn: "কাঠামো তৈরি করা বা ফ্রেমে বাঁধানো",
    forms: {
      base: { en: "frame", bn: "ফ্রেম" },
      past: { en: "framed", bn: "ফ্রেমড" },
      participle: { en: "framed", bn: "ফ্রেমড" },
      third: { en: "frames", bn: "ফ্রেমস" },
      ing: { en: "framing", bn: "ফ্রেমিং" }
    }
  },
    {
    word: "free",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to release from confinement or slavery",
    meaningBn: "মুক্ত করা বা স্বাধীন করা",
    forms: {
      base: { en: "free", bn: "ফ্রি" },
      past: { en: "freed", bn: "ফ্রিড" },
      participle: { en: "freed", bn: "ফ্রিড" },
      third: { en: "frees", bn: "ফ্রিজ" },
      ing: { en: "freeing", bn: "ফ্রিয়িং" }
    }
  },
  {
    word: "freeze",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to turn into ice or become solid from cold",
    meaningBn: "জমে যাওয়া বা বরফে পরিণত হওয়া",
    forms: {
      base: { en: "freeze", bn: "ফ্রিজ" },
      past: { en: "froze", bn: "ফ্রোজ" },
      participle: { en: "frozen", bn: "ফ্রোজেন" },
      third: { en: "freezes", bn: "ফ্রিজেস" },
      ing: { en: "freezing", bn: "ফ্রিজিং" }
    }
  },
  {
    word: "frighten",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone afraid or anxious",
    meaningBn: "ভয় দেখানো বা আতঙ্কিত করা",
    forms: {
      base: { en: "frighten", bn: "ফ্রাই-টেন" },
      past: { en: "frightened", bn: "ফ্রাই-টেনড" },
      participle: { en: "frightened", bn: "ফ্রাই-টেনড" },
      third: { en: "frightens", bn: "ফ্রাই-টেনস" },
      ing: { en: "frightening", bn: "ফ্রাই-টেনিং" }
    }
  },
  {
    word: "fry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cook food in hot fat or oil",
    meaningBn: "ভাজা বা তেলে ভাজা",
    forms: {
      base: { en: "fry", bn: "ফ্রাই" },
      past: { en: "fried", bn: "ফ্রাইড" },
      participle: { en: "fried", bn: "ফ্রাইড" },
      third: { en: "fries", bn: "ফ্রাইজ" },
      ing: { en: "frying", bn: "ফ্রাইং" }
    }
  },
  {
    word: "fulfil",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to achieve or realize something desired or promised",
    meaningBn: "পূরণ করা বা সম্পন্ন করা",
    forms: {
      base: { en: "fulfil", bn: "ফুল-ফিল" },
      past: { en: "fulfilled", bn: "ফুল-ফিলড" },
      participle: { en: "fulfilled", bn: "ফুল-ফিলড" },
      third: { en: "fulfils", bn: "ফুল-ফিলস" },
      ing: { en: "fulfilling", bn: "ফুল-ফিলিং" }
    }
  },
  // === G ===
  {
    word: "gag",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to choke or retch, or prevent someone from speaking",
    meaningBn: "মুখ চেপে ধরা বা বাকরোধ করা",
    forms: {
      base: { en: "gag", bn: "গ্যাগ" },
      past: { en: "gagged", bn: "গ্যাগড" },
      participle: { en: "gagged", bn: "গ্যাগড" },
      third: { en: "gags", bn: "গ্যাগস" },
      ing: { en: "gagging", bn: "গ্যাগিং" }
    }
  },
  {
    word: "gain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to obtain or secure something desired or favorable",
    meaningBn: "লাভ করা বা অর্জন করা",
    forms: {
      base: { en: "gain", bn: "গেইন" },
      past: { en: "gained", bn: "গেইনড" },
      participle: { en: "gained", bn: "গেইনড" },
      third: { en: "gains", bn: "গেইনস" },
      ing: { en: "gaining", bn: "গেইনিং" }
    }
  },
  {
    word: "gainsay",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to deny or contradict a fact or statement",
    meaningBn: "অস্বীকার করা বা প্রতিবাদ করা",
    forms: {
      base: { en: "gainsay", bn: "গেইন-সে" },
      past: { en: "gainsaid", bn: "গেইন-সেড" },
      participle: { en: "gainsaid", bn: "গেইন-সেড" },
      third: { en: "gainsays", bn: "গেইন-সেজ" },
      ing: { en: "gainsaying", bn: "গেইন-সেয়িং" }
    }
  },
  {
    word: "gash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a long, deep cut in something",
    meaningBn: "গভীরভাবে কেটে ফেলা বা ক্ষত করা",
    forms: {
      base: { en: "gash", bn: "গ্যাশ" },
      past: { en: "gashed", bn: "গ্যাশড" },
      participle: { en: "gashed", bn: "গ্যাশড" },
      third: { en: "gashes", bn: "গ্যাশেস" },
      ing: { en: "gashing", bn: "গ্যাশিং" }
    }
  },
  {
    word: "gather",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come together or assemble or accumulate",
    meaningBn: "জড়ো হওয়া বা সংগ্রহ করা",
    forms: {
      base: { en: "gather", bn: "গ্যা-দার" },
      past: { en: "gathered", bn: "গ্যা-দার্ড" },
      participle: { en: "gathered", bn: "গ্যা-দার্ড" },
      third: { en: "gathers", bn: "গ্যা-দার্স" },
      ing: { en: "gathering", bn: "গ্যা-দারিং" }
    }
  },
  {
    word: "gaze",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look steadily and intently at something",
    meaningBn: "একদৃষ্টিতে তাকিয়ে থাকা",
    forms: {
      base: { en: "gaze", bn: "গেজ" },
      past: { en: "gazed", bn: "গেজড" },
      participle: { en: "gazed", bn: "গেজড" },
      third: { en: "gazes", bn: "গেজেস" },
      ing: { en: "gazing", bn: "গেজিং" }
    }
  },
  {
    word: "get",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to come to have or hold something; receive",
    meaningBn: "পাওয়া বা লাভ করা",
    forms: {
      base: { en: "get", bn: "গেট" },
      past: { en: "got", bn: "গট" },
      participle: { en: "got", bn: "গট" },
      third: { en: "gets", bn: "গেটস" },
      ing: { en: "getting", bn: "গেটিং" }
    }
  },
  {
    word: "give",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to freely transfer the possession of something to someone",
    meaningBn: "দেওয়া বা প্রদান করা",
    forms: {
      base: { en: "give", bn: "গিভ" },
      past: { en: "gave", bn: "গেভ" },
      participle: { en: "given", bn: "গিভেন" },
      third: { en: "gives", bn: "গিভস" },
      ing: { en: "giving", bn: "গিভিং" }
    }
  },
  {
    word: "glance",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take a brief or hurried look",
    meaningBn: "একপলক তাকানো",
    forms: {
      base: { en: "glance", bn: "গ্ল্যান্স" },
      past: { en: "glanced", bn: "গ্ল্যান্সড" },
      participle: { en: "glanced", bn: "গ্ল্যান্সড" },
      third: { en: "glances", bn: "গ্ল্যান্সেস" },
      ing: { en: "glancing", bn: "গ্ল্যান্সিং" }
    }
  },
  {
    word: "glitter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shine with a bright, shimmering reflected light",
    meaningBn: "ঝিকমিক করা বা চকচক করা",
    forms: {
      base: { en: "glitter", bn: "গ্লি-টার" },
      past: { en: "glittered", bn: "গ্লি-টার্ড" },
      participle: { en: "glittered", bn: "গ্লি-টার্ড" },
      third: { en: "glitters", bn: "গ্লি-টার্স" },
      ing: { en: "glittering", bn: "গ্লি-টারিং" }
    }
  },
  {
    word: "glow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give out steady light without flame",
    meaningBn: "জ্বলজ্বল করা বা আভা ছড়ানো",
    forms: {
      base: { en: "glow", bn: "গ্লো" },
      past: { en: "glowed", bn: "গ্লোড" },
      participle: { en: "glowed", bn: "গ্লোড" },
      third: { en: "glows", bn: "গ্লোজ" },
      ing: { en: "glowing", bn: "গ্লোয়িং" }
    }
  },
  {
    word: "google",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to search for information about someone or something on Google",
    meaningBn: "গুগলে খোঁজা বা সার্চ করা",
    forms: {
      base: { en: "google", bn: "গু-গল" },
      past: { en: "googled", bn: "গু-গলড" },
      participle: { en: "googled", bn: "গু-গলড" },
      third: { en: "googles", bn: "গু-গলস" },
      ing: { en: "googling", bn: "গু-গলিং" }
    }
  },
  {
    word: "govern",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to conduct the policy, actions, and affairs of a state or organization",
    meaningBn: "শাসন করা বা পরিচালনা করা",
    forms: {
      base: { en: "govern", bn: "গা-ভার্ন" },
      past: { en: "governed", bn: "গা-ভার্নড" },
      participle: { en: "governed", bn: "গা-ভার্নড" },
      third: { en: "governs", bn: "গা-ভার্নস" },
      ing: { en: "governing", bn: "গা-ভার্নিং" }
    }
  },
  {
    word: "go",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to move from one place to another",
    meaningBn: "যাওয়া",
    forms: {
      base: { en: "go", bn: "গো" },
      past: { en: "went", bn: "ওয়েন্ট" },
      participle: { en: "gone", bn: "গন" },
      third: { en: "goes", bn: "গোজ" },
      ing: { en: "going", bn: "গোয়িং" }
    }
  },
  {
    word: "grab",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to grasp or seize suddenly and roughly",
    meaningBn: "ছিনিয়ে নেওয়া বা খপ করে ধরা",
    forms: {
      base: { en: "grab", bn: "গ্র্যাব" },
      past: { en: "grabbed", bn: "গ্র্যাবড" },
      participle: { en: "grabbed", bn: "গ্র্যাবড" },
      third: { en: "grabs", bn: "গ্র্যাবস" },
      ing: { en: "grabbing", bn: "গ্র্যাবিং" }
    }
  },
  {
    word: "grade",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange in or allocate to grades; classify or sort",
    meaningBn: "মান নির্ণয় করা বা শ্রেণীবদ্ধ করা",
    forms: {
      base: { en: "grade", bn: "গ্রেড" },
      past: { en: "graded", bn: "গ্রেডেড" },
      participle: { en: "graded", bn: "গ্রেডেড" },
      third: { en: "grades", bn: "গ্রেডস" },
      ing: { en: "grading", bn: "গ্রেডিং" }
    }
  },
  {
    word: "grant",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to agree to give or allow something requested",
    meaningBn: "মঞ্জুর করা বা অনুমোদন দেওয়া",
    forms: {
      base: { en: "grant", bn: "গ্র্যান্ট" },
      past: { en: "granted", bn: "গ্র্যান্টেড" },
      participle: { en: "granted", bn: "গ্র্যান্টেড" },
      third: { en: "grants", bn: "গ্র্যান্টস" },
      ing: { en: "granting", bn: "গ্র্যান্টিং" }
    }
  },
  {
    word: "greet",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give a polite word or sign of welcome on meeting",
    meaningBn: "অভিবাদন বা স্বাগত জানানো",
    forms: {
      base: { en: "greet", bn: "গ্রিট" },
      past: { en: "greeted", bn: "গ্রিটেড" },
      participle: { en: "greeted", bn: "গ্রিটেড" },
      third: { en: "greets", bn: "গ্রিটস" },
      ing: { en: "greeting", bn: "গ্রিটিং" }
    }
  },
  {
    word: "grind",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to reduce something to small particles or powder by crushing",
    meaningBn: "গুঁড়ো করা বা পেষা",
    forms: {
      base: { en: "grind", bn: "গ্রাইন্ড" },
      past: { en: "ground", bn: "গ্রাউন্ড" },
      participle: { en: "ground", bn: "গ্রাউন্ড" },
      third: { en: "grinds", bn: "গ্রাইন্ডস" },
      ing: { en: "grinding", bn: "গ্রাইন্ডিং" }
    }
  },
  {
    word: "grip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take and keep a firm hold of; grasp tightly",
    meaningBn: "শক্ত করে আঁকড়ে ধরা",
    forms: {
      base: { en: "grip", bn: "গ্রিপ" },
      past: { en: "gripped", bn: "গ্রিপড" },
      participle: { en: "gripped", bn: "গ্রিপড" },
      third: { en: "grips", bn: "গ্রিপস" },
      ing: { en: "gripping", bn: "গ্রিপিং" }
    }
  },
  {
    word: "grow",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to undergo natural development by increasing in size",
    meaningBn: "বেড়ে ওঠা বা জন্মানো",
    forms: {
      base: { en: "grow", bn: "গ্রো" },
      past: { en: "grew", bn: "গ্রিউ" },
      participle: { en: "grown", bn: "গ্রোন" },
      third: { en: "grows", bn: "গ্রোজ" },
      ing: { en: "growing", bn: "গ্রোয়িং" }
    }
  },
  {
    word: "guard",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to watch over in order to protect or control",
    meaningBn: "পাহারা দেওয়া বা রক্ষা করা",
    forms: {
      base: { en: "guard", bn: "গার্ড" },
      past: { en: "guarded", bn: "গার্ডেড" },
      participle: { en: "guarded", bn: "গার্ডেড" },
      third: { en: "guards", bn: "গার্ডস" },
      ing: { en: "guarding", bn: "গার্ডিং" }
    }
  },
  {
    word: "guess",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to estimate or suppose something without sufficient information",
    meaningBn: "অনুমান করা বা আন্দাজ করা",
    forms: {
      base: { en: "guess", bn: "গেস" },
      past: { en: "guessed", bn: "গেসড" },
      participle: { en: "guessed", bn: "গেসড" },
      third: { en: "guesses", bn: "গেসেস" },
      ing: { en: "guessing", bn: "গেসিং" }
    }
  },
  {
    word: "guide",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to show or indicate the way to someone",
    meaningBn: "পথ দেখানো বা পরিচালনা করা",
    forms: {
      base: { en: "guide", bn: "গাইড" },
      past: { en: "guided", bn: "গাইডেড" },
      participle: { en: "guided", bn: "গাইডেড" },
      third: { en: "guides", bn: "গাইডস" },
      ing: { en: "guiding", bn: "গাইডিং" }
    }
  },
  // === H ===
  {
    word: "happen",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take place or occur",
    meaningBn: "ঘটা বা সংঘটিত হওয়া",
    forms: {
      base: { en: "happen", bn: "হ্যা-পেন" },
      past: { en: "happened", bn: "হ্যা-পেনড" },
      participle: { en: "happened", bn: "হ্যা-পেনড" },
      third: { en: "happens", bn: "হ্যা-পেনস" },
      ing: { en: "happening", bn: "হ্যা-পেনিং" }
    }
  },
  {
    word: "handle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel or manipulate with the hands, or manage a situation",
    meaningBn: "সামলানো বা পরিচালনা করা",
    forms: {
      base: { en: "handle", bn: "হ্যান-ডল" },
      past: { en: "handled", bn: "হ্যান-ডলড" },
      participle: { en: "handled", bn: "হ্যান-ডলড" },
      third: { en: "handles", bn: "হ্যান-ডলস" },
      ing: { en: "handling", bn: "হ্যান-ডলিং" }
    }
  },
  {
    word: "hang",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to suspend or be suspended from above",
    meaningBn: "ঝোলানো বা টাঙানো",
    forms: {
      base: { en: "hang", bn: "হ্যাং" },
      past: { en: "hung", bn: "হাং" },
      participle: { en: "hung", bn: "হাং" },
      third: { en: "hangs", bn: "হ্যাংস" },
      ing: { en: "hanging", bn: "হ্যাংগিং" }
    }
  },
  {
    word: "harm",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to physically injure or damage someone or something",
    meaningBn: "ক্ষতি করা বা আঘাত করা",
    forms: {
      base: { en: "harm", bn: "হার্ম" },
      past: { en: "harmed", bn: "হার্মড" },
      participle: { en: "harmed", bn: "হার্মড" },
      third: { en: "harms", bn: "হার্মস" },
      ing: { en: "harming", bn: "হার্মিং" }
    }
  },
  {
    word: "hatch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to emerge from an egg or devise a secret plan",
    meaningBn: "ডিম ফুটে বাচ্চা বের হওয়া বা ফন্দি আঁটা",
    forms: {
      base: { en: "hatch", bn: "হ্যাচ" },
      past: { en: "hatched", bn: "হ্যাচড" },
      participle: { en: "hatched", bn: "হ্যাচড" },
      third: { en: "hatches", bn: "হ্যাচেস" },
      ing: { en: "hatching", bn: "হ্যাচিং" }
    }
  },
  {
    word: "hate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel intense dislike for someone or something",
    meaningBn: "ঘৃণা করা বা অপছন্দ করা",
    forms: {
      base: { en: "hate", bn: "হেট" },
      past: { en: "hated", bn: "হেটেড" },
      participle: { en: "hated", bn: "হেটেড" },
      third: { en: "hates", bn: "হেটস" },
      ing: { en: "hating", bn: "হেটিং" }
    }
  },
  {
    word: "have",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to possess, own, or hold",
    meaningBn: "থাকা বা অধিকারী হওয়া",
    forms: {
      base: { en: "have", bn: "হ্যাভ" },
      past: { en: "had", bn: "হ্যাড" },
      participle: { en: "had", bn: "হ্যাড" },
      third: { en: "has", bn: "হ্যাজ" },
      ing: { en: "having", bn: "হ্যাভিং" }
    }
  },
  {
    word: "heal",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become sound or healthy again",
    meaningBn: "সেরে ওঠা বা আরোগ্য লাভ করা",
    forms: {
      base: { en: "heal", bn: "হিল" },
      past: { en: "healed", bn: "হিলড" },
      participle: { en: "healed", bn: "হিলড" },
      third: { en: "heals", bn: "হিলস" },
      ing: { en: "healing", bn: "হিলিং" }
    }
  },
  {
    word: "help",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make it easier for someone to do something",
    meaningBn: "সাহায্য করা",
    forms: {
      base: { en: "help", bn: "হেল্প" },
      past: { en: "helped", bn: "হেল্পড" },
      participle: { en: "helped", bn: "হেল্পড" },
      third: { en: "helps", bn: "হেল্পস" },
      ing: { en: "helping", bn: "হেল্পিং" }
    }
  },
  {
    word: "hear",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to perceive with the ear the sound made by someone or something",
    meaningBn: "শোনা বা শ্রবণ করা",
    forms: {
      base: { en: "hear", bn: "হিয়ার" },
      past: { en: "heard", bn: "হার্ড" },
      participle: { en: "heard", bn: "হার্ড" },
      third: { en: "hears", bn: "হিয়ার্স" },
      ing: { en: "hearing", bn: "হিয়ারিং" }
    }
  },
  {
    word: "heave",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to lift or haul something heavy with great effort",
    meaningBn: "জোরে টেনে তোলা বা দীর্ঘশ্বাস ফেলা",
    forms: {
      base: { en: "heave", bn: "হিভ" },
      past: { en: "hove", bn: "হোভ" },
      participle: { en: "hove", bn: "হোভ" },
      third: { en: "heaves", bn: "হিভস" },
      ing: { en: "heaving", bn: "হিভিং" }
    }
  },
  {
    word: "hew",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "Base = Past, Participle different",
    meaningEn: "to chop or cut wood or stone with an axe or sword",
    meaningBn: "কুড়াল দিয়ে কাটা বা খোদাই করা",
    forms: {
      base: { en: "hew", bn: "হিউ" },
      past: { en: "hewed", bn: "হিউড" },
      participle: { en: "hewn", bn: "হিউন" },
      third: { en: "hews", bn: "হিউজ" },
      ing: { en: "hewing", bn: "হিউইং" }
    }
  },
  {
    word: "hide",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to put or keep out of sight; conceal",
    meaningBn: "লুকানো বা গোপন করা",
    forms: {
      base: { en: "hide", bn: "হাইড" },
      past: { en: "hid", bn: "হিড" },
      participle: { en: "hidden", bn: "হিডেন" },
      third: { en: "hides", bn: "হাইডস" },
      ing: { en: "hiding", bn: "হাইডিং" }
    }
  },
  {
    word: "hit",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to strike with force",
    meaningBn: "আঘাত করা বা মারা",
    forms: {
      base: { en: "hit", bn: "হিট" },
      past: { en: "hit", bn: "হিট" },
      participle: { en: "hit", bn: "হিট" },
      third: { en: "hits", bn: "হিটস" },
      ing: { en: "hitting", bn: "হিটিং" }
    }
  },
  {
    word: "hinder",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to create difficulties resulting in delay or obstruction",
    meaningBn: "বাধা দেওয়া বা ব্যাঘাত ঘটানো",
    forms: {
      base: { en: "hinder", bn: "হিন-ডার" },
      past: { en: "hindered", bn: "হিন-ডার্ড" },
      participle: { en: "hindered", bn: "হিন-ডার্ড" },
      third: { en: "hinders", bn: "হিন-ডার্স" },
      ing: { en: "hindering", bn: "হিন-ডারিং" }
    }
  },
  {
    word: "hiss",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a sharp sibilant sound like a snake",
    meaningBn: "ফোঁস ফোঁস শব্দ করা",
    forms: {
      base: { en: "hiss", bn: "হিস" },
      past: { en: "hissed", bn: "হিসড" },
      participle: { en: "hissed", bn: "হিসড" },
      third: { en: "hisses", bn: "হিসেস" },
      ing: { en: "hissing", bn: "হিসিং" }
    }
  },
  {
    word: "hoax",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deceive someone with a humorous or malicious trick",
    meaningBn: "ধোঁকা দেওয়া বা ভাঁওতা দেওয়া",
    forms: {
      base: { en: "hoax", bn: "হোক্স" },
      past: { en: "hoaxed", bn: "হোক্সড" },
      participle: { en: "hoaxed", bn: "হোক্সড" },
      third: { en: "hoaxes", bn: "হোক্সেস" },
      ing: { en: "hoaxing", bn: "হোক্সিং" }
    }
  },
  {
    word: "hold",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to grasp, carry, or support with one's arms or hands",
    meaningBn: "ধরা বা ধারণ করা",
    forms: {
      base: { en: "hold", bn: "হোল্ড" },
      past: { en: "held", bn: "হেল্ড" },
      participle: { en: "held", bn: "হেল্ড" },
      third: { en: "holds", bn: "হোল্ডস" },
      ing: { en: "holding", bn: "হোল্ডিং" }
    }
  },
  {
    word: "hop",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move by jumping on one foot or with both feet together",
    meaningBn: "এক পায়ে লাফানো বা তিড়িং করে লাফানো",
    forms: {
      base: { en: "hop", bn: "হপ" },
      past: { en: "hopped", bn: "হপড" },
      participle: { en: "hopped", bn: "হপড" },
      third: { en: "hops", bn: "হপস" },
      ing: { en: "hopping", bn: "হপিং" }
    }
  },
  {
    word: "hope",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to want something to happen or be the case",
    meaningBn: "আশা করা বা প্রত্যাশা করা",
    forms: {
      base: { en: "hope", bn: "হোপ" },
      past: { en: "hoped", bn: "হোপড" },
      participle: { en: "hoped", bn: "হোপড" },
      third: { en: "hopes", bn: "হোপস" },
      ing: { en: "hoping", bn: "হোপিং" }
    }
  },
  {
    word: "horrify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fill with horror; shock greatly",
    meaningBn: "আতঙ্কিত বা ভীত করা",
    forms: {
      base: { en: "horrify", bn: "হ-রি-ফাই" },
      past: { en: "horrified", bn: "হ-রি-ফাইড" },
      participle: { en: "horrified", bn: "হ-রি-ফাইড" },
      third: { en: "horrifies", bn: "হ-রি-ফাইজ" },
      ing: { en: "horrifying", bn: "হ-রি-ফাইং" }
    }
  },
  {
    word: "hug",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to squeeze someone tightly in one's arms",
    meaningBn: "আলিঙ্গন করা বা জড়িয়ে ধরা",
    forms: {base: { en: "hug", bn: "হাগ" },
      past: { en: "hugged", bn: "হাগড" },
      participle: { en: "hugged", bn: "হাগড" },
      third: { en: "hugs", bn: "হাগস" },
      ing: { en: "hugging", bn: "হাগিং" }
    }
  },
  {
    word: "hum",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a low, steady continuous sound like that of a bee",
    meaningBn: "গুনগুন করে গান গাওয়া বা শব্দ করা",
    forms: {
      base: { en: "hum", bn: "হাম" },
      past: { en: "hummed", bn: "হামড" },
      participle: { en: "hummed", bn: "হামড" },
      third: { en: "hums", bn: "হামস" },
      ing: { en: "humming", bn: "হামিং" }
    }
  },
    {
    word: "humiliate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone feel ashamed and foolish by injuring their dignity",
    meaningBn: "অপমান বা হেয় করা",
    forms: {
      base: { en: "humiliate", bn: "হিউ-মি-লি-য়েট" },
      past: { en: "humiliated", bn: "হিউ-মি-লি-য়েটেড" },
      participle: { en: "humiliated", bn: "হিউ-মি-লি-য়েটেড" },
      third: { en: "humiliates", bn: "হিউ-মি-লি-য়েটস" },
      ing: { en: "humiliating", bn: "হিউ-মি-লি-য়েটিং" }
    }
  },
  {
    word: "hunt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pursue and kill a wild animal for sport or food",
    meaningBn: "শিকার করা বা খোঁজা",
    forms: {
      base: { en: "hunt", bn: "হান্ট" },
      past: { en: "hunted", bn: "হান্টেড" },
      participle: { en: "hunted", bn: "হান্টেড" },
      third: { en: "hunts", bn: "হান্টস" },
      ing: { en: "hunting", bn: "হান্টিং" }
    }
  },
  {
    word: "hurl",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to throw or impel someone or something with great force",
    meaningBn: "সজোরে নিক্ষেপ করা বা ছুড়ে মারা",
    forms: {
      base: { en: "hurl", bn: "হার্ল" },
      past: { en: "hurled", bn: "হার্লড" },
      participle: { en: "hurled", bn: "হার্লড" },
      third: { en: "hurls", bn: "হার্লস" },
      ing: { en: "hurling", bn: "হার্লিং" }
    }
  },
  {
    word: "hurry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or act with haste",
    meaningBn: "তাড়াহুড়ো করা বা দ্রুত চলা",
    forms: {
      base: { en: "hurry", bn: "হারি" },
      past: { en: "hurried", bn: "হারিড" },
      participle: { en: "hurried", bn: "হারিড" },
      third: { en: "hurries", bn: "হারিজ" },
      ing: { en: "hurrying", bn: "হারিয়িং" }
    }
  },
  {
    word: "hurt",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to cause physical pain or injury to",
    meaningBn: "আঘাত করা বা ব্যথা দেওয়া",
    forms: {
      base: { en: "hurt", bn: "হার্ট" },
      past: { en: "hurt", bn: "হার্ট" },
      participle: { en: "hurt", bn: "হার্ট" },
      third: { en: "hurts", bn: "হার্টস" },
      ing: { en: "hurting", bn: "হার্টিং" }
    }
  },
  {
    word: "hush",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become quiet or silent",
    meaningBn: "চুপ করানো বা শান্ত করা",
    forms: {
      base: { en: "hush", bn: "হাশ" },
      past: { en: "hushed", bn: "হাশড" },
      participle: { en: "hushed", bn: "হাশড" },
      third: { en: "hushes", bn: "হাশেস" },
      ing: { en: "hushing", bn: "হাশিং" }
    }
  },
  {
    word: "hustle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to force someone to move hurriedly or push roughly",
    meaningBn: "ধাক্কাধাক্কি করা বা তাড়াহুড়ো করে কাজ করা",
    forms: {
      base: { en: "hustle", bn: "হাসল" },
      past: { en: "hustled", bn: "হাসলড" },
      participle: { en: "hustled", bn: "হাসলড" },
      third: { en: "hustles", bn: "হাসলস" },
      ing: { en: "hustling", bn: "হাসলিং" }
    }
  },
  {
    word: "hypnotise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to produce a state of hypnosis in someone",
    meaningBn: "সম্মোহিত করা",
    forms: {
      base: { en: "hypnotise", bn: "হিপ-নো-টাইজ" },
      past: { en: "hypnotised", bn: "হিপ-নো-টাইজড" },
      participle: { en: "hypnotised", bn: "হিপ-নো-টাইজড" },
      third: { en: "hypnotises", bn: "হিপ-নো-টাইজেস" },
      ing: { en: "hypnotising", bn: "হিপ-নো-টাইজিং" }
    }
  },
  // === I ===
  {
    word: "idealise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to regard or represent as perfect or better than in reality",
    meaningBn: "আদর্শায়িত করা বা নিখুঁত মনে করা",
    forms: {
      base: { en: "idealise", bn: "আই-ডিয়া-লাইজ" },
      past: { en: "idealised", bn: "আই-ডিয়া-লাইজড" },
      participle: { en: "idealised", bn: "আই-ডিয়া-লাইজড" },
      third: { en: "idealises", bn: "আই-ডিয়া-লাইজেস" },
      ing: { en: "idealising", bn: "আই-ডিয়া-লাইজিং" }
    }
  },
  {
    word: "identify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to establish or indicate who or what someone or something is",
    meaningBn: "শনাক্ত করা বা চিনতে পারা",
    forms: {
      base: { en: "identify", bn: "আই-ডেন-টি-ফাই" },
      past: { en: "identified", bn: "আই-ডেন-টি-ফাইড" },
      participle: { en: "identified", bn: "আই-ডেন-টি-ফাইড" },
      third: { en: "identifies", bn: "আই-ডেন-টি-ফাইজ" },
      ing: { en: "identifying", bn: "আই-ডেন-টি-ফাইং" }
    }
  },
  {
    word: "idolise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to admire, revere, or love greatly or excessively",
    meaningBn: "অত্যধিক ভক্তি বা পূজা করা",
    forms: {
      base: { en: "idolise", bn: "আই-ডো-লাইজ" },
      past: { en: "idolised", bn: "আই-ডো-লাইজড" },
      participle: { en: "idolised", bn: "আই-ডো-লাইজড" },
      third: { en: "idolises", bn: "আই-ডো-লাইজেস" },
      ing: { en: "idolising", bn: "আই-ডো-লাইজিং" }
    }
  },
  {
    word: "ignite",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to catch fire or cause to catch fire",
    meaningBn: "আগুন জ্বালানো বা প্রজ্বলিত করা",
    forms: {
      base: { en: "ignite", bn: "ইগ-নাইট" },
      past: { en: "ignited", bn: "ইগ-নাইটেড" },
      participle: { en: "ignited", bn: "ইগ-নাইটেড" },
      third: { en: "ignites", bn: "ইগ-নাইটস" },
      ing: { en: "igniting", bn: "ইগ-নাইটিং" }
    }
  },
  {
    word: "ignore",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to refuse to take notice of or acknowledge; disregard intentionally",
    meaningBn: "উপেক্ষা করা বা অগ্রাহ্য করা",
    forms: {
      base: { en: "ignore", bn: "ইগ-নোর" },
      past: { en: "ignored", bn: "ইগ-নোর্ড" },
      participle: { en: "ignored", bn: "ইগ-নোর্ড" },
      third: { en: "ignores", bn: "ইগ-নোর্স" },
      ing: { en: "ignoring", bn: "ইগ-নোরিং" }
    }
  },
  {
    word: "ill-treat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to act cruelly toward a person or animal",
    meaningBn: "দুর্ব্যবহার করা বা নির্যাতন করা",
    forms: {
      base: { en: "ill-treat", bn: "ইল-ট্রিট" },
      past: { en: "ill-treated", bn: "ইল-ট্রিটেড" },
      participle: { en: "ill-treated", bn: "ইল-ট্রিটেড" },
      third: { en: "ill-treats", bn: "ইল-ট্রিটস" },
      ing: { en: "ill-treating", bn: "ইল-ট্রিটিং" }
    }
  },
  {
    word: "illuminate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to light up or brighten",
    meaningBn: "আলোকিত করা বা উজ্জ্বল করা",
    forms: {
      base: { en: "illuminate", bn: "ই-লু-মি-নেট" },
      past: { en: "illuminated", bn: "ই-লু-মি-নেটেড" },
      participle: { en: "illuminated", bn: "ই-লু-মি-নেটেড" },
      third: { en: "illuminates", bn: "ই-লু-মি-নেটস" },
      ing: { en: "illuminating", bn: "ই-লু-মি-নেটিং" }
    }
  },
  {
    word: "illumine",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to light up or enlighten spiritually or intellectually",
    meaningBn: "আলোকিত বা উদ্ভাসিত করা",
    forms: {
      base: { en: "illumine", bn: "ই-লু-মিন" },
      past: { en: "illumined", bn: "ই-লু-মিনড" },
      participle: { en: "illumined", bn: "ই-লু-মিনড" },
      third: { en: "illumines", bn: "ই-লু-মিনস" },
      ing: { en: "illumining", bn: "ই-লু-মিনিং" }
    }
  },
  {
    word: "illustrate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to explain or make clear by using examples or pictures",
    meaningBn: "উদাহরণ বা ছবির মাধ্যমে ব্যাখ্যা করা",
    forms: {
      base: { en: "illustrate", bn: "ই-লাস-ট্রেট" },
      past: { en: "illustrated", bn: "ই-লাস-ট্রেটেড" },
      participle: { en: "illustrated", bn: "ই-লাস-ট্রেটেড" },
      third: { en: "illustrates", bn: "ই-লাস-ট্রেটস" },
      ing: { en: "illustrating", bn: "ই-লাস-ট্রেটিং" }
    }
  },
  {
    word: "imagine",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to form a mental image or concept of",
    meaningBn: "কল্পনা করা বা মনে মনে ভাবা",
    forms: {
      base: { en: "imagine", bn: "ই-ম্যা-জিন" },
      past: { en: "imagined", bn: "ই-ম্যা-জিনড" },
      participle: { en: "imagined", bn: "ই-ম্যা-জিনড" },
      third: { en: "imagines", bn: "ই-ম্যা-জিনস" },
      ing: { en: "imagining", bn: "ই-ম্যা-জিনিং" }
    }
  },
  {
    word: "imbibe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to drink or absorb ideas or knowledge",
    meaningBn: "পান করা বা আত্মস্থ করা",
    forms: {
      base: { en: "imbibe", bn: "ইম-বাইব" },
      past: { en: "imbibed", bn: "ইম-বাইবড" },
      participle: { en: "imbibed", bn: "ইম-বাইবড" },
      third: { en: "imbibes", bn: "ইম-বাইবস" },
      ing: { en: "imbibing", bn: "ইম-বাইবিং" }
    }
  },
  {
    word: "imitate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take or follow as a model; copy",
    meaningBn: "অনুকরণ বা নকল করা",
    forms: {
      base: { en: "imitate", bn: "ই-মি-টেট" },
      past: { en: "imitated", bn: "ই-মি-টেটেড" },
      participle: { en: "imitated", bn: "ই-মি-টেটেড" },
      third: { en: "imitates", bn: "ই-মি-টেটস" },
      ing: { en: "imitating", bn: "ই-মি-টেটিং" }
    }
  },
  {
    word: "immerse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to dip or submerge in a liquid, or involve deeply",
    meaningBn: "ডোবানো বা নিমজ্জিত করা",
    forms: {
      base: { en: "immerse", bn: "ই-মার্স" },
      past: { en: "immersed", bn: "ই-মার্সড" },
      participle: { en: "immersed", bn: "ই-মার্সড" },
      third: { en: "immerses", bn: "ই-মার্সেস" },
      ing: { en: "immersing", bn: "ই-মার্সিং" }
    }
  },
  {
    word: "immolate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to kill or offer as a sacrifice, especially by burning",
    meaningBn: "বলি দেওয়া বা উৎসর্গ করা",
    forms: {
      base: { en: "immolate", bn: "ই-মো-লেট" },
      past: { en: "immolated", bn: "ই-মো-লেটেড" },
      participle: { en: "immolated", bn: "ই-মো-লেটেড" },
      third: { en: "immolates", bn: "ই-মো-লেটস" },
      ing: { en: "immolating", bn: "ই-মো-লেটিং" }
    }
  },
  {
    word: "immure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to enclose or confine someone against their will",
    meaningBn: "বন্দি করা বা দেয়াল দিয়ে ঘিরে রাখা",
    forms: {
      base: { en: "immure", bn: "ই-মিউর" },
      past: { en: "immured", bn: "ই-মিউর্ড" },
      participle: { en: "immured", bn: "ই-মিউর্ড" },
      third: { en: "immures", bn: "ই-মিউর্স" },
      ing: { en: "immuring", bn: "ই-মিউরিং" }
    }
  },
  {
    word: "impair",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to weaken or damage something, especially a faculty or function",
    meaningBn: "দুর্বল করা বা ক্ষতিগ্রস্ত করা",
    forms: {
      base: { en: "impair", bn: "ইম-পেয়ার" },
      past: { en: "impaired", bn: "ইম-পেয়ার্ড" },
      participle: { en: "impaired", bn: "ইম-পেয়ার্ড" },
      third: { en: "impairs", bn: "ইম-পেয়ার্স" },
      ing: { en: "impairing", bn: "ইম-পেয়ারিং" }
    }
  },
  {
    word: "impart",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make information known or bestow a quality",
    meaningBn: "দান করা বা জ্ঞান দেওয়া",
    forms: {
      base: { en: "impart", bn: "ইম-পার্ট" },
      past: { en: "imparted", bn: "ইম-পার্টেড" },
      participle: { en: "imparted", bn: "ইম-পার্টেড" },
      third: { en: "imparts", bn: "ইম-পার্টস" },
      ing: { en: "imparting", bn: "ইম-পার্টিং" }
    }
  },
  {
    word: "impeach",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to charge a holder of public office with misconduct",
    meaningBn: "অভিশংসন করা বা দোষারোপ করা",
    forms: {
      base: { en: "impeach", bn: "ইম-পিচ" },
      past: { en: "impeached", bn: "ইম-পিচড" },
      participle: { en: "impeached", bn: "ইম-পিচড" },
      third: { en: "impeaches", bn: "ইম-পিচেস" },
      ing: { en: "impeaching", bn: "ইম-পিচিং" }
    }
  },
  {
    word: "impede",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to delay or prevent someone or something by obstructing them",
    meaningBn: "বাধা দেওয়া বা ব্যাহত করা",
    forms: {
      base: { en: "impede", bn: "ইম-পিড" },
      past: { en: "impeded", bn: "ইম-পিডেড" },
      participle: { en: "impeded", bn: "ইম-পিডেড" },
      third: { en: "impedes", bn: "ইম-পিডস" },
      ing: { en: "impeding", bn: "ইম-পিডিং" }
    }
  },
  {
    word: "impel",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to drive, force, or urge someone to do something",
    meaningBn: "প্ররোচিত করা বা বাধ্য করা",
    forms: {
      base: { en: "impel", bn: "ইম-পেল" },
      past: { en: "impelled", bn: "ইম-পেলড" },
      participle: { en: "impelled", bn: "ইম-পেলড" },
      third: { en: "impels", bn: "ইম-পেলস" },
      ing: { en: "impelling", bn: "ইম-পেলিং" }
    }
  },
    {
    word: "impend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be about to happen",
    meaningBn: "আসন্ন হওয়া বা ঘটার উপক্রম হওয়া",
    forms: {
      base: { en: "impend", bn: "ইম-পেন্ড" },
      past: { en: "impended", bn: "ইম-পেন্ডেড" },
      participle: { en: "impended", bn: "ইম-পেন্ডেড" },
      third: { en: "impends", bn: "ইম-পেন্ডস" },
      ing: { en: "impending", bn: "ইম-পেন্ডিং" }
    }
  },
  {
    word: "imperil",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put at risk of being harmed, injured, or destroyed",
    meaningBn: "বিপন্ন করা বা বিপদে ফেলা",
    forms: {
      base: { en: "imperil", bn: "ইম-পে-রিল" },
      past: { en: "imperilled", bn: "ইম-পে-রিলড" },
      participle: { en: "imperilled", bn: "ইম-পে-রিলড" },
      third: { en: "imperils", bn: "ইম-পে-রিলস" },
      ing: { en: "imperilling", bn: "ইম-পে-রিলিং" }
    }
  },
  {
    word: "impinge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have an effect or impact, especially a negative one",
    meaningBn: "প্রভাব ফেলা বা আঘাত হানা",
    forms: {
      base: { en: "impinge", bn: "ইম-পিঞ্জ" },
      past: { en: "impinged", bn: "ইম-পিঞ্জড" },
      participle: { en: "impinged", bn: "ইম-পিঞ্জড" },
      third: { en: "impinges", bn: "ইম-পিঞ্জেস" },
      ing: { en: "impinging", bn: "ইম-পিঞ্জিং" }
    }
  },
  {
    word: "implant",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to insert or fix tissue or an artificial object in a person's body",
    meaningBn: "রোপণ করা বা স্থাপন করা",
    forms: {
      base: { en: "implant", bn: "ইম-প্ল্যান্ট" },
      past: { en: "implanted", bn: "ইম-প্ল্যান্টেড" },
      participle: { en: "implanted", bn: "ইম-প্ল্যান্টেড" },
      third: { en: "implants", bn: "ইম-প্ল্যান্টস" },
      ing: { en: "implanting", bn: "ইম-প্ল্যান্টিং" }
    }
  },
  {
    word: "implicate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to show someone to be involved in a crime",
    meaningBn: "জড়িত করা বা ফাঁসানো",
    forms: {
      base: { en: "implicate", bn: "ইম-প্লি-কেট" },
      past: { en: "implicated", bn: "ইম-প্লি-কেটেড" },
      participle: { en: "implicated", bn: "ইম-প্লি-কেটেড" },
      third: { en: "implicates", bn: "ইম-প্লি-কেটস" },
      ing: { en: "implicating", bn: "ইম-প্লি-কেটিং" }
    }
  },
  {
    word: "implode",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to collapse or cause to collapse violently inward",
    meaningBn: "ভেতরের দিকে ধসে পড়া বা বিস্ফোরিত হওয়া",
    forms: {
      base: { en: "implode", bn: "ইম-প্লোড" },
      past: { en: "imploded", bn: "ইম-প্লোডেড" },
      participle: { en: "imploded", bn: "ইম-প্লোডেড" },
      third: { en: "implodes", bn: "ইম-প্লোডস" },
      ing: { en: "imploding", bn: "ইম-প্লোডিং" }
    }
  },
  {
    word: "implore",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to beg someone earnestly or desperately to do something",
    meaningBn: "আকুল মিনতি বা প্রার্থনা করা",
    forms: {
      base: { en: "implore", bn: "ইম-প্লোর" },
      past: { en: "implored", bn: "ইম-প্লোর্ড" },
      participle: { en: "implored", bn: "ইম-প্লোর্ড" },
      third: { en: "implores", bn: "ইম-প্লোর্স" },
      ing: { en: "imploring", bn: "ইম-প্লোরিং" }
    }
  },
  {
    word: "imply",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strongly suggest the truth or existence of something not expressly stated",
    meaningBn: "ইঙ্গিত করা বা পরোক্ষভাবে বোঝানো",
    forms: {
      base: { en: "imply", bn: "ইম-প্লাই" },
      past: { en: "implied", bn: "ইম-প্লাইড" },
      participle: { en: "implied", bn: "ইম-প্লাইড" },
      third: { en: "implies", bn: "ইম-প্লাইজ" },
      ing: { en: "implying", bn: "ইম-প্লাইং" }
    }
  },
  {
    word: "import",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring goods or services into a country from abroad",
    meaningBn: "আমদানি করা",
    forms: {
      base: { en: "import", bn: "ইম-পোর্ট" },
      past: { en: "imported", bn: "ইম-পোর্টেড" },
      participle: { en: "imported", bn: "ইম-পোর্টেড" },
      third: { en: "imports", bn: "ইম-পোর্টস" },
      ing: { en: "importing", bn: "ইম-পোর্টিং" }
    }
  },
  {
    word: "impose",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to force an unwelcome decision or ruling on someone",
    meaningBn: "চাপিয়ে দেওয়া বা আরোপ করা",
    forms: {
      base: { en: "impose", bn: "ইম-পোজ" },
      past: { en: "imposed", bn: "ইম-পোজড" },
      participle: { en: "imposed", bn: "ইম-পোজড" },
      third: { en: "imposes", bn: "ইম-পোজেস" },
      ing: { en: "imposing", bn: "ইম-পোজিং" }
    }
  },
  {
    word: "impress",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone feel admiration and respect",
    meaningBn: "মুগ্ধ করা বা প্রভাবিত করা",
    forms: {
      base: { en: "impress", bn: "ইম-প্রেস" },
      past: { en: "impressed", bn: "ইম-প্রেসড" },
      participle: { en: "impressed", bn: "ইম-প্রেসড" },
      third: { en: "impresses", bn: "ইম-প্রেসেস" },
      ing: { en: "impressing", bn: "ইম-প্রেসিং" }
    }
  },
  {
    word: "imprint",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to impress or stamp a mark or outline on a surface",
    meaningBn: "ছাপ দেওয়া বা মুদ্রিত করা",
    forms: {
      base: { en: "imprint", bn: "ইম-প্রিন্ট" },
      past: { en: "imprinted", bn: "ইম-প্রিন্টেড" },
      participle: { en: "imprinted", bn: "ইম-প্রিন্টেড" },
      third: { en: "imprints", bn: "ইম-প্রিন্টস" },
      ing: { en: "imprinting", bn: "ইম-প্রিন্টিং" }
    }
  },
  {
    word: "imprison",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put or keep in prison or a place like a prison",
    meaningBn: "কারারুদ্ধ করা বা জেলে পাঠানো",
    forms: {
      base: { en: "imprison", bn: "ইম-প্রি-জন" },
      past: { en: "imprisoned", bn: "ইম-প্রি-জনড" },
      participle: { en: "imprisoned", bn: "ইম-প্রি-জনড" },
      third: { en: "imprisons", bn: "ইম-প্রি-জনস" },
      ing: { en: "imprisoning", bn: "ইম-প্রি-জনিং" }
    }
  },
  {
    word: "improve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become better",
    meaningBn: "উন্নতি করা বা ভালো হওয়া",
    forms: {
      base: { en: "improve", bn: "ইম-প্রুভ" },
      past: { en: "improved", bn: "ইম-প্রুভড" },
      participle: { en: "improved", bn: "ইম-প্রুভড" },
      third: { en: "improves", bn: "ইম-প্রুভস" },
      ing: { en: "improving", bn: "ইম-প্রুভিং" }
    }
  },
  {
    word: "inaugurate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to begin or introduce a system, policy, or period formally",
    meaningBn: "উদ্বোধন করা বা সূচনা করা",
    forms: {
      base: { en: "inaugurate", bn: "ইন-অ-গিউ-রেট" },
      past: { en: "inaugurated", bn: "ইন-অ-গিউ-রেটেড" },
      participle: { en: "inaugurated", bn: "ইন-অ-গিউ-রেটেড" },
      third: { en: "inaugurates", bn: "ইন-অ-গিউ-রেটস" },
      ing: { en: "inaugurating", bn: "ইন-অ-গিউ-রেটিং" }
    }
  },
  {
    word: "incise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to mark or decorate an object with a cut or cuts",
    meaningBn: "খোদাই করা বা চিরে কাটা",
    forms: {
      base: { en: "incise", bn: "ইন-সাইজ" },
      past: { en: "incised", bn: "ইন-সাইজড" },
      participle: { en: "incised", bn: "ইন-সাইজড" },
      third: { en: "incises", bn: "ইন-সাইজেস" },
      ing: { en: "incising", bn: "ইন-সাইজিং" }
    }
  },
  {
    word: "include",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to comprise or contain as part of a whole",
    meaningBn: "অন্তর্ভুক্ত করা বা শামিল করা",
    forms: {
      base: { en: "include", bn: "ইন-ক্লুড" },
      past: { en: "included", bn: "ইন-ক্লুডেড" },
      participle: { en: "included", bn: "ইন-ক্লুডেড" },
      third: { en: "includes", bn: "ইন-ক্লুডস" },
      ing: { en: "including", bn: "ইন-ক্লুডিং" }
    }
  },
  {
    word: "increase",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become or make greater in size, amount, or degree",
    meaningBn: "বৃদ্ধি করা বা বাড়ানো",
    forms: {
      base: { en: "increase", bn: "ইন-ক্রিজ" },
      past: { en: "increased", bn: "ইন-ক্রিজড" },
      participle: { en: "increased", bn: "ইন-ক্রিজড" },
      third: { en: "increases", bn: "ইন-ক্রিজেস" },
      ing: { en: "increasing", bn: "ইন-ক্রিজিং" }
    }
  },
  {
    word: "inculcate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to instill an idea, attitude, or habit by persistent instruction",
    meaningBn: "মনে গেঁথে দেওয়া বা শিক্ষা দেওয়া",
    forms: {
      base: { en: "inculcate", bn: "ইন-কাল-কেট" },
      past: { en: "inculcated", bn: "ইন-কাল-কেটেড" },
      participle: { en: "inculcated", bn: "ইন-কাল-কেটেড" },
      third: { en: "inculcates", bn: "ইন-কাল-কেটস" },
      ing: { en: "inculcating", bn: "ইন-কাল-কেটিং" }
    }
  },
  {
    word: "indent",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to start a line of text further from the margin or form notches",
    meaningBn: "খাঁজ কাটা বা মার্জিন থেকে জায়গা ছেড়ে লেখা",
    forms: {
      base: { en: "indent", bn: "ইন-ডেন্ট" },
      past: { en: "indented", bn: "ইন-ডেন্টেড" },
      participle: { en: "indented", bn: "ইন-ডেন্টেড" },
      third: { en: "indents", bn: "ইন-ডেন্টস" },
      ing: { en: "indenting", bn: "ইন-ডেন্টিং" }
    }
  },
  {
    word: "invite",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ask someone to come to an event",
    meaningBn: "আমন্ত্রণ বা নিমন্ত্রণ জানানো",
    forms: {
      base: { en: "invite", bn: "ইন-ভাইট" },
      past: { en: "invited", bn: "ইন-ভাইটেড" },
      participle: { en: "invited", bn: "ইন-ভাইটেড" },
      third: { en: "invites", bn: "ইন-ভাইটস" },
      ing: { en: "inviting", bn: "ইন-ভাইটিং" }
    }
  },
    {
    word: "indicate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to point out or show",
    meaningBn: "নির্দেশ করা বা ইঙ্গিত করা",
    forms: {
      base: { en: "indicate", bn: "ইন-ডি-কেট" },
      past: { en: "indicated", bn: "ইন-ডি-কেটেড" },
      participle: { en: "indicated", bn: "ইন-ডি-কেটেড" },
      third: { en: "indicates", bn: "ইন-ডি-কেটস" },
      ing: { en: "indicating", bn: "ইন-ডি-কেটিং" }
    }
  },
  {
    word: "induce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to succeed in persuading or influencing someone to do something",
    meaningBn: "প্ররোচিত করা বা রাজি করানো",
    forms: {
      base: { en: "induce", bn: "ইন-ডিউস" },
      past: { en: "induced", bn: "ইন-ডিউসড" },
      participle: { en: "induced", bn: "ইন-ডিউসড" },
      third: { en: "induces", bn: "ইন-ডিউসেস" },
      ing: { en: "inducing", bn: "ইন-ডিউসিং" }
    }
  },
  {
    word: "indulge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to allow oneself to enjoy the pleasure of",
    meaningBn: "প্রশ্রয় দেওয়া বা আসক্ত হওয়া",
    forms: {
      base: { en: "indulge", bn: "ইন-ডাল্জ" },
      past: { en: "indulged", bn: "ইন-ডাল্জড" },
      participle: { en: "indulged", bn: "ইন-ডাল্জড" },
      third: { en: "indulges", bn: "ইন-ডাল্জেস" },
      ing: { en: "indulging", bn: "ইন-ডাল্জিং" }
    }
  },
  {
    word: "infect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to affect a person, organism, or cell with a disease-causing organism",
    meaningBn: "সংক্রমিত করা বা রোগ ছড়ানো",
    forms: {
      base: { en: "infect", bn: "ইন-ফেক্ট" },
      past: { en: "infected", bn: "ইন-ফেক্টেড" },
      participle: { en: "infected", bn: "ইন-ফেক্টেড" },
      third: { en: "infects", bn: "ইন-ফেক্টস" },
      ing: { en: "infecting", bn: "ইন-ফেক্টিং" }
    }
  },
  {
    word: "infest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be present in large numbers, typically so as to cause damage",
    meaningBn: "উপদ্রব করা বা ছেয়ে যাওয়া",
    forms: {
      base: { en: "infest", bn: "ইন-ফেস্ট" },
      past: { en: "infested", bn: "ইন-ফেস্টেড" },
      participle: { en: "infested", bn: "ইন-ফেস্টেড" },
      third: { en: "infests", bn: "ইন-ফেস্টস" },
      ing: { en: "infesting", bn: "ইন-ফেস্টিং" }
    }
  },
  {
    word: "inflame",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to provoke or intensify strong feelings, especially anger",
    meaningBn: "উত্তেজিত করা বা জ্বালিয়ে দেওয়া",
    forms: {
      base: { en: "inflame", bn: "ইন-ফ্লেইম" },
      past: { en: "inflamed", bn: "ইন-ফ্লেইমড" },
      participle: { en: "inflamed", bn: "ইন-ফ্লেইমড" },
      third: { en: "inflames", bn: "ইন-ফ্লেইমস" },
      ing: { en: "inflaming", bn: "ইন-ফ্লেইমিং" }
    }
  },
  {
    word: "inflate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fill a balloon, tire, or other expandable structure with air or gas",
    meaningBn: "হাওয়া ভরে ফোলানো বা দাম বাড়ানো",
    forms: {
      base: { en: "inflate", bn: "ইন-ফ্লেট" },
      past: { en: "inflated", bn: "ইন-ফ্লেটেড" },
      participle: { en: "inflated", bn: "ইন-ফ্লেটেড" },
      third: { en: "inflates", bn: "ইন-ফ্লেটস" },
      ing: { en: "inflating", bn: "ইন-ফ্লেটিং" }
    }
  },
  {
    word: "inflect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to change the form of a word to express a grammatical function",
    meaningBn: "শব্দের রূপ পরিবর্তন করা বা স্বর ভঙ্গি বদলানো",
    forms: {
      base: { en: "inflect", bn: "ইন-ফ্লেক্ট" },
      past: { en: "inflected", bn: "ইন-ফ্লেক্টেড" },
      participle: { en: "inflected", bn: "ইন-ফ্লেক্টেড" },
      third: { en: "inflects", bn: "ইন-ফ্লেক্টস" },
      ing: { en: "inflecting", bn: "ইন-ফ্লেক্টিং" }
    }
  },
  {
    word: "inform",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give someone facts or information; tell",
    meaningBn: "জানানো বা সংবাদ দেওয়া",
    forms: {
      base: { en: "inform", bn: "ইন-ফর্ম" },
      past: { en: "informed", bn: "ইন-ফর্মড" },
      participle: { en: "informed", bn: "ইন-ফর্মড" },
      third: { en: "informs", bn: "ইন-ফর্মস" },
      ing: { en: "informing", bn: "ইন-ফর্মিং" }
    }
  },
  {
    word: "infringe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to actively break the terms of a law or agreement",
    meaningBn: "আইন ভঙ্গ করা বা লঙ্ঘন করা",
    forms: {
      base: { en: "infringe", bn: "ইন-ফ্রিঞ্জ" },
      past: { en: "infringed", bn: "ইন-ফ্রিঞ্জড" },
      participle: { en: "infringed", bn: "ইন-ফ্রিঞ্জড" },
      third: { en: "infringes", bn: "ইন-ফ্রিঞ্জেস" },
      ing: { en: "infringing", bn: "ইন-ফ্রিঞ্জিং" }
    }
  },
  {
    word: "infuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fill or pervade with a quality or emotion",
    meaningBn: "সঞ্চার করা বা ঢেলে দেওয়া",
    forms: {
      base: { en: "infuse", bn: "ইন-ফিউজ" },
      past: { en: "infused", bn: "ইন-ফিউজড" },
      participle: { en: "infused", bn: "ইন-ফিউজড" },
      third: { en: "infuses", bn: "ইন-ফিউজেস" },
      ing: { en: "infusing", bn: "ইন-ফিউজিং" }
    }
  },
  {
    word: "ingest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take food, drink, or another substance into the body",
    meaningBn: "গলাধঃকরণ করা বা গ্রহণ করা",
    forms: {
      base: { en: "ingest", bn: "ইন-জেস্ট" },
      past: { en: "ingested", bn: "ইন-জেস্টেড" },
      participle: { en: "ingested", bn: "ইন-জেস্টেড" },
      third: { en: "ingests", bn: "ইন-জেস্টস" },
      ing: { en: "ingesting", bn: "ইন-জেস্টিং" }
    }
  },
  {
    word: "inhabit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to live in or occupy a place or environment",
    meaningBn: "বসবাস করা বা বাস করা",
    forms: {
      base: { en: "inhabit", bn: "ইন-হ্যা-বিট" },
      past: { en: "inhabited", bn: "ইন-হ্যা-বিটেড" },
      participle: { en: "inhabited", bn: "ইন-হ্যা-বিটেড" },
      third: { en: "inhabits", bn: "ইন-হ্যা-বিটস" },
      ing: { en: "inhabiting", bn: "ইন-হ্যা-বিটিং" }
    }
  },
  {
    word: "inhale",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to breathe in air, gas, or smoke",
    meaningBn: "শ্বাস নেওয়া বা ভেতরে টানা",
    forms: {
      base: { en: "inhale", bn: "ইন-হেইল" },
      past: { en: "inhaled", bn: "ইন-হেইলড" },
      participle: { en: "inhaled", bn: "ইন-হেইলড" },
      third: { en: "inhales", bn: "ইন-হেইলস" },
      ing: { en: "inhaling", bn: "ইন-হেইলিং" }
    }
  },
  {
    word: "inherit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to receive money, property, or a title as an heir",
    meaningBn: "উত্তরাধিকারসূত্রে পাওয়া",
    forms: {
      base: { en: "inherit", bn: "ইন-হে-রিট" },
      past: { en: "inherited", bn: "ইন-হে-রিটেড" },
      participle: { en: "inherited", bn: "ইন-হে-রিটেড" },
      third: { en: "inherits", bn: "ইন-হে-রিটস" },
      ing: { en: "inheriting", bn: "ইন-হে-রিটিং" }
    }
  },
  {
    word: "initiate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause a process or action to begin",
    meaningBn: "সূচনা করা বা শুরু করা",
    forms: {
      base: { en: "initiate", bn: "ই-নি-শি-য়েট" },
      past: { en: "initiated", bn: "ই-নি-শি-য়েটেড" },
      participle: { en: "initiated", bn: "ই-নি-শি-য়েটেড" },
      third: { en: "initiates", bn: "ই-নি-শি-য়েটস" },
      ing: { en: "initiating", bn: "ই-নি-শি-য়েটিং" }
    }
  },
  {
    word: "inject",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to introduce a liquid, especially a drug, into the body with a syringe",
    meaningBn: "ইনজেকশন দেওয়া বা প্রবেশ করানো",
    forms: {
      base: { en: "inject", bn: "ইন-জেক্ট" },
      past: { en: "injected", bn: "ইন-জেক্টেড" },
      participle: { en: "injected", bn: "ইন-জেক্টেড" },
      third: { en: "injects", bn: "ইন-জেক্টস" },
      ing: { en: "injecting", bn: "ইন-জেক্টিং" }
    }
  },
  {
    word: "injure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to do physical harm or damage to someone",
    meaningBn: "আহত করা বা আঘাত দেওয়া",
    forms: {
      base: { en: "injure", bn: "ইন-জিওর" },
      past: { en: "injured", bn: "ইন-জিওর্ড" },
      participle: { en: "injured", bn: "ইন-জিওর্ড" },
      third: { en: "injures", bn: "ইন-জিওর্স" },
      ing: { en: "injuring", bn: "ইন-জিওরিং" }
    }
  },
  {
    word: "inlay",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to embed pieces of a different material into a surface",
    meaningBn: "খচিত করা বা বসানো",
    forms: {
      base: { en: "inlay", bn: "ইন-লে" },
      past: { en: "inlaid", bn: "ইন-লেইড" },
      participle: { en: "inlaid", bn: "ইন-লেইড" },
      third: { en: "inlays", bn: "ইন-লেজ" },
      ing: { en: "inlaying", bn: "ইন-লেয়িং" }
    }
  },
  {
    word: "innovate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make changes in something established by introducing new methods",
    meaningBn: "নতুন কিছু উদ্ভাবন করা",
    forms: {
      base: { en: "innovate", bn: "ই-নো-ভেট" },
      past: { en: "innovated", bn: "ই-নো-ভেটেড" },
      participle: { en: "innovated", bn: "ই-নো-ভেটেড" },
      third: { en: "innovates", bn: "ই-নো-ভেটস" },
      ing: { en: "innovating", bn: "ই-নো-ভেটিং" }
    }
  },
    {
    word: "input",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to enter data into a computer or system",
    meaningBn: "তথ্য প্রবেশ করানো বা ইনপুট দেওয়া",
    forms: {
      base: { en: "input", bn: "ইন-পুট" },
      past: { en: "input", bn: "ইন-পুট" },
      participle: { en: "input", bn: "ইন-পুট" },
      third: { en: "inputs", bn: "ইন-পুটস" },
      ing: { en: "inputting", bn: "ইন-পুটিং" }
    }
  },
  {
    word: "inquire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ask for information from someone",
    meaningBn: "খোঁজ নেওয়া বা জিজ্ঞাসা করা",
    forms: {
      base: { en: "inquire", bn: "ইন-কোয়ায়ার" },
      past: { en: "inquired", bn: "ইন-কোয়ায়ার্ড" },
      participle: { en: "inquired", bn: "ইন-কোয়ায়ার্ড" },
      third: { en: "inquires", bn: "ইন-কোয়ায়ার্স" },
      ing: { en: "inquiring", bn: "ইন-কোয়ায়ারিং" }
    }
  },
  {
    word: "inscribe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to write or carve words or symbols on something",
    meaningBn: "খোদাই করে লেখা বা লিপিবদ্ধ করা",
    forms: {
      base: { en: "inscribe", bn: "ইন-স্ক্রাইব" },
      past: { en: "inscribed", bn: "ইন-স্ক্রাইবড" },
      participle: { en: "inscribed", bn: "ইন-স্ক্রাইবড" },
      third: { en: "inscribes", bn: "ইন-স্ক্রাইবস" },
      ing: { en: "inscribing", bn: "ইন-স্ক্রাইবিং" }
    }
  },
  {
    word: "insert",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to place, fit, or push something into something else",
    meaningBn: "ভেতরে ঢোকানো বা প্রবেশ করানো",
    forms: {
      base: { en: "insert", bn: "ইন-সার্ট" },
      past: { en: "inserted", bn: "ইন-সার্টেড" },
      participle: { en: "inserted", bn: "ইন-সার্টেড" },
      third: { en: "inserts", bn: "ইন-সার্টস" },
      ing: { en: "inserting", bn: "ইন-সার্টং" }
    }
  },
  {
    word: "inspect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look at someone or something closely to assess condition",
    meaningBn: "পরিদর্শন করা বা পরীক্ষা করা",
    forms: {
      base: { en: "inspect", bn: "ইন-স্পেক্ট" },
      past: { en: "inspected", bn: "ইন-স্পেক্টেড" },
      participle: { en: "inspected", bn: "ইন-স্পেক্টেড" },
      third: { en: "inspects", bn: "ইন-স্পেক্টস" },
      ing: { en: "inspecting", bn: "ইন-স্পেক্টিং" }
    }
  },
  {
    word: "inspire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fill someone with the urge or ability to do or feel something",
    meaningBn: "অনুপ্রাণিত করা বা উৎসাহ জোগানো",
    forms: {
      base: { en: "inspire", bn: "ইন-স্পায়ার" },
      past: { en: "inspired", bn: "ইন-স্পায়ার্ড" },
      participle: { en: "inspired", bn: "ইন-স্পায়ার্ড" },
      third: { en: "inspires", bn: "ইন-স্পায়ার্স" },
      ing: { en: "inspiring", bn: "ইন-স্পায়ারিং" }
    }
  },
  {
    word: "install",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to place or fix equipment or software ready for use",
    meaningBn: "স্থাপন করা বা ইনস্টল করা",
    forms: {
      base: { en: "install", bn: "ইন-স্টল" },
      past: { en: "installed", bn: "ইন-স্টলড" },
      participle: { en: "installed", bn: "ইন-স্টলড" },
      third: { en: "installs", bn: "ইন-স্টলস" },
      ing: { en: "installing", bn: "ইন-স্টলিং" }
    }
  },
  {
    word: "insult",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to speak to or treat with disrespect or scornful abuse",
    meaningBn: "অপমান করা বা তিরস্কার করা",
    forms: {
      base: { en: "insult", bn: "ইন-সাল্ট" },
      past: { en: "insulted", bn: "ইন-সাল্টেড" },
      participle: { en: "insulted", bn: "ইন-সাল্টেড" },
      third: { en: "insults", bn: "ইন-সাল্টস" },
      ing: { en: "insulting", bn: "ইন-সাল্টিং" }
    }
  },
  {
    word: "insure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange for compensation in the event of damage or loss",
    meaningBn: "বীমা করা বা নিশ্চিত করা",
    forms: {
      base: { en: "insure", bn: "ইন-শিওর" },
      past: { en: "insured", bn: "ইন-শিওর্ড" },
      participle: { en: "insured", bn: "ইন-শিওর্ড" },
      third: { en: "insures", bn: "ইন-শিওর্স" },
      ing: { en: "insuring", bn: "ইন-শিওরিং" }
    }
  },
  {
    word: "integrate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to combine one thing with another so that they become a whole",
    meaningBn: "একীভূত করা বা যুক্ত করা",
    forms: {
      base: { en: "integrate", bn: "ইন-টি-গ্রেট" },
      past: { en: "integrated", bn: "ইন-টি-গ্রেটেড" },
      participle: { en: "integrated", bn: "ইন-টি-গ্রেটেড" },
      third: { en: "integrates", bn: "ইন-টি-গ্রেটস" },
      ing: { en: "integrating", bn: "ইন-টি-গ্রেটিং" }
    }
  },
  {
    word: "intend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have a course of action as one's purpose or objective",
    meaningBn: "ইচ্ছা বা মনস্থ করা",
    forms: {
      base: { en: "intend", bn: "ইন-টেন্ড" },
      past: { en: "intended", bn: "ইন-টেন্ডেড" },
      participle: { en: "intended", bn: "ইন-টেন্ডেড" },
      third: { en: "intends", bn: "ইন-টেন্ডস" },
      ing: { en: "intending", bn: "ইন-টেন্ডিং" }
    }
  },
  {
    word: "interact",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to act in such a way as to have an effect on another; communicate",
    meaningBn: "মতবিনিময় করা বা মিথস্ক্রিয়া করা",
    forms: {
      base: { en: "interact", bn: "ইন-টার-অ্যাক্ট" },
      past: { en: "interacted", bn: "ইন-টার-অ্যাক্টেড" },
      participle: { en: "interacted", bn: "ইন-টার-অ্যাক্টেড" },
      third: { en: "interacts", bn: "ইন-টার-অ্যাক্টস" },
      ing: { en: "interacting", bn: "ইন-টার-অ্যাক্টিং" }
    }
  },
  {
    word: "interest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to excite the curiosity or attention of someone",
    meaningBn: "আগ্রহী করা বা মনোযোগ আকর্ষণ করা",
    forms: {
      base: { en: "interest", bn: "ইন-টা-রেস্ট" },
      past: { en: "interested", bn: "ইন-টা-রেস্টেড" },
      participle: { en: "interested", bn: "ইন-টা-রেস্টেড" },
      third: { en: "interests", bn: "ইন-টা-রেস্টস" },
      ing: { en: "interesting", bn: "ইন-টা-রেস্টিং" }
    }
  },
  {
    word: "interfere",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take part or intervene in an activity without invitation",
    meaningBn: "হস্তক্ষেপ করা বা নাক গলানো",
    forms: {
      base: { en: "interfere", bn: "ইন-টার-ফিয়ার" },
      past: { en: "interfered", bn: "ইন-টার-ফিয়ার্ড" },
      participle: { en: "interfered", bn: "ইন-টার-ফিয়ার্ড" },
      third: { en: "interferes", bn: "ইন-টার-ফিয়ার্স" },
      ing: { en: "interfering", bn: "ইন-টার-ফিয়ারিং" }
    }
  },
  {
    word: "interpret",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to explain the meaning of information, words, or actions",
    meaningBn: "ব্যাখ্যা করা বা অনুবাদ করা",
    forms: {
      base: { en: "interpret", bn: "ইন-টার-প্রেট" },
      past: { en: "interpreted", bn: "ইন-টার-প্রেটেড" },
      participle: { en: "interpreted", bn: "ইন-টার-প্রেটেড" },
      third: { en: "interprets", bn: "ইন-টার-প্রেটস" },
      ing: { en: "interpreting", bn: "ইন-টার-প্রেটিং" }
    }
  },
  {
    word: "interrupt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to stop the continuous progress of an activity or speech",
    meaningBn: "বাধা দেওয়া বা কথার মাঝে কথা বলা",
    forms: {
      base: { en: "interrupt", bn: "ইন-টা-রাপ্ট" },
      past: { en: "interrupted", bn: "ইন-টা-রাপ্টেড" },
      participle: { en: "interrupted", bn: "ইন-টা-রাপ্টেড" },
      third: { en: "interrupts", bn: "ইন-টা-রাপ্টস" },
      ing: { en: "interrupting", bn: "ইন-টা-রাপ্টিং" }
    }
  },
  {
    word: "introduce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring something into use or make someone known by name",
    meaningBn: "পরিচয় করিয়ে দেওয়া বা প্রবর্তন করা",
    forms: {
      base: { en: "introduce", bn: "ইন-ট্রো-ডিউস" },
      past: { en: "introduced", bn: "ইন-ট্রো-ডিউসড" },
      participle: { en: "introduced", bn: "ইন-ট্রো-ডিউসড" },
      third: { en: "introduces", bn: "ইন-ট্রো-ডিউসেস" },
      ing: { en: "introducing", bn: "ইন-ট্রো-ডিউসিং" }
    }
  },
  {
    word: "invade",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to enter a country or region so as to subjugate or occupy it",
    meaningBn: "আক্রমণ করা বা দখল করা",
    forms: {
      base: { en: "invade", bn: "ইন-ভেইড" },
      past: { en: "invaded", bn: "ইন-ভেইডেড" },
      participle: { en: "invaded", bn: "ইন-ভেইডেড" },
      third: { en: "invades", bn: "ইন-ভেইডস" },
      ing: { en: "invading", bn: "ইন-ভেইডিং" }
    }
  },
  {
    word: "invent",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to create or design something that has not existed before",
    meaningBn: "আবিষ্কার বা উদ্ভাবন করা",
    forms: {
      base: { en: "invent", bn: "ইন-ভেন্ট" },
      past: { en: "invented", bn: "ইন-ভেন্টেড" },
      participle: { en: "invented", bn: "ইন-ভেন্টেড" },
      third: { en: "invents", bn: "ইন-ভেন্টস" },
      ing: { en: "inventing", bn: "ইন-ভেন্টিং" }
    }
  },
  {
    word: "invest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to expend money with the expectation of achieving a profit",
    meaningBn: "বিনিয়োগ করা",
    forms: {
      base: { en: "invest", bn: "ইন-ভেস্ট" },
      past: { en: "invested", bn: "ইন-ভেস্টেড" },
      participle: { en: "invested", bn: "ইন-ভেস্টেড" },
      third: { en: "invests", bn: "ইন-ভেস্টস" },
      ing: { en: "investing", bn: "ইন-ভেস্টিং" }
    }
  },
  {
    word: "investigate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to carry out a systematic or formal inquiry to discover facts",
    meaningBn: "তদন্ত করা বা অনুসন্ধান করা",
    forms: {
      base: { en: "investigate", bn: "ইন-ভেস-টি-গেট" },
      past: { en: "investigated", bn: "ইন-ভেস-টি-গেটেড" },
      participle: { en: "investigated", bn: "ইন-ভেস-টি-গেটেড" },
      third: { en: "investigates", bn: "ইন-ভেস-টি-গেটস" },
      ing: { en: "investigating", bn: "ইন-ভেস-টি-গেটিং" }
    }
  },
  // === J ===
    {
    word: "jam",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to squeeze or pack tightly into a specified space",
    meaningBn: "আটকে যাওয়া বা গাদাগাদি করে ভরা",
    forms: {
      base: { en: "jam", bn: "জ্যাম" },
      past: { en: "jammed", bn: "জ্যামড" },
      participle: { en: "jammed", bn: "জ্যামড" },
      third: { en: "jams", bn: "জ্যামস" },
      ing: { en: "jamming", bn: "জ্যামিং" }
    }
  },
  {
    word: "jeer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make rude and mocking remarks, typically in a loud voice",
    meaningBn: "বিদ্রূপ বা উপহাস করা",
    forms: {
      base: { en: "jeer", bn: "জিয়ার" },
      past: { en: "jeered", bn: "জিয়ার্ড" },
      participle: { en: "jeered", bn: "জিয়ার্ড" },
      third: { en: "jeers", bn: "জিয়ার্স" },
      ing: { en: "jeering", bn: "জিয়ারিং" }
    }
  },
  {
    word: "jerk",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or cause to move with a quick, sudden, sharp movement",
    meaningBn: "ঝাঁকুনি দেওয়া বা হেঁচকা টান দেওয়া",
    forms: {
      base: { en: "jerk", bn: "জার্ক" },
      past: { en: "jerked", bn: "জার্কড" },
      participle: { en: "jerked", bn: "জার্কড" },
      third: { en: "jerks", bn: "জার্কস" },
      ing: { en: "jerking", bn: "জার্কিং" }
    }
  },
  {
    word: "jingle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a light ringing sound such as that of metal objects",
    meaningBn: "ঝনঝন বা রিনিঝিনি শব্দ করা",
    forms: {
      base: { en: "jingle", bn: "জিং-গল" },
      past: { en: "jingled", bn: "জিং-গলড" },
      participle: { en: "jingled", bn: "জিং-গলড" },
      third: { en: "jingles", bn: "জিং-গলস" },
      ing: { en: "jingling", bn: "জিং-গলিং" }
    }
  },
  {
    word: "jog",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to run at a steady gentle pace, especially as a form of exercise",
    meaningBn: "ধীরে ধীরে দৌড়ানো বা ব্যায়াম করা",
    forms: {
      base: { en: "jog", bn: "জগ" },
      past: { en: "jogged", bn: "জগড" },
      participle: { en: "jogged", bn: "জগড" },
      third: { en: "jogs", bn: "জগস" },
      ing: { en: "jogging", bn: "জগিং" }
    }
  },
  {
    word: "join",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to link, connect, or become a member of",
    meaningBn: "যোগদান করা বা যুক্ত হওয়া",
    forms: {
      base: { en: "join", bn: "জয়েন" },
      past: { en: "joined", bn: "জয়েনড" },
      participle: { en: "joined", bn: "জয়েনড" },
      third: { en: "joins", bn: "জয়েনস" },
      ing: { en: "joining", bn: "জয়েনিং" }
    }
  },
  {
    word: "joke",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make jokes; talk humorously or flippantly",
    meaningBn: "রসিকতা বা ঠাট্টা করা",
    forms: {
      base: { en: "joke", bn: "জোক" },
      past: { en: "joked", bn: "জোকড" },
      participle: { en: "joked", bn: "জোকড" },
      third: { en: "jokes", bn: "জোকস" },
      ing: { en: "joking", bn: "জোকিং" }
    }
  },
  {
    word: "judge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to form an opinion or conclusion about",
    meaningBn: "বিচার করা বা মূল্যায়ন করা",
    forms: {
      base: { en: "judge", bn: "জাজ" },
      past: { en: "judged", bn: "জাজড" },
      participle: { en: "judged", bn: "জাজড" },
      third: { en: "judges", bn: "জাজেস" },
      ing: { en: "judging", bn: "জাজিং" }
    }
  },
  {
    word: "juggle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to continuously toss into the air and catch a number of objects",
    meaningBn: "ভেলকি দেখানো বা একসাথে অনেক কাজ সামলানো",
    forms: {
      base: { en: "juggle", bn: "জা-গল" },
      past: { en: "juggled", bn: "জা-গলড" },
      participle: { en: "juggled", bn: "জা-গলড" },
      third: { en: "juggles", bn: "জা-গলস" },
      ing: { en: "juggling", bn: "জা-গলিং" }
    }
  },
  {
    word: "justify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to show or prove to be right or reasonable",
    meaningBn: "ন্যায্যতা প্রমাণ করা বা সমর্থন করা",
    forms: {
      base: { en: "justify", bn: "জাস-টি-ফাই" },
      past: { en: "justified", bn: "জাস-টি-ফাইড" },
      participle: { en: "justified", bn: "জাস-টি-ফাইড" },
      third: { en: "justifies", bn: "জাস-টি-ফাইজ" },
      ing: { en: "justifying", bn: "জাস-টি-ফাইং" }
    }
  },
  {
    word: "jump",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to push oneself off a surface into the air",
    meaningBn: "লাফানো",
    forms: {
      base: { en: "jump", bn: "জাম্প" },
      past: { en: "jumped", bn: "জাম্পড" },
      participle: { en: "jumped", bn: "জাম্পড" },
      third: { en: "jumps", bn: "জাম্পস" },
      ing: { en: "jumping", bn: "জাম্পিং" }
    }
  },
  // === K ===
  {
    word: "keep",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to have or retain possession of",
    meaningBn: "রাখা বা বজায় রাখা",
    forms: {
      base: { en: "keep", bn: "কিপ" },
      past: { en: "kept", bn: "কেপ্ট" },
      participle: { en: "kept", bn: "কেপ্ট" },
      third: { en: "keeps", bn: "কিপস" },
      ing: { en: "keeping", bn: "কিপিং" }
    }
  },
    {
    word: "kick",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strike or propel forcibly with the foot",
    meaningBn: "লাথি মারা",
    forms: {
      base: { en: "kick", bn: "কিক" },
      past: { en: "kicked", bn: "কিকড" },
      participle: { en: "kicked", bn: "কিকড" },
      third: { en: "kicks", bn: "কিকস" },
      ing: { en: "kicking", bn: "কিকিং" }
    }
  },
  {
    word: "kill",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause the death of a living thing",
    meaningBn: "হত্যা করা বা মেরে ফেলা",
    forms: {
      base: { en: "kill", bn: "কিল" },
      past: { en: "killed", bn: "কিলড" },
      participle: { en: "killed", bn: "কিলড" },
      third: { en: "kills", bn: "কিলস" },
      ing: { en: "killing", bn: "কিলিং" }
    }
  },
  {
    word: "kiss",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to touch with the lips as a sign of love or greeting",
    meaningBn: "চুম্বন করা",
    forms: {
      base: { en: "kiss", bn: "কিস" },
      past: { en: "kissed", bn: "কিসড" },
      participle: { en: "kissed", bn: "কিসড" },
      third: { en: "kisses", bn: "কিসেস" },
      ing: { en: "kissing", bn: "কিসিং" }
    }
  },
  {
    word: "kneel",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to fall or rest on the knees",
    meaningBn: "হাঁটু গেড়ে বসা",
    forms: {
      base: { en: "kneel", bn: "নিল" },
      past: { en: "knelt", bn: "নেল্ট" },
      participle: { en: "knelt", bn: "নেল্ট" },
      third: { en: "kneels", bn: "নিলস" },
      ing: { en: "kneeling", bn: "নিলিং" }
    }
  },
  {
    word: "knit",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to make a garment by interlocking loops of yarn",
    meaningBn: "বোনা বা সেলাই করা",
    forms: {
      base: { en: "knit", bn: "নিট" },
      past: { en: "knit", bn: "নিট" },
      participle: { en: "knit", bn: "নিট" },
      third: { en: "knits", bn: "নিটস" },
      ing: { en: "knitting", bn: "নিটিং" }
    }
  },
  {
    word: "knock",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strike a surface noisily to attract attention",
    meaningBn: "কড়া নাড়া বা আঘাত করা",
    forms: {
      base: { en: "knock", bn: "নক" },
      past: { en: "knocked", bn: "নকড" },
      participle: { en: "knocked", bn: "নকড" },
      third: { en: "knocks", bn: "নকস" },
      ing: { en: "knocking", bn: "নকিং" }
    }
  },
  {
    word: "know",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to be aware of through observation, inquiry, or information",
    meaningBn: "জানা বা চেনা",
    forms: {
      base: { en: "know", bn: "নো" },
      past: { en: "knew", bn: "নিউ" },
      participle: { en: "known", bn: "নোন" },
      third: { en: "knows", bn: "নোজ" },
      ing: { en: "knowing", bn: "নোয়িং" }
    }
  },
  // === L ===
  {
    word: "lade",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to load cargo onto a ship or vehicle",
    meaningBn: "বোঝাই করা বা মাল তোলা",
    forms: {
      base: { en: "lade", bn: "লেইড" },
      past: { en: "laded", bn: "লেইডেড" },
      participle: { en: "laden", bn: "লেইডেন" },
      third: { en: "lades", bn: "লেইডস" },
      ing: { en: "lading", bn: "লেইডিং" }
    }
  },
  {
    word: "land",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come down through the air and rest on the ground",
    meaningBn: "অবতরণ করা বা মাটিতে নামা",
    forms: {
      base: { en: "land", bn: "ল্যান্ড" },
      past: { en: "landed", bn: "ল্যান্ডেড" },
      participle: { en: "landed", bn: "ল্যান্ডেড" },
      third: { en: "lands", bn: "ল্যান্ডস" },
      ing: { en: "landing", bn: "ল্যান্ডিং" }
    }
  },
  {
    word: "last",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to continue for a specified period of time",
    meaningBn: "স্থায়ী হওয়া বা টেকা",
    forms: {
      base: { en: "last", bn: "লাস্ট" },
      past: { en: "lasted", bn: "লাস্টেড" },
      participle: { en: "lasted", bn: "লাস্টেড" },
      third: { en: "lasts", bn: "লাস্টস" },
      ing: { en: "lasting", bn: "লাস্টিং" }
    }
  },
  {
    word: "latch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fasten a door or gate with a latch",
    meaningBn: "খিল লাগানো বা আটকে দেওয়া",
    forms: {
      base: { en: "latch", bn: "ল্যাচ" },
      past: { en: "latched", bn: "ল্যাচড" },
      participle: { en: "latched", bn: "ল্যাচড" },
      third: { en: "latches", bn: "ল্যাচেস" },
      ing: { en: "latching", bn: "ল্যাচিং" }
    }
  },
  {
    word: "laugh",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make sounds of amusement or joy",
    meaningBn: "হাসা",
    forms: {
      base: { en: "laugh", bn: "লাফ" },
      past: { en: "laughed", bn: "লাফড" },
      participle: { en: "laughed", bn: "লাফড" },
      third: { en: "laughs", bn: "লাফস" },
      ing: { en: "laughing", bn: "লাফিং" }
    }
  },
  {
    word: "lay",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to put something down gently or carefully",
    meaningBn: "রাখা বা ডিম পাড়া",
    forms: {
      base: { en: "lay", bn: "লে" },
      past: { en: "laid", bn: "লেইড" },
      participle: { en: "laid", bn: "লেইড" },
      third: { en: "lays", bn: "লেজ" },
      ing: { en: "laying", bn: "লেয়িং" }
    }
  },
  {
    word: "leave",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to go away from a place",
    meaningBn: "ত্যাগ করা বা ছেড়ে যাওয়া",
    forms: {
      base: { en: "leave", bn: "লিভ" },
      past: { en: "left", bn: "লেফট" },
      participle: { en: "left", bn: "লেফট" },
      third: { en: "leaves", bn: "লিভস" },
      ing: { en: "leaving", bn: "লিভিং" }
    }
  },
  {
    word: "lead",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to guide or show the way to others",
    meaningBn: "নেতৃত্ব দেওয়া বা পথ দেখানো",
    forms: {
      base: { en: "lead", bn: "লিড" },
      past: { en: "led", bn: "লেড" },
      participle: { en: "led", bn: "লেড" },
      third: { en: "leads", bn: "লিডস" },
      ing: { en: "leading", bn: "লিডিং" }
    }
  },
  {
    word: "leak",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to accidentally allow liquid or gas to escape",
    meaningBn: "ফাঁস হওয়া বা চুঁইয়ে পড়া",
    forms: {
      base: { en: "leak", bn: "লিক" },
      past: { en: "leaked", bn: "লিকড" },
      participle: { en: "leaked", bn: "লিকড" },
      third: { en: "leaks", bn: "লিকস" },
      ing: { en: "leaking", bn: "লিকিং" }
    }
  },
  {
    word: "lean",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to incline or bend from a vertical position",
    meaningBn: "হেলান দেওয়া বা ঝুঁকে পড়া",
    forms: {
      base: { en: "lean", bn: "লিন" },
      past: { en: "leant", bn: "লেনট" },
      participle: { en: "leant", bn: "লেনট" },
      third: { en: "leans", bn: "লিনস" },
      ing: { en: "leaning", bn: "লিনিং" }
    }
  },
  {
    word: "leap",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to jump or spring a long way",
    meaningBn: "লাফ দেওয়া বা লম্ফ দেওয়া",
    forms: {
      base: { en: "leap", bn: "লিপ" },
      past: { en: "leapt", bn: "লেপ্ট" },
      participle: { en: "leapt", bn: "লেপ্ট" },
      third: { en: "leaps", bn: "লিপস" },
      ing: { en: "leaping", bn: "লিপিং" }
    }
  },
  {
    word: "learn",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to gain knowledge or skill through study or experience",
    meaningBn: "শেখা বা জ্ঞান অর্জন করা",
    forms: {
      base: { en: "learn", bn: "লার্ন" },
      past: { en: "learnt", bn: "লার্নট" },
      participle: { en: "learnt", bn: "লার্নট" },
      third: { en: "learns", bn: "লার্নস" },
      ing: { en: "learning", bn: "লার্নিং" }
    }
  },
  {
    word: "leave",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to go away from a place or person",
    meaningBn: "ত্যাগ করা বা চলে যাওয়া",
    forms: {
      base: { en: "leave", bn: "লিভ" },
      past: { en: "left", bn: "লেফট" },
      participle: { en: "left", bn: "লেফট" },
      third: { en: "leaves", bn: "লিভস" },
      ing: { en: "leaving", bn: "লিভিং" }
    }
  },
  {
    word: "leer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look or gaze in an unpleasant or malicious way",
    meaningBn: "আড়চোখে বা কুনজরে তাকানো",
    forms: {
      base: { en: "leer", bn: "লিয়ার" },
      past: { en: "leered", bn: "লিয়ার্ড" },
      participle: { en: "leered", bn: "লিয়ার্ড" },
      third: { en: "leers", bn: "লিয়ার্স" },
      ing: { en: "leering", bn: "লিয়ারিং" }
    }
  },
  {
    word: "lend",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to grant the temporary use of something",
    meaningBn: "ধার দেওয়া",
    forms: {
      base: { en: "lend", bn: "লেন্ড" },
      past: { en: "lent", bn: "লেন্ট" },
      participle: { en: "lent", bn: "লেন্ট" },
      third: { en: "lends", bn: "লেন্ডস" },
      ing: { en: "lending", bn: "লেন্ডিং" }
    }
  },
  {
    word: "let",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to allow or permit someone to do something",
    meaningBn: "অনুমতি দেওয়া বা করতে দেওয়া",
    forms: {
      base: { en: "let", bn: "লেট" },
      past: { en: "let", bn: "লেট" },
      participle: { en: "let", bn: "লেট" },
      third: { en: "lets", bn: "লেটস" },
      ing: { en: "letting", bn: "লেটিং" }
    }
  },
  {
    word: "lick",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pass the tongue over something",
    meaningBn: "চাটা বা জিভ দিয়ে চাটা",
    forms: {
      base: { en: "lick", bn: "লিক" },
      past: { en: "licked", bn: "লিকড" },
      participle: { en: "licked", bn: "লিকড" },
      third: { en: "licks", bn: "লিকস" },
      ing: { en: "licking", bn: "লিকিং" }
    }
  },
  {
    word: "lie",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to be in a horizontal or resting position",
    meaningBn: "শুয়ে থাকা বা শায়িত হওয়া",
    forms: {
      base: { en: "lie", bn: "লাই" },
      past: { en: "lay", bn: "লে" },
      participle: { en: "lain", bn: "লেইন" },
      third: { en: "lies", bn: "লাইজ" },
      ing: { en: "lying", bn: "লাইং" }
    }
  },
  {
    word: "lift",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to raise to a higher position or level",
    meaningBn: "তোলা বা ওপরে ওঠানো",
    forms: {
      base: { en: "lift", bn: "লিফট" },
      past: { en: "lifted", bn: "লিফটেড" },
      participle: { en: "lifted", bn: "লিফটেড" },
      third: { en: "lifts", bn: "লিফটস" },
      ing: { en: "lifting", bn: "লিফটিং" }
    }
  },
  {
    word: "light",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to ignite or provide illumination",
    meaningBn: "আলো জ্বালানো বা প্রজ্বলিত করা",
    forms: {
      base: { en: "light", bn: "লাইট" },
      past: { en: "lit", bn: "লিট" },
      participle: { en: "lit", bn: "লিট" },
      third: { en: "lights", bn: "লাইটস" },
      ing: { en: "lighting", bn: "লাইটিং" }
    }
  },
  {
    word: "like",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to find agreeable, enjoyable, or satisfactory",
    meaningBn: "পছন্দ করা",
    forms: {
      base: { en: "like", bn: "লাইক" },
      past: { en: "liked", bn: "লাইকড" },
      participle: { en: "liked", bn: "লাইকড" },
      third: { en: "likes", bn: "লাইকস" },
      ing: { en: "liking", bn: "লাইকিং" }
    }
  },
    {
    word: "limp",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to walk with difficulty because of an injured leg or foot",
    meaningBn: "খোঁড়ানো বা খুঁড়িয়ে হাঁটা",
    forms: {
      base: { en: "limp", bn: "লিম্প" },
      past: { en: "limped", bn: "লিম্পড" },
      participle: { en: "limped", bn: "লিম্পড" },
      third: { en: "limps", bn: "লিম্পস" },
      ing: { en: "limping", bn: "লিম্পিং" }
    }
  },
  {
    word: "listen",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give one's attention to a sound",
    meaningBn: "মনোযোগ দিয়ে শোনা",
    forms: {
      base: { en: "listen", bn: "লিসেন" },
      past: { en: "listened", bn: "লিসেনড" },
      participle: { en: "listened", bn: "লিসেনড" },
      third: { en: "listens", bn: "লিসেনস" },
      ing: { en: "listening", bn: "লিসেনিং" }
    }
  },
  {
    word: "live",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remain alive or make one's home in a place",
    meaningBn: "বাস করা বা বেঁচে থাকা",
    forms: {
      base: { en: "live", bn: "লিভ" },
      past: { en: "lived", bn: "লিভড" },
      participle: { en: "lived", bn: "লিভড" },
      third: { en: "lives", bn: "লিভস" },
      ing: { en: "living", bn: "লিভিং" }
    }
  },
  {
    word: "look",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to direct one's gaze toward someone or something",
    meaningBn: "তাকানো বা দেখা",
    forms: {
      base: { en: "look", bn: "লুক" },
      past: { en: "looked", bn: "লুকড" },
      participle: { en: "looked", bn: "লুকড" },
      third: { en: "looks", bn: "লুকস" },
      ing: { en: "looking", bn: "লুকিং" }
    }
  },
  {
    word: "lose",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to be deprived of or cease to have something",
    meaningBn: "হারানো বা হেরে যাওয়া",
    forms: {
      base: { en: "lose", bn: "লুজ" },
      past: { en: "lost", bn: "লস্ট" },
      participle: { en: "lost", bn: "লস্ট" },
      third: { en: "loses", bn: "লুজেস" },
      ing: { en: "losing", bn: "লুজিং" }
    }
  },
  {
    word: "love",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel deep affection for someone or something",
    meaningBn: "ভালোবাসা",
    forms: {
      base: { en: "love", bn: "লাভ" },
      past: { en: "loved", bn: "লাভড" },
      participle: { en: "loved", bn: "লাভড" },
      third: { en: "loves", bn: "লাভস" },
      ing: { en: "loving", bn: "লাভিং" }
    }
  },
  // === M ===
  {
    word: "make",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to form by putting parts together",
    meaningBn: "তৈরি করা",
    forms: {
      base: { en: "make", bn: "মেক" },
      past: { en: "made", bn: "মেড" },
      participle: { en: "made", bn: "মেড" },
      third: { en: "makes", bn: "মেকস" },
      ing: { en: "making", bn: "মেকিং" }
    }
  },
  {
    word: "magnify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something appear larger than it is",
    meaningBn: "বড় করে দেখানো বা বিবর্ধিত করা",
    forms: {
      base: { en: "magnify", bn: "ম্যাগনিফাই" },
      past: { en: "magnified", bn: "ম্যাগনিফাইড" },
      participle: { en: "magnified", bn: "ম্যাগনিফাইড" },
      third: { en: "magnifies", bn: "ম্যাগনিফাইজ" },
      ing: { en: "magnifying", bn: "ম্যাগনিফাইং" }
    }
  },
  {
    word: "maintain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep something in good condition or at the same level",
    meaningBn: "বজায় রাখা বা রক্ষণাবেক্ষণ করা",
    forms: {
      base: { en: "maintain", bn: "মেইনটেইন" },
      past: { en: "maintained", bn: "মেইনটেইন্ড" },
      participle: { en: "maintained", bn: "মেইনটেইন্ড" },
      third: { en: "maintains", bn: "মেইনটেইনস" },
      ing: { en: "maintaining", bn: "মেইনটেইনিং" }
    }
  },
  {
    word: "manage",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be in charge of or succeed in doing something",
    meaningBn: "পরিচালনা করা বা সামলানো",
    forms: {
      base: { en: "manage", bn: "ম্যানেজ" },
      past: { en: "managed", bn: "ম্যানেজড" },
      participle: { en: "managed", bn: "ম্যানেজড" },
      third: { en: "manages", bn: "ম্যানেজেস" },
      ing: { en: "managing", bn: "ম্যানেজিং" }
    }
  },
  {
    word: "march",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to walk in a military manner with a regular measured tread",
    meaningBn: "কুচকাওয়াজ করা বা সারিবদ্ধভাবে হাঁটা",
    forms: {
      base: { en: "march", bn: "মার্চ" },
      past: { en: "marched", bn: "মার্চড" },
      participle: { en: "marched", bn: "মার্চড" },
      third: { en: "marches", bn: "মার্চেস" },
      ing: { en: "marching", bn: "মার্চিং" }
    }
  },
  {
    word: "mark",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a visible impression or stain on something",
    meaningBn: "দাগ দেওয়া বা চিহ্নিত করা",
    forms: {
      base: { en: "mark", bn: "মার্ক" },
      past: { en: "marked", bn: "মার্কড" },
      participle: { en: "marked", bn: "মার্কড" },
      third: { en: "marks", bn: "মার্কস" },
      ing: { en: "marking", bn: "মার্কিং" }
    }
  },
  {
    word: "marry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to join in marriage",
    meaningBn: "বিয়ে করা",
    forms: {
      base: { en: "marry", bn: "ম্যারি" },
      past: { en: "married", bn: "ম্যারিড" },
      participle: { en: "married", bn: "ম্যারিড" },
      third: { en: "marries", bn: "ম্যারিজ" },
      ing: { en: "marrying", bn: "ম্যারিইং" }
    }
  },
  {
    word: "mash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to reduce food to a soft mass by crushing it",
    meaningBn: "ভর্তা করা বা পিষে নরম করা",
    forms: {
      base: { en: "mash", bn: "ম্যাশ" },
      past: { en: "mashed", bn: "ম্যাশড" },
      participle: { en: "mashed", bn: "ম্যাশড" },
      third: { en: "mashes", bn: "ম্যাশেস" },
      ing: { en: "mashing", bn: "ম্যাশিং" }
    }
  },
  {
    word: "match",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to correspond or cause to correspond in essential respects",
    meaningBn: "মিলানো বা মানানসই হওয়া",
    forms: {
      base: { en: "match", bn: "ম্যাচ" },
      past: { en: "matched", bn: "ম্যাচড" },
      participle: { en: "matched", bn: "ম্যাচড" },
      third: { en: "matches", bn: "ম্যাচেস" },
      ing: { en: "matching", bn: "ম্যাচিং" }
    }
  },
  {
    word: "matter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be of importance or have significance",
    meaningBn: "গুরুত্বপূর্ণ হওয়া বা কিছু এসে যাওয়া",
    forms: {
      base: { en: "matter", bn: "ম্যাটার" },
      past: { en: "mattered", bn: "ম্যাটার্ড" },
      participle: { en: "mattered", bn: "ম্যাটার্ড" },
      third: { en: "matters", bn: "ম্যাটার্স" },
      ing: { en: "mattering", bn: "ম্যাটারিং" }
    }
  },
  {
    word: "mean",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to intend to convey or refer to a particular thing",
    meaningBn: "বোঝানো বা অর্থ প্রকাশ করা",
    forms: {
      base: { en: "mean", bn: "মিন" },
      past: { en: "meant", bn: "মেন্ট" },
      participle: { en: "meant", bn: "মেন্ট" },
      third: { en: "means", bn: "মিনস" },
      ing: { en: "meaning", bn: "মিনিং" }
    }
  },
  {
    word: "measure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ascertain the size, amount, or degree of something",
    meaningBn: "মাপা বা পরিমাপ করা",
    forms: {
      base: { en: "measure", bn: "মেজার" },
      past: { en: "measured", bn: "মেজার্ড" },
      participle: { en: "measured", bn: "মেজার্ড" },
      third: { en: "measures", bn: "মেজার্স" },
      ing: { en: "measuring", bn: "মেজারিং" }
    }
  },
  {
    word: "meet",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to come into the presence or company of someone",
    meaningBn: "দেখা করা বা সাক্ষাৎ করা",
    forms: {
      base: { en: "meet", bn: "মিট" },
      past: { en: "met", bn: "মেট" },
      participle: { en: "met", bn: "মেট" },
      third: { en: "meets", bn: "মিটস" },
      ing: { en: "meeting", bn: "মিটিং" }
    }
  },
  {
    word: "melt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become liquefied by heat",
    meaningBn: "গলে যাওয়া বা গলানো",
    forms: {
      base: { en: "melt", bn: "মেল্ট" },
      past: { en: "melted", bn: "মেল্টেড" },
      participle: { en: "melted", bn: "মেল্টেড" },
      third: { en: "melts", bn: "মেল্টস" },
      ing: { en: "melting", bn: "মেল্টিং" }
    }
  },
  {
    word: "mention",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to refer to something briefly and without going into detail",
    meaningBn: "উল্লেখ করা",
    forms: {
      base: { en: "mention", bn: "মেনশন" },
      past: { en: "mentioned", bn: "মেনশনড" },
      participle: { en: "mentioned", bn: "মেনশনড" },
      third: { en: "mentions", bn: "মেনশনস" },
      ing: { en: "mentioning", bn: "মেনশনিং" }
    }
  },
  {
    word: "merge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to combine or cause to combine to form a single entity",
    meaningBn: "একত্রিত করা বা মিশে যাওয়া",
    forms: {
      base: { en: "merge", bn: "মার্জ" },
      past: { en: "merged", bn: "মার্জড" },
      participle: { en: "merged", bn: "মার্জড" },
      third: { en: "merges", bn: "মার্জেস" },
      ing: { en: "merging", bn: "মার্জিং" }
    }
  },
  {
    word: "mew",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a characteristic high-pitched crying noise like a cat",
    meaningBn: "মিউ মিউ করে ডাকা",
    forms: {
      base: { en: "mew", bn: "মিউ" },
      past: { en: "mewed", bn: "মিউড" },
      participle: { en: "mewed", bn: "মিউড" },
      third: { en: "mews", bn: "মিউজ" },
      ing: { en: "mewing", bn: "মিউইং" }
    }
  },
  {
    word: "migrate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move from one region or habitat to another",
    meaningBn: "পরিযান করা বা দেশান্তরিত হওয়া",
    forms: {
      base: { en: "migrate", bn: "মাইগ্রেট" },
      past: { en: "migrated", bn: "মাইগ্রেটেড" },
      participle: { en: "migrated", bn: "মাইগ্রেটেড" },
      third: { en: "migrates", bn: "মাইগ্রেটস" },
      ing: { en: "migrating", bn: "মাইগ্রেটিং" }
    }
  },
  {
    word: "milk",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to draw milk from a cow or other animal",
    meaningBn: "দুধ দোয়ানো",
    forms: {
      base: { en: "milk", bn: "মিল্ক" },
      past: { en: "milked", bn: "মিল্কড" },
      participle: { en: "milked", bn: "মিল্কড" },
      third: { en: "milks", bn: "মিল্কস" },
      ing: { en: "milking", bn: "মিল্কিং" }
    }
  },
  {
    word: "mind",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be distressed, annoyed, or worried by something",
    meaningBn: "কিছু মনে করা বা আপত্তি করা",
    forms: {
      base: { en: "mind", bn: "মাইন্ড" },
      past: { en: "minded", bn: "মাইন্ডেড" },
      participle: { en: "minded", bn: "মাইন্ডেড" },
      third: { en: "minds", bn: "মাইন্ডস" },
      ing: { en: "minding", bn: "মাইন্ডিং" }
    }
  },
  {
    word: "mislead",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to cause someone to have a wrong idea or impression",
    meaningBn: "বিভ্রান্ত করা বা ভুল পথে চালিত করা",
    forms: {
      base: { en: "mislead", bn: "মিসলিড" },
      past: { en: "misled", bn: "মিসলেড" },
      participle: { en: "misled", bn: "মিসলেড" },
      third: { en: "misleads", bn: "মিসলিডস" },
      ing: { en: "misleading", bn: "মিসলিডিং" }
    }
  },
    {
    word: "miss",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fail to hit, reach, or come into contact with something",
    meaningBn: "মিস করা বা লক্ষ্যভ্রষ্ট হওয়া",
    forms: {
      base: { en: "miss", bn: "মিস" },
      past: { en: "missed", bn: "মিসড" },
      participle: { en: "missed", bn: "মিসড" },
      third: { en: "misses", bn: "মিসেস" },
      ing: { en: "missing", bn: "মিসিং" }
    }
  },
  {
    word: "mistake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to be wrong about or misinterpret something",
    meaningBn: "ভুল করা বা ভুল বোঝা",
    forms: {
      base: { en: "mistake", bn: "মিসটেক" },
      past: { en: "mistook", bn: "মিসটুক" },
      participle: { en: "mistaken", bn: "মিসটেকেন" },
      third: { en: "mistakes", bn: "মিসটেকস" },
      ing: { en: "mistaking", bn: "মিসটেকিং" }
    }
  },
  {
    word: "misuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to use something in the wrong way or for the wrong purpose",
    meaningBn: "অপব্যবহার করা",
    forms: {
      base: { en: "misuse", bn: "মিসইউজ" },
      past: { en: "misused", bn: "মিসইউজড" },
      participle: { en: "misused", bn: "মিসইউজড" },
      third: { en: "misuses", bn: "মিসইউজেস" },
      ing: { en: "misusing", bn: "মিসইউজিং" }
    }
  },
  {
    word: "mix",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to combine or put together to form one substance or mass",
    meaningBn: "মেশানো বা মিশ্রিত করা",
    forms: {
      base: { en: "mix", bn: "মিক্স" },
      past: { en: "mixed", bn: "মিক্সড" },
      participle: { en: "mixed", bn: "মিক্সড" },
      third: { en: "mixes", bn: "মিক্সেস" },
      ing: { en: "mixing", bn: "মিক্সিং" }
    }
  },
  {
    word: "moan",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a long, low sound expressing physical or mental suffering",
    meaningBn: "আর্তনাদ করা বা গোঙানো",
    forms: {
      base: { en: "moan", bn: "মোন" },
      past: { en: "moaned", bn: "মোনড" },
      participle: { en: "moaned", bn: "মোনড" },
      third: { en: "moans", bn: "মোনস" },
      ing: { en: "moaning", bn: "মোনিং" }
    }
  },
  {
    word: "modify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make partial or minor changes to something",
    meaningBn: "পরিবর্তন বা পরিমার্জন করা",
    forms: {
      base: { en: "modify", bn: "মডিফাই" },
      past: { en: "modified", bn: "মডিফাইড" },
      participle: { en: "modified", bn: "মডিফাইড" },
      third: { en: "modifies", bn: "মডিফাইজ" },
      ing: { en: "modifying", bn: "মডিফাইং" }
    }
  },
  {
    word: "moo",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make the characteristic deep vocal sound of a cow",
    meaningBn: "হাম্বা রব করা",
    forms: {
      base: { en: "moo", bn: "মু" },
      past: { en: "mooed", bn: "মুড" },
      participle: { en: "mooed", bn: "মুড" },
      third: { en: "moos", bn: "মুজ" },
      ing: { en: "mooing", bn: "মুইং" }
    }
  },
  {
    word: "motivate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to provide someone with a reason for doing something",
    meaningBn: "অনুপ্রাণিত করা বা উৎসাহ দেওয়া",
    forms: {
      base: { en: "motivate", bn: "মোটিভেট" },
      past: { en: "motivated", bn: "মোটিভেটেড" },
      participle: { en: "motivated", bn: "মোটিভেটেড" },
      third: { en: "motivates", bn: "মোটিভেটস" },
      ing: { en: "motivating", bn: "মোটিভেটিং" }
    }
  },
  {
    word: "mould",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to form an object out of malleable material",
    meaningBn: "ছাঁচে ঢালা বা গড়ে তোলা",
    forms: {
      base: { en: "mould", bn: "মোল্ড" },
      past: { en: "moulded", bn: "মোল্ডেড" },
      participle: { en: "moulded", bn: "মোল্ডেড" },
      third: { en: "moulds", bn: "মোল্ডস" },
      ing: { en: "moulding", bn: "মোল্ডিং" }
    }
  },
  {
    word: "moult",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shed old feathers, hair, or skin to make way for a new growth",
    meaningBn: "পালক বা খোলস বদলানো",
    forms: {
      base: { en: "moult", bn: "মোল্ট" },
      past: { en: "moulted", bn: "মোল্টেড" },
      participle: { en: "moulted", bn: "মোল্টেড" },
      third: { en: "moults", bn: "মোল্টস" },
      ing: { en: "moulting", bn: "মোল্টিং" }
    }
  },
  {
    word: "move",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go in a specified direction or manner; change position",
    meaningBn: "নড়াচড়া করা বা স্থান পরিবর্তন করা",
    forms: {
      base: { en: "move", bn: "মুভ" },
      past: { en: "moved", bn: "মুভড" },
      participle: { en: "moved", bn: "মুভড" },
      third: { en: "moves", bn: "মুভস" },
      ing: { en: "moving", bn: "মুভিং" }
    }
  },
  {
    word: "mow",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to cut down grass or crops with a machine or scythe",
    meaningBn: "ঘাস বা ফসল কাটা",
    forms: {
      base: { en: "mow", bn: "মো" },
      past: { en: "mowed", bn: "মোড" },
      participle: { en: "mown", bn: "মোন" },
      third: { en: "mows", bn: "মোজ" },
      ing: { en: "mowing", bn: "মোয়িং" }
    }
  },
  {
    word: "multiply",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to obtain from a number another that contains the first a specified number of times",
    meaningBn: "গুণ করা বা সংখ্যায় বৃদ্ধি পাওয়া",
    forms: {
      base: { en: "multiply", bn: "মাল্টিপ্লাই" },
      past: { en: "multiplied", bn: "মাল্টিপ্লাইড" },
      participle: { en: "multiplied", bn: "মাল্টিপ্লাইড" },
      third: { en: "multiplies", bn: "মাল্টিপ্লাইজ" },
      ing: { en: "multiplying", bn: "মাল্টিপ্লাইং" }
    }
  },
  {
    word: "murmur",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to say something in a low, soft, or indistinct voice",
    meaningBn: "বিড়বিড় করা বা ফিসফিস করে বলা",
    forms: {
      base: { en: "murmur", bn: "মারমার" },
      past: { en: "murmured", bn: "মারমার্ড" },
      participle: { en: "murmured", bn: "মারমার্ড" },
      third: { en: "murmurs", bn: "মারমার্স" },
      ing: { en: "murmuring", bn: "মারমারিং" }
    }
  },
   // === N ===
  {
    word: "nail",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fasten something with a nail or nails",
    meaningBn: "পেরেক মারা বা আটকে দেওয়া",
    forms: {
      base: { en: "nail", bn: "নেইল" },
      past: { en: "nailed", bn: "নেইলড" },
      participle: { en: "nailed", bn: "নেইলড" },
      third: { en: "nails", bn: "নেইলস" },
      ing: { en: "nailing", bn: "নেইলিং" }
    }
  },
  {
    word: "nap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to sleep lightly or briefly, especially during the day",
    meaningBn: "হালকা ঘুম দেওয়া বা ঝিমানো",
    forms: {
      base: { en: "nap", bn: "ন্যাপ" },
      past: { en: "napped", bn: "ন্যাপড" },
      participle: { en: "napped", bn: "ন্যাপড" },
      third: { en: "naps", bn: "ন্যাপস" },
      ing: { en: "napping", bn: "ন্যাপিং" }
    }
  },
  {
    word: "neglect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fail to care for properly or pay attention to",
    meaningBn: "অবহেলা করা বা উপেক্ষা করা",
    forms: {
      base: { en: "neglect", bn: "নেগলেক্ট" },
      past: { en: "neglected", bn: "নেগলেক্টেড" },
      participle: { en: "neglected", bn: "নেগলেক্টেড" },
      third: { en: "neglects", bn: "নেগলেক্টস" },
      ing: { en: "neglecting", bn: "নেগলেক্টিং" }
    }
  },
  {
    word: "need",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to require something because it is essential",
    meaningBn: "প্রয়োজন হওয়া বা দরকার হওয়া",
    forms: {
      base: { en: "need", bn: "নিড" },
      past: { en: "needed", bn: "নিডেড" },
      participle: { en: "needed", bn: "নিডেড" },
      third: { en: "needs", bn: "নিডস" },
      ing: { en: "needing", bn: "নিডিং" }
    }
  },
  {
    word: "nip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pinch, squeeze, or bite sharply",
    meaningBn: "চিমটি কাটা বা হালকা কামড় দেওয়া",
    forms: {
      base: { en: "nip", bn: "নিপ" },
      past: { en: "nipped", bn: "নিপড" },
      participle: { en: "nipped", bn: "নিপড" },
      third: { en: "nips", bn: "নিপস" },
      ing: { en: "nipping", bn: "নিপিং" }
    }
  },
  {
    word: "nod",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to lower and raise one's head slightly in agreement or greeting",
    meaningBn: "মাথা নাড়ানো বা সম্মতি জানানো",
    forms: {
      base: { en: "nod", bn: "নড" },
      past: { en: "nodded", bn: "নডেড" },
      participle: { en: "nodded", bn: "নডেড" },
      third: { en: "nods", bn: "নডস" },
      ing: { en: "nodding", bn: "নডিং" }
    }
  },
  {
    word: "note",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to notice or pay particular attention to; write down",
    meaningBn: "লক্ষ্য করা বা লিখে রাখা",
    forms: {
      base: { en: "note", bn: "নোট" },
      past: { en: "noted", bn: "নোটেড" },
      participle: { en: "noted", bn: "নোটেড" },
      third: { en: "notes", bn: "নোটস" },
      ing: { en: "noting", bn: "নোটিং" }
    }
  },
  {
    word: "notice",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become aware of or observe something",
    meaningBn: "লক্ষ্য করা বা নজরে আসা",
    forms: {
      base: { en: "notice", bn: "নোটিস" },
      past: { en: "noticed", bn: "নোটিসড" },
      participle: { en: "noticed", bn: "নোটিসড" },
      third: { en: "notices", bn: "নোটিসেস" },
      ing: { en: "noticing", bn: "নোটিসিং" }
    }
  },
  {
    word: "notify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to inform someone of something, typically in a formal or official manner",
    meaningBn: "জানানো বা বিজ্ঞপ্তি দেওয়া",
    forms: {
      base: { en: "notify", bn: "নোটিফাই" },
      past: { en: "notified", bn: "নোটিফাইড" },
      participle: { en: "notified", bn: "নোটিফাইড" },
      third: { en: "notifies", bn: "নোটিফাইজ" },
      ing: { en: "notifying", bn: "নোটিফাইং" }
    }
  },
  {
    word: "nourish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to provide with the food or other substances necessary for growth and health",
    meaningBn: "পুষ্টি জোগানো বা লালন-পালন করা",
    forms: {
      base: { en: "nourish", bn: "নারিশ" },
      past: { en: "nourished", bn: "নারিশড" },
      participle: { en: "nourished", bn: "নারিশড" },
      third: { en: "nourishes", bn: "নারিশেস" },
      ing: { en: "nourishing", bn: "নারিশিং" }
    }
  },
  {
    word: "nurse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give medical and other attention to a sick person",
    meaningBn: "সেবা করা বা শুশ্রূষা করা",
    forms: {
      base: { en: "nurse", bn: "নার্স" },
      past: { en: "nursed", bn: "নার্সড" },
      participle: { en: "nursed", bn: "নার্সড" },
      third: { en: "nurses", bn: "নার্সেস" },
      ing: { en: "nursing", bn: "নার্সিং" }
    }
  },
  // === O ===
  {
    word: "obey",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to comply with the command, direction, or request of a person or law",
    meaningBn: "মান্য করা বা আদেশ পালন করা",
    forms: {
      base: { en: "obey", bn: "ওবে" },
      past: { en: "obeyed", bn: "ওবেইড" },
      participle: { en: "obeyed", bn: "ওবেইড" },
      third: { en: "obeys", bn: "ওবেজ" },
      ing: { en: "obeying", bn: "ওবেয়িং" }
    }
  },
  {
    word: "oblige",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone legally or morally bound to an action or course of action",
    meaningBn: "বাধ্য করা বা বাধিত করা",
    forms: {
      base: { en: "oblige", bn: "অবলাইজ" },
      past: { en: "obliged", bn: "অবলাইজড" },
      participle: { en: "obliged", bn: "অবলাইজড" },
      third: { en: "obliges", bn: "অবলাইজেস" },
      ing: { en: "obliging", bn: "অবলাইজিং" }
    }
  },
  {
    word: "observe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to notice or perceive something and register it as being significant",
    meaningBn: "পর্যবেক্ষণ করা বা পালন করা",
    forms: {
      base: { en: "observe", bn: "অবজার্ভ" },
      past: { en: "observed", bn: "অবজার্ভড" },
      participle: { en: "observed", bn: "অবজার্ভড" },
      third: { en: "observes", bn: "অবজার্ভস" },
      ing: { en: "observing", bn: "অবজার্ভিং" }
    }
  },
  {
    word: "obstruct",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to block an opening, path, road, etc.; be or get in the way of",
    meaningBn: "বাধা দেওয়া বা পথ রোধ করা",
    forms: {
      base: { en: "obstruct", bn: "অবস্ট্রাক্ট" },
      past: { en: "obstructed", bn: "অবস্ট্রাক্টেড" },
      participle: { en: "obstructed", bn: "অবস্ট্রাক্টেড" },
      third: { en: "obstructs", bn: "অবস্ট্রাক্টস" },
      ing: { en: "obstructing", bn: "অবস্ট্রাক্টিং" }
    }
  },
  {
    word: "obtain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to get, acquire, or secure something",
    meaningBn: "অর্জন করা বা লাভ করা",
    forms: {
      base: { en: "obtain", bn: "অবটেইন" },
      past: { en: "obtained", bn: "অবটেইন্ড" },
      participle: { en: "obtained", bn: "অবটেইন্ড" },
      third: { en: "obtains", bn: "অবটেইনস" },
      ing: { en: "obtaining", bn: "অবটেইনিং" }
    }
  },
  {
    word: "occupy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to reside or have one's place of business in; fill or take up space or time",
    meaningBn: "দখল করা বা অধিকার করে থাকা",
    forms: {
      base: { en: "occupy", bn: "অকুপাই" },
      past: { en: "occupied", bn: "অকুপাইড" },
      participle: { en: "occupied", bn: "অকুপাইড" },
      third: { en: "occupies", bn: "অকুপাইজ" },
      ing: { en: "occupying", bn: "অকুপাইং" }
    }
  },
  {
    word: "occur",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to happen or take place",
    meaningBn: "ঘটা বা সংঘটিত হওয়া",
    forms: {
      base: { en: "occur", bn: "অকার" },
      past: { en: "occurred", bn: "অকার্ড" },
      participle: { en: "occurred", bn: "অকার্ড" },
      third: { en: "occurs", bn: "অকার্স" },
      ing: { en: "occurring", bn: "অকারিং" }
    }
  },
  {
    word: "offer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to present or proffer something for someone to accept or reject",
    meaningBn: "প্রস্তাব দেওয়া বা নিবেদন করা",
    forms: {
      base: { en: "offer", bn: "অফার" },
      past: { en: "offered", bn: "অফার্ড" },
      participle: { en: "offered", bn: "অফার্ড" },
      third: { en: "offers", bn: "অফার্স" },
      ing: { en: "offering", bn: "অফারিং" }
    }
  },
  {
    word: "offset",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to counteract something by having an equal and opposite force or effect",
    meaningBn: "ক্ষতিপূরণ করা বা সমতা বিধান করা",
    forms: {
      base: { en: "offset", bn: "অফসেট" },
      past: { en: "offset", bn: "অফসেট" },
      participle: { en: "offset", bn: "অফসেট" },
      third: { en: "offsets", bn: "অফসেটস" },
      ing: { en: "offsetting", bn: "অফসেটিং" }
    }
  },
  {
    word: "omit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to leave out or exclude someone or something, either intentionally or forgetfully",
    meaningBn: "বাদ দেওয়া বা বর্জন করা",
    forms: {
      base: { en: "omit", bn: "অমিট" },
      past: { en: "omitted", bn: "অমিটেড" },
      participle: { en: "omitted", bn: "অমিটেড" },
      third: { en: "omits", bn: "অমিটস" },
      ing: { en: "omitting", bn: "অমিটিং" }
    }
  },
  {
    word: "ooze",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to slowly trickle or seep out of something",
    meaningBn: "চুঁইয়ে পড়া বা ক্ষরিত হওয়া",
    forms: {
      base: { en: "ooze", bn: "উজ" },
      past: { en: "oozed", bn: "উজড" },
      participle: { en: "oozed", bn: "উজড" },
      third: { en: "oozes", bn: "উজেস" },
      ing: { en: "oozing", bn: "উজিং" }
    }
  },
  {
    word: "operate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to control the functioning of a machine, process, or system",
    meaningBn: "পরিচালনা করা বা চালানো",
    forms: {
      base: { en: "operate", bn: "অপারেট" },
      past: { en: "operated", bn: "অপারেটেড" },
      participle: { en: "operated", bn: "অপারেটেড" },
      third: { en: "operates", bn: "অপারেটস" },
      ing: { en: "operating", bn: "অপারেটিং" }
    }
  },
  {
    word: "open",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move a door or cover so it is not closed",
    meaningBn: "খোলা বা উন্মুক্ত করা",
    forms: {
      base: { en: "open", bn: "ও-পেন" },
      past: { en: "opened", bn: "ও-পেনড" },
      participle: { en: "opened", bn: "ও-পেনড" },
      third: { en: "opens", bn: "ও-পেনস" },
      ing: { en: "opening", bn: "ও-পেনিং" }
    }
  },
  {
    word: "opine",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to hold and state as one's opinion",
    meaningBn: "মতামত প্রকাশ করা",
    forms: {
      base: { en: "opine", bn: "ওপাইন" },
      past: { en: "opined", bn: "ওপাইন্ড" },
      participle: { en: "opined", bn: "ওপাইন্ড" },
      third: { en: "opines", bn: "ওপাইনস" },
      ing: { en: "opining", bn: "ওপাইনিং" }
    }
  },
  {
    word: "oppress",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep someone in subjection and hardship, especially by the unjust exercise of authority",
    meaningBn: "নির্যাতন বা নিপীড়ন করা",
    forms: {
      base: { en: "oppress", bn: "অপ্রেস" },
      past: { en: "oppressed", bn: "অপ্রেসড" },
      participle: { en: "oppressed", bn: "অপ্রেসড" },
      third: { en: "oppresses", bn: "অপ্রেসেস" },
      ing: { en: "oppressing", bn: "অপ্রেসিং" }
    }
  },
  {
    word: "opt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a choice from a range of possibilities",
    meaningBn: "বেছে নেওয়া বা পছন্দ করা",
    forms: {
      base: { en: "opt", bn: "অপ্ট" },
      past: { en: "opted", bn: "অপ্টেড" },
      participle: { en: "opted", bn: "অপ্টেড" },
      third: { en: "opts", bn: "অপ্টস" },
      ing: { en: "opting", bn: "অপ্টিং" }
    }
  },
  {
    word: "optimise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make the best or most effective use of a situation, opportunity, or resource",
    meaningBn: "সর্বোত্তম ব্যবহার করা বা অনুকূল করা",
    forms: {
      base: { en: "optimise", bn: "অপ্টিমাইজ" },
      past: { en: "optimised", bn: "অপ্টিমাইজড" },
      participle: { en: "optimised", bn: "অপ্টিমাইজড" },
      third: { en: "optimises", bn: "অপ্টিমাইজেস" },
      ing: { en: "optimising", bn: "অপ্টিমাইজিং" }
    }
  },
  {
    word: "order",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give an authoritative direction or instruction to do something",
    meaningBn: "আদেশ দেওয়া বা ফরমায়েশ করা",
    forms: {
      base: { en: "order", bn: "অর্ডার" },
      past: { en: "ordered", bn: "অর্ডার্ড" },
      participle: { en: "ordered", bn: "অর্ডার্ড" },
      third: { en: "orders", bn: "অর্ডার্স" },
      ing: { en: "ordering", bn: "অর্ডারিং" }
    }
  },
  {
    word: "organise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange into a structured whole; order",
    meaningBn: "সংগঠিত করা বা আয়োজন করা",
    forms: {
      base: { en: "organise", bn: "অর্গানাইজ" },
      past: { en: "organised", bn: "অর্গানাইজড" },
      participle: { en: "organised", bn: "অর্গানাইজড" },
      third: { en: "organises", bn: "অর্গানাইজেস" },
      ing: { en: "organising", bn: "অর্গানাইজিং" }
    }
  },
  {
    word: "originate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have a specified beginning; initiate",
    meaningBn: "উৎপত্তি হওয়া বা শুরু হওয়া",
    forms: {
      base: { en: "originate", bn: "অরিজিনেট" },
      past: { en: "originated", bn: "অরিজিনেটেড" },
      participle: { en: "originated", bn: "অরিজিনেটেড" },
      third: { en: "originates", bn: "অরিজিনেটস" },
      ing: { en: "originating", bn: "অরিজিনেটিং" }
    }
  },
  {
    word: "output",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to produce, deliver, or supply data or goods",
    meaningBn: "উৎপাদন করা বা ফলাফল প্রদান করা",
    forms: {
      base: { en: "output", bn: "আউটপুট" },
      past: { en: "output", bn: "আউটপুট" },
      participle: { en: "output", bn: "আউটপুট" },
      third: { en: "outputs", bn: "আউটপুটস" },
      ing: { en: "outputting", bn: "আউটপুটিং" }
    }
  },
    {
    word: "overflow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to flow over the brim of a container or area",
    meaningBn: "উপচে পড়া বা প্লাবিত হওয়া",
    forms: {
      base: { en: "overflow", bn: "ওভারফ্লো" },
      past: { en: "overflowed", bn: "ওভারফ্লোড" },
      participle: { en: "overflowed", bn: "ওভারফ্লোড" },
      third: { en: "overflows", bn: "ওভারফ্লোজ" },
      ing: { en: "overflowing", bn: "ওভারফ্লোয়িং" }
    }
  },
  {
    word: "overtake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to catch up with and pass while traveling in the same direction",
    meaningBn: "ছাড়িয়ে যাওয়া বা অতিক্রম করা",
    forms: {
      base: { en: "overtake", bn: "ওভারটেক" },
      past: { en: "overtook", bn: "ওভারটুক" },
      participle: { en: "overtaken", bn: "ওভারটেকেন" },
      third: { en: "overtakes", bn: "ওভারটেকস" },
      ing: { en: "overtaking", bn: "ওভারটেকিং" }
    }
  },
  {
    word: "owe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have an obligation to pay or repay something in return for something received",
    meaningBn: "ঋণী থাকা বা দেনা থাকা",
    forms: {
      base: { en: "owe", bn: "ও" },
      past: { en: "owed", bn: "ওড" },
      participle: { en: "owed", bn: "ওড" },
      third: { en: "owes", bn: "ওজ" },
      ing: { en: "owing", bn: "ওইং" }
    }
  },
  {
    word: "own",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have something as one's own; possess",
    meaningBn: "মালিক হওয়া বা অধিকারী হওয়া",
    forms: {
      base: { en: "own", bn: "ওন" },
      past: { en: "owned", bn: "ওনড" },
      participle: { en: "owned", bn: "ওনড" },
      third: { en: "owns", bn: "ওনস" },
      ing: { en: "owning", bn: "ওনিং" }
    }
  },
  {
    word: "overcome",
    type: "irregular",
    pattern: "v1-v3-same",
    patternLabel: "Base = Past participle",
    meaningEn: "to succeed in dealing with a problem or difficulty",
    meaningBn: "জয় করা বা কাটিয়ে ওঠা",
    forms: {
      base: { en: "overcome", bn: "ওভারকাম" },
      past: { en: "overcame", bn: "ওভারকেম" },
      participle: { en: "overcome", bn: "ওভারকাম" },
      third: { en: "overcomes", bn: "ওভারকামস" },
      ing: { en: "overcoming", bn: "ওভারকামিং" }
    }
  },
  // === P ===
  {
    word: "pacify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to quell the anger, agitation, or excitement of someone",
    meaningBn: "শান্ত করা বা প্রশমিত করা",
    forms: {
      base: { en: "pacify", bn: "প্যাসিফাই" },
      past: { en: "pacified", bn: "প্যাসিফাইড" },
      participle: { en: "pacified", bn: "প্যাসিফাইড" },
      third: { en: "pacifies", bn: "প্যাসিফাইজ" },
      ing: { en: "pacifying", bn: "প্যাসিফাইং" }
    }
  },
  {
    word: "paint",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cover the surface of something with paint",
    meaningBn: "রং করা বা ছবি আঁকা",
    forms: {
      base: { en: "paint", bn: "পেইন্ট" },
      past: { en: "painted", bn: "পেইন্টেড" },
      participle: { en: "painted", bn: "পেইন্টেড" },
      third: { en: "paints", bn: "পেইন্টস" },
      ing: { en: "painting", bn: "পেইন্টিং" }
    }
  },
  {
    word: "pardon",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to forgive or excuse a person, error, or offense",
    meaningBn: "ক্ষমা করা বা মাফ করা",
    forms: {
      base: { en: "pardon", bn: "পার্ডন" },
      past: { en: "pardoned", bn: "পার্ডনড" },
      participle: { en: "pardoned", bn: "পার্ডনড" },
      third: { en: "pardons", bn: "পার্ডনস" },
      ing: { en: "pardoning", bn: "পার্ডনিং" }
    }
  },
  {
    word: "part",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move away from each other; divide or separate",
    meaningBn: "আলাদা হওয়া বা বিদায় নেওয়া",
    forms: {
      base: { en: "part", bn: "পার্ট" },
      past: { en: "parted", bn: "পার্টেড" },
      participle: { en: "parted", bn: "পার্টেড" },
      third: { en: "parts", bn: "পার্টস" },
      ing: { en: "parting", bn: "পার্টিং" }
    }
  },
  {
    word: "partake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to eat or drink something; join in an activity",
    meaningBn: "অংশগ্রহণ করা বা আহার করা",
    forms: {
      base: { en: "partake", bn: "পারটেক" },
      past: { en: "partook", bn: "পারটুক" },
      participle: { en: "partaken", bn: "পারটেকেন" },
      third: { en: "partakes", bn: "পারটেকস" },
      ing: { en: "partaking", bn: "পারটেকিং" }
    }
  },
  {
    word: "participate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take part in an action or endeavor",
    meaningBn: "অংশগ্রহণ করা বা যোগ দেওয়া",
    forms: {
      base: { en: "participate", bn: "পার্টিসিপেট" },
      past: { en: "participated", bn: "পার্টিসিপেটেড" },
      participle: { en: "participated", bn: "পার্টিসিপেটেড" },
      third: { en: "participates", bn: "পার্টিসিপেটস" },
      ing: { en: "participating", bn: "পার্টিসিপেটিং" }
    }
  },
  {
    word: "pass",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or cause to move in a specified direction; succeed in an exam",
    meaningBn: "অতিক্রম করা বা উত্তীর্ণ হওয়া",
    forms: {
      base: { en: "pass", bn: "পাস" },
      past: { en: "passed", bn: "পাসড" },
      participle: { en: "passed", bn: "পাসড" },
      third: { en: "passes", bn: "পাসেস" },
      ing: { en: "passing", bn: "পাসিং" }
    }
  },
  {
    word: "paste",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to coat or stick something with paste or glue",
    meaningBn: "আঠা দিয়ে লাগানো বা সাঁটা",
    forms: {
      base: { en: "paste", bn: "পেস্ট" },
      past: { en: "pasted", bn: "পেস্টেড" },
      participle: { en: "pasted", bn: "পেস্টেড" },
      third: { en: "pastes", bn: "পেস্টস" },
      ing: { en: "pasting", bn: "পেস্টিং" }
    }
  },
  {
    word: "pat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to touch quickly and gently with the flat of the hand",
    meaningBn: "চাপড়ানো বা আদর করে হাত বোলানো",
    forms: {
      base: { en: "pat", bn: "প্যাট" },
      past: { en: "patted", bn: "প্যাটেড" },
      participle: { en: "patted", bn: "প্যাটেড" },
      third: { en: "pats", bn: "প্যাটস" },
      ing: { en: "patting", bn: "প্যাটিং" }
    }
  },
  {
    word: "patch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to mend or strengthen a hole or weak spot with a piece of material",
    meaningBn: "তালি দেওয়া বা জোড়াতালি লাগানো",
    forms: {
      base: { en: "patch", bn: "প্যাচ" },
      past: { en: "patched", bn: "প্যাচড" },
      participle: { en: "patched", bn: "প্যাচড" },
      third: { en: "patches", bn: "প্যাচেস" },
      ing: { en: "patching", bn: "প্যাচিং" }
    }
  },
  {
    word: "pause",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to interrupt action or speech briefly",
    meaningBn: "সাময়িক বিরতি নেওয়া বা থামা",
    forms: {
      base: { en: "pause", bn: "পজ" },
      past: { en: "paused", bn: "পজড" },
      participle: { en: "paused", bn: "পজড" },
      third: { en: "pauses", bn: "পজেস" },
      ing: { en: "pausing", bn: "পজিং" }
    }
  },
  {
    word: "pay",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to give someone money that is due for work done or goods received",
    meaningBn: "পরিশোধ করা বা টাকা দেওয়া",
    forms: {
      base: { en: "pay", bn: "পে" },
      past: { en: "paid", bn: "পেইড" },
      participle: { en: "paid", bn: "পেইড" },
      third: { en: "pays", bn: "পেজ" },
      ing: { en: "paying", bn: "পেয়িং" }
    }
  },
  {
    word: "peep",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look quickly and furtively at something, especially through a narrow opening",
    meaningBn: "উঁকি দেওয়া বা উঁকি মেরে দেখা",
    forms: {
      base: { en: "peep", bn: "পিপ" },
      past: { en: "peeped", bn: "পিপড" },
      participle: { en: "peeped", bn: "পিপড" },
      third: { en: "peeps", bn: "পিপস" },
      ing: { en: "peeping", bn: "পিপিং" }
    }
  },
  {
    word: "perish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to suffer death, typically in a violent, sudden, or untimely way",
    meaningBn: "ধ্বংস হওয়া বা মারা যাওয়া",
    forms: {
      base: { en: "perish", bn: "পেরিশ" },
      past: { en: "perished", bn: "পেরিশড" },
      participle: { en: "perished", bn: "পেরিশড" },
      third: { en: "perishes", bn: "পেরিশেস" },
      ing: { en: "perishing", bn: "পেরিশিং" }
    }
  },
  {
    word: "permit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give authorization or consent to someone to do something",
    meaningBn: "অনুমতি দেওয়া",
    forms: {
      base: { en: "permit", bn: "পারমিট" },
      past: { en: "permitted", bn: "পারমিটেড" },
      participle: { en: "permitted", bn: "পারমিটেড" },
      third: { en: "permits", bn: "পারমিটস" },
      ing: { en: "permitting", bn: "পারমিটিং" }
    }
  },
  {
    word: "persuade",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause someone to do something through reasoning or argument",
    meaningBn: "প্ররোচিত করা বা রাজি করানো",
    forms: {
      base: { en: "persuade", bn: "পারসুয়েড" },
      past: { en: "persuaded", bn: "পারসুয়েডেড" },
      participle: { en: "persuaded", bn: "পারসুয়েডেড" },
      third: { en: "persuades", bn: "পারসুয়েডস" },
      ing: { en: "persuading", bn: "পারসুয়েডিং" }
    }
  },
  {
    word: "phone",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to call someone on the telephone",
    meaningBn: "ফোন করা",
    forms: {
      base: { en: "phone", bn: "ফোন" },
      past: { en: "phoned", bn: "ফোনড" },
      participle: { en: "phoned", bn: "ফোনড" },
      third: { en: "phones", bn: "ফোনস" },
      ing: { en: "phoning", bn: "ফোনিং" }
    }
  },
  {
    word: "pick",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take hold of and remove from a place; choose",
    meaningBn: "তোলা বা বেছে নেওয়া",
    forms: {
      base: { en: "pick", bn: "পিক" },
      past: { en: "picked", bn: "পিকড" },
      participle: { en: "picked", bn: "পিকড" },
      third: { en: "picks", bn: "পিকস" },
      ing: { en: "picking", bn: "পিকিং" }
    }
  },
  {
    word: "place",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put in a particular position",
    meaningBn: "স্থাপন করা বা রাখা",
    forms: {
      base: { en: "place", bn: "প্লেস" },
      past: { en: "placed", bn: "প্লেসড" },
      participle: { en: "placed", bn: "প্লেসড" },
      third: { en: "places", bn: "প্লেসেস" },
      ing: { en: "placing", bn: "প্লেসিং" }
    }
  },
  {
    word: "plan",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to decide on and arrange in advance",
    meaningBn: "পরিকল্পনা করা",
    forms: {
      base: { en: "plan", bn: "প্ল্যান" },
      past: { en: "planned", bn: "প্ল্যানড" },
      participle: { en: "planned", bn: "প্ল্যানড" },
      third: { en: "plans", bn: "প্ল্যানস" },
      ing: { en: "planning", bn: "প্ল্যানিং" }
    }
  },
  {
    word: "play",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to engage in activity for enjoyment",
    meaningBn: "খেলা করা",
    forms: {
      base: { en: "play", bn: "প্লে" },
      past: { en: "played", bn: "প্লেড" },
      participle: { en: "played", bn: "প্লেড" },
      third: { en: "plays", bn: "প্লেস" },
      ing: { en: "playing", bn: "প্লেয়িং" }
    }
  },
    {
    word: "plead",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to make an emotional appeal or argue a case in court",
    meaningBn: "মিনতি করা বা ওকালতি করা",
    forms: {
      base: { en: "plead", bn: "প্লিড" },
      past: { en: "pled", bn: "প্লেড" },
      participle: { en: "pled", bn: "প্লেড" },
      third: { en: "pleads", bn: "প্লিডস" },
      ing: { en: "pleading", bn: "প্লিডিং" }
    }
  },
  {
    word: "please",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause to feel happy and satisfied",
    meaningBn: "খুশি করা বা সন্তুষ্ট করা",
    forms: {
      base: { en: "please", bn: "প্লিজ" },
      past: { en: "pleased", bn: "প্লিজড" },
      participle: { en: "pleased", bn: "প্লিজড" },
      third: { en: "pleases", bn: "প্লিজেস" },
      ing: { en: "pleasing", bn: "প্লিজিং" }
    }
  },
  {
    word: "plod",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to walk doggedly and slowly with heavy steps",
    meaningBn: "ধীরে ও ভারী পায়ে হাঁটা বা একঘেয়ে কাজ করা",
    forms: {
      base: { en: "plod", bn: "প্লড" },
      past: { en: "plodded", bn: "প্লডেড" },
      participle: { en: "plodded", bn: "প্লডেড" },
      third: { en: "plods", bn: "প্লডস" },
      ing: { en: "plodding", bn: "প্লডিং" }
    }
  },
  {
    word: "plot",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to secretly make plans to carry out an illegal or harmful action",
    meaningBn: "চক্রান্ত করা বা নকশা আঁকা",
    forms: {
      base: { en: "plot", bn: "প্লট" },
      past: { en: "plotted", bn: "প্লটেড" },
      participle: { en: "plotted", bn: "প্লটেড" },
      third: { en: "plots", bn: "প্লটস" },
      ing: { en: "plotting", bn: "প্লটিং" }
    }
  },
  {
    word: "pluck",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take hold of something and quickly remove it from its place",
    meaningBn: "ছিঁড়ে তোলা বা উপড়ে ফেলা",
    forms: {
      base: { en: "pluck", bn: "প্লাক" },
      past: { en: "plucked", bn: "প্লাকড" },
      participle: { en: "plucked", bn: "প্লাকড" },
      third: { en: "plucks", bn: "প্লাকস" },
      ing: { en: "plucking", bn: "প্লাকিং" }
    }
  },
  {
    word: "ply",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to work steadily with a tool; travel regularly over a route",
    meaningBn: "যাতায়াত করা বা চালানো",
    forms: {
      base: { en: "ply", bn: "প্লাই" },
      past: { en: "plied", bn: "প্লাইড" },
      participle: { en: "plied", bn: "প্লাইড" },
      third: { en: "plies", bn: "প্লাইজ" },
      ing: { en: "plying", bn: "প্লাইং" }
    }
  },
  {
    word: "point",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to direct someone's attention toward something by extending one's finger",
    meaningBn: "নির্দেশ করা বা আঙুল দিয়ে দেখানো",
    forms: {
      base: { en: "point", bn: "পয়েন্ট" },
      past: { en: "pointed", bn: "পয়েন্টেড" },
      participle: { en: "pointed", bn: "পয়েন্টেড" },
      third: { en: "points", bn: "পয়েন্টস" },
      ing: { en: "pointing", bn: "পয়েন্টিং" }
    }
  },
  {
    word: "polish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make the surface of something smooth and shiny by rubbing it",
    meaningBn: "পালিশ করা বা চকচকে করা",
    forms: {
      base: { en: "polish", bn: "পলিশ" },
      past: { en: "polished", bn: "পলিশড" },
      participle: { en: "polished", bn: "পলিশড" },
      third: { en: "polishes", bn: "পলিশেস" },
      ing: { en: "polishing", bn: "পলিশিং" }
    }
  },
  {
    word: "pollute",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to contaminate water, air, or a place with harmful substances",
    meaningBn: "দূষিত করা",
    forms: {
      base: { en: "pollute", bn: "পলিউট" },
      past: { en: "polluted", bn: "পলিউটেড" },
      participle: { en: "polluted", bn: "পলিউটেড" },
      third: { en: "pollutes", bn: "পলিউটস" },
      ing: { en: "polluting", bn: "পলিউটিং" }
    }
  },
  {
    word: "ponder",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to think about something carefully before making a decision",
    meaningBn: "গভীরভাবে চিন্তা করা বা ভাবা",
    forms: {
      base: { en: "ponder", bn: "পন্ডার" },
      past: { en: "pondered", bn: "পন্ডার্ড" },
      participle: { en: "pondered", bn: "পন্ডার্ড" },
      third: { en: "ponders", bn: "পন্ডার্স" },
      ing: { en: "pondering", bn: "পন্ডারিং" }
    }
  },
  {
    word: "pour",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to flow rapidly in a steady stream or cause a liquid to flow",
    meaningBn: "ঢালা বা বর্ষণ হওয়া",
    forms: {
      base: { en: "pour", bn: "পোর" },
      past: { en: "poured", bn: "পোর্ড" },
      participle: { en: "poured", bn: "পোর্ড" },
      third: { en: "pours", bn: "পোর্স" },
      ing: { en: "pouring", bn: "পোরিং" }
    }
  },
  {
    word: "pout",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to push one's lips forward as an expression of petulant annoyance",
    meaningBn: "ঠোঁট ফোলানো বা মুখ ভার করা",
    forms: {
      base: { en: "pout", bn: "পাউট" },
      past: { en: "pouted", bn: "পাউটেড" },
      participle: { en: "pouted", bn: "পাউটেড" },
      third: { en: "pouts", bn: "পাউটস" },
      ing: { en: "pouting", bn: "পাউটিং" }
    }
  },
  {
    word: "practise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to perform an activity or exercise a skill repeatedly to improve",
    meaningBn: "অনুশীলন করা বা চর্চা করা",
    forms: {
      base: { en: "practise", bn: "প্র্যাকটিস" },
      past: { en: "practised", bn: "প্র্যাকটিসড" },
      participle: { en: "practised", bn: "প্র্যাকটিসড" },
      third: { en: "practises", bn: "প্র্যাকটিসেস" },
      ing: { en: "practising", bn: "প্র্যাকটিসিং" }
    }
  },
  {
    word: "praise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express warm approval or admiration of someone or something",
    meaningBn: "প্রশংসা করা",
    forms: {
      base: { en: "praise", bn: "প্রেইজ" },
      past: { en: "praised", bn: "প্রেইজড" },
      participle: { en: "praised", bn: "প্রেইজড" },
      third: { en: "praises", bn: "প্রেইজেস" },
      ing: { en: "praising", bn: "প্রেইজিং" }
    }
  },
  {
    word: "pray",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to address a solemn request or expression of thanks to God",
    meaningBn: "প্রার্থনা করা বা দোয়া করা",
    forms: {
      base: { en: "pray", bn: "প্রে" },
      past: { en: "prayed", bn: "প্রেইড" },
      participle: { en: "prayed", bn: "প্রেইড" },
      third: { en: "prays", bn: "প্রেজ" },
      ing: { en: "praying", bn: "প্রেয়িং" }
    }
  },
  {
    word: "preach",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deliver a sermon or religious address to an assembled group",
    meaningBn: "ধর্মপ্রচার করা বা উপদেশ দেওয়া",
    forms: {
      base: { en: "preach", bn: "প্রিচ" },
      past: { en: "preached", bn: "প্রিচড" },
      participle: { en: "preached", bn: "প্রিচড" },
      third: { en: "preaches", bn: "প্রিচেস" },
      ing: { en: "preaching", bn: "প্রিচিং" }
    }
  },
  {
    word: "prefer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to like one thing or person better than another",
    meaningBn: "অধিকতর পছন্দ করা বা প্রাধান্য দেওয়া",
    forms: {
      base: { en: "prefer", bn: "প্রেফার" },
      past: { en: "preferred", bn: "প্রেফার্ড" },
      participle: { en: "preferred", bn: "প্রেফার্ড" },
      third: { en: "prefers", bn: "প্রেফার্স" },
      ing: { en: "preferring", bn: "প্রেফারিং" }
    }
  },
  {
    word: "prepare",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something ready for use or consideration",
    meaningBn: "প্রস্তুত করা বা তৈরি হওয়া",
    forms: {
      base: { en: "prepare", bn: "প্রিপেয়ার" },
      past: { en: "prepared", bn: "প্রিপেয়ার্ড" },
      participle: { en: "prepared", bn: "প্রিপেয়ার্ড" },
      third: { en: "prepares", bn: "প্রিপেয়ার্স" },
      ing: { en: "preparing", bn: "প্রিপেয়ারিং" }
    }
  },
  {
    word: "prescribe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to advise and authorize the use of a medicine or treatment",
    meaningBn: "ব্যবস্থাপত্র দেওয়া বা নির্দেশ দেওয়া",
    forms: {
      base: { en: "prescribe", bn: "প্রেসক্রাইব" },
      past: { en: "prescribed", bn: "প্রেসক্রাইবড" },
      participle: { en: "prescribed", bn: "প্রেসক্রাইবড" },
      third: { en: "prescribes", bn: "প্রেসক্রাইবস" },
      ing: { en: "prescribing", bn: "প্রেসক্রাইবিং" }
    }
  },
  {
    word: "present",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give or award formally or ceremonially; show or offer",
    meaningBn: "উপস্থাপন করা বা উপহার দেওয়া",
    forms: {
      base: { en: "present", bn: "প্রেজেন্ট" },
      past: { en: "presented", bn: "প্রেজেন্টেড" },
      participle: { en: "presented", bn: "প্রেজেন্টেড" },
      third: { en: "presents", bn: "প্রেজেন্টস" },
      ing: { en: "presenting", bn: "প্রেজেন্টিং" }
    }
  },
    {
    word: "preserve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to maintain something in its original or existing state",
    meaningBn: "সংরক্ষণ করা বা রক্ষা করা",
    forms: {
      base: { en: "preserve", bn: "প্রিজার্ভ" },
      past: { en: "preserved", bn: "প্রিজার্ভড" },
      participle: { en: "preserved", bn: "প্রিজার্ভড" },
      third: { en: "preserves", bn: "প্রিজার্ভস" },
      ing: { en: "preserving", bn: "প্রিজার্ভিং" }
    }
  },
  {
    word: "preset",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to set or adjust something in advance",
    meaningBn: "আগে থেকে ঠিক করে রাখা",
    forms: {
      base: { en: "preset", bn: "প্রিসেট" },
      past: { en: "preset", bn: "প্রিসেট" },
      participle: { en: "preset", bn: "প্রিসেট" },
      third: { en: "presets", bn: "প্রিসেটস" },
      ing: { en: "presetting", bn: "প্রিসেটিং" }
    }
  },
  {
    word: "preside",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be in the position of authority in a meeting or gathering",
    meaningBn: "সভাপতিত্ব করা বা পরিচালনা করা",
    forms: {
      base: { en: "preside", bn: "প্রিসাইড" },
      past: { en: "presided", bn: "প্রিসাইডেড" },
      participle: { en: "presided", bn: "প্রিসাইডেড" },
      third: { en: "presides", bn: "প্রিসাইডস" },
      ing: { en: "presiding", bn: "প্রিসাইডিং" }
    }
  },
  {
    word: "press",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or cause to move into a position of contact with something by exerting continuous physical force",
    meaningBn: "চাপ দেওয়া বা ইস্ত্রি করা",
    forms: {
      base: { en: "press", bn: "প্রেস" },
      past: { en: "pressed", bn: "প্রেসড" },
      participle: { en: "pressed", bn: "প্রেসড" },
      third: { en: "presses", bn: "প্রেসেস" },
      ing: { en: "pressing", bn: "প্রেসিং" }
    }
  },
  {
    word: "pretend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to speak and act so as to make it appear that something is the case when in fact it is not",
    meaningBn: "ভান করা বা ছলনা করা",
    forms: {
      base: { en: "pretend", bn: "প্রিটেন্ড" },
      past: { en: "pretended", bn: "প্রিটেন্ডেড" },
      participle: { en: "pretended", bn: "প্রিটেন্ডেড" },
      third: { en: "pretends", bn: "প্রিটেন্ডস" },
      ing: { en: "pretending", bn: "প্রিটেন্ডিং" }
    }
  },
  {
    word: "prevent",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep something from happening or arising",
    meaningBn: "প্রতিরোধ করা বা বাধা দেওয়া",
    forms: {
      base: { en: "prevent", bn: "প্রিভেন্ট" },
      past: { en: "prevented", bn: "প্রিভেন্টেড" },
      participle: { en: "prevented", bn: "প্রিভেন্টেড" },
      third: { en: "prevents", bn: "প্রিভেন্টস" },
      ing: { en: "preventing", bn: "প্রিভেন্টিং" }
    }
  },
  {
    word: "print",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to produce books, newspapers, or documents by a mechanical process",
    meaningBn: "ছাপানো বা মুদ্রণ করা",
    forms: {
      base: { en: "print", bn: "প্রিন্ট" },
      past: { en: "printed", bn: "প্রিন্টেড" },
      participle: { en: "printed", bn: "প্রিন্টেড" },
      third: { en: "prints", bn: "প্রিন্টস" },
      ing: { en: "printing", bn: "প্রিন্টিং" }
    }
  },
  {
    word: "proceed",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to begin or continue a course of action",
    meaningBn: "অগ্রসর হওয়া বা এগিয়ে যাওয়া",
    forms: {
      base: { en: "proceed", bn: "প্রসিড" },
      past: { en: "proceeded", bn: "প্রসিডেড" },
      participle: { en: "proceeded", bn: "প্রসিডেড" },
      third: { en: "proceeds", bn: "প্রসিডস" },
      ing: { en: "proceeding", bn: "প্রসিডিং" }
    }
  },
  {
    word: "produce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or manufacture from components or raw materials",
    meaningBn: "উৎপাদন করা বা তৈরি করা",
    forms: {
      base: { en: "produce", bn: "প্রডিউস" },
      past: { en: "produced", bn: "প্রডিউসড" },
      participle: { en: "produced", bn: "প্রডিউসড" },
      third: { en: "produces", bn: "প্রডিউসেস" },
      ing: { en: "producing", bn: "প্রডিউসিং" }
    }
  },
  {
    word: "progress",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move forward or onward in space or time; develop toward an improved condition",
    meaningBn: "উন্নতি করা বা অগ্রগতি লাভ করা",
    forms: {
      base: { en: "progress", bn: "প্রোগ্রেস" },
      past: { en: "progressed", bn: "প্রোগ্রেসড" },
      participle: { en: "progressed", bn: "প্রোগ্রেসড" },
      third: { en: "progresses", bn: "প্রোগ্রেসেস" },
      ing: { en: "progressing", bn: "প্রোগ্রেসিং" }
    }
  },
  {
    word: "prohibit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to formally forbid something by law, rule, or other authority",
    meaningBn: "নিষিদ্ধ করা বা বারণ করা",
    forms: {
      base: { en: "prohibit", bn: "প্রোহিবিট" },
      past: { en: "prohibited", bn: "প্রোহিবিটেড" },
      participle: { en: "prohibited", bn: "প্রোহিবিটেড" },
      third: { en: "prohibits", bn: "প্রোহিবিটস" },
      ing: { en: "prohibiting", bn: "প্রোহিবিটিং" }
    }
  },
  {
    word: "promise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to assure someone that one will definitely do, give, or arrange something",
    meaningBn: "প্রতিজ্ঞা করা বা কথা দেওয়া",
    forms: {
      base: { en: "promise", bn: "প্রমিস" },
      past: { en: "promised", bn: "প্রমিসড" },
      participle: { en: "promised", bn: "প্রমিসড" },
      third: { en: "promises", bn: "প্রমিসেস" },
      ing: { en: "promising", bn: "প্রমিসিং" }
    }
  },
  {
    word: "propose",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put forward an idea or plan for consideration or discussion by others",
    meaningBn: "প্রস্তাব করা",
    forms: {
      base: { en: "propose", bn: "প্রপোজ" },
      past: { en: "proposed", bn: "প্রপোজড" },
      participle: { en: "proposed", bn: "প্রপোজড" },
      third: { en: "proposes", bn: "প্রপোজেস" },
      ing: { en: "proposing", bn: "প্রপোজিং" }
    }
  },
  {
    word: "prosecute",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to institute legal proceedings against a person or organization",
    meaningBn: "মামলা করা বা অভিযুক্ত করা",
    forms: {
      base: { en: "prosecute", bn: "প্রসিকিউট" },
      past: { en: "prosecuted", bn: "প্রসিকিউটেড" },
      participle: { en: "prosecuted", bn: "প্রসিকিউটেড" },
      third: { en: "prosecutes", bn: "প্রসিকিউটস" },
      ing: { en: "prosecuting", bn: "প্রসিকিউটিং" }
    }
  },
  {
    word: "protect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep safe from harm or injury",
    meaningBn: "রক্ষা করা বা সুরক্ষা দেওয়া",
    forms: {
      base: { en: "protect", bn: "প্রোটেক্ট" },
      past: { en: "protected", bn: "প্রোটেক্টেড" },
      participle: { en: "protected", bn: "প্রোটেক্টেড" },
      third: { en: "protects", bn: "প্রোটেক্টস" },
      ing: { en: "protecting", bn: "প্রোটেক্টিং" }
    }
  },
  {
    word: "prove",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to demonstrate the truth or existence of something by evidence or argument",
    meaningBn: "প্রমাণ করা",
    forms: {
      base: { en: "prove", bn: "প্রুভ" },
      past: { en: "proved", bn: "প্রুভড" },
      participle: { en: "proven", bn: "প্রুভেন" },
      third: { en: "proves", bn: "প্রুভস" },
      ing: { en: "proving", bn: "প্রুভিং" }
    }
  },
  {
    word: "provide",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make available for use; supply",
    meaningBn: "সরবরাহ করা বা প্রদান করা",
    forms: {
      base: { en: "provide", bn: "প্রোভাইড" },
      past: { en: "provided", bn: "প্রোভাইডেড" },
      participle: { en: "provided", bn: "প্রোভাইডেড" },
      third: { en: "provides", bn: "প্রোভাইডস" },
      ing: { en: "providing", bn: "প্রোভাইডিং" }
    }
  },
  {
    word: "put",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to move to or place in a particular position",
    meaningBn: "রাখা বা স্থাপন করা",
    forms: {
      base: { en: "put", bn: "পুট" },
      past: { en: "put", bn: "পুট" },
      participle: { en: "put", bn: "পুট" },
      third: { en: "puts", bn: "পুটস" },
      ing: { en: "putting", bn: "পুটিং" }
    }
  },
    {
    word: "pull",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to exert force on someone or something so as to cause movement toward oneself",
    meaningBn: "টানা বা আকর্ষণ করা",
    forms: {
      base: { en: "pull", bn: "পুল" },
      past: { en: "pulled", bn: "পুলড" },
      participle: { en: "pulled", bn: "পুলড" },
      third: { en: "pulls", bn: "পুলস" },
      ing: { en: "pulling", bn: "পুলিং" }
    }
  },
  {
    word: "punish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to inflict a penalty or sanction on someone as retribution for an offense",
    meaningBn: "শাস্তি দেওয়া",
    forms: {
      base: { en: "punish", bn: "পানিশ" },
      past: { en: "punished", bn: "পানিশড" },
      participle: { en: "punished", bn: "পানিশড" },
      third: { en: "punishes", bn: "পানিশেস" },
      ing: { en: "punishing", bn: "পানিশিং" }
    }
  },
  {
    word: "purify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remove contaminants from something; make pure",
    meaningBn: "শুদ্ধ করা বা বিশুদ্ধ করা",
    forms: {
      base: { en: "purify", bn: "পিউরিফাই" },
      past: { en: "purified", bn: "পিউরিফাইড" },
      participle: { en: "purified", bn: "পিউরিফাইড" },
      third: { en: "purifies", bn: "পিউরিফাইজ" },
      ing: { en: "purifying", bn: "পিউরিফাইং" }
    }
  },
  {
    word: "push",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to exert force on someone or something in order to move them away from oneself",
    meaningBn: "ধাক্কা দেওয়া বা ঠেলা",
    forms: {
      base: { en: "push", bn: "পুশ" },
      past: { en: "pushed", bn: "পুশড" },
      participle: { en: "pushed", bn: "পুশড" },
      third: { en: "pushes", bn: "পুশেস" },
      ing: { en: "pushing", bn: "পুশিং" }
    }
  },
  // === Q ===
  {
    word: "qualify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be entitled to a particular benefit or privilege by fulfilling a necessary condition",
    meaningBn: "যোগ্যতা অর্জন করা বা উত্তীর্ণ হওয়া",
    forms: {
      base: { en: "qualify", bn: "কোয়ালিফাই" },
      past: { en: "qualified", bn: "কোয়ালিফাইড" },
      participle: { en: "qualified", bn: "কোয়ালিফাইড" },
      third: { en: "qualifies", bn: "কোয়ালিফাইজ" },
      ing: { en: "qualifying", bn: "কোয়ালিফাইং" }
    }
  },
  {
    word: "quarrel",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have an angry argument or disagreement",
    meaningBn: "ঝগড়া করা বা বিবাদ করা",
    forms: {
      base: { en: "quarrel", bn: "কোয়ারেল" },
      past: { en: "quarrelled", bn: "কোয়ারেলড" },
      participle: { en: "quarrelled", bn: "কোয়ারেলড" },
      third: { en: "quarrels", bn: "কোয়ারেলস" },
      ing: { en: "quarrelling", bn: "কোয়ারেলিং" }
    }
  },
  {
    word: "question",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ask questions of someone, especially in an official context; express doubt",
    meaningBn: "প্রশ্ন করা বা জিজ্ঞাসাবাদ করা",
    forms: {
      base: { en: "question", bn: "কোয়েশ্চেন" },
      past: { en: "questioned", bn: "কোয়েশ্চেনড" },
      participle: { en: "questioned", bn: "কোয়েশ্চেনড" },
      third: { en: "questions", bn: "কোয়েশ্চেনস" },
      ing: { en: "questioning", bn: "কোয়েশ্চেনিং" }
    }
  },
  {
    word: "quit",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to leave a place, usually permanently; resign from a job",
    meaningBn: "ত্যাগ করা বা ছেড়ে দেওয়া",
    forms: {
      base: { en: "quit", bn: "কুইট" },
      past: { en: "quit", bn: "কুইট" },
      participle: { en: "quit", bn: "কুইট" },
      third: { en: "quits", bn: "কুইটস" },
      ing: { en: "quitting", bn: "কুইটিং" }
    }
  },
  // === R ===
    // === R ===
  {
    word: "race",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to compete in a speed contest; move swiftly",
    meaningBn: "দৌড় প্রতিযোগিতা করা বা দ্রুত ছুটে চলা",
    forms: {
      base: { en: "race", bn: "রেইস" },
      past: { en: "raced", bn: "রেইসড" },
      participle: { en: "raced", bn: "রেইসড" },
      third: { en: "races", bn: "রেইসেস" },
      ing: { en: "racing", bn: "রেইসিং" }
    }
  },
  {
    word: "rain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fall as rain from the sky",
    meaningBn: "বৃষ্টি হওয়া বা বর্ষণ করা",
    forms: {
      base: { en: "rain", bn: "রেইন" },
      past: { en: "rained", bn: "রেইনড" },
      participle: { en: "rained", bn: "রেইনড" },
      third: { en: "rains", bn: "রেইনস" },
      ing: { en: "raining", bn: "রেইনিং" }
    }
  },
  {
    word: "raise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to lift or move to a higher position or level",
    meaningBn: "ওপরে তোলা বা বৃদ্ধি করা",
    forms: {
      base: { en: "raise", bn: "রেইজ" },
      past: { en: "raised", bn: "রেইজড" },
      participle: { en: "raised", bn: "রেইজড" },
      third: { en: "raises", bn: "রেইজেস" },
      ing: { en: "raising", bn: "রেইজিং" }
    }
  },
  {
    word: "rattle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a rapid succession of short, sharp knocking sounds",
    meaningBn: "খটখট শব্দ করা বা ঝনঝন করা",
    forms: {
      base: { en: "rattle", bn: "র‍্যাটল" },
      past: { en: "rattled", bn: "র‍্যাটলড" },
      participle: { en: "rattled", bn: "র‍্যাটলড" },
      third: { en: "rattles", bn: "র‍্যাটলস" },
      ing: { en: "rattling", bn: "র‍্যাটলিং" }
    }
  },
  {
    word: "reach",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrive at; stretch out an arm in order to touch or grasp something",
    meaningBn: "পৌঁছানো বা হাত বাড়িয়ে ধরা",
    forms: {
      base: { en: "reach", bn: "রিচ" },
      past: { en: "reached", bn: "রিচড" },
      participle: { en: "reached", bn: "রিচড" },
      third: { en: "reaches", bn: "রিচেস" },
      ing: { en: "reaching", bn: "রিচিং" }
    }
  },
  {
    word: "realise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become fully aware of something as a fact; understand clearly",
    meaningBn: "উপলব্ধি করা বা বুঝতে পারা",
    forms: {
      base: { en: "realise", bn: "রিয়ালাইজ" },
      past: { en: "realised", bn: "রিয়ালাইজড" },
      participle: { en: "realised", bn: "রিয়ালাইজড" },
      third: { en: "realises", bn: "রিয়ালাইজেস" },
      ing: { en: "realising", bn: "রিয়ালাইজিং" }
    }
  },
  {
    word: "rebuild",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to build something again after it has been damaged or destroyed",
    meaningBn: "পুনর্নির্মাণ করা বা আবার গড়া",
    forms: {
      base: { en: "rebuild", bn: "রিবিল্ড" },
      past: { en: "rebuilt", bn: "রিবিল্ট" },
      participle: { en: "rebuilt", bn: "রিবিল্ট" },
      third: { en: "rebuilds", bn: "রিবিল্ডস" },
      ing: { en: "rebuilding", bn: "রিবিল্ডিং" }
    }
  },
  {
    word: "recall",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring a fact, event, or situation back into one's mind; remember",
    meaningBn: "স্মরণ করা বা মনে করা",
    forms: {
      base: { en: "recall", bn: "রিকল" },
      past: { en: "recalled", bn: "রিকলড" },
      participle: { en: "recalled", bn: "রিকলড" },
      third: { en: "recalls", bn: "রিকলস" },
      ing: { en: "recalling", bn: "রিকলিং" }
    }
  },
  {
    word: "recast",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to cast again; present or organize in a different form",
    meaningBn: "নতুন রূপ দেওয়া বা পুনর্গঠন করা",
    forms: {
      base: { en: "recast", bn: "রিকাস্ট" },
      past: { en: "recast", bn: "রিকাস্ট" },
      participle: { en: "recast", bn: "রিকাস্ট" },
      third: { en: "recasts", bn: "রিকাস্টস" },
      ing: { en: "recasting", bn: "রিকাস্টিং" }
    }
  },
  {
    word: "receive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be given, presented with, or paid something",
    meaningBn: "গ্রহণ করা বা পাওয়া",
    forms: {
      base: { en: "receive", bn: "রিসিভ" },
      past: { en: "received", bn: "রিসিভড" },
      participle: { en: "received", bn: "রিসিভড" },
      third: { en: "receives", bn: "রিসিভস" },
      ing: { en: "receiving", bn: "রিসিভিং" }
    }
  },
  {
    word: "recite",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to repeat aloud or declaim a poem or passage from memory before an audience",
    meaningBn: "আবৃত্তি করা বা মুখস্থ বলা",
    forms: {
      base: { en: "recite", bn: "রিসাইট" },
      past: { en: "recited", bn: "রিসাইটেড" },
      participle: { en: "recited", bn: "রিসাইটেড" },
      third: { en: "recites", bn: "রিসাইটস" },
      ing: { en: "reciting", bn: "রিসাইটিং" }
    }
  },
  {
    word: "recognise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to identify someone or something from having encountered them before",
    meaningBn: "চিনতে পারা বা স্বীকৃতি দেওয়া",
    forms: {
      base: { en: "recognise", bn: "রেকগনাইজ" },
      past: { en: "recognised", bn: "রেকগনাইজড" },
      participle: { en: "recognised", bn: "রেকগনাইজড" },
      third: { en: "recognises", bn: "রেকগনাইজেস" },
      ing: { en: "recognising", bn: "রেকগনাইজিং" }
    }
  },
  {
    word: "recollect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remember something; call to mind",
    meaningBn: "মনে করা বা স্মরণ করা",
    forms: {
      base: { en: "recollect", bn: "রিকলেক্ট" },
      past: { en: "recollected", bn: "রিকলেক্টেড" },
      participle: { en: "recollected", bn: "রিকলেক্টেড" },
      third: { en: "recollects", bn: "রিকলেক্টস" },
      ing: { en: "recollecting", bn: "রিকলেক্টিং" }
    }
  },
  {
    word: "recur",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to occur again periodically or repeatedly",
    meaningBn: "পুনরায় ঘটা বা বারবার ফিরে আসা",
    forms: {
      base: { en: "recur", bn: "রিকার" },
      past: { en: "recurred", bn: "রিকার্ড" },
      participle: { en: "recurred", bn: "রিকার্ড" },
      third: { en: "recurs", bn: "রিকার্স" },
      ing: { en: "recurring", bn: "রিকারিং" }
    }
  },
  {
    word: "redo",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to do something again or differently",
    meaningBn: "পুনরায় করা বা নতুন করে করা",
    forms: {
      base: { en: "redo", bn: "রিডু" },
      past: { en: "redid", bn: "রিডিড" },
      participle: { en: "redone", bn: "রিডান" },
      third: { en: "redoes", bn: "রিডাজ" },
      ing: { en: "redoing", bn: "রিডুইং" }
    }
  },
  {
    word: "reduce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make smaller or less in amount, degree, or size",
    meaningBn: "কমানো বা হ্রাস করা",
    forms: {
      base: { en: "reduce", bn: "রিডিউস" },
      past: { en: "reduced", bn: "রিডিউসড" },
      participle: { en: "reduced", bn: "রিডিউসড" },
      third: { en: "reduces", bn: "রিডিউসেস" },
      ing: { en: "reducing", bn: "রিডিউসিং" }
    }
  },
  {
    word: "refer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to mention or allude to; pass a matter to a higher authority",
    meaningBn: "উল্লেখ করা বা পাঠানো",
    forms: {
      base: { en: "refer", bn: "রেফার" },
      past: { en: "referred", bn: "রেফার্ড" },
      participle: { en: "referred", bn: "রেফার্ড" },
      third: { en: "refers", bn: "রেফার্স" },
      ing: { en: "referring", bn: "রেফারিং" }
    }
  },
  {
    word: "reflect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to throw back heat, light, or sound without absorbing it; think deeply",
    meaningBn: "প্রতিফলিত করা বা গভীরভাবে ভাবা",
    forms: {
      base: { en: "reflect", bn: "রিফ্লেক্ট" },
      past: { en: "reflected", bn: "রিফ্লেক্টেড" },
      participle: { en: "reflected", bn: "রিফ্লেক্টেড" },
      third: { en: "reflects", bn: "রিফ্লেক্টস" },
      ing: { en: "reflecting", bn: "রিফ্লেক্টিং" }
    }
  },
  {
    word: "refuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to indicate or show that one is not willing to do something",
    meaningBn: "প্রত্যাখ্যান করা বা অস্বীকার করা",
    forms: {
      base: { en: "refuse", bn: "রিফিউজ" },
      past: { en: "refused", bn: "রিফিউজড" },
      participle: { en: "refused", bn: "রিফিউজড" },
      third: { en: "refuses", bn: "রিফিউজেস" },
      ing: { en: "refusing", bn: "রিফিউজিং" }
    }
  },
  {
    word: "regard",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to consider or think of someone or something in a specified way",
    meaningBn: "বিবেচনা করা বা শ্রদ্ধা করা",
    forms: {
      base: { en: "regard", bn: "রিগার্ড" },
      past: { en: "regarded", bn: "রিগার্ডেড" },
      participle: { en: "regarded", bn: "রিগার্ডেড" },
      third: { en: "regards", bn: "রিগার্ডস" },
      ing: { en: "regarding", bn: "রিগার্ডিং" }
    }
  },
  {
    word: "regret",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel sad, repentant, or disappointed over something that has happened",
    meaningBn: "অনুতাপ করা বা দুঃখ প্রকাশ করা",
    forms: {
      base: { en: "regret", bn: "রিগ্রেট" },
      past: { en: "regretted", bn: "রিগ্রেটেড" },
      participle: { en: "regretted", bn: "রিগ্রেটেড" },
      third: { en: "regrets", bn: "রিগ্রেটস" },
      ing: { en: "regretting", bn: "রিগ্রেটিং" }
    }
  },
  {
    word: "read",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same (Spelling)",
    meaningEn: "to look at and comprehend written words",
    meaningBn: "পড়া",
    forms: {
      base: { en: "read", bn: "রিড" },
      past: { en: "read", bn: "রেড" },
      participle: { en: "read", bn: "রেড" },
      third: { en: "reads", bn: "রিডস" },
      ing: { en: "reading", bn: "রিডিং" }
    }
  },
    {
    word: "relate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or show a connection between; narrate a story or experience",
    meaningBn: "সম্পর্কযুক্ত করা বা বর্ণনা করা",
    forms: {
      base: { en: "relate", bn: "রিলেট" },
      past: { en: "related", bn: "রিলেটেড" },
      participle: { en: "related", bn: "রিলেটেড" },
      third: { en: "relates", bn: "রিলেটস" },
      ing: { en: "relating", bn: "রিলেটিং" }
    }
  },
  {
    word: "relax",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become less tense or anxious; rest",
    meaningBn: "বিশ্রাম নেওয়া বা শিথিল হওয়া",
    forms: {
      base: { en: "relax", bn: "রিল্যাক্স" },
      past: { en: "relaxed", bn: "রিল্যাক্সড" },
      participle: { en: "relaxed", bn: "রিল্যাক্সড" },
      third: { en: "relaxes", bn: "রিল্যাক্সেস" },
      ing: { en: "relaxing", bn: "রিল্যাক্সিং" }
    }
  },
  {
    word: "rely",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to depend on with full trust or confidence",
    meaningBn: "নির্ভর করা বা ভরসা করা",
    forms: {
      base: { en: "rely", bn: "রিলাই" },
      past: { en: "relied", bn: "রিলাইড" },
      participle: { en: "relied", bn: "রিলাইড" },
      third: { en: "relies", bn: "রিলাইজ" },
      ing: { en: "relying", bn: "রিলাইং" }
    }
  },
  {
    word: "remain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to continue to exist or stay in the same place or condition",
    meaningBn: "থাকা বা অবশিষ্ট থাকা",
    forms: {
      base: { en: "remain", bn: "রিমেইন" },
      past: { en: "remained", bn: "রিমেইন্ড" },
      participle: { en: "remained", bn: "রিমেইন্ড" },
      third: { en: "remains", bn: "রিমেইনস" },
      ing: { en: "remaining", bn: "রিমেইনিং" }
    }
  },
  {
    word: "remake",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to make something again or differently",
    meaningBn: "পুনরায় তৈরি করা বা নতুনভাবে গড়া",
    forms: {
      base: { en: "remake", bn: "রিমেক" },
      past: { en: "remade", bn: "রিমেড" },
      participle: { en: "remade", bn: "রিমেড" },
      third: { en: "remakes", bn: "রিমেকস" },
      ing: { en: "remaking", bn: "রিমেকিং" }
    }
  },
  {
    word: "remember",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have in or be able to bring to one's mind an awareness of someone or something from the past",
    meaningBn: "মনে রাখা বা স্মরণ করা",
    forms: {
      base: { en: "remember", bn: "রিমেম্বার" },
      past: { en: "remembered", bn: "রিমেম্বার্ড" },
      participle: { en: "remembered", bn: "রিমেম্বার্ড" },
      third: { en: "remembers", bn: "রিমেম্বার্স" },
      ing: { en: "remembering", bn: "রিমেম্বারিং" }
    }
  },
  {
    word: "remove",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take something away or off from the position occupied",
    meaningBn: "সরিয়ে ফেলা বা দূর করা",
    forms: {
      base: { en: "remove", bn: "রিমুভ" },
      past: { en: "removed", bn: "রিমুভড" },
      participle: { en: "removed", bn: "রিমুভড" },
      third: { en: "removes", bn: "রিমুভস" },
      ing: { en: "removing", bn: "রিমুভিং" }
    }
  },
  {
    word: "rend",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to tear something into two or more pieces violently",
    meaningBn: "ছিঁড়ে ফেলা বা বিদীর্ণ করা",
    forms: {
      base: { en: "rend", bn: "রেন্ড" },
      past: { en: "rent", bn: "রেন্ট" },
      participle: { en: "rent", bn: "রেন্ট" },
      third: { en: "rends", bn: "রেন্ডস" },
      ing: { en: "rending", bn: "রেন্ডিং" }
    }
  },
  {
    word: "renew",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to resume an activity after an interruption; extend the validity of",
    meaningBn: "নবায়ন করা বা নতুন করে শুরু করা",
    forms: {
      base: { en: "renew", bn: "রিনিউ" },
      past: { en: "renewed", bn: "রিনিউড" },
      participle: { en: "renewed", bn: "রিনিউড" },
      third: { en: "renews", bn: "রিনিউজ" },
      ing: { en: "renewing", bn: "রিনিউয়িং" }
    }
  },
  {
    word: "renounce",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to formally declare one's abandonment of a claim, right, or possession",
    meaningBn: "ত্যাগ করা বা বর্জন করা",
    forms: {
      base: { en: "renounce", bn: "রিনাউন্স" },
      past: { en: "renounced", bn: "রিনাউন্সড" },
      participle: { en: "renounced", bn: "রিনাউন্সড" },
      third: { en: "renounces", bn: "রিনাউন্সেস" },
      ing: { en: "renouncing", bn: "রিনাউন্সিং" }
    }
  },
  {
    word: "repair",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to restore something damaged, faulty, or worn to a good condition",
    meaningBn: "মেরামত করা বা সারানো",
    forms: {
      base: { en: "repair", bn: "রিপেয়ার" },
      past: { en: "repaired", bn: "রিপেয়ার্ড" },
      participle: { en: "repaired", bn: "রিপেয়ার্ড" },
      third: { en: "repairs", bn: "রিপেয়ার্স" },
      ing: { en: "repairing", bn: "রিপেয়ারিং" }
    }
  },
  {
    word: "repeat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to say again something one has already said; do something again",
    meaningBn: "পুনরাবৃত্তি করা বা আবার বলা",
    forms: {
      base: { en: "repeat", bn: "রিপিট" },
      past: { en: "repeated", bn: "রিপিটেড" },
      participle: { en: "repeated", bn: "রিপিটেড" },
      third: { en: "repeats", bn: "রিপিটস" },
      ing: { en: "repeating", bn: "রিপিটিং" }
    }
  },
  {
    word: "replace",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take the place of; put something back in a previous place or position",
    meaningBn: "প্রতিস্থাপন করা বা বদলানো",
    forms: {
      base: { en: "replace", bn: "রিপ্লেস" },
      past: { en: "replaced", bn: "রিপ্লেসড" },
      participle: { en: "replaced", bn: "রিপ্লেসড" },
      third: { en: "replaces", bn: "রিপ্লেসেস" },
      ing: { en: "replacing", bn: "রিপ্লেসিং" }
    }
  },
  {
    word: "reply",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to say something in response to something someone has said",
    meaningBn: "উত্তর দেওয়া বা জবাব দেওয়া",
    forms: {
      base: { en: "reply", bn: "রিপ্লাই" },
      past: { en: "replied", bn: "রিপ্লাইড" },
      participle: { en: "replied", bn: "রিপ্লাইড" },
      third: { en: "replies", bn: "রিপ্লাইজ" },
      ing: { en: "replying", bn: "রিপ্লাইং" }
    }
  },
  {
    word: "report",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give a spoken or written account of something that one has observed, heard, done, or investigated",
    meaningBn: "প্রতিবেদন দেওয়া বা জানানো",
    forms: {
      base: { en: "report", bn: "রিপোর্ট" },
      past: { en: "reported", bn: "রিপোর্টেড" },
      participle: { en: "reported", bn: "রিপোর্টেড" },
      third: { en: "reports", bn: "রিপোর্টস" },
      ing: { en: "reporting", bn: "রিপোর্টিং" }
    }
  },
  {
    word: "represent",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be entitled or appointed to act or speak for someone",
    meaningBn: "প্রতিনিধিত্ব করা",
    forms: {
      base: { en: "represent", bn: "রিপ্রেজেন্ট" },
      past: { en: "represented", bn: "রিপ্রেজেন্টেড" },
      participle: { en: "represented", bn: "রিপ্রেজেন্টেড" },
      third: { en: "represents", bn: "রিপ্রেজেন্টস" },
      ing: { en: "representing", bn: "রিপ্রেজেন্টিং" }
    }
  },
  {
    word: "request",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to politely or formally ask for something",
    meaningBn: "অনুরোধ করা",
    forms: {
      base: { en: "request", bn: "রিকোয়েস্ট" },
      past: { en: "requested", bn: "রিকোয়েস্টেড" },
      participle: { en: "requested", bn: "রিকোয়েস্টেড" },
      third: { en: "requests", bn: "রিকোয়েস্টস" },
      ing: { en: "requesting", bn: "রিকোয়েস্টিং" }
    }
  },
  {
    word: "require",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to need for a particular purpose",
    meaningBn: "প্রয়োজন হওয়া বা দাবি করা",
    forms: {
      base: { en: "require", bn: "রিকোয়্যার" },
      past: { en: "required", bn: "রিকোয়্যার্ড" },
      participle: { en: "required", bn: "রিকোয়্যার্ড" },
      third: { en: "requires", bn: "রিকোয়্যার্স" },
      ing: { en: "requiring", bn: "রিকোয়্যারিং" }
    }
  },
  {
    word: "resell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to sell something one has bought to someone else",
    meaningBn: "পুনরায় বিক্রি করা",
    forms: {
      base: { en: "resell", bn: "রিসেল" },
      past: { en: "resold", bn: "রিসোল্ড" },
      participle: { en: "resold", bn: "রিসোল্ড" },
      third: { en: "resells", bn: "রিসেলস" },
      ing: { en: "reselling", bn: "রিসেলিং" }
    }
  },
  {
    word: "resemble",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have qualities or features, especially those of appearance, in common with someone or something",
    meaningBn: "সদৃশ হওয়া বা দেখতে একই রকম হওয়া",
    forms: {
      base: { en: "resemble", bn: "রিজেম্বল" },
      past: { en: "resembled", bn: "রিজেম্বলড" },
      participle: { en: "resembled", bn: "রিজেম্বলড" },
      third: { en: "resembles", bn: "রিজেম্বলস" },
      ing: { en: "resembling", bn: "রিজেম্বলিং" }
    }
  },
    {
    word: "reset",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to set again or differently",
    meaningBn: "পুনরায় সেট করা বা ঠিক করা",
    forms: {
      base: { en: "reset", bn: "রিসেট" },
      past: { en: "reset", bn: "রিসেট" },
      participle: { en: "reset", bn: "রিসেট" },
      third: { en: "resets", bn: "রিসেটস" },
      ing: { en: "resetting", bn: "রিসেটিং" }
    }
  },
  {
    word: "resist",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to withstand the action or effect of; struggle against",
    meaningBn: "প্রতিরোধ করা বা বাধা দেওয়া",
    forms: {
      base: { en: "resist", bn: "রেজিস্ট" },
      past: { en: "resisted", bn: "রেজিস্টেড" },
      participle: { en: "resisted", bn: "রেজিস্টেড" },
      third: { en: "resists", bn: "রেজিস্টস" },
      ing: { en: "resisting", bn: "রেজিস্টিং" }
    }
  },
  {
    word: "resolve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to settle or find a solution to a problem or contentious matter",
    meaningBn: "সমাধান করা বা দৃঢ়সংকল্প করা",
    forms: {
      base: { en: "resolve", bn: "রিজলভ" },
      past: { en: "resolved", bn: "রিজলভড" },
      participle: { en: "resolved", bn: "রিজলভড" },
      third: { en: "resolves", bn: "রিজলভস" },
      ing: { en: "resolving", bn: "রিজলভিং" }
    }
  },
  {
    word: "respect",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to admire someone or something deeply as a result of their abilities or qualities",
    meaningBn: "সম্মান করা বা শ্রদ্ধা করা",
    forms: {
      base: { en: "respect", bn: "রেসপেক্ট" },
      past: { en: "respected", bn: "রেসপেক্টেড" },
      participle: { en: "respected", bn: "রেসপেক্টেড" },
      third: { en: "respects", bn: "রেসপেক্টস" },
      ing: { en: "respecting", bn: "রেসপেক্টিং" }
    }
  },
  {
    word: "rest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cease work or movement in order to relax, sleep, or recover strength",
    meaningBn: "বিশ্রাম নেওয়া বা জিরানো",
    forms: {
      base: { en: "rest", bn: "রেস্ট" },
      past: { en: "rested", bn: "রেস্টেড" },
      participle: { en: "rested", bn: "রেস্টেড" },
      third: { en: "rests", bn: "রেস্টস" },
      ing: { en: "resting", bn: "রেস্টিং" }
    }
  },
  {
    word: "restrain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to prevent someone or something from doing something; keep under control",
    meaningBn: "সংযত করা বা নিয়ন্ত্রণ করা",
    forms: {
      base: { en: "restrain", bn: "রেস্ট্রেইন" },
      past: { en: "restrained", bn: "রেস্ট্রেইন্ড" },
      participle: { en: "restrained", bn: "রেস্ট্রেইন্ড" },
      third: { en: "restrains", bn: "রেস্ট্রেইনস" },
      ing: { en: "restraining", bn: "রেস্ট্রেইনিং" }
    }
  },
  {
    word: "retain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to continue to have something; keep possession of",
    meaningBn: "ধরে রাখা বা বজায় রাখা",
    forms: {
      base: { en: "retain", bn: "রিটেইন" },
      past: { en: "retained", bn: "রিটেইন্ড" },
      participle: { en: "retained", bn: "রিটেইন্ড" },
      third: { en: "retains", bn: "রিটেইনস" },
      ing: { en: "retaining", bn: "রিটেইনিং" }
    }
  },
  {
    word: "retch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make the sound and movement of vomiting",
    meaningBn: "বমি করার উপক্রম হওয়া বা ওয়াক তোলা",
    forms: {
      base: { en: "retch", bn: "রেচ" },
      past: { en: "retched", bn: "রেচড" },
      participle: { en: "retched", bn: "রেচড" },
      third: { en: "retches", bn: "রেচেস" },
      ing: { en: "retching", bn: "রেচিং" }
    }
  },
  {
    word: "retire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to leave one's job and cease to work, typically upon reaching the normal age",
    meaningBn: "অবসর গ্রহণ করা",
    forms: {
      base: { en: "retire", bn: "রিটায়ার" },
      past: { en: "retired", bn: "রিটায়ার্ড" },
      participle: { en: "retired", bn: "রিটায়ার্ড" },
      third: { en: "retires", bn: "রিটায়ার্স" },
      ing: { en: "retiring", bn: "রিটায়ারিং" }
    }
  },
  {
    word: "return",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come or go back to a place or person; give back",
    meaningBn: "ফিরে আসা বা ফেরত দেওয়া",
    forms: {
      base: { en: "return", bn: "রিটার্ন" },
      past: { en: "returned", bn: "রিটার্নড" },
      participle: { en: "returned", bn: "রিটার্নড" },
      third: { en: "returns", bn: "রিটার্নস" },
      ing: { en: "returning", bn: "রিটার্নিং" }
    }
  },
  {
    word: "reuse",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to use again or more than once",
    meaningBn: "পুনরায় ব্যবহার করা",
    forms: {
      base: { en: "reuse", bn: "রিইউজ" },
      past: { en: "reused", bn: "রিইউজড" },
      participle: { en: "reused", bn: "রিইউজড" },
      third: { en: "reuses", bn: "রিইউজেস" },
      ing: { en: "reusing", bn: "রিইউজিং" }
    }
  },
  {
    word: "review",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to examine or assess something formally with the possibility of instituting change",
    meaningBn: "পর্যালোচনা করা বা খতিয়ে দেখা",
    forms: {
      base: { en: "review", bn: "রিভিউ" },
      past: { en: "reviewed", bn: "রিভিউড" },
      participle: { en: "reviewed", bn: "রিভিউড" },
      third: { en: "reviews", bn: "রিভিউজ" },
      ing: { en: "reviewing", bn: "রিভিউয়িং" }
    }
  },
  {
    word: "rewind",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to wind a tape or film back to the beginning",
    meaningBn: "পেছনে ঘোরানো বা আগের জায়গায় নেওয়া",
    forms: {
      base: { en: "rewind", bn: "রিওয়াইন্ড" },
      past: { en: "rewound", bn: "রিওয়াউন্ড" },
      participle: { en: "rewound", bn: "রিওয়াউন্ড" },
      third: { en: "rewinds", bn: "রিওয়াইন্ডস" },
      ing: { en: "rewinding", bn: "রিওয়াইন্ডিং" }
    }
  },
  {
    word: "rid",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to make someone or something free of a troublesome or unwanted person or thing",
    meaningBn: "মুক্ত করা বা রেহাই দেওয়া",
    forms: {
      base: { en: "rid", bn: "রিড" },
      past: { en: "rid", bn: "রিড" },
      participle: { en: "rid", bn: "রিড" },
      third: { en: "rids", bn: "রিডস" },
      ing: { en: "ridding", bn: "রিডিং" }
    }
  },
  {
    word: "ride",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to sit on and control the movement of an animal, bicycle, or vehicle",
    meaningBn: "চড়া বা সওয়ার হওয়া",
    forms: {
      base: { en: "ride", bn: "রাইড" },
      past: { en: "rode", bn: "রোড" },
      participle: { en: "ridden", bn: "রিডেন" },
      third: { en: "rides", bn: "রাইডস" },
      ing: { en: "riding", bn: "রাইডিং" }
    }
  },
  {
    word: "ring",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to make a clear resonant or vibrating sound; call by telephone",
    meaningBn: "ঘণ্টা বাজানো বা ফোন করা",
    forms: {
      base: { en: "ring", bn: "রিং" },
      past: { en: "rang", bn: "র‍্যাং" },
      participle: { en: "rung", bn: "রাং" },
      third: { en: "rings", bn: "রিংস" },
      ing: { en: "ringing", bn: "রিংয়িং" }
    }
  },
  {
    word: "rise",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to move from a lower position to a higher one; come or go up",
    meaningBn: "ওঠা বা উদিত হওয়া",
    forms: {
      base: { en: "rise", bn: "রাইজ" },
      past: { en: "rose", bn: "রোজ" },
      participle: { en: "risen", bn: "রাইজেন" },
      third: { en: "rises", bn: "রাইজেস" },
      ing: { en: "rising", bn: "রাইজিং" }
    }
  },
  {
    word: "roar",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to utter a full, deep, prolonged cry",
    meaningBn: "গর্জন করা",
    forms: {
      base: { en: "roar", bn: "রোর" },
      past: { en: "roared", bn: "রোর্ড" },
      participle: { en: "roared", bn: "রোর্ড" },
      third: { en: "roars", bn: "রোর্স" },
      ing: { en: "roaring", bn: "রোরিং" }
    }
  },
  {
    word: "rob",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take property unlawfully from a person or place by force or threat",
    meaningBn: "ডাকাতি করা বা লুট করা",
    forms: {
      base: { en: "rob", bn: "রব" },
      past: { en: "robbed", bn: "রবড" },
      participle: { en: "robbed", bn: "রবড" },
      third: { en: "robs", bn: "রবস" },
      ing: { en: "robbing", bn: "রবিং" }
    }
  },
  {
    word: "roll",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or cause to move in a particular direction by turning over and over",
    meaningBn: "গড়ানো বা গড়িয়ে চলা",
    forms: {
      base: { en: "roll", bn: "রোল" },
      past: { en: "rolled", bn: "রোলড" },
      participle: { en: "rolled", bn: "রোলড" },
      third: { en: "rolls", bn: "রোলস" },
      ing: { en: "rolling", bn: "রোলিং" }
    }
  },
  {
    word: "rot",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to decay or cause to decay by the action of bacteria and fungi; decompose",
    meaningBn: "পচে যাওয়া বা পচানো",
    forms: {
      base: { en: "rot", bn: "রট" },
      past: { en: "rotted", bn: "রটেড" },
      participle: { en: "rotted", bn: "রটেড" },
      third: { en: "rots", bn: "রটস" },
      ing: { en: "rotting", bn: "রটিং" }
    }
  },
  {
    word: "rub",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move one's hand or a cloth repeatedly back and forth on the surface of something",
    meaningBn: "ঘষা বা মাজা",
    forms: {
      base: { en: "rub", bn: "রাব" },
      past: { en: "rubbed", bn: "রাবড" },
      participle: { en: "rubbed", bn: "রাবড" },
      third: { en: "rubs", bn: "রাবস" },
      ing: { en: "rubbing", bn: "রাবিং" }
    }
  },
  {
    word: "rule",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to exercise ultimate power or authority over an area and its people",
    meaningBn: "শাসন করা বা নিয়ম করা",
    forms: {
      base: { en: "rule", bn: "রুল" },
      past: { en: "ruled", bn: "রুলড" },
      participle: { en: "ruled", bn: "রুলড" },
      third: { en: "rules", bn: "রুলস" },
      ing: { en: "ruling", bn: "রুলিং" }
    }
  },
  {
    word: "run",
    type: "irregular",
    pattern: "v1-v3-same",
    patternLabel: "Base = Past participle",
    meaningEn: "to move at a speed faster than a walk",
    meaningBn: "দৌড়ানো বা চালানো",
    forms: {
      base: { en: "run", bn: "রান" },
      past: { en: "ran", bn: "র‍্যান" },
      participle: { en: "run", bn: "রান" },
      third: { en: "runs", bn: "রানস" },
      ing: { en: "running", bn: "রানিং" }
    }
  },
  {
    word: "rush",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move with urgent haste",
    meaningBn: "তাড়াহুড়ো করা বা দ্রুত ছুটে যাওয়া",
    forms: {
      base: { en: "rush", bn: "রাশ" },
      past: { en: "rushed", bn: "রাশড" },
      participle: { en: "rushed", bn: "রাশড" },
      third: { en: "rushes", bn: "রাশেস" },
      ing: { en: "rushing", bn: "রাশিং" }
    }
  },
  // === S ===
  {
    word: "sabotage",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deliberately destroy, damage, or obstruct something",
    meaningBn: "অন্তর্ঘাত করা বা ইচ্ছাকৃতভাবে ক্ষতি করা",
    forms: {
      base: { en: "sabotage", bn: "স্যাবোটাজ" },
      past: { en: "sabotaged", bn: "স্যাবোটাজড" },
      participle: { en: "sabotaged", bn: "স্যাবোটাজড" },
      third: { en: "sabotages", bn: "স্যাবোটাজেস" },
      ing: { en: "sabotaging", bn: "স্যাবোটাজিং" }
    }
  },
  {
    word: "sack",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to dismiss someone from employment; plunder and destroy",
    meaningBn: "চাকরি থেকে বরখাস্ত করা বা লুণ্ঠন করা",
    forms: {
      base: { en: "sack", bn: "স্যাক" },
      past: { en: "sacked", bn: "স্যাকড" },
      participle: { en: "sacked", bn: "স্যাকড" },
      third: { en: "sacks", bn: "স্যাকস" },
      ing: { en: "sacking", bn: "স্যাকিং" }
    }
  },
  {
    word: "sacrifice",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give up something valued for the sake of other considerations",
    meaningBn: "ত্যাগ করা বা উৎসর্গ করা",
    forms: {
      base: { en: "sacrifice", bn: "স্যাক্রিফাইস" },
      past: { en: "sacrificed", bn: "স্যাক্রিফাইসড" },
      participle: { en: "sacrificed", bn: "স্যাক্রিফাইসড" },
      third: { en: "sacrifices", bn: "স্যাক্রিফাইসেস" },
      ing: { en: "sacrificing", bn: "স্যাক্রিফাইসিং" }
    }
  },
  {
    word: "sadden",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone feel sorrow or unhappiness",
    meaningBn: "দুঃখিত করা বা ব্যথিত করা",
    forms: {
      base: { en: "sadden", bn: "স্যাডেন" },
      past: { en: "saddened", bn: "স্যাডেনড" },
      participle: { en: "saddened", bn: "স্যাডেনড" },
      third: { en: "saddens", bn: "স্যাডেনস" },
      ing: { en: "saddening", bn: "স্যাডেনিং" }
    }
  },
  {
    word: "saddle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put a saddle on a horse; burden someone with an onerous task",
    meaningBn: "জিন পরানো বা দায়িত্ব চাপিয়ে দেওয়া",
    forms: {
      base: { en: "saddle", bn: "স্যাডল" },
      past: { en: "saddled", bn: "স্যাডলড" },
      participle: { en: "saddled", bn: "স্যাডলড" },
      third: { en: "saddles", bn: "স্যাডলস" },
      ing: { en: "saddling", bn: "স্যাডলিং" }
    }
  },
  {
    word: "sag",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to sink, subside, or bulge downward under weight or pressure",
    meaningBn: "ঝুলে পড়া বা নেতিয়ে পড়া",
    forms: {
      base: { en: "sag", bn: "স্যাগ" },
      past: { en: "sagged", bn: "স্যাগড" },
      participle: { en: "sagged", bn: "স্যাগড" },
      third: { en: "sags", bn: "স্যাগস" },
      ing: { en: "sagging", bn: "স্যাগিং" }
    }
  },
  {
    word: "sail",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to travel in a boat with sails or on a ship",
    meaningBn: "পাল তোলা বা নৌযাত্রা করা",
    forms: {
      base: { en: "sail", bn: "সেইল" },
      past: { en: "sailed", bn: "সেইলড" },
      participle: { en: "sailed", bn: "সেইলড" },
      third: { en: "sails", bn: "সেইলস" },
      ing: { en: "sailing", bn: "সেইলিং" }
    }
  },
  {
    word: "sally",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to set out from a place to do something; make a military sortie",
    meaningBn: "হঠাৎ বেরিয়ে পড়া বা আক্রমণ করা",
    forms: {
      base: { en: "sally", bn: "স্যালি" },
      past: { en: "sallied", bn: "স্যালিড" },
      participle: { en: "sallied", bn: "স্যালিড" },
      third: { en: "sallies", bn: "স্যালিজ" },
      ing: { en: "sallying", bn: "স্যালিইং" }
    }
  },
  {
    word: "salute",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a formal gesture of respect to someone",
    meaningBn: "অভিবাদন জানানো বা সালাম দেওয়া",
    forms: {
      base: { en: "salute", bn: "স্যালিউট" },
      past: { en: "saluted", bn: "স্যালিউটেড" },
      participle: { en: "saluted", bn: "স্যালিউটেড" },
      third: { en: "salutes", bn: "স্যালিউটস" },
      ing: { en: "saluting", bn: "স্যালিউটিং" }
    }
  },
  {
    word: "salvage",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to rescue a wrecked or disabled ship or its cargo from loss",
    meaningBn: "উদ্ধার করা বা ধ্বংসের হাত থেকে বাঁচানো",
    forms: {
      base: { en: "salvage", bn: "স্যালভেজ" },
      past: { en: "salvaged", bn: "স্যালভেজড" },
      participle: { en: "salvaged", bn: "স্যালভেজড" },
      third: { en: "salvages", bn: "স্যালভেজেস" },
      ing: { en: "salvaging", bn: "স্যালভেজিং" }
    }
  },
  {
    word: "salve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to soothe wounded pride or one's conscience",
    meaningBn: "প্রলেপ দেওয়া বা উপশম করা",
    forms: {
      base: { en: "salve", bn: "স্যালভ" },
      past: { en: "salved", bn: "স্যালভড" },
      participle: { en: "salved", bn: "স্যালভড" },
      third: { en: "salves", bn: "স্যালভস" },
      ing: { en: "salving", bn: "স্যালভিং" }
    }
  },
  {
    word: "sample",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take a small part or quantity of something for testing or tasting",
    meaningBn: "নমুনা পরীক্ষা করা বা চেখে দেখা",
    forms: {
      base: { en: "sample", bn: "স্যাম্পল" },
      past: { en: "sampled", bn: "স্যাম্পলড" },
      participle: { en: "sampled", bn: "স্যাম্পলড" },
      third: { en: "samples", bn: "স্যাম্পলস" },
      ing: { en: "sampling", bn: "স্যাম্পলিং" }
    }
  },
  {
    word: "sanctify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to set apart as or declare holy; consecrate",
    meaningBn: "পবিত্র করা বা শুদ্ধ করা",
    forms: {
      base: { en: "sanctify", bn: "স্যাংটিফাই" },
      past: { en: "sanctified", bn: "স্যাংটিফাইড" },
      participle: { en: "sanctified", bn: "স্যাংটিফাইড" },
      third: { en: "sanctifies", bn: "স্যাংটিফাইজ" },
      ing: { en: "sanctifying", bn: "স্যাংটিফাইং" }
    }
  },
  {
    word: "sanction",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give official permission or approval for an action; impose a penalty",
    meaningBn: "অনুমোদন দেওয়া বা নিষেধাজ্ঞা আরোপ করা",
    forms: {
      base: { en: "sanction", bn: "স্যাংশন" },
      past: { en: "sanctioned", bn: "স্যাংশনড" },
      participle: { en: "sanctioned", bn: "স্যাংশনড" },
      third: { en: "sanctions", bn: "স্যাংশনস" },
      ing: { en: "sanctioning", bn: "স্যাংশনিং" }
    }
  },
  {
    word: "sap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to gradually weaken or destroy a person's strength or power",
    meaningBn: "দুর্বল করা বা শক্তি ক্ষয় করা",
    forms: {
      base: { en: "sap", bn: "স্যাপ" },
      past: { en: "sapped", bn: "স্যাপড" },
      participle: { en: "sapped", bn: "স্যাপড" },
      third: { en: "saps", bn: "স্যাপস" },
      ing: { en: "sapping", bn: "স্যাপিং" }
    }
  },
  {
    word: "saponify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to turn fat or oil into soap by reaction with an alkali",
    meaningBn: "সাবানে পরিণত করা",
    forms: {
      base: { en: "saponify", bn: "স্যাপোনিফাই" },
      past: { en: "saponified", bn: "স্যাপোনিফাইড" },
      participle: { en: "saponified", bn: "স্যাপোনিফাইড" },
      third: { en: "saponifies", bn: "স্যাপোনিফাইজ" },
      ing: { en: "saponifying", bn: "স্যাপোনিফাইং" }
    }
  },
  {
    word: "sash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to furnish or adorn with a sash",
    meaningBn: "কোমরবন্ধ বা ফিতা পরানো",
    forms: {
      base: { en: "sash", bn: "স্যাশ" },
      past: { en: "sashed", bn: "স্যাশড" },
      participle: { en: "sashed", bn: "স্যাশড" },
      third: { en: "sashes", bn: "স্যাশেস" },
      ing: { en: "sashing", bn: "স্যাশিং" }
    }
  },
  {
    word: "sashay",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to walk in an ostentatious yet casual manner, typically with exaggerated movements",
    meaningBn: "দর্পভরে বা হেলেদুলে হাঁটা",
    forms: {
      base: { en: "sashay", bn: "স্যাশে" },
      past: { en: "sashayed", bn: "স্যাশেইড" },
      participle: { en: "sashayed", bn: "স্যাশেইড" },
      third: { en: "sashays", bn: "স্যাশেজ" },
      ing: { en: "sashaying", bn: "স্যাশেয়িং" }
    }
  },
  {
    word: "sass",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be cheeky or rude to someone",
    meaningBn: "মুখে মুখে তর্ক করা বা অভদ্রতা করা",
    forms: {
      base: { en: "sass", bn: "স্যাস" },
      past: { en: "sassed", bn: "স্যাসড" },
      participle: { en: "sassed", bn: "স্যাসড" },
      third: { en: "sasses", bn: "স্যাসেস" },
      ing: { en: "sassing", bn: "স্যাসিং" }
    }
  },
  {
    word: "sate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to satisfy a desire or an appetite to the full",
    meaningBn: "পরিতৃপ্ত করা বা আকাঙ্ক্ষা মেটানো",
    forms: {
      base: { en: "sate", bn: "সেইট" },
      past: { en: "sated", bn: "সেইটেড" },
      participle: { en: "sated", bn: "সেইটেড" },
      third: { en: "sates", bn: "সেইটস" },
      ing: { en: "sating", bn: "সেইটিং" }
    }
  },
  {
    word: "satiate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to satisfy a desire or an appetite to the full",
    meaningBn: "পরিতৃপ্ত করা বা আকাঙ্ক্ষা মেটানো",
    forms: {
      base: { en: "satiate", bn: "সেশিয়েট" },
      past: { en: "satiated", bn: "সেশিয়েটেড" },
      participle: { en: "satiated", bn: "সেশিয়েটেড" },
      third: { en: "satiates", bn: "সেশিয়েটস" },
      ing: { en: "satiating", bn: "সেশিয়েটিং" }
    }
  },
  {
    word: "satirise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to deride or criticize using satire, irony, or ridicule",
    meaningBn: "ব্যঙ্গ করা বা বিদ্রূপ করা",
    forms: {
      base: { en: "satirise", bn: "স্যাটাইরাইজ" },
      past: { en: "satirised", bn: "স্যাটাইরাইজড" },
      participle: { en: "satirised", bn: "স্যাটাইরাইজড" },
      third: { en: "satirises", bn: "স্যাটাইরাইজেস" },
      ing: { en: "satirising", bn: "স্যাটাইরাইজিং" }
    }
  },
  {
    word: "satisfy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to meet the expectations, needs, or desires of someone",
    meaningBn: "সন্তুষ্ট করা বা তৃপ্ত করা",
    forms: {
      base: { en: "satisfy", bn: "স্যাটিসফাই" },
      past: { en: "satisfied", bn: "স্যাটিসফাইড" },
      participle: { en: "satisfied", bn: "স্যাটিসফাইড" },
      third: { en: "satisfies", bn: "স্যাটিসফাইজ" },
      ing: { en: "satisfying", bn: "স্যাটিসফাইং" }
    }
  },
  {
    word: "saturate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause something to become thoroughly soaked with liquid",
    meaningBn: "সম্পূর্ণ ভিজিয়ে দেওয়া বা সম্পৃক্ত করা",
    forms: {
      base: { en: "saturate", bn: "স্যাচুরেট" },
      past: { en: "saturated", bn: "স্যাচুরেটেড" },
      participle: { en: "saturated", bn: "স্যাচুরেটেড" },
      third: { en: "saturates", bn: "স্যাচুরেটস" },
      ing: { en: "saturating", bn: "স্যাচুরেটিং" }
    }
  },
  {
    word: "saunter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to walk in a slow, relaxed manner, without hurry or effort",
    meaningBn: "ধীরেসুস্থে পায়চারি করা বা ঘুরে বেড়ানো",
    forms: {
      base: { en: "saunter", bn: "সন্টা" },
      past: { en: "sauntered", bn: "সন্টাড" },
      participle: { en: "sauntered", bn: "সন্টাড" },
      third: { en: "saunters", bn: "সন্টাস" },
      ing: { en: "sauntering", bn: "সন্টাং" }
    }
  },
  {
    word: "save",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep safe or rescue from harm or danger; keep and store up",
    meaningBn: "বাঁচানো বা সঞ্চয় করা",
    forms: {
      base: { en: "save", bn: "সেভ" },
      past: { en: "saved", bn: "সেভড" },
      participle: { en: "saved", bn: "সেভড" },
      third: { en: "saves", bn: "সেভস" },
      ing: { en: "saving", bn: "সেভিং" }
    }
  },
  {
    word: "savour",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to taste good food or drink and enjoy it completely",
    meaningBn: "আস্বাদন করা বা উপভোগ করা",
    forms: {
      base: { en: "savour", bn: "সেইভার" },
      past: { en: "savoured", bn: "সেইভার্ড" },
      participle: { en: "savoured", bn: "সেইভার্ড" },
      third: { en: "savours", bn: "সেইভার্স" },
      ing: { en: "savouring", bn: "সেইভারিং" }
    }
  },
  {
    word: "savvy",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to know or understand something practically",
    meaningBn: "বাস্তব বুদ্ধি দিয়ে বোঝা বা জানা",
    forms: {
      base: { en: "savvy", bn: "স্যাভি" },
      past: { en: "savvied", bn: "স্যাভিড" },
      participle: { en: "savvied", bn: "স্যাভিড" },
      third: { en: "savvies", bn: "স্যাভিজ" },
      ing: { en: "savvying", bn: "স্যাভিইং" }
    }
  },
  {
    word: "saw",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to cut wood or other hard material using a saw",
    meaningBn: "করাত দিয়ে কাটা",
    forms: {
      base: { en: "saw", bn: "স" },
      past: { en: "sawed", bn: "সড" },
      participle: { en: "sawn", bn: "সন" },
      third: { en: "saws", bn: "সজ" },
      ing: { en: "sawing", bn: "সয়িং" }
    }
  },
  {
    word: "say",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to utter words so as to convey information, an opinion, or a feeling",
    meaningBn: "বলা",
    forms: {
      base: { en: "say", bn: "সে" },
      past: { en: "said", bn: "সেইড" },
      participle: { en: "said", bn: "সেইড" },
      third: { en: "says", bn: "সেজ" },
      ing: { en: "saying", bn: "সেয়িং" }
    }
  },
  {
    word: "scab",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to become encrusted or covered with a scab",
    meaningBn: "ক্ষতস্থানে মামড়ি পড়া",
    forms: {
      base: { en: "scab", bn: "স্ক্যাব" },
      past: { en: "scabbed", bn: "স্ক্যাবড" },
      participle: { en: "scabbed", bn: "স্ক্যাবড" },
      third: { en: "scabs", bn: "স্ক্যাবস" },
      ing: { en: "scabbing", bn: "স্ক্যাবিং" }
    }
  },
  {
    word: "scabble",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to dress or shape rough stone with a pick or chisel",
    meaningBn: "পাথর ছাঁটা বা সমান করা",
    forms: {
      base: { en: "scabble", bn: "স্ক্যাবল" },
      past: { en: "scabbled", bn: "স্ক্যাবলড" },
      participle: { en: "scabbled", bn: "স্ক্যাবলড" },
      third: { en: "scabbles", bn: "স্ক্যাবলস" },
      ing: { en: "scabbling", bn: "স্ক্যাবলিং" }
    }
  },
  {
    word: "scald",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to injure with very hot liquid or steam",
    meaningBn: "গরম তরল বা বাষ্পে পুড়িয়ে দেওয়া",
    forms: {
      base: { en: "scald", bn: "স্কল্ড" },
      past: { en: "scalded", bn: "স্কল্ডেড" },
      participle: { en: "scalded", bn: "স্কল্ডেড" },
      third: { en: "scalds", bn: "স্কল্ডস" },
      ing: { en: "scalding", bn: "স্কল্ডিং" }
    }
  },
  {
    word: "scale",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to climb up or over something high and steep",
    meaningBn: "ওপরে ওঠা বা আরোহণ করা",
    forms: {
      base: { en: "scale", bn: "স্কেল" },
      past: { en: "scaled", bn: "স্কেলড" },
      participle: { en: "scaled", bn: "স্কেলড" },
      third: { en: "scales", bn: "স্কেলস" },
      ing: { en: "scaling", bn: "স্কেলিং" }
    }
  },
  {
    word: "scam",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to swindle or defraud someone",
    meaningBn: "প্রতারণা করা বা ঠকানো",
    forms: {
      base: { en: "scam", bn: "স্ক্যাম" },
      past: { en: "scammed", bn: "স্ক্যামড" },
      participle: { en: "scammed", bn: "স্ক্যামড" },
      third: { en: "scams", bn: "স্ক্যামস" },
      ing: { en: "scamming", bn: "স্ক্যামিং" }
    }
  },
  {
    word: "scan",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look at all parts of something carefully in order to detect some feature",
    meaningBn: "খুঁটিয়ে দেখা বা স্ক্যান করা",
    forms: {
      base: { en: "scan", bn: "স্ক্যান" },
      past: { en: "scanned", bn: "স্ক্যানড" },
      participle: { en: "scanned", bn: "স্ক্যানড" },
      third: { en: "scans", bn: "স্ক্যানস" },
      ing: { en: "scanning", bn: "স্ক্যানিং" }
    }
  },
  {
    word: "scant",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to provide grudgingly or in insufficient amounts",
    meaningBn: "অপর্যাপ্তভাবে দেওয়া বা কার্পণ্য করা",
    forms: {
      base: { en: "scant", bn: "স্ক্যান্ট" },
      past: { en: "scanted", bn: "স্ক্যান্টেড" },
      participle: { en: "scanted", bn: "স্ক্যান্টেড" },
      third: { en: "scants", bn: "স্ক্যান্টস" },
      ing: { en: "scanting", bn: "স্ক্যান্টিং" }
    }
  },
  {
    word: "scar",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to mark with a scar or scars; leave a lasting painful impression",
    meaningBn: "ক্ষতচিহ্ন রেখে যাওয়া বা দাগ ফেলা",
    forms: {
      base: { en: "scar", bn: "স্কার" },
      past: { en: "scarred", bn: "স্কার্ড" },
      participle: { en: "scarred", bn: "স্কার্ড" },
      third: { en: "scars", bn: "স্কার্স" },
      ing: { en: "scarring", bn: "স্কারিং" }
    }
  },
  {
    word: "scare",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause great fear or nervousness in someone; frighten",
    meaningBn: "ভয় দেখানো বা আতঙ্কিত করা",
    forms: {
      base: { en: "scare", bn: "স্কেয়ার" },
      past: { en: "scared", bn: "স্কেয়ার্ড" },
      participle: { en: "scared", bn: "স্কেয়ার্ড" },
      third: { en: "scares", bn: "স্কেয়ার্স" },
      ing: { en: "scaring", bn: "স্কেয়ারিং" }
    }
  },
  {
    word: "scarify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make shallow incisions in the skin or loosen soil",
    meaningBn: "আঁচড় কাটা বা মাটি আলগা করা",
    forms: {
      base: { en: "scarify", bn: "স্ক্যারিফাই" },
      past: { en: "scarified", bn: "স্ক্যারিফাইড" },
      participle: { en: "scarified", bn: "স্ক্যারিফাইড" },
      third: { en: "scarifies", bn: "স্ক্যারিফাইজ" },
      ing: { en: "scarifying", bn: "স্ক্যারিফাইং" }
    }
  },
    {
    word: "scarp",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cut or erode a slope or bank into a steep incline",
    meaningBn: "খাড়া ঢাল তৈরি করা",
    forms: {
      base: { en: "scarp", bn: "স্কার্প" },
      past: { en: "scarped", bn: "স্কার্পড" },
      participle: { en: "scarped", bn: "স্কার্পড" },
      third: { en: "scarps", bn: "স্কার্পস" },
      ing: { en: "scarping", bn: "স্কার্পিং" }
    }
  },
  {
    word: "scat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to leave quickly or go away; improvise jazz singing",
    meaningBn: "দ্রুত পালানো বা তাড়াতাড়ি চলে যাওয়া",
    forms: {
      base: { en: "scat", bn: "স্ক্যাট" },
      past: { en: "scatted", bn: "স্ক্যাটেড" },
      participle: { en: "scatted", bn: "স্ক্যাটেড" },
      third: { en: "scats", bn: "স্ক্যাটস" },
      ing: { en: "scatting", bn: "স্ক্যাটিং" }
    }
  },
  {
    word: "scatter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to throw in various random directions; disperse",
    meaningBn: "ছড়িয়ে দেওয়া বা ছত্রভঙ্গ হওয়া",
    forms: {
      base: { en: "scatter", bn: "স্ক্যাটার" },
      past: { en: "scattered", bn: "স্ক্যাটার্ড" },
      participle: { en: "scattered", bn: "স্ক্যাটার্ড" },
      third: { en: "scatters", bn: "স্ক্যাটার্স" },
      ing: { en: "scattering", bn: "স্ক্যাটারিং" }
    }
  },
  {
    word: "scold",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remonstrate with or rebuke someone angrily",
    meaningBn: "বকাঝকা করা বা তিরস্কার করা",
    forms: {
      base: { en: "scold", bn: "স্কোল্ড" },
      past: { en: "scolded", bn: "স্কোল্ডেড" },
      participle: { en: "scolded", bn: "স্কোল্ডেড" },
      third: { en: "scolds", bn: "স্কোল্ডস" },
      ing: { en: "scolding", bn: "স্কোল্ডিং" }
    }
  },
  {
    word: "scorch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to burn the surface of something with flame or heat",
    meaningBn: "ঝলসে যাওয়া বা পুড়ে যাওয়া",
    forms: {
      base: { en: "scorch", bn: "স্কর্চ" },
      past: { en: "scorched", bn: "স্কর্চড" },
      participle: { en: "scorched", bn: "স্কর্চড" },
      third: { en: "scorches", bn: "স্কর্চেস" },
      ing: { en: "scorching", bn: "স্কর্চিং" }
    }
  },
  {
    word: "scowl",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to frown in an angry or bad-tempered way",
    meaningBn: "ভ্রুকুটি করা বা রাগান্বিত দৃষ্টিতে তাকানো",
    forms: {
      base: { en: "scowl", bn: "স্কাউল" },
      past: { en: "scowled", bn: "স্কাউলড" },
      participle: { en: "scowled", bn: "স্কাউলড" },
      third: { en: "scowls", bn: "স্কাউলস" },
      ing: { en: "scowling", bn: "স্কাউলিং" }
    }
  },
  {
    word: "scrawl",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to write or draw something in a hurried, careless way",
    meaningBn: "হিজিবিজি লেখা বা তাড়াহুড়ো করে লেখা",
    forms: {
      base: { en: "scrawl", bn: "স্ক্রল" },
      past: { en: "scrawled", bn: "স্ক্রলড" },
      participle: { en: "scrawled", bn: "স্ক্রলড" },
      third: { en: "scrawls", bn: "স্ক্রলস" },
      ing: { en: "scrawling", bn: "স্ক্রলিং" }
    }
  },
  {
    word: "scream",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give a long, loud, piercing cry or cries expressing extreme emotion or pain",
    meaningBn: "চিৎকার করা বা আর্তনাদ করা",
    forms: {
      base: { en: "scream", bn: "স্ক্রিম" },
      past: { en: "screamed", bn: "স্ক্রিমড" },
      participle: { en: "screamed", bn: "স্ক্রিমড" },
      third: { en: "screams", bn: "স্ক্রিমস" },
      ing: { en: "screaming", bn: "স্ক্রিমিং" }
    }
  },
  {
    word: "screw",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fasten or tighten with a screw or screws",
    meaningBn: "স্ক্রু দিয়ে আটকানো বা মোচড়ানো",
    forms: {
      base: { en: "screw", bn: "স্ক্রু" },
      past: { en: "screwed", bn: "স্ক্রুড" },
      participle: { en: "screwed", bn: "স্ক্রুড" },
      third: { en: "screws", bn: "স্ক্রুজ" },
      ing: { en: "screwing", bn: "স্ক্রুইং" }
    }
  },
  {
    word: "scrub",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to rub someone or something hard so as to clean them, typically with a brush and water",
    meaningBn: "ঘষে ঘষে পরিষ্কার করা বা মাজা",
    forms: {
      base: { en: "scrub", bn: "স্ক্রাব" },
      past: { en: "scrubbed", bn: "স্ক্রাবড" },
      participle: { en: "scrubbed", bn: "স্ক্রাবড" },
      third: { en: "scrubs", bn: "স্ক্রাবস" },
      ing: { en: "scrubbing", bn: "স্ক্রাবিং" }
    }
  },
  {
    word: "search",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to try to find something by looking or otherwise seeking carefully and thoroughly",
    meaningBn: "খোঁজা বা অনুসন্ধান করা",
    forms: {
      base: { en: "search", bn: "সার্চ" },
      past: { en: "searched", bn: "সার্চড" },
      participle: { en: "searched", bn: "সার্চড" },
      third: { en: "searches", bn: "সার্চেস" },
      ing: { en: "searching", bn: "সার্চিং" }
    }
  },
  {
    word: "seat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange for someone to sit somewhere; have seats for",
    meaningBn: "বসানো বা আসন গ্রহণ করানো",
    forms: {
      base: { en: "seat", bn: "সিট" },
      past: { en: "seated", bn: "সিটেড" },
      participle: { en: "seated", bn: "সিটেড" },
      third: { en: "seats", bn: "সিটস" },
      ing: { en: "seating", bn: "সিটিং" }
    }
  },
  {
    word: "secure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fix or attach something firmly so that it cannot be moved or lost; protect",
    meaningBn: "নিরাপদ করা বা সুরক্ষিত করা",
    forms: {
      base: { en: "secure", bn: "সিকিউর" },
      past: { en: "secured", bn: "সিকিউরড" },
      participle: { en: "secured", bn: "সিকিউরড" },
      third: { en: "secures", bn: "সিকিউরস" },
      ing: { en: "securing", bn: "সিকিউরিং" }
    }
  },
  {
    word: "seek",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to attempt to find something; ask for help or approval",
    meaningBn: "খোঁজা বা প্রার্থনা করা",
    forms: {
      base: { en: "seek", bn: "সিক" },
      past: { en: "sought", bn: "সট" },
      participle: { en: "sought", bn: "সট" },
      third: { en: "seeks", bn: "সিকস" },
      ing: { en: "seeking", bn: "সিকিং" }
    }
  },
  {
    word: "seem",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give the impression or sensation of being something or having a particular quality",
    meaningBn: "মনে হওয়া বা প্রতীয়মান হওয়া",
    forms: {
      base: { en: "seem", bn: "সিম" },
      past: { en: "seemed", bn: "সিমড" },
      participle: { en: "seemed", bn: "সিমড" },
      third: { en: "seems", bn: "সিমস" },
      ing: { en: "seeming", bn: "সিমিং" }
    }
  },
  {
    word: "seize",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take hold of suddenly and forcibly; capture",
    meaningBn: "জব্দ করা বা ছিনিয়ে নেওয়া",
    forms: {
      base: { en: "seize", bn: "সিজ" },
      past: { en: "seized", bn: "সিজড" },
      participle: { en: "seized", bn: "সিজড" },
      third: { en: "seizes", bn: "সিজেস" },
      ing: { en: "seizing", bn: "সিজিং" }
    }
  },
  {
    word: "select",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to carefully choose as being the best or most suitable",
    meaningBn: "নির্বাচন করা বা বাছাই করা",
    forms: {
      base: { en: "select", bn: "সিলেক্ট" },
      past: { en: "selected", bn: "সিলেক্টেড" },
      participle: { en: "selected", bn: "সিলেক্টেড" },
      third: { en: "selects", bn: "সিলেক্টস" },
      ing: { en: "selecting", bn: "সিলেক্টিং" }
    }
  },
  {
    word: "sell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to give or hand over something in exchange for money",
    meaningBn: "বিক্রি করা",
    forms: {
      base: { en: "sell", bn: "সেল" },
      past: { en: "sold", bn: "সোল্ড" },
      participle: { en: "sold", bn: "সোল্ড" },
      third: { en: "sells", bn: "সেলস" },
      ing: { en: "selling", bn: "সেলিং" }
    }
  },
  {
    word: "send",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to cause to go or be taken to a particular destination",
    meaningBn: "পাঠানো বা প্রেরণ করা",
    forms: {
      base: { en: "send", bn: "সেন্ড" },
      past: { en: "sent", bn: "সেন্ট" },
      participle: { en: "sent", bn: "সেন্ট" },
      third: { en: "sends", bn: "সেন্ডস" },
      ing: { en: "sending", bn: "সেন্ডিং" }
    }
  },
  {
    word: "sentence",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to declare the punishment decided for an offender",
    meaningBn: "দণ্ডাদেশ দেওয়া বা সাজা ঘোষণা করা",
    forms: {
      base: { en: "sentence", bn: "সেন্টেন্স" },
      past: { en: "sentenced", bn: "সেন্টেন্সড" },
      participle: { en: "sentenced", bn: "সেন্টেন্সড" },
      third: { en: "sentences", bn: "সেন্টেন্সেস" },
      ing: { en: "sentencing", bn: "সেন্টেন্সিং" }
    }
  },
  {
    word: "see",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to perceive with the eyes",
    meaningBn: "দেখা",
    forms: {
      base: { en: "see", bn: "সি" },
      past: { en: "saw", bn: "স" },
      participle: { en: "seen", bn: "সিন" },
      third: { en: "sees", bn: "সিজ" },
      ing: { en: "seeing", bn: "সিয়িং" }
    }
  },
    {
    word: "separate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause to move or be apart",
    meaningBn: "আলাদা করা বা পৃথক হওয়া",
    forms: {
      base: { en: "separate", bn: "সেপারেট" },
      past: { en: "separated", bn: "সেপারেটেড" },
      participle: { en: "separated", bn: "সেপারেটেড" },
      third: { en: "separates", bn: "সেপারেটস" },
      ing: { en: "separating", bn: "সেপারেটিং" }
    }
  },
  {
    word: "serve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to perform duties or services for another person or an organization; present food",
    meaningBn: "সেবা করা বা পরিবেশন করা",
    forms: {
      base: { en: "serve", bn: "সার্ভ" },
      past: { en: "served", bn: "সার্ভড" },
      participle: { en: "served", bn: "সার্ভড" },
      third: { en: "serves", bn: "সার্ভস" },
      ing: { en: "serving", bn: "সার্ভিং" }
    }
  },
  {
    word: "set",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to put, lay, or stand something in a specified place or position",
    meaningBn: "স্থাপন করা বা অস্ত যাওয়া",
    forms: {
      base: { en: "set", bn: "সেট" },
      past: { en: "set", bn: "সেট" },
      participle: { en: "set", bn: "সেট" },
      third: { en: "sets", bn: "সেটস" },
      ing: { en: "setting", bn: "সেটিং" }
    }
  },
  {
    word: "sever",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to divide by cutting or slicing, especially suddenly and forcibly",
    meaningBn: "ছিন্ন করা বা কেটে আলাদা করা",
    forms: {
      base: { en: "sever", bn: "সেভার" },
      past: { en: "severed", bn: "সেভার্ড" },
      participle: { en: "severed", bn: "সেভার্ড" },
      third: { en: "severs", bn: "সেভার্স" },
      ing: { en: "severing", bn: "সেভারিং" }
    }
  },
  {
    word: "sew",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to join, fasten, or repair something by making stitches with a needle and thread",
    meaningBn: "সেলাই করা",
    forms: {
      base: { en: "sew", bn: "সো" },
      past: { en: "sewed", bn: "সোড" },
      participle: { en: "sewn", bn: "সোন" },
      third: { en: "sews", bn: "সোজ" },
      ing: { en: "sewing", bn: "সোয়িং" }
    }
  },
  {
    word: "shake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to move up and down or from side to side with rapid, forceful, jerky movements",
    meaningBn: "ঝাঁকানো বা কাঁপা",
    forms: {
      base: { en: "shake", bn: "শেক" },
      past: { en: "shook", bn: "শুক" },
      participle: { en: "shaken", bn: "শেকেন" },
      third: { en: "shakes", bn: "শেকস" },
      ing: { en: "shaking", bn: "শেকিং" }
    }
  },
  {
    word: "shape",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give a particular shape or form to something",
    meaningBn: "আকার দেওয়া বা গড়ে তোলা",
    forms: {
      base: { en: "shape", bn: "শেপ" },
      past: { en: "shaped", bn: "শেপড" },
      participle: { en: "shaped", bn: "শেপড" },
      third: { en: "shapes", bn: "শেপস" },
      ing: { en: "shaping", bn: "শেপিং" }
    }
  },
  {
    word: "share",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have a portion of something with another or others",
    meaningBn: "ভাগ করে নেওয়া",
    forms: {
      base: { en: "share", bn: "শেয়ার" },
      past: { en: "shared", bn: "শেয়ার্ড" },
      participle: { en: "shared", bn: "শেয়ার্ড" },
      third: { en: "shares", bn: "শেয়ার্স" },
      ing: { en: "sharing", bn: "শেয়ারিং" }
    }
  },
  {
    word: "shatter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to break or cause to break suddenly and violently into pieces",
    meaningBn: "চূর্ণবিচূর্ণ করা বা ভেঙে টুকরো টুকরো হওয়া",
    forms: {
      base: { en: "shatter", bn: "শ্যাটার" },
      past: { en: "shattered", bn: "শ্যাটার্ড" },
      participle: { en: "shattered", bn: "শ্যাটার্ড" },
      third: { en: "shatters", bn: "শ্যাটার্স" },
      ing: { en: "shattering", bn: "শ্যাটারিং" }
    }
  },
  {
    word: "shave",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cut the hair off one's face or body with a razor",
    meaningBn: "দাড়ি কামানো বা চাঁছা",
    forms: {
      base: { en: "shave", bn: "শেভ" },
      past: { en: "shaved", bn: "শেভড" },
      participle: { en: "shaved", bn: "শেভড" },
      third: { en: "shaves", bn: "শেভস" },
      ing: { en: "shaving", bn: "শেভিং" }
    }
  },
  {
    word: "shear",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to cut the wool off a sheep or other animal",
    meaningBn: "লোম ছাঁটা বা কাটা",
    forms: {
      base: { en: "shear", bn: "শিয়ার" },
      past: { en: "sheared", bn: "শিয়ার্ড" },
      participle: { en: "shorn", bn: "শর্ন" },
      third: { en: "shears", bn: "শিয়ার্স" },
      ing: { en: "shearing", bn: "শিয়ারিং" }
    }
  },
  {
    word: "shed",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to cast off hair, skin, or leaves; let fall tears or blood",
    meaningBn: "ঝরানো বা ত্যাগ করা",
    forms: {
      base: { en: "shed", bn: "শেড" },
      past: { en: "shed", bn: "শেড" },
      participle: { en: "shed", bn: "শেড" },
      third: { en: "sheds", bn: "শেডস" },
      ing: { en: "shedding", bn: "শেডিং" }
    }
  },
  {
    word: "shine",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to give out a bright light; glow",
    meaningBn: "কিরণ দেওয়া বা চকচক করা",
    forms: {
      base: { en: "shine", bn: "শাইন" },
      past: { en: "shone", bn: "শোন" },
      participle: { en: "shone", bn: "শোন" },
      third: { en: "shines", bn: "শাইনস" },
      ing: { en: "shining", bn: "শাইনিং" }
    }
  },
  {
    word: "shirk",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to avoid or neglect a duty or responsibility",
    meaningBn: "দায়িত্ব এড়ানো বা ফাঁকি দেওয়া",
    forms: {
      base: { en: "shirk", bn: "শার্ক" },
      past: { en: "shirked", bn: "শার্কড" },
      participle: { en: "shirked", bn: "শার্কড" },
      third: { en: "shirks", bn: "শার্কস" },
      ing: { en: "shirking", bn: "শার্কিং" }
    }
  },
  {
    word: "shiver",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shake slightly and uncontrollably as a result of being cold, frightened, or excited",
    meaningBn: "কাঁপা বা থরথর করে কাঁপা",
    forms: {
      base: { en: "shiver", bn: "শিভার" },
      past: { en: "shivered", bn: "শিভার্ড" },
      participle: { en: "shivered", bn: "শিভার্ড" },
      third: { en: "shivers", bn: "শিভার্স" },
      ing: { en: "shivering", bn: "শিভারিং" }
    }
  },
  {
    word: "shock",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause someone to feel surprised and upset",
    meaningBn: "ধাক্কা দেওয়া বা স্তম্ভিত করা",
    forms: {
      base: { en: "shock", bn: "শক" },
      past: { en: "shocked", bn: "শকড" },
      participle: { en: "shocked", bn: "শকড" },
      third: { en: "shocks", bn: "শকস" },
      ing: { en: "shocking", bn: "শকিং" }
    }
  },
  {
    word: "shoe",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to fit a horse with a shoe or shoes",
    meaningBn: "ঘোড়ার খুরে নাল পরানো",
    forms: {
      base: { en: "shoe", bn: "শু" },
      past: { en: "shod", bn: "শড" },
      participle: { en: "shod", bn: "শড" },
      third: { en: "shoes", bn: "শুজ" },
      ing: { en: "shoeing", bn: "শুইং" }
    }
  },
  {
    word: "shoot",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to kill or wound a person or animal with a bullet or arrow",
    meaningBn: "গুলি করা বা তীর ছোড়া",
    forms: {
      base: { en: "shoot", bn: "শুট" },
      past: { en: "shot", bn: "শট" },
      participle: { en: "shot", bn: "শট" },
      third: { en: "shoots", bn: "শুটস" },
      ing: { en: "shooting", bn: "শুটিং" }
    }
  },
  {
    word: "shorten",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make or become shorter",
    meaningBn: "ছোট করা বা সংক্ষিপ্ত করা",
    forms: {
      base: { en: "shorten", bn: "শর্টেন" },
      past: { en: "shortened", bn: "শর্টেনড" },
      participle: { en: "shortened", bn: "শর্টেনড" },
      third: { en: "shortens", bn: "শর্টেনস" },
      ing: { en: "shortening", bn: "শর্টেনিং" }
    }
  },
  {
    word: "shout",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to utter a loud call or cry, typically as an expression of a strong emotion",
    meaningBn: "চিৎকার করা বা চেঁচানো",
    forms: {
      base: { en: "shout", bn: "শাউট" },
      past: { en: "shouted", bn: "শাউটেড" },
      participle: { en: "shouted", bn: "শাউটেড" },
      third: { en: "shouts", bn: "শাউটস" },
      ing: { en: "shouting", bn: "শাউটিং" }
    }
  },
    {
    word: "show",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to allow or cause something to be visible; demonstrate",
    meaningBn: "দেখানো বা প্রদর্শন করা",
    forms: {
      base: { en: "show", bn: "শো" },
      past: { en: "showed", bn: "শোড" },
      participle: { en: "shown", bn: "শোন" },
      third: { en: "shows", bn: "শোজ" },
      ing: { en: "showing", bn: "শোয়িং" }
    }
  },
  {
    word: "shrink",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to become or make smaller in size or amount",
    meaningBn: "সংকুচিত হওয়া বা ছোট হয়ে যাওয়া",
    forms: {
      base: { en: "shrink", bn: "শ্রিঙ্ক" },
      past: { en: "shrank", bn: "শ্র্যাঙ্ক" },
      participle: { en: "shrunk", bn: "শ্রাঙ্ক" },
      third: { en: "shrinks", bn: "শ্রিঙ্কস" },
      ing: { en: "shrinking", bn: "শ্রিঙ্কিং" }
    }
  },
  {
    word: "shun",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to persistently avoid, ignore, or reject someone or something",
    meaningBn: "এড়িয়ে চলা বা বর্জন করা",
    forms: {
      base: { en: "shun", bn: "শান" },
      past: { en: "shunned", bn: "শানড" },
      participle: { en: "shunned", bn: "শানড" },
      third: { en: "shuns", bn: "শানস" },
      ing: { en: "shunning", bn: "শানিং" }
    }
  },
  {
    word: "shut",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to move something into position so as to block an opening; close",
    meaningBn: "বন্ধ করা",
    forms: {
      base: { en: "shut", bn: "শাট" },
      past: { en: "shut", bn: "শাট" },
      participle: { en: "shut", bn: "শাট" },
      third: { en: "shuts", bn: "শাটস" },
      ing: { en: "shutting", bn: "শাটিং" }
    }
  },
  {
    word: "sight",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to manage to see or observe someone or something",
    meaningBn: "দেখতে পাওয়া বা নজরে পড়া",
    forms: {
      base: { en: "sight", bn: "সাইট" },
      past: { en: "sighted", bn: "সাইটেড" },
      participle: { en: "sighted", bn: "সাইটেড" },
      third: { en: "sights", bn: "সাইটস" },
      ing: { en: "sighting", bn: "সাইটিং" }
    }
  },
  {
    word: "sign",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to write one's name on a document to authorize or validate it",
    meaningBn: "স্বাক্ষর করা বা সই করা",
    forms: {
      base: { en: "sign", bn: "সাইন" },
      past: { en: "signed", bn: "সাইনড" },
      participle: { en: "signed", bn: "সাইনড" },
      third: { en: "signs", bn: "সাইনস" },
      ing: { en: "signing", bn: "সাইনিং" }
    }
  },
  {
    word: "signal",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to convey information or instructions by means of a gesture, action, or sound",
    meaningBn: "সংকেত দেওয়া বা ইশারা করা",
    forms: {
      base: { en: "signal", bn: "সিগন্যাল" },
      past: { en: "signalled", bn: "সিগন্যালড" },
      participle: { en: "signalled", bn: "সিগন্যালড" },
      third: { en: "signals", bn: "সিগন্যালস" },
      ing: { en: "signalling", bn: "সিগন্যালিং" }
    }
  },
  {
    word: "signify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be an indication of; mean",
    meaningBn: "বোঝানো বা অর্থ প্রকাশ করা",
    forms: {
      base: { en: "signify", bn: "সিগনিফাই" },
      past: { en: "signified", bn: "সিগনিফাইড" },
      participle: { en: "signified", bn: "সিগনিফাইড" },
      third: { en: "signifies", bn: "সিগনিফাইজ" },
      ing: { en: "signifying", bn: "সিগনিফাইং" }
    }
  },
  {
    word: "sing",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to make musical sounds with the voice",
    meaningBn: "গান গাওয়া",
    forms: {
      base: { en: "sing", bn: "সিং" },
      past: { en: "sang", bn: "স্যাং" },
      participle: { en: "sung", bn: "সাং" },
      third: { en: "sings", bn: "সিংস" },
      ing: { en: "singing", bn: "সিংয়িং" }
    }
  },
  {
    word: "sink",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to go down below the surface of something, especially of a liquid; become submerged",
    meaningBn: "ডুবে যাওয়া বা তলিয়ে যাওয়া",
    forms: {
      base: { en: "sink", bn: "সিঙ্ক" },
      past: { en: "sank", bn: "স্যাঙ্ক" },
      participle: { en: "sunk", bn: "সাঙ্ক" },
      third: { en: "sinks", bn: "সিঙ্কস" },
      ing: { en: "sinking", bn: "সিঙ্কিং" }
    }
  },
  {
    word: "sip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to drink something by taking small mouthfuls",
    meaningBn: "চুমুক দিয়ে পান করা",
    forms: {
      base: { en: "sip", bn: "সিপ" },
      past: { en: "sipped", bn: "সিপড" },
      participle: { en: "sipped", bn: "সিপড" },
      third: { en: "sips", bn: "সিপস" },
      ing: { en: "sipping", bn: "সিপিং" }
    }
  },
  {
    word: "sit",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to adopt or be in a position in which one's weight is supported by one's buttocks",
    meaningBn: "বসা বা আসন গ্রহণ করা",
    forms: {
      base: { en: "sit", bn: "সিট" },
      past: { en: "sat", bn: "স্যাট" },
      participle: { en: "sat", bn: "স্যাট" },
      third: { en: "sits", bn: "সিটস" },
      ing: { en: "sitting", bn: "সিটিং" }
    }
  },
  {
    word: "ski",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to travel over snow on skis",
    meaningBn: "বরফের ওপর স্কি করা",
    forms: {
      base: { en: "ski", bn: "স্কি" },
      past: { en: "skied", bn: "স্কিড" },
      participle: { en: "skied", bn: "স্কিড" },
      third: { en: "skis", bn: "স্কিজ" },
      ing: { en: "skiing", bn: "স্কিইং" }
    }
  },
  {
    word: "skid",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to slide, typically sideways or obliquely, on slippery ground",
    meaningBn: "পিছলে যাওয়া বা চাকা পিছলানো",
    forms: {
      base: { en: "skid", bn: "স্কিড" },
      past: { en: "skidded", bn: "স্কিডেড" },
      participle: { en: "skidded", bn: "স্কিডেড" },
      third: { en: "skids", bn: "স্কিডস" },
      ing: { en: "skidding", bn: "স্কিডিং" }
    }
  },
  {
    word: "slam",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shut a door, window, or lid forcefully and loudly",
    meaningBn: "সজোরে বন্ধ করা বা আছাড় মারা",
    forms: {
      base: { en: "slam", bn: "স্ল্যাম" },
      past: { en: "slammed", bn: "স্ল্যামড" },
      participle: { en: "slammed", bn: "স্ল্যামড" },
      third: { en: "slams", bn: "স্ল্যামস" },
      ing: { en: "slamming", bn: "স্ল্যামিং" }
    }
  },
  {
    word: "slay",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to kill a person or animal in a violent way",
    meaningBn: "বধ করা বা নির্মমভাবে হত্যা করা",
    forms: {
      base: { en: "slay", bn: "স্লে" },
      past: { en: "slew", bn: "স্লু" },
      participle: { en: "slain", bn: "স্লেইন" },
      third: { en: "slays", bn: "স্লেজ" },
      ing: { en: "slaying", bn: "স্লেয়িং" }
    }
  },
  {
    word: "sleep",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to rest with eyes closed and mind and body inactive",
    meaningBn: "ঘুমানো",
    forms: {
      base: { en: "sleep", bn: "স্লিপ" },
      past: { en: "slept", bn: "স্লেপ্ট" },
      participle: { en: "slept", bn: "স্লেপ্ট" },
      third: { en: "sleeps", bn: "স্লিপস" },
      ing: { en: "sleeping", bn: "স্লিপিং" }
    }
  },
  {
    word: "slide",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move smoothly along a surface while maintaining continuous contact with it",
    meaningBn: "পিছলে যাওয়া বা গড়িয়ে চলা",
    forms: {
      base: { en: "slide", bn: "স্লাইড" },
      past: { en: "slid", bn: "স্লিড" },
      participle: { en: "slid", bn: "স্লিড" },
      third: { en: "slides", bn: "স্লাইডস" },
      ing: { en: "sliding", bn: "স্লাইডিং" }
    }
  },
  {
    word: "slim",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make oneself thinner, especially by dieting or exercise",
    meaningBn: "রোগা হওয়া বা ওজন কমানো",
    forms: {
      base: { en: "slim", bn: "স্লিম" },
      past: { en: "slimmed", bn: "স্লিমড" },
      participle: { en: "slimmed", bn: "স্লিমড" },
      third: { en: "slims", bn: "স্লিমস" },
      ing: { en: "slimming", bn: "স্লিমিং" }
    }
  },
  {
    word: "sling",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to suspend or arrange so as to hang loosely; throw casually",
    meaningBn: "ঝুলিয়ে রাখা বা ছুঁড়ে মারা",
    forms: {
      base: { en: "sling", bn: "স্লিং" },
      past: { en: "slung", bn: "স্লাং" },
      participle: { en: "slung", bn: "স্লাং" },
      third: { en: "slings", bn: "স্লিংস" },
      ing: { en: "slinging", bn: "স্লিংয়িং" }
    }
  },
    {
    word: "slink",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move smoothly and quietly with gliding steps, in a stealthy or sensuous manner",
    meaningBn: "চুপিসারে সরে পড়া বা লুকিয়ে হাঁটা",
    forms: {
      base: { en: "slink", bn: "স্লিঙ্ক" },
      past: { en: "slunk", bn: "স্লাঙ্ক" },
      participle: { en: "slunk", bn: "স্লাঙ্ক" },
      third: { en: "slinks", bn: "স্লিঙ্কস" },
      ing: { en: "slinking", bn: "স্লিঙ্কিং" }
    }
  },
  {
    word: "slip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to slide unintentionally for a short distance, typically losing one's balance",
    meaningBn: "পিছলে যাওয়া বা ফসকে যাওয়া",
    forms: {
      base: { en: "slip", bn: "স্লিপ" },
      past: { en: "slipped", bn: "স্লিপড" },
      participle: { en: "slipped", bn: "স্লিপড" },
      third: { en: "slips", bn: "স্লিপস" },
      ing: { en: "slipping", bn: "স্লিপিং" }
    }
  },
  {
    word: "slit",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to make a long, narrow cut or opening in something",
    meaningBn: "চিরে ফেলা বা লম্বালম্বি কাটা",
    forms: {
      base: { en: "slit", bn: "স্লিট" },
      past: { en: "slit", bn: "স্লিট" },
      participle: { en: "slit", bn: "স্লিট" },
      third: { en: "slits", bn: "স্লিটস" },
      ing: { en: "slitting", bn: "স্লিটিং" }
    }
  },
  {
    word: "smash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to violently break something into pieces",
    meaningBn: "চূর্ণবিচূর্ণ করা বা সজোরে ভেঙে ফেলা",
    forms: {
      base: { en: "smash", bn: "স্ম্যাশ" },
      past: { en: "smashed", bn: "স্ম্যাশড" },
      participle: { en: "smashed", bn: "স্ম্যাশড" },
      third: { en: "smashes", bn: "স্ম্যাশেস" },
      ing: { en: "smashing", bn: "স্ম্যাশিং" }
    }
  },
  {
    word: "smell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to perceive or detect the odor or scent of something",
    meaningBn: "গন্ধ নেওয়া বা গন্ধ ছড়ানো",
    forms: {
      base: { en: "smell", bn: "স্মেল" },
      past: { en: "smelt", bn: "স্মেল্ট" },
      participle: { en: "smelt", bn: "স্মেল্ট" },
      third: { en: "smells", bn: "স্মেলস" },
      ing: { en: "smelling", bn: "স্মেলিং" }
    }
  },
  {
    word: "smile",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to form one's features into a pleased, kind, or amused expression",
    meaningBn: "মুচকি হাসা বা মৃদু হাসা",
    forms: {
      base: { en: "smile", bn: "স্মাইল" },
      past: { en: "smiled", bn: "স্মাইলড" },
      participle: { en: "smiled", bn: "স্মাইলড" },
      third: { en: "smiles", bn: "স্মাইলস" },
      ing: { en: "smiling", bn: "স্মাইলিং" }
    }
  },
  {
    word: "smite",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to strike with a firm blow; affect strongly",
    meaningBn: "সজোরে আঘাত করা বা বধ করা",
    forms: {
      base: { en: "smite", bn: "স্মাইট" },
      past: { en: "smote", bn: "স্মোট" },
      participle: { en: "smitten", bn: "স্মিটেন" },
      third: { en: "smites", bn: "স্মাইটস" },
      ing: { en: "smiting", bn: "স্মাইটিং" }
    }
  },
  {
    word: "smooth",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give a flat, regular surface or appearance to something",
    meaningBn: "মসৃণ করা বা সমান করা",
    forms: {
      base: { en: "smooth", bn: "স্মুদ" },
      past: { en: "smoothed", bn: "স্মুদড" },
      participle: { en: "smoothed", bn: "স্মুদড" },
      third: { en: "smooths", bn: "স্মুদস" },
      ing: { en: "smoothing", bn: "স্মুদিং" }
    }
  },
  {
    word: "smother",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to suffocate or stifle; cover completely",
    meaningBn: "শ্বাসরোধ করা বা চেপে ধরা",
    forms: {
      base: { en: "smother", bn: "স্মাদার" },
      past: { en: "smothered", bn: "স্মাদার্ড" },
      participle: { en: "smothered", bn: "স্মাদার্ড" },
      third: { en: "smothers", bn: "স্মাদার্স" },
      ing: { en: "smothering", bn: "স্মাদারিং" }
    }
  },
  {
    word: "snap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to break suddenly and completely, typically with a sharp cracking sound",
    meaningBn: "মট করে ভেঙে যাওয়া বা ছবি তোলা",
    forms: {
      base: { en: "snap", bn: "স্ন্যাপ" },
      past: { en: "snapped", bn: "স্ন্যাপড" },
      participle: { en: "snapped", bn: "স্ন্যাপড" },
      third: { en: "snaps", bn: "স্ন্যাপস" },
      ing: { en: "snapping", bn: "স্ন্যাপিং" }
    }
  },
  {
    word: "snatch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to quickly seize something in a rude or eager way",
    meaningBn: "ছিনিয়ে নেওয়া বা কেড়ে নেওয়া",
    forms: {
      base: { en: "snatch", bn: "স্ন্যাচ" },
      past: { en: "snatched", bn: "স্ন্যাচড" },
      participle: { en: "snatched", bn: "স্ন্যাচড" },
      third: { en: "snatches", bn: "স্ন্যাচেস" },
      ing: { en: "snatching", bn: "স্ন্যাচিং" }
    }
  },
  {
    word: "sneak",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move or go in a furtive or stealthy manner",
    meaningBn: "চুপিচুপি যাওয়া বা লুকিয়ে প্রবেশ করা",
    forms: {
      base: { en: "sneak", bn: "স্নিক" },
      past: { en: "snuck", bn: "স্নাক" },
      participle: { en: "snuck", bn: "স্নাক" },
      third: { en: "sneaks", bn: "স্নিকস" },
      ing: { en: "sneaking", bn: "স্নিকিং" }
    }
  },
  {
    word: "sneeze",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a sudden involuntary expulsion of air from the nose and mouth",
    meaningBn: "হাঁচি দেওয়া",
    forms: {
      base: { en: "sneeze", bn: "স্নিজ" },
      past: { en: "sneezed", bn: "স্নিজড" },
      participle: { en: "sneezed", bn: "স্নিজড" },
      third: { en: "sneezes", bn: "স্নিজেস" },
      ing: { en: "sneezing", bn: "স্নিজিং" }
    }
  },
  {
    word: "sniff",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to draw in air audibly through the nose to detect a smell or stop it from running",
    meaningBn: "নাক টানা বা গন্ধ শোঁকা",
    forms: {
      base: { en: "sniff", bn: "স্নিফ" },
      past: { en: "sniffed", bn: "স্নিফড" },
      participle: { en: "sniffed", bn: "স্নিফড" },
      third: { en: "sniffs", bn: "স্নিফস" },
      ing: { en: "sniffing", bn: "স্নিফিং" }
    }
  },
  {
    word: "soar",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fly or rise high in the air; increase rapidly",
    meaningBn: "অনেক উঁচুতে ওড়া বা দ্রুত বৃদ্ধি পাওয়া",
    forms: {
      base: { en: "soar", bn: "সোর" },
      past: { en: "soared", bn: "সোর্ড" },
      participle: { en: "soared", bn: "সোর্ড" },
      third: { en: "soars", bn: "সোর্স" },
      ing: { en: "soaring", bn: "সোরিং" }
    }
  },
  {
    word: "sob",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cry noisily, making loud, convulsive gasps",
    meaningBn: "ফুঁপিয়ে ফুঁপিয়ে কাঁদা",
    forms: {
      base: { en: "sob", bn: "সব" },
      past: { en: "sobbed", bn: "সবড" },
      participle: { en: "sobbed", bn: "সবড" },
      third: { en: "sobs", bn: "সবস" },
      ing: { en: "sobbing", bn: "সবিং" }
    }
  },
  {
    word: "solicit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to ask for or try to obtain something from someone",
    meaningBn: "আবেদন করা বা অনুনয় করা",
    forms: {
      base: { en: "solicit", bn: "সলিসিট" },
      past: { en: "solicited", bn: "সলিসিটেড" },
      participle: { en: "solicited", bn: "সলিসিটেড" },
      third: { en: "solicits", bn: "সলিসিটস" },
      ing: { en: "soliciting", bn: "সলিসিটিং" }
    }
  },
  {
    word: "solve",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to find an answer to, explanation for, or means of effectively dealing with a problem",
    meaningBn: "সমাধান করা",
    forms: {
      base: { en: "solve", bn: "সলভ" },
      past: { en: "solved", bn: "সলভড" },
      participle: { en: "solved", bn: "সলভড" },
      third: { en: "solves", bn: "সলভস" },
      ing: { en: "solving", bn: "সলভিং" }
    }
  },
  {
    word: "soothe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to gently calm a person or their feelings; relieve pain",
    meaningBn: "প্রশমিত করা বা শান্ত করা",
    forms: {
      base: { en: "soothe", bn: "সুদ" },
      past: { en: "soothed", bn: "সুদড" },
      participle: { en: "soothed", bn: "সুদড" },
      third: { en: "soothes", bn: "সুদস" },
      ing: { en: "soothing", bn: "সুদিং" }
    }
  },
  {
    word: "sort",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange systematically in groups; separate according to type",
    meaningBn: "বাছাই করা বা সাজানো",
    forms: {
      base: { en: "sort", bn: "সর্ট" },
      past: { en: "sorted", bn: "সর্টেড" },
      participle: { en: "sorted", bn: "সর্টেড" },
      third: { en: "sorts", bn: "সর্টস" },
      ing: { en: "sorting", bn: "সর্টিং" }
    }
  },
  {
    word: "sow",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to plant seed by scattering it on or in the earth",
    meaningBn: "বীজ বপন করা",
    forms: {
      base: { en: "sow", bn: "সো" },
      past: { en: "sowed", bn: "সোড" },
      participle: { en: "sown", bn: "সোন" },
      third: { en: "sows", bn: "সোজ" },
      ing: { en: "sowing", bn: "সোয়িং" }
    }
  },
    {
    word: "sparkle",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shine brightly with flashes of light",
    meaningBn: "ঝিকমিক করা বা ঝলমল করা",
    forms: {
      base: { en: "sparkle", bn: "স্পার্কল" },
      past: { en: "sparkled", bn: "স্পার্কলড" },
      participle: { en: "sparkled", bn: "স্পার্কলড" },
      third: { en: "sparkles", bn: "স্পার্কলস" },
      ing: { en: "sparkling", bn: "স্পার্কলিং" }
    }
  },
  {
    word: "speak",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to say something in order to convey information, an opinion, or a feeling",
    meaningBn: "কথা বলা",
    forms: {
      base: { en: "speak", bn: "স্পিক" },
      past: { en: "spoke", bn: "স্পোক" },
      participle: { en: "spoken", bn: "স্পোকেন" },
      third: { en: "speaks", bn: "স্পিকস" },
      ing: { en: "speaking", bn: "স্পিকিং" }
    }
  },
  {
    word: "speed",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move quickly; travel at an excessive or illegal speed",
    meaningBn: "দ্রুতগতিতে চলা বা গতি বাড়ানো",
    forms: {
      base: { en: "speed", bn: "স্পিড" },
      past: { en: "sped", bn: "স্পেড" },
      participle: { en: "sped", bn: "স্পেড" },
      third: { en: "speeds", bn: "স্পিডস" },
      ing: { en: "speeding", bn: "স্পিডিং" }
    }
  },
  {
    word: "spell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to write or name the letters that form a word in correct sequence",
    meaningBn: "বানান করা",
    forms: {
      base: { en: "spell", bn: "স্পেল" },
      past: { en: "spelt", bn: "স্পেল্ট" },
      participle: { en: "spelt", bn: "স্পেল্ট" },
      third: { en: "spells", bn: "স্পেলস" },
      ing: { en: "spelling", bn: "স্পেলিং" }
    }
  },
  {
    word: "spend",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to pay out money in buying or hiring goods or services; pass time",
    meaningBn: "খরচ করা বা সময় কাটানো",
    forms: {
      base: { en: "spend", bn: "স্পেন্ড" },
      past: { en: "spent", bn: "স্পেন্ট" },
      participle: { en: "spent", bn: "স্পেন্ট" },
      third: { en: "spends", bn: "স্পেন্ডস" },
      ing: { en: "spending", bn: "স্পেন্ডিং" }
    }
  },
  {
    word: "spill",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to cause or allow liquid to flow over the edge of its container",
    meaningBn: "ছলকে পড়া বা পড়ে যাওয়া",
    forms: {
      base: { en: "spill", bn: "স্পিল" },
      past: { en: "spilt", bn: "স্পিল্ট" },
      participle: { en: "spilt", bn: "স্পিল্ট" },
      third: { en: "spills", bn: "স্পিলস" },
      ing: { en: "spilling", bn: "স্পিলিং" }
    }
  },
  {
    word: "spin",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to turn or cause to turn or whirl around quickly; draw out and twist fibers into thread",
    meaningBn: "ঘোরা বা সুতা কাটা",
    forms: {
      base: { en: "spin", bn: "স্পিন" },
      past: { en: "spun", bn: "স্পান" },
      participle: { en: "spun", bn: "স্পান" },
      third: { en: "spins", bn: "স্পিনস" },
      ing: { en: "spinning", bn: "স্পিনিং" }
    }
  },
  {
    word: "spit",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to eject saliva forcibly from one's mouth",
    meaningBn: "থুতু ফেলা",
    forms: {
      base: { en: "spit", bn: "স্পিট" },
      past: { en: "spat", bn: "স্প্যাট" },
      participle: { en: "spat", bn: "স্প্যাট" },
      third: { en: "spits", bn: "স্পিটস" },
      ing: { en: "spitting", bn: "স্পিটিং" }
    }
  },
  {
    word: "split",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to break or cause to break forcibly into parts, especially into halves",
    meaningBn: "ভাগ করা বা চিরে ফেলা",
    forms: {
      base: { en: "split", bn: "স্প্লিট" },
      past: { en: "split", bn: "স্প্লিট" },
      participle: { en: "split", bn: "স্প্লিট" },
      third: { en: "splits", bn: "স্প্লিটস" },
      ing: { en: "splitting", bn: "স্প্লিটিং" }
    }
  },
  {
    word: "spoil",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to diminish or destroy the value or quality of; harm the character of a child by being too indulgent",
    meaningBn: "নষ্ট করা বা প্রশ্রয় দিয়ে বিগড়ে দেওয়া",
    forms: {
      base: { en: "spoil", bn: "স্পয়েল" },
      past: { en: "spoilt", bn: "স্পয়েল্ট" },
      participle: { en: "spoilt", bn: "স্পয়েল্ট" },
      third: { en: "spoils", bn: "স্পয়েলস" },
      ing: { en: "spoiling", bn: "স্পয়েলিং" }
    }
  },
  {
    word: "spray",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to apply liquid in the form of tiny drops",
    meaningBn: "ছিটানো বা স্প্রে করা",
    forms: {
      base: { en: "spray", bn: "স্প্রে" },
      past: { en: "sprayed", bn: "স্প্রেইড" },
      participle: { en: "sprayed", bn: "স্প্রেইড" },
      third: { en: "sprays", bn: "স্প্রেজ" },
      ing: { en: "spraying", bn: "স্প্রেয়িং" }
    }
  },
  {
    word: "spread",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to open out something so as to extend its surface area, width, or length",
    meaningBn: "ছড়িয়ে দেওয়া বা বিস্তৃত করা",
    forms: {
      base: { en: "spread", bn: "স্প্রেড" },
      past: { en: "spread", bn: "স্প্রেড" },
      participle: { en: "spread", bn: "স্প্রেড" },
      third: { en: "spreads", bn: "স্প্রেডস" },
      ing: { en: "spreading", bn: "স্প্রেডিং" }
    }
  },
  {
    word: "spring",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to move or jump suddenly or rapidly upward or forward",
    meaningBn: "লাফিয়ে ওঠা বা উৎপন্ন হওয়া",
    forms: {
      base: { en: "spring", bn: "স্প্রিং" },
      past: { en: "sprang", bn: "স্প্র্যাং" },
      participle: { en: "sprung", bn: "স্প্রাং" },
      third: { en: "springs", bn: "স্প্রিংস" },
      ing: { en: "springing", bn: "স্প্রিংয়িং" }
    }
  },
  {
    word: "speak",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to say words in order to convey information",
    meaningBn: "কথা বলা",
    forms: {
      base: { en: "speak", bn: "স্পিক" },
      past: { en: "spoke", bn: "স্পোক" },
      participle: { en: "spoken", bn: "স্পোকেন" },
      third: { en: "speaks", bn: "স্পিকস" },
      ing: { en: "speaking", bn: "স্পিকিং" }
    }
  },
  {
    word: "sprout",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put forth shoots; begin to grow",
    meaningBn: "অঙ্কুরিত হওয়া বা গজানো",
    forms: {
      base: { en: "sprout", bn: "স্প্রাউট" },
      past: { en: "sprouted", bn: "স্প্রাউটেড" },
      participle: { en: "sprouted", bn: "স্প্রাউটেড" },
      third: { en: "sprouts", bn: "স্প্রাউটস" },
      ing: { en: "sprouting", bn: "স্প্রাউটিং" }
    }
  },
  {
    word: "squeeze",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to firmly press something from opposite or all sides",
    meaningBn: "চাপা বা নিংড়ানো",
    forms: {
      base: { en: "squeeze", bn: "স্কুইজ" },
      past: { en: "squeezed", bn: "স্কুইজড" },
      participle: { en: "squeezed", bn: "স্কুইজড" },
      third: { en: "squeezes", bn: "স্কুইজেস" },
      ing: { en: "squeezing", bn: "স্কুইজিং" }
    }
  },
  {
    word: "stand",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to have or maintain an upright position, supported by one's feet",
    meaningBn: "দাঁড়ানো",
    forms: {
      base: { en: "stand", bn: "স্ট্যান্ড" },
      past: { en: "stood", bn: "স্টুড" },
      participle: { en: "stood", bn: "স্টুড" },
      third: { en: "stands", bn: "স্ট্যান্ডস" },
      ing: { en: "standing", bn: "স্ট্যান্ডিং" }
    }
  },
  {
    word: "stare",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look fixedly or vacantly at someone or something with one's eyes wide open",
    meaningBn: "একদৃষ্টিতে তাকিয়ে থাকা",
    forms: {
      base: { en: "stare", bn: "স্টেয়ার" },
      past: { en: "stared", bn: "স্টেয়ার্ড" },
      participle: { en: "stared", bn: "স্টেয়ার্ড" },
      third: { en: "stares", bn: "স্টেয়ার্স" },
      ing: { en: "staring", bn: "স্টেয়ারিং" }
    }
  },
  {
    word: "start",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to begin or be reckoned from a particular point in time or space",
    meaningBn: "শুরু করা বা আরম্ভ করা",
    forms: {
      base: { en: "start", bn: "স্টার্ট" },
      past: { en: "started", bn: "স্টার্টেড" },
      participle: { en: "started", bn: "স্টার্টেড" },
      third: { en: "starts", bn: "স্টার্টস" },
      ing: { en: "starting", bn: "স্টার্টিং" }
    }
  },
  {
    word: "state",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express something definitely or clearly in speech or writing",
    meaningBn: "বিবৃত করা বা বলা",
    forms: {
      base: { en: "state", bn: "স্টেট" },
      past: { en: "stated", bn: "স্টেটেড" },
      participle: { en: "stated", bn: "স্টেটেড" },
      third: { en: "states", bn: "স্টেটস" },
      ing: { en: "stating", bn: "স্টেটিং" }
    }
  },
  {
    word: "stay",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to remain in the same place",
    meaningBn: "থাকা বা অবস্থান করা",
    forms: {
      base: { en: "stay", bn: "স্টে" },
      past: { en: "stayed", bn: "স্টেইড" },
      participle: { en: "stayed", bn: "স্টেইড" },
      third: { en: "stays", bn: "স্টেজ" },
      ing: { en: "staying", bn: "স্টেয়িং" }
    }
  },
  {
    word: "steal",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to take another person's property without permission or legal right",
    meaningBn: "চুরি করা",
    forms: {
      base: { en: "steal", bn: "স্টিল" },
      past: { en: "stole", bn: "স্টোল" },
      participle: { en: "stolen", bn: "স্টোলেন" },
      third: { en: "steals", bn: "স্টিলস" },
      ing: { en: "stealing", bn: "স্টিলিং" }
    }
  },
  {
    word: "steep",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to soak food or tea in water or other liquid so as to extract its flavor or soften it",
    meaningBn: "ভিজিয়ে রাখা বা ডুবিয়ে রাখা",
    forms: {
      base: { en: "steep", bn: "স্টিপ" },
      past: { en: "steeped", bn: "স্টিপড" },
      participle: { en: "steeped", bn: "স্টিপড" },
      third: { en: "steeps", bn: "স্টিপস" },
      ing: { en: "steeping", bn: "স্টিপিং" }
    }
  },
  {
    word: "stem",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to stop or restrict the flow of something; originate in or be caused by",
    meaningBn: "উৎপন্ন হওয়া বা গতিরোধ করা",
    forms: {
      base: { en: "stem", bn: "স্টেম" },
      past: { en: "stemmed", bn: "স্টেমড" },
      participle: { en: "stemmed", bn: "স্টেমড" },
      third: { en: "stems", bn: "স্টেমস" },
      ing: { en: "stemming", bn: "স্টেমিং" }
    }
  },
    {
    word: "step",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to lift and set down one's foot or one foot after the other in order to walk",
    meaningBn: "পা ফেলা বা পদক্ষেপ নেওয়া",
    forms: {
      base: { en: "step", bn: "স্টেপ" },
      past: { en: "stepped", bn: "স্টেপড" },
      participle: { en: "stepped", bn: "স্টেপড" },
      third: { en: "steps", bn: "স্টেপস" },
      ing: { en: "stepping", bn: "স্টেপিং" }
    }
  },
  {
    word: "sterilise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something free from bacteria or other living microorganisms",
    meaningBn: "জীবাণুমুক্ত করা",
    forms: {
      base: { en: "sterilise", bn: "স্টেরিলাইজ" },
      past: { en: "sterilised", bn: "স্টেরিলাইজড" },
      participle: { en: "sterilised", bn: "স্টেরিলাইজড" },
      third: { en: "sterilises", bn: "স্টেরিলাইজেস" },
      ing: { en: "sterilising", bn: "স্টেরিলাইজিং" }
    }
  },
  {
    word: "stick",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to push a sharp or pointed object into something; adhere or cling to",
    meaningBn: "লেগে থাকা বা বিঁধে দেওয়া",
    forms: {
      base: { en: "stick", bn: "স্টিক" },
      past: { en: "stuck", bn: "স্টাক" },
      participle: { en: "stuck", bn: "স্টাক" },
      third: { en: "sticks", bn: "স্টিকস" },
      ing: { en: "sticking", bn: "স্টিকিং" }
    }
  },
  {
    word: "stimulate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to raise levels of physiological or nervous activity; encourage interest or activity",
    meaningBn: "উদ্দীপিত করা বা উৎসাহিত করা",
    forms: {
      base: { en: "stimulate", bn: "স্টিমিউলেট" },
      past: { en: "stimulated", bn: "স্টিমিউলেটেড" },
      participle: { en: "stimulated", bn: "স্টিমিউলেটেড" },
      third: { en: "stimulates", bn: "স্টিমিউলেটস" },
      ing: { en: "stimulating", bn: "স্টিমিউলেটিং" }
    }
  },
  {
    word: "sting",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to wound or pierce with a sting; cause sharp pain",
    meaningBn: "হুল ফোটানো বা জ্বালা করা",
    forms: {
      base: { en: "sting", bn: "স্টিং" },
      past: { en: "stung", bn: "স্টাং" },
      participle: { en: "stung", bn: "স্টাং" },
      third: { en: "stings", bn: "স্টিংস" },
      ing: { en: "stinging", bn: "স্টিংয়িং" }
    }
  },
  {
    word: "stink",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to have a strong unpleasant smell",
    meaningBn: "দুর্গন্ধ ছড়ানো",
    forms: {
      base: { en: "stink", bn: "স্টিঙ্ক" },
      past: { en: "stank", bn: "স্ট্যাঙ্ক" },
      participle: { en: "stunk", bn: "স্টাঙ্ক" },
      third: { en: "stinks", bn: "স্টিঙ্কস" },
      ing: { en: "stinking", bn: "স্টিঙ্কিং" }
    }
  },
  {
    word: "stir",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move a spoon or other implement round and round in a liquid or other substance",
    meaningBn: "নাড়ানো বা আলোড়িত করা",
    forms: {
      base: { en: "stir", bn: "স্টার" },
      past: { en: "stirred", bn: "স্টার্ড" },
      participle: { en: "stirred", bn: "স্টার্ড" },
      third: { en: "stirs", bn: "স্টার্স" },
      ing: { en: "stirring", bn: "স্টারিং" }
    }
  },
  {
    word: "stitch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make, mend, or join something with stitches",
    meaningBn: "সেলাই করা বা ফোঁড় দেওয়া",
    forms: {
      base: { en: "stitch", bn: "স্টিচ" },
      past: { en: "stitched", bn: "স্টিচড" },
      participle: { en: "stitched", bn: "স্টিচড" },
      third: { en: "stitches", bn: "স্টিচেস" },
      ing: { en: "stitching", bn: "স্টিচিং" }
    }
  },
  {
    word: "stoop",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bend one's head or body forward and downward",
    meaningBn: "নত হওয়া বা ঝুঁকে পড়া",
    forms: {
      base: { en: "stoop", bn: "স্টুপ" },
      past: { en: "stooped", bn: "স্টুপড" },
      participle: { en: "stooped", bn: "স্টুপড" },
      third: { en: "stoops", bn: "স্টুপস" },
      ing: { en: "stooping", bn: "স্টুপিং" }
    }
  },
  {
    word: "stop",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come to an end; cease to happen or move",
    meaningBn: "থামা বা বন্ধ করা",
    forms: {
      base: { en: "stop", bn: "স্টপ" },
      past: { en: "stopped", bn: "স্টপড" },
      participle: { en: "stopped", bn: "স্টপড" },
      third: { en: "stops", bn: "স্টপস" },
      ing: { en: "stopping", bn: "স্টপিং" }
    }
  },
  {
    word: "store",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep or accumulate something for future use",
    meaningBn: "জমা করা বা সংরক্ষণ করা",
    forms: {
      base: { en: "store", bn: "স্টোর" },
      past: { en: "stored", bn: "স্টোর্ড" },
      participle: { en: "stored", bn: "স্টোর্ড" },
      third: { en: "stores", bn: "স্টোর্স" },
      ing: { en: "storing", bn: "স্টোরিং" }
    }
  },
  {
    word: "strain",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to force a part of one's body or oneself to make a strenuous effort; filter",
    meaningBn: "ছাঁকা বা অতিরিক্ত চাপ দেওয়া",
    forms: {
      base: { en: "strain", bn: "স্ট্রেইন" },
      past: { en: "strained", bn: "স্ট্রেইন্ড" },
      participle: { en: "strained", bn: "স্ট্রেইন্ড" },
      third: { en: "strains", bn: "স্ট্রেইনস" },
      ing: { en: "straining", bn: "স্ট্রেইনিং" }
    }
  },
  {
    word: "stray",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move away aimlessly from a group or from the right course or place",
    meaningBn: "পথভ্রষ্ট হওয়া বা দলছুট হওয়া",
    forms: {
      base: { en: "stray", bn: "স্ট্রে" },
      past: { en: "strayed", bn: "স্ট্রেইড" },
      participle: { en: "strayed", bn: "স্ট্রেইড" },
      third: { en: "strays", bn: "স্ট্রেজ" },
      ing: { en: "straying", bn: "স্ট্রেয়িং" }
    }
  },
  {
    word: "stress",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give particular emphasis or importance to a point, statement, or idea",
    meaningBn: "জোর দেওয়া বা মানসিক চাপ সৃষ্টি করা",
    forms: {
      base: { en: "stress", bn: "স্ট্রেস" },
      past: { en: "stressed", bn: "স্ট্রেসড" },
      participle: { en: "stressed", bn: "স্ট্রেসড" },
      third: { en: "stresses", bn: "স্ট্রেসেস" },
      ing: { en: "stressing", bn: "স্ট্রেসিং" }
    }
  },
  {
    word: "stretch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be made or be capable of being made longer or wider without tearing or breaking",
    meaningBn: "প্রসারিত করা বা টেনে লম্বা করা",
    forms: {
      base: { en: "stretch", bn: "স্ট্রেচ" },
      past: { en: "stretched", bn: "স্ট্রেচড" },
      participle: { en: "stretched", bn: "স্ট্রেচড" },
      third: { en: "stretches", bn: "স্ট্রেচেস" },
      ing: { en: "stretching", bn: "স্ট্রেচিং" }
    }
  },
  {
    word: "strew",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to scatter or spread things untidily over a surface or area",
    meaningBn: "ছড়িয়ে ছিটিয়ে রাখা",
    forms: {
      base: { en: "strew", bn: "স্ট্রু" },
      past: { en: "strewed", bn: "স্ট্রুড" },
      participle: { en: "strewn", bn: "স্ট্রুন" },
      third: { en: "strews", bn: "স্ট্রুজ" },
      ing: { en: "strewing", bn: "স্ট্রুইং" }
    }
  },
  {
    word: "stride",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to walk with long, decisive steps in a specified direction",
    meaningBn: "লম্বা পা ফেলে হাঁটা",
    forms: {
      base: { en: "stride", bn: "স্ট্রাইড" },
      past: { en: "strode", bn: "স্ট্রোড" },
      participle: { en: "stridden", bn: "স্ট্রিডেন" },
      third: { en: "strides", bn: "স্ট্রাইডস" },
      ing: { en: "striding", bn: "স্ট্রাইডিং" }
    }
  },
  {
    word: "strike",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to hit forcibly and deliberately with one's hand or a weapon; go on strike",
    meaningBn: "আঘাত করা বা ধর্মঘট করা",
    forms: {
      base: { en: "strike", bn: "স্ট্রাইক" },
      past: { en: "struck", bn: "স্ট্রাক" },
      participle: { en: "struck", bn: "স্ট্রাক" },
      third: { en: "strikes", bn: "স্ট্রাইকস" },
      ing: { en: "striking", bn: "স্ট্রাইকিং" }
    }
  },
  {
    word: "string",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to hang something so that it stretches in a long line; thread beads",
    meaningBn: "সুতায় গাঁথা বা তার লাগানো",
    forms: {
      base: { en: "string", bn: "স্ট্রিং" },
      past: { en: "strung", bn: "স্ট্রাং" },
      participle: { en: "strung", bn: "স্ট্রাং" },
      third: { en: "strings", bn: "স্ট্রিংস" },
      ing: { en: "stringing", bn: "স্ট্রিংয়িং" }
    }
  },
  {
    word: "strive",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to make great efforts to achieve or obtain something",
    meaningBn: "প্রাণপণ চেষ্টা করা বা সংগ্রাম করা",
    forms: {
      base: { en: "strive", bn: "স্ট্রাইভ" },
      past: { en: "strove", bn: "স্ট্রোভ" },
      participle: { en: "striven", bn: "স্ট্রিভেন" },
      third: { en: "strives", bn: "স্ট্রাইভস" },
      ing: { en: "striving", bn: "স্ট্রাইভিং" }
    }
  },
    {
    word: "study",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to devote time and attention to acquiring knowledge on an academic subject",
    meaningBn: "পড়াশোনা করা বা অধ্যয়ন করা",
    forms: {
      base: { en: "study", bn: "স্টাডি" },
      past: { en: "studied", bn: "স্টাডিড" },
      participle: { en: "studied", bn: "স্টাডিড" },
      third: { en: "studies", bn: "স্টাডিজ" },
      ing: { en: "studying", bn: "স্টাডিইং" }
    }
  },
  {
    word: "submit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to accept or yield to a superior force or to the authority or will of another person; present for consideration",
    meaningBn: "জমা দেওয়া বা বশ্যতা স্বীকার করা",
    forms: {
      base: { en: "submit", bn: "সাবমিট" },
      past: { en: "submitted", bn: "সাবমিটেড" },
      participle: { en: "submitted", bn: "সাবমিটেড" },
      third: { en: "submits", bn: "সাবমিটস" },
      ing: { en: "submitting", bn: "সাবমিটিং" }
    }
  },
  {
    word: "subscribe",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to arrange to receive something regularly, typically a publication, by paying in advance",
    meaningBn: "সদস্য হওয়া বা গ্রাহক হওয়া",
    forms: {
      base: { en: "subscribe", bn: "সাবস্ক্রাইব" },
      past: { en: "subscribed", bn: "সাবস্ক্রাইবড" },
      participle: { en: "subscribed", bn: "সাবস্ক্রাইবড" },
      third: { en: "subscribes", bn: "সাবস্ক্রাইবস" },
      ing: { en: "subscribing", bn: "সাবস্ক্রাইবিং" }
    }
  },
  {
    word: "subtract",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take away a number or amount from another to calculate the difference",
    meaningBn: "বিয়োগ করা বা বাদ দেওয়া",
    forms: {
      base: { en: "subtract", bn: "সাবট্রাক্ট" },
      past: { en: "subtracted", bn: "সাবট্রাক্টেড" },
      participle: { en: "subtracted", bn: "সাবট্রাক্টেড" },
      third: { en: "subtracts", bn: "সাবট্রাক্টস" },
      ing: { en: "subtracting", bn: "সাবট্রাক্টিং" }
    }
  },
  {
    word: "succeed",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to achieve the desired aim or result",
    meaningBn: "সফল হওয়া বা কৃতকার্য হওয়া",
    forms: {
      base: { en: "succeed", bn: "সাকসিড" },
      past: { en: "succeeded", bn: "সাকসিডেড" },
      participle: { en: "succeeded", bn: "সাকসিডেড" },
      third: { en: "succeeds", bn: "সাকসিডস" },
      ing: { en: "succeeding", bn: "সাকসিডিং" }
    }
  },
  {
    word: "suck",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to draw into the mouth by contracting the muscles of the lip and mouth to make a partial vacuum",
    meaningBn: "চোষা বা শুষে নেওয়া",
    forms: {
      base: { en: "suck", bn: "সাক" },
      past: { en: "sucked", bn: "সাকড" },
      participle: { en: "sucked", bn: "সাকড" },
      third: { en: "sucks", bn: "সাকস" },
      ing: { en: "sucking", bn: "সাকিং" }
    }
  },
  {
    word: "suffer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to experience or be subjected to something bad or unpleasant",
    meaningBn: "কষ্ট পাওয়া বা ভোগা",
    forms: {
      base: { en: "suffer", bn: "সাফার" },
      past: { en: "suffered", bn: "সাফার্ড" },
      participle: { en: "suffered", bn: "সাফার্ড" },
      third: { en: "suffers", bn: "সাফার্স" },
      ing: { en: "suffering", bn: "সাফারিং" }
    }
  },
  {
    word: "suggest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put forward for consideration",
    meaningBn: "পরামর্শ দেওয়া বা প্রস্তাব করা",
    forms: {
      base: { en: "suggest", bn: "সাজেস্ট" },
      past: { en: "suggested", bn: "সাজেস্টেড" },
      participle: { en: "suggested", bn: "সাজেস্টেড" },
      third: { en: "suggests", bn: "সাজেস্টস" },
      ing: { en: "suggesting", bn: "সাজেস্টিং" }
    }
  },
  {
    word: "summon",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to authoritatively or urgently call on someone to be present",
    meaningBn: "তলব করা বা ডেকে পাঠানো",
    forms: {
      base: { en: "summon", bn: "সামন" },
      past: { en: "summoned", bn: "সামনড" },
      participle: { en: "summoned", bn: "সামনড" },
      third: { en: "summons", bn: "সামনস" },
      ing: { en: "summoning", bn: "সামনিং" }
    }
  },
  {
    word: "supply",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make something needed or wanted available to someone; provide",
    meaningBn: "সরবরাহ করা বা জোগান দেওয়া",
    forms: {
      base: { en: "supply", bn: "সাপ্লাই" },
      past: { en: "supplied", bn: "সাপ্লাইড" },
      participle: { en: "supplied", bn: "সাপ্লাইড" },
      third: { en: "supplies", bn: "সাপ্লাইজ" },
      ing: { en: "supplying", bn: "সাপ্লাইং" }
    }
  },
  {
    word: "support",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bear all or part of the weight of; give assistance to",
    meaningBn: "সমর্থন করা বা সাহায্য করা",
    forms: {
      base: { en: "support", bn: "সাপোর্ট" },
      past: { en: "supported", bn: "সাপোর্টেড" },
      participle: { en: "supported", bn: "সাপোর্টেড" },
      third: { en: "supports", bn: "সাপোর্টস" },
      ing: { en: "supporting", bn: "সাপোর্টিং" }
    }
  },
  {
    word: "suppose",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to assume that something is the case on the basis of evidence or probability",
    meaningBn: "মনে করা বা অনুমান করা",
    forms: {
      base: { en: "suppose", bn: "সাপোজ" },
      past: { en: "supposed", bn: "সাপোজড" },
      participle: { en: "supposed", bn: "সাপোজড" },
      third: { en: "supposes", bn: "সাপোজেস" },
      ing: { en: "supposing", bn: "সাপোজিং" }
    }
  },
  {
    word: "surge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move suddenly and powerfully forward or upward",
    meaningBn: "উথলে ওঠা বা প্রবল বেগে এগিয়ে যাওয়া",
    forms: {
      base: { en: "surge", bn: "সার্জ" },
      past: { en: "surged", bn: "সার্জড" },
      participle: { en: "surged", bn: "সার্জড" },
      third: { en: "surges", bn: "সার্জেস" },
      ing: { en: "surging", bn: "সার্জিং" }
    }
  },
  {
    word: "surmise",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to suppose that something is true without having evidence to confirm it",
    meaningBn: "অনুমান করা বা আন্দাজ করা",
    forms: {
      base: { en: "surmise", bn: "সারমাইজ" },
      past: { en: "surmised", bn: "সারমাইজড" },
      participle: { en: "surmised", bn: "সারমাইজড" },
      third: { en: "surmises", bn: "সারমাইজেস" },
      ing: { en: "surmising", bn: "সারমাইজিং" }
    }
  },
  {
    word: "surpass",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to exceed; be greater than",
    meaningBn: "ছাড়িয়ে যাওয়া বা অতিক্রম করা",
    forms: {
      base: { en: "surpass", bn: "সারপাস" },
      past: { en: "surpassed", bn: "সারপাসড" },
      participle: { en: "surpassed", bn: "সারপাসড" },
      third: { en: "surpasses", bn: "সারপাসেস" },
      ing: { en: "surpassing", bn: "সারপাসিং" }
    }
  },
  {
    word: "surround",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be all around someone or something",
    meaningBn: "ঘিরে ফেলা বা বেষ্টন করা",
    forms: {
      base: { en: "surround", bn: "সারাউন্ড" },
      past: { en: "surrounded", bn: "সারাউন্ডেড" },
      participle: { en: "surrounded", bn: "সারাউন্ডেড" },
      third: { en: "surrounds", bn: "সারাউন্ডস" },
      ing: { en: "surrounding", bn: "সারাউন্ডিং" }
    }
  },
  {
    word: "survey",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look closely at or examine someone or something; conduct a poll",
    meaningBn: "জরিপ করা বা পরিদর্শন করা",
    forms: {
      base: { en: "survey", bn: "সার্ভে" },
      past: { en: "surveyed", bn: "সার্ভেইড" },
      participle: { en: "surveyed", bn: "সার্ভেইড" },
      third: { en: "surveys", bn: "সার্ভেজ" },
      ing: { en: "surveying", bn: "সার্ভেয়িং" }
    }
  },
  {
    word: "survive",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to continue to live or exist, especially in spite of danger or hardship",
    meaningBn: "বেঁচে থাকা বা টিকে থাকা",
    forms: {
      base: { en: "survive", bn: "সারভাইভ" },
      past: { en: "survived", bn: "সারভাইভড" },
      participle: { en: "survived", bn: "সারভাইভড" },
      third: { en: "survives", bn: "সারভাইভস" },
      ing: { en: "surviving", bn: "সারভাইভিং" }
    }
  },
  {
    word: "swallow",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause or allow something, especially food or drink, to pass down the throat",
    meaningBn: "গিলে ফেলা বা গলাধঃকরণ করা",
    forms: {
      base: { en: "swallow", bn: "সোয়ালো" },
      past: { en: "swallowed", bn: "সোয়ালোড" },
      participle: { en: "swallowed", bn: "সোয়ালোড" },
      third: { en: "swallows", bn: "সোয়ালোজ" },
      ing: { en: "swallowing", bn: "সোয়ালোয়িং" }
    }
  },
  {
    word: "sway",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or cause to move slowly or rhythmically backward and forward or from side to side",
    meaningBn: "দোলা বা প্রভাবিত করা",
    forms: {
      base: { en: "sway", bn: "সোয়ে" },
      past: { en: "swayed", bn: "সোয়েইড" },
      participle: { en: "swayed", bn: "সোয়েইড" },
      third: { en: "sways", bn: "সোয়েজ" },
      ing: { en: "swaying", bn: "সোয়েয়িং" }
    }
  },
    {
    word: "swear",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to make a solemn statement or promise undertaking to do something",
    meaningBn: "শপথ করা বা দিব্যি কাটা",
    forms: {
      base: { en: "swear", bn: "সোয়েয়ার" },
      past: { en: "swore", bn: "সোর" },
      participle: { en: "sworn", bn: "সোর্ন" },
      third: { en: "swears", bn: "সোয়েয়ার্স" },
      ing: { en: "swearing", bn: "সোয়েয়ারিং" }
    }
  },
  {
    word: "sweat",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to exude sweat through the pores of the skin",
    meaningBn: "ঘামা বা ঘাম ঝরানো",
    forms: {
      base: { en: "sweat", bn: "সোয়েট" },
      past: { en: "sweat", bn: "সোয়েট" },
      participle: { en: "sweat", bn: "সোয়েট" },
      third: { en: "sweats", bn: "সোয়েটস" },
      ing: { en: "sweating", bn: "সোয়েটিং" }
    }
  },
  {
    word: "sweep",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to clean an area by brushing away dirt or litter",
    meaningBn: "ঝাড়ু দেওয়া বা পরিষ্কার করা",
    forms: {
      base: { en: "sweep", bn: "সুইপ" },
      past: { en: "swept", bn: "সোয়েপ্ট" },
      participle: { en: "swept", bn: "সোয়েপ্ট" },
      third: { en: "sweeps", bn: "সুইপস" },
      ing: { en: "sweeping", bn: "সুইপিং" }
    }
  },
  {
    word: "swell",
    type: "irregular",
    pattern: "v1-v2-regular-v3-en",
    patternLabel: "Regular past + -en participle",
    meaningEn: "to become larger or rounder in size, typically as a result of an accumulation of fluid",
    meaningBn: "ফুলে ওঠা বা স্ফীত হওয়া",
    forms: {
      base: { en: "swell", bn: "সোয়েল" },
      past: { en: "swelled", bn: "সোয়েলড" },
      participle: { en: "swollen", bn: "সোলেন" },
      third: { en: "swells", bn: "সোয়েলস" },
      ing: { en: "swelling", bn: "সোয়েলিং" }
    }
  },
  {
    word: "swim",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to propel the body through water by using the limbs",
    meaningBn: "সাঁতার কাটা",
    forms: {
      base: { en: "swim", bn: "সুইম" },
      past: { en: "swam", bn: "সোয়াম" },
      participle: { en: "swum", bn: "সোয়াম" },
      third: { en: "swims", bn: "সুইমস" },
      ing: { en: "swimming", bn: "সুইমিং" }
    }
  },
  {
    word: "swing",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move or cause to move back and forth or from side to side while suspended",
    meaningBn: "দোলা বা ঝোলা",
    forms: {
      base: { en: "swing", bn: "সুইং" },
      past: { en: "swung", bn: "সোয়াং" },
      participle: { en: "swung", bn: "সোয়াং" },
      third: { en: "swings", bn: "সুইংস" },
      ing: { en: "swinging", bn: "সুইংয়িং" }
    }
  },
  {
    word: "swot",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to study hard, especially before an examination",
    meaningBn: "খুব মনোযোগ দিয়ে পড়াশোনা করা বা মুখস্থ করা",
    forms: {
      base: { en: "swot", bn: "সোয়ট" },
      past: { en: "swotted", bn: "সোয়টেড" },
      participle: { en: "swotted", bn: "সোয়টেড" },
      third: { en: "swots", bn: "সোয়টস" },
      ing: { en: "swotting", bn: "সোয়টিং" }
    }
  },
  // === T ===
  {
    word: "take",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to lay hold of something with one's hands",
    meaningBn: "নেওয়া বা গ্রহণ করা",
    forms: {
      base: { en: "take", bn: "টেক" },
      past: { en: "took", bn: "টুক" },
      participle: { en: "taken", bn: "টেকেন" },
      third: { en: "takes", bn: "টেকস" },
      ing: { en: "taking", bn: "টেকিং" }
    }
  },
  {
    word: "talk",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to speak in order to give information or express ideas or feelings",
    meaningBn: "কথা বলা",
    forms: {
      base: { en: "talk", bn: "টক" },
      past: { en: "talked", bn: "টকড" },
      participle: { en: "talked", bn: "টকড" },
      third: { en: "talks", bn: "টকস" },
      ing: { en: "talking", bn: "টকিং" }
    }
  },
  {
    word: "tap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to strike with a quick light blow or blows",
    meaningBn: "আলতোভাবে টোকা দেওয়া",
    forms: {
      base: { en: "tap", bn: "ট্যাপ" },
      past: { en: "tapped", bn: "ট্যাপড" },
      participle: { en: "tapped", bn: "ট্যাপড" },
      third: { en: "taps", bn: "ট্যাপস" },
      ing: { en: "tapping", bn: "ট্যাপিং" }
    }
  },
  {
    word: "taste",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to perceive or experience the flavor of food or drink",
    meaningBn: "স্বাদ নেওয়া বা চেখে দেখা",
    forms: {
      base: { en: "taste", bn: "টেস্ট" },
      past: { en: "tasted", bn: "টেস্টেড" },
      participle: { en: "tasted", bn: "টেস্টেড" },
      third: { en: "tastes", bn: "টেস্টস" },
      ing: { en: "tasting", bn: "টেস্টিং" }
    }
  },
  {
    word: "tax",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to impose a tax on someone or something; make heavy demands on",
    meaningBn: "কর ধার্য করা বা অতিরিক্ত চাপ দেওয়া",
    forms: {
      base: { en: "tax", bn: "ট্যাক্স" },
      past: { en: "taxed", bn: "ট্যাক্সড" },
      participle: { en: "taxed", bn: "ট্যাক্সড" },
      third: { en: "taxes", bn: "ট্যাক্সেস" },
      ing: { en: "taxing", bn: "ট্যাক্সিং" }
    }
  },
  {
    word: "teach",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to impart knowledge to or instruct someone as to how to do something",
    meaningBn: "শিক্ষা দেওয়া বা পড়ানো",
    forms: {
      base: { en: "teach", bn: "টিচ" },
      past: { en: "taught", bn: "টট" },
      participle: { en: "taught", bn: "টট" },
      third: { en: "teaches", bn: "টিচেস" },
      ing: { en: "teaching", bn: "টিচিং" }
    }
  },
  {
    word: "tear",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to pull or rip something apart or to pieces with force",
    meaningBn: "ছিঁড়ে ফেলা বা ফেড়ে ফেলা",
    forms: {
      base: { en: "tear", bn: "টেয়ার" },
      past: { en: "tore", bn: "টোর" },
      participle: { en: "torn", bn: "টর্ন" },
      third: { en: "tears", bn: "টেয়ার্স" },
      ing: { en: "tearing", bn: "টেয়ারিং" }
    }
  },
  {
    word: "tee",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to place a golf ball on a tee ready to strike it",
    meaningBn: "গলফ বল টি-এর ওপর রাখা",
    forms: {
      base: { en: "tee", bn: "টি" },
      past: { en: "teed", bn: "টিড" },
      participle: { en: "teed", bn: "টিড" },
      third: { en: "tees", bn: "টিজ" },
      ing: { en: "teeing", bn: "টিইং" }
    }
  },
  {
    word: "tell",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to communicate information, facts, or news to someone in spoken or written words",
    meaningBn: "বলা বা জানানো",
    forms: {
      base: { en: "tell", bn: "টেল" },
      past: { en: "told", bn: "টোল্ড" },
      participle: { en: "told", bn: "টোল্ড" },
      third: { en: "tells", bn: "টেলস" },
      ing: { en: "telling", bn: "টেলিং" }
    }
  },
  {
    word: "tempt",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to entice or attempt to entice someone to do or acquire something that they find attractive",
    meaningBn: "প্রলুব্ধ করা বা লোভ দেখানো",
    forms: {
      base: { en: "tempt", bn: "টেম্পট" },
      past: { en: "tempted", bn: "টেম্পটেড" },
      participle: { en: "tempted", bn: "টেম্পটেড" },
      third: { en: "tempts", bn: "টেম্পটস" },
      ing: { en: "tempting", bn: "টেম্পটিং" }
    }
  },
  {
    word: "tend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to regularly or frequently behave in a particular way; care for or look after",
    meaningBn: "ঝোঁক থাকা বা যত্ন নেওয়া",
    forms: {
      base: { en: "tend", bn: "টেন্ড" },
      past: { en: "tended", bn: "টেন্ডেড" },
      participle: { en: "tended", bn: "টেন্ডেড" },
      third: { en: "tends", bn: "টেন্ডস" },
      ing: { en: "tending", bn: "টেন্ডিং" }
    }
  },
  {
    word: "terminate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to bring to an end",
    meaningBn: "শেষ করা বা বরখাস্ত করা",
    forms: {
      base: { en: "terminate", bn: "টার্মিনেট" },
      past: { en: "terminated", bn: "টার্মিনেটেড" },
      participle: { en: "terminated", bn: "টার্মিনেটেড" },
      third: { en: "terminates", bn: "টার্মিনেটস" },
      ing: { en: "terminating", bn: "টার্মিনেটিং" }
    }
  },
  {
    word: "terrify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cause to feel extreme fear",
    meaningBn: "আতঙ্কিত করা বা ভয় দেখানো",
    forms: {
      base: { en: "terrify", bn: "টেরিফাই" },
      past: { en: "terrified", bn: "টেরিফাইড" },
      participle: { en: "terrified", bn: "টেরিফাইড" },
      third: { en: "terrifies", bn: "টেরিফাইজ" },
      ing: { en: "terrifying", bn: "টেরিফাইং" }
    }
  },
  {
    word: "test",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take measures to check the quality, performance, or reliability of something",
    meaningBn: "পরীক্ষা করা বা যাচাই করা",
    forms: {
      base: { en: "test", bn: "টেস্ট" },
      past: { en: "tested", bn: "টেস্টেড" },
      participle: { en: "tested", bn: "টেস্টেড" },
      third: { en: "tests", bn: "টেস্টস" },
      ing: { en: "testing", bn: "টেস্টিং" }
    }
  },
  {
    word: "thank",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express gratitude to someone, especially by saying 'Thank you'",
    meaningBn: "ধন্যবাদ জানানো",
    forms: {
      base: { en: "thank", bn: "থ্যাঙ্ক" },
      past: { en: "thanked", bn: "থ্যাঙ্কড" },
      participle: { en: "thanked", bn: "থ্যাঙ্কড" },
      third: { en: "thanks", bn: "থ্যাঙ্কস" },
      ing: { en: "thanking", bn: "থ্যাঙ্কিং" }
    }
  },
  {
    word: "think",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to have a particular opinion, belief, or idea about someone or something",
    meaningBn: "চিন্তা করা বা ভাবা",
    forms: {
      base: { en: "think", bn: "থিঙ্ক" },
      past: { en: "thought", bn: "থট" },
      participle: { en: "thought", bn: "থট" },
      third: { en: "thinks", bn: "থিঙ্কস" },
      ing: { en: "thinking", bn: "থিঙ্কিং" }
    }
  },
  {
    word: "thrive",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to grow or develop well or vigorously; prosper",
    meaningBn: "উন্নতি করা বা সমৃদ্ধ হওয়া",
    forms: {
      base: { en: "thrive", bn: "থ্রাইভ" },
      past: { en: "throve", bn: "থ্রোভ" },
      participle: { en: "thriven", bn: "থ্রিভেন" },
      third: { en: "thrives", bn: "থ্রাইভস" },
      ing: { en: "thriving", bn: "থ্রাইভিং" }
    }
  },
  {
    word: "throw",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to propel something with force through the air by a movement of the arm and hand",
    meaningBn: "নিক্ষেপ করা বা ছুঁড়ে মারা",
    forms: {
      base: { en: "throw", bn: "থ্রো" },
      past: { en: "threw", bn: "থ্রু" },
      participle: { en: "thrown", bn: "থ্রোন" },
      third: { en: "throws", bn: "থ্রোজ" },
      ing: { en: "throwing", bn: "থ্রোয়িং" }
    }
  },
  {
    word: "thrust",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to push suddenly or violently in a specified direction",
    meaningBn: "সজোরে ধাক্কা দেওয়া বা বিদ্ধ করা",
    forms: {
      base: { en: "thrust", bn: "থ্রাস্ট" },
      past: { en: "thrust", bn: "থ্রাস্ট" },
      participle: { en: "thrust", bn: "থ্রাস্ট" },
      third: { en: "thrusts", bn: "থ্রাস্টস" },
      ing: { en: "thrusting", bn: "থ্রাস্টিং" }
    }
  },
  {
    word: "thump",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to hit or strike heavily, especially with the fist or a blunt implement",
    meaningBn: "জোরে আঘাত করা বা ধপাস করে পড়া",
    forms: {
      base: { en: "thump", bn: "থাম্প" },
      past: { en: "thumped", bn: "থাম্পড" },
      participle: { en: "thumped", bn: "থাম্পড" },
      third: { en: "thumps", bn: "থাম্পস" },
      ing: { en: "thumping", bn: "থাম্পিং" }
    }
  },
  {
    word: "tie",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to attach or fasten with string or similar cord",
    meaningBn: "বাঁধা বা গিঁট দেওয়া",
    forms: {
      base: { en: "tie", bn: "টাই" },
      past: { en: "tied", bn: "টাইড" },
      participle: { en: "tied", bn: "টাইড" },
      third: { en: "ties", bn: "টাইজ" },
      ing: { en: "tying", bn: "টাইং" }
    }
  },
  {
    word: "tire",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel or cause to feel in need of rest or sleep",
    meaningBn: "ক্লান্ত হওয়া বা ক্লান্ত করা",
    forms: {
      base: { en: "tire", bn: "টায়ার" },
      past: { en: "tired", bn: "টায়ার্ড" },
      participle: { en: "tired", bn: "টায়ার্ড" },
      third: { en: "tires", bn: "টায়ার্স" },
      ing: { en: "tiring", bn: "টায়ারিং" }
    }
  },
  {
    word: "toss",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to throw something lightly or casually",
    meaningBn: "টস করা বা হালকাভাবে ছুঁড়ে দেওয়া",
    forms: {
      base: { en: "toss", bn: "টস" },
      past: { en: "tossed", bn: "টসড" },
      participle: { en: "tossed", bn: "টসড" },
      third: { en: "tosses", bn: "টসেস" },
      ing: { en: "tossing", bn: "টসিং" }
    }
  },
  {
    word: "touch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to come into or be in contact with",
    meaningBn: "স্পর্শ করা বা ছোঁয়া",
    forms: {
      base: { en: "touch", bn: "টাচ" },
      past: { en: "touched", bn: "টাচড" },
      participle: { en: "touched", bn: "টাচড" },
      third: { en: "touches", bn: "টাচেস" },
      ing: { en: "touching", bn: "টাচিং" }
    }
  },
    {
    word: "train",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to teach a person or animal a particular skill or type of behavior",
    meaningBn: "প্রশিক্ষণ দেওয়া বা শেখানো",
    forms: {
      base: { en: "train", bn: "ট্রেইন" },
      past: { en: "trained", bn: "ট্রেইন্ড" },
      participle: { en: "trained", bn: "ট্রেইন্ড" },
      third: { en: "trains", bn: "ট্রেইনস" },
      ing: { en: "training", bn: "ট্রেইনিং" }
    }
  },
  {
    word: "trample",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to tread on and crush something",
    meaningBn: "পদদলিত করা বা পায়ে মাড়ানো",
    forms: {
      base: { en: "trample", bn: "ট্র্যাম্পল" },
      past: { en: "trampled", bn: "ট্র্যাম্পলড" },
      participle: { en: "trampled", bn: "ট্র্যাম্পলড" },
      third: { en: "tramples", bn: "ট্র্যাম্পলস" },
      ing: { en: "trampling", bn: "ট্র্যাম্পলিং" }
    }
  },
  {
    word: "transfer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move from one place to another",
    meaningBn: "স্থানান্তর করা বা বদলি করা",
    forms: {
      base: { en: "transfer", bn: "ট্রান্সফার" },
      past: { en: "transferred", bn: "ট্রান্সফার্ড" },
      participle: { en: "transferred", bn: "ট্রান্সফার্ড" },
      third: { en: "transfers", bn: "ট্রান্সফার্স" },
      ing: { en: "transferring", bn: "ট্রান্সফারিং" }
    }
  },
  {
    word: "transform",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a thorough or dramatic change in the form, appearance, or character of",
    meaningBn: "রূপান্তরিত করা বা বদলে দেওয়া",
    forms: {
      base: { en: "transform", bn: "ট্রান্সফর্ম" },
      past: { en: "transformed", bn: "ট্রান্সফর্মড" },
      participle: { en: "transformed", bn: "ট্রান্সফর্মড" },
      third: { en: "transforms", bn: "ট্রান্সফর্মস" },
      ing: { en: "transforming", bn: "ট্রান্সফর্মিং" }
    }
  },
  {
    word: "translate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to express the sense of words or text in another language",
    meaningBn: "অনুবাদ করা বা ভাষান্তর করা",
    forms: {
      base: { en: "translate", bn: "ট্রান্সলেট" },
      past: { en: "translated", bn: "ট্রান্সলেটেড" },
      participle: { en: "translated", bn: "ট্রান্সলেটেড" },
      third: { en: "translates", bn: "ট্রান্সলেটস" },
      ing: { en: "translating", bn: "ট্রান্সলেটিং" }
    }
  },
  {
    word: "trap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to catch an animal or person in a trap",
    meaningBn: "ফাঁদে ফেলা বা আটকে ফেলা",
    forms: {
      base: { en: "trap", bn: "ট্র্যাপ" },
      past: { en: "trapped", bn: "ট্র্যাপড" },
      participle: { en: "trapped", bn: "ট্র্যাপড" },
      third: { en: "traps", bn: "ট্র্যাপস" },
      ing: { en: "trapping", bn: "ট্র্যাপিং" }
    }
  },
  {
    word: "travel",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a journey, typically of some length or abroad",
    meaningBn: "ভ্রমণ করা বা যাত্রা করা",
    forms: {
      base: { en: "travel", bn: "ট্র্যাভেল" },
      past: { en: "travelled", bn: "ট্র্যাভেলড" },
      participle: { en: "travelled", bn: "ট্র্যাভেলড" },
      third: { en: "travels", bn: "ট্র্যাভেলস" },
      ing: { en: "travelling", bn: "ট্র্যাভেলিং" }
    }
  },
  {
    word: "tread",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to walk in a specified way; press down or crush with the feet",
    meaningBn: "পা ফেলা বা মাড়ানো",
    forms: {
      base: { en: "tread", bn: "ট্রেড" },
      past: { en: "trod", bn: "ট্রড" },
      participle: { en: "trodden", bn: "ট্রডেন" },
      third: { en: "treads", bn: "ট্রেডস" },
      ing: { en: "treading", bn: "ট্রেডিং" }
    }
  },
  {
    word: "treasure",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to keep carefully something valued; value highly",
    meaningBn: "যত্ন করে রাখা বা খুব মূল্যবান মনে করা",
    forms: {
      base: { en: "treasure", bn: "ট্রেজার" },
      past: { en: "treasured", bn: "ট্রেজার্ড" },
      participle: { en: "treasured", bn: "ট্রেজার্ড" },
      third: { en: "treasures", bn: "ট্রেজার্স" },
      ing: { en: "treasuring", bn: "ট্রেজারিং" }
    }
  },
  {
    word: "treat",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to behave toward or deal with in a certain way; give medical care to",
    meaningBn: "আচরণ করা বা চিকিৎসা করা",
    forms: {
      base: { en: "treat", bn: "ট্রিট" },
      past: { en: "treated", bn: "ট্রিটেড" },
      participle: { en: "treated", bn: "ট্রিটেড" },
      third: { en: "treats", bn: "ট্রিটস" },
      ing: { en: "treating", bn: "ট্রিটিং" }
    }
  },
  {
    word: "tree",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to force an animal or person to take refuge in a tree",
    meaningBn: "গাছে চড়তে বাধ্য করা বা কোণঠাসা করা",
    forms: {
      base: { en: "tree", bn: "ট্রি" },
      past: { en: "treed", bn: "ট্রিড" },
      participle: { en: "treed", bn: "ট্রিড" },
      third: { en: "trees", bn: "ট্রিজ" },
      ing: { en: "treeing", bn: "ট্রিইং" }
    }
  },
  {
    word: "tremble",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shake involuntarily, typically as a result of anxiety, excitement, or frailty",
    meaningBn: "ভয়ে বা শীতে কাঁপা",
    forms: {
      base: { en: "tremble", bn: "ট্রেম্বল" },
      past: { en: "trembled", bn: "ট্রেম্বলড" },
      participle: { en: "trembled", bn: "ট্রেম্বলড" },
      third: { en: "trembles", bn: "ট্রেম্বলস" },
      ing: { en: "trembling", bn: "ট্রেম্বলিং" }
    }
  },
  {
    word: "triumph",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to achieve a victory; be successful",
    meaningBn: "বিজয় লাভ করা বা জয়ী হওয়া",
    forms: {
      base: { en: "triumph", bn: "ট্রায়াম্ফ" },
      past: { en: "triumphed", bn: "ট্রায়াম্ফড" },
      participle: { en: "triumphed", bn: "ট্রায়াম্ফড" },
      third: { en: "triumphs", bn: "ট্রায়াম্ফস" },
      ing: { en: "triumphing", bn: "ট্রায়াম্ফিং" }
    }
  },
  {
    word: "trust",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to believe in the reliability, truth, ability, or strength of someone or something",
    meaningBn: "বিশ্বাস করা বা ভরসা করা",
    forms: {
      base: { en: "trust", bn: "ট্রাস্ট" },
      past: { en: "trusted", bn: "ট্রাস্টেড" },
      participle: { en: "trusted", bn: "ট্রাস্টেড" },
      third: { en: "trusts", bn: "ট্রাস্টস" },
      ing: { en: "trusting", bn: "ট্রাস্টিং" }
    }
  },
  {
    word: "try",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make an attempt or effort to do something",
    meaningBn: "চেষ্টা করা",
    forms: {
      base: { en: "try", bn: "ট্রাই" },
      past: { en: "tried", bn: "ট্রাইড" },
      participle: { en: "tried", bn: "ট্রাইড" },
      third: { en: "tries", bn: "ট্রাইজ" },
      ing: { en: "trying", bn: "ট্রাইং" }
    }
  },
  {
    word: "turn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move in a circular direction wholly or partly around an axis or point",
    meaningBn: "ঘোরা বা মোড় নেওয়া",
    forms: {
      base: { en: "turn", bn: "টার্ন" },
      past: { en: "turned", bn: "টার্নড" },
      participle: { en: "turned", bn: "টার্নড" },
      third: { en: "turns", bn: "টার্নস" },
      ing: { en: "turning", bn: "টার্নিং" }
    }
  },
  {
    word: "type",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to write something on a typewriter or computer by pressing the keys",
    meaningBn: "টাইপ করা",
    forms: {
      base: { en: "type", bn: "টাইপ" },
      past: { en: "typed", bn: "টাইপড" },
      participle: { en: "typed", bn: "টাইপড" },
      third: { en: "types", bn: "টাইপস" },
      ing: { en: "typing", bn: "টাইপিং" }
    }
  },
  {
    word: "typeset",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to arrange text and images in preparation for printing",
    meaningBn: "মুদ্রণের জন্য অক্ষর বিন্যাস করা",
    forms: {
      base: { en: "typeset", bn: "টাইপসেট" },
      past: { en: "typeset", bn: "টাইপসেট" },
      participle: { en: "typeset", bn: "টাইপসেট" },
      third: { en: "typesets", bn: "টাইপসেটস" },
      ing: { en: "typesetting", bn: "টাইপসেটিং" }
    }
  },
   // === U ===
  {
    word: "undergo",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to experience or be subjected to something, typically something unpleasant or arduous",
    meaningBn: "অভিজ্ঞতা লাভ করা বা সহ্য করা",
    forms: {
      base: { en: "undergo", bn: "আন্ডারগো" },
      past: { en: "underwent", bn: "আন্ডারওয়েন্ট" },
      participle: { en: "undergone", bn: "আন্ডারগন" },
      third: { en: "undergoes", bn: "আন্ডারগোজ" },
      ing: { en: "undergoing", bn: "আন্ডারগোয়িং" }
    }
  },
  {
    word: "understand",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to perceive the intended meaning of words, a language, or a speaker",
    meaningBn: "বুঝতে পারা বা উপলব্ধি করা",
    forms: {
      base: { en: "understand", bn: "আন্ডারস্ট্যান্ড" },
      past: { en: "understood", bn: "আন্ডারস্টুড" },
      participle: { en: "understood", bn: "আন্ডারস্টুড" },
      third: { en: "understands", bn: "আন্ডারস্ট্যান্ডস" },
      ing: { en: "understanding", bn: "আন্ডারস্ট্যান্ডিং" }
    }
  },
  {
    word: "undo",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to unfasten, untie, or loosen something; cancel or reverse the effects of",
    meaningBn: "খুলে ফেলা বা পূর্বাবস্থায় ফিরিয়ে নেওয়া",
    forms: {
      base: { en: "undo", bn: "আনডু" },
      past: { en: "undid", bn: "আনডিড" },
      participle: { en: "undone", bn: "আনডান" },
      third: { en: "undoes", bn: "আনডাজ" },
      ing: { en: "undoing", bn: "আনডুইং" }
    }
  },
  {
    word: "uproot",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pull a plant, tree, or other object out of the ground",
    meaningBn: "উপড়ে ফেলা বা মূলোৎপাটন করা",
    forms: {
      base: { en: "uproot", bn: "আপরুট" },
      past: { en: "uprooted", bn: "আপরুটেড" },
      participle: { en: "uprooted", bn: "আপরুটেড" },
      third: { en: "uproots", bn: "আপরুটস" },
      ing: { en: "uprooting", bn: "আপরুটিং" }
    }
  },
  {
    word: "upset",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to make someone unhappy, disappointed, or worried; knock over",
    meaningBn: "মন খারাপ করা বা উল্টে দেওয়া",
    forms: {
      base: { en: "upset", bn: "আপসেট" },
      past: { en: "upset", bn: "আপসেট" },
      participle: { en: "upset", bn: "আপসেট" },
      third: { en: "upsets", bn: "আপসেটস" },
      ing: { en: "upsetting", bn: "আপসেটিং" }
    }
  },
  {
    word: "urge",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to try earnestly or persistently to persuade someone to do something",
    meaningBn: "অনুরোধ করা বা তাগিদ দেওয়া",
    forms: {
      base: { en: "urge", bn: "আর্জ" },
      past: { en: "urged", bn: "আর্জড" },
      participle: { en: "urged", bn: "আর্জড" },
      third: { en: "urges", bn: "আর্জেস" },
      ing: { en: "urging", bn: "আর্জিং" }
    }
  },
  {
    word: "use",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to take, hold, or deploy something as a means of accomplishing a purpose",
    meaningBn: "ব্যবহার করা",
    forms: {
      base: { en: "use", bn: "ইউজ" },
      past: { en: "used", bn: "ইউজড" },
      participle: { en: "used", bn: "ইউজড" },
      third: { en: "uses", bn: "ইউজেস" },
      ing: { en: "using", bn: "ইউজিং" }
    }
  },
  {
    word: "utter",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a sound with one's voice; say something aloud",
    meaningBn: "উচ্চারণ করা বা বলা",
    forms: {
      base: { en: "utter", bn: "আটার" },
      past: { en: "uttered", bn: "আটার্ড" },
      participle: { en: "uttered", bn: "আটার্ড" },
      third: { en: "utters", bn: "আটার্স" },
      ing: { en: "uttering", bn: "আটারিং" }
    }
  },
  // === V ===
  {
    word: "value",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to estimate the monetary worth of; consider someone or something to be important",
    meaningBn: "মূল্যায়ন করা বা গুরুত্ব দেওয়া",
    forms: {
      base: { en: "value", bn: "ভ্যালু" },
      past: { en: "valued", bn: "ভ্যালুড" },
      participle: { en: "valued", bn: "ভ্যালুড" },
      third: { en: "values", bn: "ভ্যালুজ" },
      ing: { en: "valuing", bn: "ভ্যালুইং" }
    }
  },
  {
    word: "vanish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to disappear suddenly and completely",
    meaningBn: "অদৃশ্য হওয়া বা উধাও হয়ে যাওয়া",
    forms: {
      base: { en: "vanish", bn: "ভ্যানিশ" },
      past: { en: "vanished", bn: "ভ্যানিশড" },
      participle: { en: "vanished", bn: "ভ্যানিশড" },
      third: { en: "vanishes", bn: "ভ্যানিশেস" },
      ing: { en: "vanishing", bn: "ভ্যানিশিং" }
    }
  },
  {
    word: "vary",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to differ in size, amount, degree, or nature from something else",
    meaningBn: "ভিন্ন হওয়া বা পরিবর্তিত হওয়া",
    forms: {
      base: { en: "vary", bn: "ভ্যারি" },
      past: { en: "varied", bn: "ভ্যারিড" },
      participle: { en: "varied", bn: "ভ্যারিড" },
      third: { en: "varies", bn: "ভ্যারিজ" },
      ing: { en: "varying", bn: "ভ্যারিইং" }
    }
  },
  {
    word: "verify",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make sure or demonstrate that something is true, accurate, or justified",
    meaningBn: "যাচাই করা বা সত্যতা প্রমাণ করা",
    forms: {
      base: { en: "verify", bn: "ভেরিফাই" },
      past: { en: "verified", bn: "ভেরিফাইড" },
      participle: { en: "verified", bn: "ভেরিফাইড" },
      third: { en: "verifies", bn: "ভেরিফাইজ" },
      ing: { en: "verifying", bn: "ভেরিফাইং" }
    }
  },
  {
    word: "vex",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make someone feel annoyed, frustrated, or worried",
    meaningBn: "বিরক্ত করা বা জ্বালাতন করা",
    forms: {
      base: { en: "vex", bn: "ভেক্স" },
      past: { en: "vexed", bn: "ভেক্সড" },
      participle: { en: "vexed", bn: "ভেক্সড" },
      third: { en: "vexes", bn: "ভেক্সেস" },
      ing: { en: "vexing", bn: "ভেক্সিং" }
    }
  },
  {
    word: "vie",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to compete eagerly with someone in order to do or achieve something",
    meaningBn: "প্রতিযোগিতা করা বা পাল্লা দেওয়া",
    forms: {
      base: { en: "vie", bn: "ভাই" },
      past: { en: "vied", bn: "ভাইড" },
      participle: { en: "vied", bn: "ভাইড" },
      third: { en: "vies", bn: "ভাইজ" },
      ing: { en: "vying", bn: "ভাইং" }
    }
  },
  {
    word: "visit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go to see and spend time with someone or a place",
    meaningBn: "পরিদর্শন করা বা বেড়াতে যাওয়া",
    forms: {
      base: { en: "visit", bn: "ভি-জিট" },
      past: { en: "visited", bn: "ভি-জিটেড" },
      participle: { en: "visited", bn: "ভি-জিটেড" },
      third: { en: "visits", bn: "ভি-জিটস" },
      ing: { en: "visiting", bn: "ভি-জিটিং" }
    }
  },
  {
    word: "view",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look at or inspect something",
    meaningBn: "দেখা বা পর্যবেক্ষণ করা",
    forms: {
      base: { en: "view", bn: "ভিউ" },
      past: { en: "viewed", bn: "ভিউড" },
      participle: { en: "viewed", bn: "ভিউড" },
      third: { en: "views", bn: "ভিউজ" },
      ing: { en: "viewing", bn: "ভিউয়িং" }
    }
  },
  {
    word: "violate",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to break or fail to comply with a rule or formal agreement",
    meaningBn: "লঙ্ঘন করা বা অমান্য করা",
    forms: {
      base: { en: "violate", bn: "ভায়োলেট" },
      past: { en: "violated", bn: "ভায়োলেটেড" },
      participle: { en: "violated", bn: "ভায়োলেটেড" },
      third: { en: "violates", bn: "ভায়োলেটস" },
      ing: { en: "violating", bn: "ভায়োলেটিং" }
    }
  },
  {
    word: "vomit",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to eject matter from the stomach through the mouth",
    meaningBn: "বমি করা",
    forms: {
      base: { en: "vomit", bn: "ভমিট" },
      past: { en: "vomited", bn: "ভমিটেড" },
      participle: { en: "vomited", bn: "ভমিটেড" },
      third: { en: "vomits", bn: "ভমিটস" },
      ing: { en: "vomiting", bn: "ভমিটিং" }
    }
  },
  // === W ===
  {
    word: "walk",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move at a regular pace by lifting feet",
    meaningBn: "হাঁটা",
    forms: {
      base: { en: "walk", bn: "ওয়াক" },
      past: { en: "walked", bn: "ওয়াকড" },
      participle: { en: "walked", bn: "ওয়াকড" },
      third: { en: "walks", bn: "ওয়াকস" },
      ing: { en: "walking", bn: "ওয়াকিং" }
    }
  },
  {
    word: "wait",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to stay where one is or delay action until a particular time or event",
    meaningBn: "অপেক্ষা করা",
    forms: {
      base: { en: "wait", bn: "ওয়েট" },
      past: { en: "waited", bn: "ওয়েটেড" },
      participle: { en: "waited", bn: "ওয়েটেড" },
      third: { en: "waits", bn: "ওয়েটস" },
      ing: { en: "waiting", bn: "ওয়েটিং" }
    }
  },
  {
    word: "wake",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to emerge or cause to emerge from sleep; stop sleeping",
    meaningBn: "জেগে ওঠা বা ঘুম থেকে জাগানো",
    forms: {
      base: { en: "wake", bn: "ওয়েক" },
      past: { en: "woke", bn: "ওক" },
      participle: { en: "woken", bn: "ওকেন" },
      third: { en: "wakes", bn: "ওয়েকস" },
      ing: { en: "waking", bn: "ওয়েকিং" }
    }
  },
  {
    word: "wander",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to walk or move in a leisurely, casual, or aimless way",
    meaningBn: "উদ্দেশ্যহীনভাবে ঘুরে বেড়ানো",
    forms: {
      base: { en: "wander", bn: "ওয়ান্ডার" },
      past: { en: "wandered", bn: "ওয়ান্ডার্ড" },
      participle: { en: "wandered", bn: "ওয়ান্ডার্ড" },
      third: { en: "wanders", bn: "ওয়ান্ডার্স" },
      ing: { en: "wandering", bn: "ওয়ান্ডারিং" }
    }
  },
  {
    word: "want",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have a desire to possess or do something; wish for",
    meaningBn: "চাওয়া বা অভাব বোধ করা",
    forms: {
      base: { en: "want", bn: "ওয়ান্ট" },
      past: { en: "wanted", bn: "ওয়ান্টেড" },
      participle: { en: "wanted", bn: "ওয়ান্টেড" },
      third: { en: "wants", bn: "ওয়ান্টস" },
      ing: { en: "wanting", bn: "ওয়ান্টিং" }
    }
  },
  {
    word: "warn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to inform someone in advance of an impending or possible danger, problem, or other unpleasant situation",
    meaningBn: "সতর্ক করা বা সাবধান করা",
    forms: {
      base: { en: "warn", bn: "ওয়ার্ন" },
      past: { en: "warned", bn: "ওয়ার্নড" },
      participle: { en: "warned", bn: "ওয়ার্নড" },
      third: { en: "warns", bn: "ওয়ার্নস" },
      ing: { en: "warning", bn: "ওয়ার্নিং" }
    }
  },
  {
    word: "wash",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to clean with water and, typically, soap or detergent",
    meaningBn: "ধোয়া বা পরিষ্কার করা",
    forms: {
      base: { en: "wash", bn: "ওয়াশ" },
      past: { en: "washed", bn: "ওয়াশড" },
      participle: { en: "washed", bn: "ওয়াশড" },
      third: { en: "washes", bn: "ওয়াশেস" },
      ing: { en: "washing", bn: "ওয়াশিং" }
    }
  },
  {
    word: "waste",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to use or expend carelessly, extravagantly, or to no purpose",
    meaningBn: "অপচয় করা বা নষ্ট করা",
    forms: {
      base: { en: "waste", bn: "ওয়েস্ট" },
      past: { en: "wasted", bn: "ওয়েস্টেড" },
      participle: { en: "wasted", bn: "ওয়েস্টেড" },
      third: { en: "wastes", bn: "ওয়েস্টস" },
      ing: { en: "wasting", bn: "ওয়েস্টিং" }
    }
  },
  {
    word: "watch",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to look at or observe attentively over a period of time",
    meaningBn: "দেখা বা নজর রাখা",
    forms: {
      base: { en: "watch", bn: "ওয়াচ" },
      past: { en: "watched", bn: "ওয়াচড" },
      participle: { en: "watched", bn: "ওয়াচড" },
      third: { en: "watches", bn: "ওয়াচেস" },
      ing: { en: "watching", bn: "ওয়াচিং" }
    }
  },
  {
    word: "water",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pour or sprinkle water over a plant or area in order to encourage plant growth",
    meaningBn: "পানি দেওয়া বা সেচ দেওয়া",
    forms: {
      base: { en: "water", bn: "ওয়াটার" },
      past: { en: "watered", bn: "ওয়াটার্ড" },
      participle: { en: "watered", bn: "ওয়াটার্ড" },
      third: { en: "waters", bn: "ওয়াটার্স" },
      ing: { en: "watering", bn: "ওয়াটারিং" }
    }
  },
  {
    word: "wave",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move one's hand to and fro in greeting or as a signal",
    meaningBn: "হাত নাড়ানো বা ঢেউ খেলানো",
    forms: {
      base: { en: "wave", bn: "ওয়েভ" },
      past: { en: "waved", bn: "ওয়েভড" },
      participle: { en: "waved", bn: "ওয়েভড" },
      third: { en: "waves", bn: "ওয়েভস" },
      ing: { en: "waving", bn: "ওয়েভিং" }
    }
  },
  {
    word: "wax",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cover or treat something with wax; become larger or stronger",
    meaningBn: "মোম লাগানো বা বৃদ্ধি পাওয়া",
    forms: {
      base: { en: "wax", bn: "ওয়াক্স" },
      past: { en: "waxed", bn: "ওয়াক্সড" },
      participle: { en: "waxed", bn: "ওয়াক্সড" },
      third: { en: "waxes", bn: "ওয়াক্সেস" },
      ing: { en: "waxing", bn: "ওয়াক্সিং" }
    }
  },
  {
    word: "waylay",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to stop or interrupt someone and detain them in conversation or trouble them",
    meaningBn: "পথরোধ করা বা ওত পেতে আক্রমণ করা",
    forms: {
      base: { en: "waylay", bn: "ওয়েলে" },
      past: { en: "waylaid", bn: "ওয়েলেইড" },
      participle: { en: "waylaid", bn: "ওয়েলেইড" },
      third: { en: "waylays", bn: "ওয়েলেজ" },
      ing: { en: "waylaying", bn: "ওয়েলেয়িং" }
    }
  },
  {
    word: "wear",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to have on one's body as clothing, decoration, or protection",
    meaningBn: "পরিধান করা বা পরা",
    forms: {
      base: { en: "wear", bn: "ওয়্যার" },
      past: { en: "wore", bn: "ওর" },
      participle: { en: "worn", bn: "ওর্ন" },
      third: { en: "wears", bn: "ওয়্যার্স" },
      ing: { en: "wearing", bn: "ওয়্যারিং" }
    }
  },
  {
    word: "weave",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to form fabric or a fabric item by interlacing long threads",
    meaningBn: "বোনা বা তাঁত বোনা",
    forms: {
      base: { en: "weave", bn: "উইভ" },
      past: { en: "wove", bn: "ওভ" },
      participle: { en: "woven", bn: "ওভেন" },
      third: { en: "weaves", bn: "উইভস" },
      ing: { en: "weaving", bn: "উইভিং" }
    }
  },
  {
    word: "wed",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to marry someone",
    meaningBn: "বিবাহ করা",
    forms: {
      base: { en: "wed", bn: "ওয়েড" },
      past: { en: "wed", bn: "ওয়েড" },
      participle: { en: "wed", bn: "ওয়েড" },
      third: { en: "weds", bn: "ওয়েডস" },
      ing: { en: "wedding", bn: "ওয়েডিং" }
    }
  },
  {
    word: "weep",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to shed tears; cry",
    meaningBn: "কাঁদা বা অশ্রুপাত করা",
    forms: {
      base: { en: "weep", bn: "উইপ" },
      past: { en: "wept", bn: "ওয়েপ্ট" },
      participle: { en: "wept", bn: "ওয়েপ্ট" },
      third: { en: "weeps", bn: "উইপস" },
      ing: { en: "weeping", bn: "উইপিং" }
    }
  },
  {
    word: "weigh",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to find out how heavy someone or something is",
    meaningBn: "ওজন করা বা বিবেচনা করা",
    forms: {
      base: { en: "weigh", bn: "ওয়ে" },
      past: { en: "weighed", bn: "ওয়েইড" },
      participle: { en: "weighed", bn: "ওয়েইড" },
      third: { en: "weighs", bn: "ওয়েজ" },
      ing: { en: "weighing", bn: "ওয়েয়িং" }
    }
  },
  {
    word: "welcome",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to greet someone arriving in a glad, polite, or friendly way",
    meaningBn: "স্বাগতম জানানো বা অভ্যর্থনা করা",
    forms: {
      base: { en: "welcome", bn: "ওয়েলকাম" },
      past: { en: "welcomed", bn: "ওয়েলকামড" },
      participle: { en: "welcomed", bn: "ওয়েলকামড" },
      third: { en: "welcomes", bn: "ওয়েলকামস" },
      ing: { en: "welcoming", bn: "ওয়েলকামিং" }
    }
  },
  {
    word: "wend",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to go in a specified direction, typically slowly or by an indirect route",
    meaningBn: "ধীরে ধীরে চলা বা গমন করা",
    forms: {
      base: { en: "wend", bn: "ওয়েন্ড" },
      past: { en: "wended", bn: "ওয়েন্ডেড" },
      participle: { en: "wended", bn: "ওয়েন্ডেড" },
      third: { en: "wends", bn: "ওয়েন্ডস" },
      ing: { en: "wending", bn: "ওয়েন্ডিং" }
    }
  },
  {
    word: "wet",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All forms same",
    meaningEn: "to cover or touch with liquid; moisten",
    meaningBn: "ভেজানো বা সিক্ত করা",
    forms: {
      base: { en: "wet", bn: "ওয়েট" },
      past: { en: "wet", bn: "ওয়েট" },
      participle: { en: "wet", bn: "ওয়েট" },
      third: { en: "wets", bn: "ওয়েটস" },
      ing: { en: "wetting", bn: "ওয়েটিং" }
    }
  },
  {
    word: "whip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to beat a person or animal with a whip or similar instrument",
    meaningBn: "চাবুক মারা বা ফেটানো",
    forms: {
      base: { en: "whip", bn: "হুইপ" },
      past: { en: "whipped", bn: "হুইপড" },
      participle: { en: "whipped", bn: "হুইপড" },
      third: { en: "whips", bn: "হুইপস" },
      ing: { en: "whipping", bn: "হুইপিং" }
    }
  },
  {
    word: "whisper",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to speak very softly using one's breath without one's vocal cords",
    meaningBn: "ফিসফিস করে কথা বলা",
    forms: {
      base: { en: "whisper", bn: "হুইস্পার" },
      past: { en: "whispered", bn: "হুইস্পার্ড" },
      participle: { en: "whispered", bn: "হুইস্পার্ড" },
      third: { en: "whispers", bn: "হুইস্পার্স" },
      ing: { en: "whispering", bn: "হুইস্পারিং" }
    }
  },
  {
    word: "win",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to be successful or victorious in a contest or conflict",
    meaningBn: "জয়লাভ করা বা জেতা",
    forms: {
      base: { en: "win", bn: "উইন" },
      past: { en: "won", bn: "ওন" },
      participle: { en: "won", bn: "ওন" },
      third: { en: "wins", bn: "উইনস" },
      ing: { en: "winning", bn: "উইনিং" }
    }
  },
  {
    word: "wind",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to move in or take a twisting or spiral course; turn a key or handle",
    meaningBn: "প্যাঁচানো বা দম দেওয়া",
    forms: {
      base: { en: "wind", bn: "ওয়াইন্ড" },
      past: { en: "wound", bn: "ওয়াউন্ড" },
      participle: { en: "wound", bn: "ওয়াউন্ড" },
      third: { en: "winds", bn: "ওয়াইন্ডস" },
      ing: { en: "winding", bn: "ওয়াইন্ডিং" }
    }
  },
  {
    word: "wish",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to feel or express a strong desire or hope for something",
    meaningBn: "ইচ্ছা করা বা কামনা করা",
    forms: {
      base: { en: "wish", bn: "উইশ" },
      past: { en: "wished", bn: "উইশড" },
      participle: { en: "wished", bn: "উইশড" },
      third: { en: "wishes", bn: "উইশেস" },
      ing: { en: "wishing", bn: "উইশিং" }
    }
  },
  {
    word: "withdraw",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All forms different",
    meaningEn: "to remove or take away something from a particular place or position",
    meaningBn: "প্রত্যাহার করা বা তুলে নেওয়া",
    forms: {
      base: { en: "withdraw", bn: "উইথড্র" },
      past: { en: "withdrew", bn: "উইথড্রু" },
      participle: { en: "withdrawn", bn: "উইথড্রন" },
      third: { en: "withdraws", bn: "উইথড্রজ" },
      ing: { en: "withdrawing", bn: "উইথড্রয়িং" }
    }
  },
  {
    word: "withstand",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to remain undamaged or unaffected by; resist",
    meaningBn: "সহ্য করা বা প্রতিরোধ করা",
    forms: {
      base: { en: "withstand", bn: "উইথস্ট্যান্ড" },
      past: { en: "withstood", bn: "উইথস্টুড" },
      participle: { en: "withstood", bn: "উইথস্টুড" },
      third: { en: "withstands", bn: "উইথস্ট্যান্ডস" },
      ing: { en: "withstanding", bn: "উইথস্ট্যান্ডিং" }
    }
  },
  {
    word: "wonder",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to desire or be curious to know something; feel admiration and amazement",
    meaningBn: "অবাক হওয়া বা বিস্মিত হওয়া",
    forms: {
      base: { en: "wonder", bn: "ওয়ান্ডার" },
      past: { en: "wondered", bn: "ওয়ান্ডার্ড" },
      participle: { en: "wondered", bn: "ওয়ান্ডার্ড" },
      third: { en: "wonders", bn: "ওয়ান্ডার্স" },
      ing: { en: "wondering", bn: "ওয়ান্ডারিং" }
    }
  },
  {
    word: "work",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to be engaged in physical or mental activity in order to achieve a purpose or result",
    meaningBn: "কাজ করা",
    forms: {
      base: { en: "work", bn: "ওয়ার্ক" },
      past: { en: "worked", bn: "ওয়ার্কড" },
      participle: { en: "worked", bn: "ওয়ার্কড" },
      third: { en: "works", bn: "ওয়ার্কস" },
      ing: { en: "working", bn: "ওয়ার্কিং" }
    }
  },
  {
    word: "worry",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give way to anxiety or unease; allow one's mind to dwell on difficulty or troubles",
    meaningBn: "দুশ্চিন্তা করা বা উদ্বিগ্ন হওয়া",
    forms: {
      base: { en: "worry", bn: "ওয়ারি" },
      past: { en: "worried", bn: "ওয়ারিড" },
      participle: { en: "worried", bn: "ওয়ারিড" },
      third: { en: "worries", bn: "ওয়ারিজ" },
      ing: { en: "worrying", bn: "ওয়ারিইং" }
    }
  },
  {
    word: "worship",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to show reverence and adoration for a deity; honor with religious rites",
    meaningBn: "উপাসনা করা বা পূজা করা",
    forms: {
      base: { en: "worship", bn: "ওয়ারশিপ" },
      past: { en: "worshipped", bn: "ওয়ারশিপড" },
      participle: { en: "worshipped", bn: "ওয়ারশিপড" },
      third: { en: "worships", bn: "ওয়ারশিপস" },
      ing: { en: "worshipping", bn: "ওয়ারশিপিং" }
    }
  },
  {
    word: "wring",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to squeeze and twist something to force liquid from it",
    meaningBn: "নিংড়ানো বা মোচড়ানো",
    forms: {
      base: { en: "wring", bn: "রিং" },
      past: { en: "wrung", bn: "রাং" },
      participle: { en: "wrung", bn: "রাং" },
      third: { en: "wrings", bn: "রিংস" },
      ing: { en: "wringing", bn: "রিংয়িং" }
    }
  },
  {
    word: "write",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to mark letters or words on a surface",
    meaningBn: "লেখা",
    forms: {
      base: { en: "write", bn: "রাইট" },
      past: { en: "wrote", bn: "রোট" },
      participle: { en: "written", bn: "রিটেন" },
      third: { en: "writes", bn: "রাইটস" },
      ing: { en: "writing", bn: "রাইটিং" }
    }
  },
    // === X ===
  {
    word: "x-ray",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to photograph, examine, or treat with X-rays",
    meaningBn: "এক্স-রে করা বা রঞ্জনরশ্মি দ্বারা পরীক্ষা করা",
    forms: {
      base: { en: "x-ray", bn: "এক্স-রে" },
      past: { en: "x-rayed", bn: "এক্স-রেইড" },
      participle: { en: "x-rayed", bn: "এক্স-রেইড" },
      third: { en: "x-rays", bn: "এক্স-রেজ" },
      ing: { en: "x-raying", bn: "এক্স-রেয়িং" }
    }
  },
  {
    word: "xerox",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to copy a document using a photocopier",
    meaningBn: "জেরক্স করা বা ফটোকপি করা",
    forms: {
      base: { en: "xerox", bn: "জেরক্স" },
      past: { en: "xeroxed", bn: "জেরক্সড" },
      participle: { en: "xeroxed", bn: "জেরক্সড" },
      third: { en: "xeroxes", bn: "জেরক্সেস" },
      ing: { en: "xeroxing", bn: "জেরক্সিং" }
    }
  },
  {
    word: "x-out",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to cross out or delete text by typing or writing X over it",
    meaningBn: "কাটাকুটি করে বাদ দেওয়া বা মুছে ফেলা",
    forms: {
      base: { en: "x-out", bn: "এক্স-আউট" },
      past: { en: "x-outed", bn: "এক্স-আউটেড" },
      participle: { en: "x-outed", bn: "এক্স-আউটেড" },
      third: { en: "x-outs", bn: "এক্স-আউটস" },
      ing: { en: "x-outing", bn: "এক্স-আউটিং" }
    }
  },
  // === Y ===
  {
    word: "yammer",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a loud, repetitive noise; complain or talk endlessly",
    meaningBn: "ঘ্যানঘ্যান করা বা অনর্গল বকবক করা",
    forms: {
      base: { en: "yammer", bn: "ইয়ামার" },
      past: { en: "yammered", bn: "ইয়ামার্ড" },
      participle: { en: "yammered", bn: "ইয়ামার্ড" },
      third: { en: "yammers", bn: "ইয়ামার্স" },
      ing: { en: "yammering", bn: "ইয়ামারিং" }
    }
  },
  {
    word: "yank",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to pull with a jerk; tug suddenly and forcefully",
    meaningBn: "হ্যাঁচকা টান মারা",
    forms: {
      base: { en: "yank", bn: "ইয়াঙ্ক" },
      past: { en: "yanked", bn: "ইয়াঙ্কড" },
      participle: { en: "yanked", bn: "ইয়াঙ্কড" },
      third: { en: "yanks", bn: "ইয়াঙ্কস" },
      ing: { en: "yanking", bn: "ইয়াঙ্কিং" }
    }
  },
  {
    word: "yap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to give a sharp, shrill bark; talk at length in an irritating way",
    meaningBn: "ঘেউ ঘেউ করা বা অহেতুক বকবক করা",
    forms: {
      base: { en: "yap", bn: "ইয়াপ" },
      past: { en: "yapped", bn: "ইয়াপড" },
      participle: { en: "yapped", bn: "ইয়াপড" },
      third: { en: "yaps", bn: "ইয়াপস" },
      ing: { en: "yapping", bn: "ইয়াপিং" }
    }
  },
  {
    word: "yawn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to involuntarily open one's mouth wide and inhale deeply due to tiredness or boredom",
    meaningBn: "হাই তোলা",
    forms: {
      base: { en: "yawn", bn: "ইয়ন" },
      past: { en: "yawned", bn: "ইয়নড" },
      participle: { en: "yawned", bn: "ইয়নড" },
      third: { en: "yawns", bn: "ইয়নস" },
      ing: { en: "yawning", bn: "ইয়নিং" }
    }
  },
  {
    word: "yearn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to have an intense feeling of longing for something",
    meaningBn: "ব্যাকুল হওয়া বা তীব্র আকাঙ্ক্ষা করা",
    forms: {
      base: { en: "yearn", bn: "ইয়ার্ন" },
      past: { en: "yearned", bn: "ইয়ার্নড" },
      participle: { en: "yearned", bn: "ইয়ার্নড" },
      third: { en: "yearns", bn: "ইয়ার্নস" },
      ing: { en: "yearning", bn: "ইয়ার্নিং" }
    }
  },
  {
    word: "yell",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to shout in a loud, sharp way",
    meaningBn: "চিৎকার করা বা চেঁচানো",
    forms: {
      base: { en: "yell", bn: "ইয়েল" },
      past: { en: "yelled", bn: "ইয়েলড" },
      participle: { en: "yelled", bn: "ইয়েলড" },
      third: { en: "yells", bn: "ইয়েলস" },
      ing: { en: "yelling", bn: "ইয়েলিং" }
    }
  },
  {
    word: "yelp",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to utter a short, sharp cry, especially of pain or alarm",
    meaningBn: "আর্তনাদ করা বা তীক্ষ্ণ চিৎকার করা",
    forms: {
      base: { en: "yelp", bn: "ইয়েল্প" },
      past: { en: "yelped", bn: "ইয়েল্পড" },
      participle: { en: "yelped", bn: "ইয়েল্পড" },
      third: { en: "yelps", bn: "ইয়েল্পস" },
      ing: { en: "yelping", bn: "ইয়েল্পিং" }
    }
  },
  {
    word: "yield",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to produce or provide a natural, agricultural, or industrial product; give way to demands",
    meaningBn: "উৎপাদন করা বা নতি স্বীকার করা",
    forms: {
      base: { en: "yield", bn: "ইল্ড" },
      past: { en: "yielded", bn: "ইল্ডেড" },
      participle: { en: "yielded", bn: "ইল্ডেড" },
      third: { en: "yields", bn: "ইল্ডস" },
      ing: { en: "yielding", bn: "ইল্ডিং" }
    }
  },
  {
    word: "yodel",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to sing with rapid changes between the normal voice and falsetto",
    meaningBn: "সুরের ওঠানামা করে গান গাওয়া",
    forms: {
      base: { en: "yodel", bn: "ইয়োডেল" },
      past: { en: "yodelled", bn: "ইয়োডেলড" },
      participle: { en: "yodelled", bn: "ইয়োডেলড" },
      third: { en: "yodels", bn: "ইয়োডেলস" },
      ing: { en: "yodelling", bn: "ইয়োডেলিং" }
    }
  },
  {
    word: "yoke",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to put a yoke on a pair of animals; join together",
    meaningBn: "জোয়াল পরানো বা একত্রে যুক্ত করা",
    forms: {
      base: { en: "yoke", bn: "ইয়োক" },
      past: { en: "yoked", bn: "ইয়োকড" },
      participle: { en: "yoked", bn: "ইয়োকড" },
      third: { en: "yokes", bn: "ইয়োকস" },
      ing: { en: "yoking", bn: "ইয়োকিং" }
    }
  },
  {
    word: "yowl",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to make a loud wailing cry of pain or distress",
    meaningBn: "কান্নাজড়িত চিৎকার করা বা গোঙানো",
    forms: {
      base: { en: "yowl", bn: "ইয়াউল" },
      past: { en: "yowled", bn: "ইয়াউলড" },
      participle: { en: "yowled", bn: "ইয়াউলড" },
      third: { en: "yowls", bn: "ইয়াউলস" },
      ing: { en: "yowling", bn: "ইয়াউলিং" }
    }
  },
  // === Z ===
  {
    word: "zap",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to destroy, kill, or hit something suddenly and forcefully; move quickly",
    meaningBn: "দ্রুত আঘাত করা বা ধ্বংস করা",
    forms: {
      base: { en: "zap", bn: "জ্যাপ" },
      past: { en: "zapped", bn: "জ্যাপড" },
      participle: { en: "zapped", bn: "জ্যাপড" },
      third: { en: "zaps", bn: "জ্যাপস" },
      ing: { en: "zapping", bn: "জ্যাপিং" }
    }
  },
  {
    word: "zero",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to adjust an instrument to zero; focus closely on a target",
    meaningBn: "শূন্যে আনা বা লক্ষ্য স্থির করা",
    forms: {
      base: { en: "zero", bn: "জিরো" },
      past: { en: "zeroed", bn: "জিরোড" },
      participle: { en: "zeroed", bn: "জিরোড" },
      third: { en: "zeroes", bn: "জিরোজ" },
      ing: { en: "zeroing", bn: "জিরোয়িং" }
    }
  },
  {
    word: "zigzag",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move in a course having sharp turns in alternating directions",
    meaningBn: "আঁকাবাঁকা পথে চলা",
    forms: {
      base: { en: "zigzag", bn: "জিগজ্যাগ" },
      past: { en: "zigzagged", bn: "জিগজ্যাগড" },
      participle: { en: "zigzagged", bn: "জিগজ্যাগড" },
      third: { en: "zigzags", bn: "জিগজ্যাগস" },
      ing: { en: "zigzagging", bn: "জিগজ্যাগিং" }
    }
  },
  {
    word: "zip",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to fasten with a zipper; move at high speed",
    meaningBn: "চেইন আটকানো বা দ্রুতবেগে চলা",
    forms: {
      base: { en: "zip", bn: "জিপ" },
      past: { en: "zipped", bn: "জিপড" },
      participle: { en: "zipped", bn: "জিপড" },
      third: { en: "zips", bn: "জিপস" },
      ing: { en: "zipping", bn: "জিপিং" }
    }
  },
  {
    word: "zone",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to divide into or assign to zones or specific areas",
    meaningBn: "অঞ্চলে ভাগ করা বা এলাকা নির্ধারণ করা",
    forms: {
      base: { en: "zone", bn: "জোন" },
      past: { en: "zoned", bn: "জোনড" },
      participle: { en: "zoned", bn: "জোনড" },
      third: { en: "zones", bn: "জোনস" },
      ing: { en: "zoning", bn: "জোনিং" }
    }
  },
  {
    word: "zoom",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move or travel very quickly; magnify an image",
    meaningBn: "দ্রুত ছুটে যাওয়া বা বড় করে দেখা",
    forms: {
      base: { en: "zoom", bn: "জুম" },
      past: { en: "zoomed", bn: "জুমড" },
      participle: { en: "zoomed", bn: "জুমড" },
      third: { en: "zooms", bn: "জুমস" },
      ing: { en: "zooming", bn: "জুমিং" }
    }
  },
  {
    word: "zest",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to scrape off the outer colored part of the peel of citrus fruit for flavoring",
    meaningBn: "লেবুর খোসা কুচানো বা স্বাদ বাড়ানো",
    forms: {
      base: { en: "zest", bn: "জেস্ট" },
      past: { en: "zested", bn: "জেস্টেড" },
      participle: { en: "zested", bn: "জেস্টেড" },
      third: { en: "zests", bn: "জেস্টস" },
      ing: { en: "zesting", bn: "জেস্টিং" }
    }
  }
];