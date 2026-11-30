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
    word: "know",
    type: "irregular",
    pattern: "all-different",
    patternLabel: "All 3 forms different",
    meaningEn: "to be aware of through observation or information",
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
   // === N ===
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
  // === O ===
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
  // === P ===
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
  // === Q ===
  {
    word: "quit",
    type: "irregular",
    pattern: "all-same",
    patternLabel: "All 3 forms same",
    meaningEn: "to leave a job or stop doing something",
    meaningBn: "ছেড়ে দেওয়া বা বিদায় নেওয়া",
    forms: {
      base: { en: "quit", bn: "কুইট" },
      past: { en: "quit", bn: "কুইট" },
      participle: { en: "quit", bn: "কুইট" },
      third: { en: "quits", bn: "কুইটস" },
      ing: { en: "quitting", bn: "কুইটিং" }
    }
  },
  // === R ===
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
    word: "run",
    type: "irregular",
    pattern: "v1-v3-same",
    patternLabel: "Base = Past participle",
    meaningEn: "to move at a speed faster than a walk",
    meaningBn: "দৌড়ানো",
    forms: {
      base: { en: "run", bn: "রান" },
      past: { en: "ran", bn: "র‍্যান" },
      participle: { en: "run", bn: "রান" },
      third: { en: "runs", bn: "রানস" },
      ing: { en: "running", bn: "রানিং" }
    }
  },
  // === S ===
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
   // === U ===
  {
    word: "understand",
    type: "irregular",
    pattern: "v2-v3-same",
    patternLabel: "Past = Past participle",
    meaningEn: "to perceive the intended meaning of words",
    meaningBn: "বুঝতে পারা",
    forms: {
      base: { en: "understand", bn: "আন্ডার-স্ট্যান্ড" },
      past: { en: "understood", bn: "আন্ডার-স্টুড" },
      participle: { en: "understood", bn: "আন্ডার-স্টুড" },
      third: { en: "understands", bn: "আন্ডার-স্ট্যান্ডস" },
      ing: { en: "understanding", bn: "আন্ডার-স্ট্যান্ডিং" }
    }
  },
  // === V ===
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
    meaningEn: "to examine or photograph with X-rays",
    meaningBn: "এক্স-রে করা বা রঞ্জনরশ্মি দিয়ে পরীক্ষা করা",
    forms: {
      base: { en: "x-ray", bn: "এক্স-রে" },
      past: { en: "x-rayed", bn: "এক্স-রেড" },
      participle: { en: "x-rayed", bn: "এক্স-রেড" },
      third: { en: "x-rays", bn: "এক্স-রেজ" },
      ing: { en: "x-raying", bn: "এক্স-রেয়িং" }
    }
  },
  // === Y ===
  {
    word: "yawn",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to involuntarily open one's mouth wide",
    meaningBn: "হাই তোলা",
    forms: {
      base: { en: "yawn", bn: "ইয়ন" },
      past: { en: "yawned", bn: "ইয়নড" },
      participle: { en: "yawned", bn: "ইয়নড" },
      third: { en: "yawns", bn: "ইয়নস" },
      ing: { en: "yawning", bn: "ইয়নিং" }
    }
  },
  // === Z ===
  {
    word: "zoom",
    type: "regular",
    pattern: "regular-ed",
    patternLabel: "Regular (-ed)",
    meaningEn: "to move very quickly or magnify an image",
    meaningBn: "দ্রুতগতিতে চলা বা বড় করে দেখা",
    forms: {
      base: { en: "zoom", bn: "জুম" },
      past: { en: "zoomed", bn: "জুমড" },
      participle: { en: "zoomed", bn: "জুমড" },
      third: { en: "zooms", bn: "জুমস" },
      ing: { en: "zooming", bn: "জুমিং" }
    }
  }
];