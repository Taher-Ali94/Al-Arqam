// Translation data from Al-Arqam Excel sheet
export interface NumberTranslation {
  number: string;
  lisan: string;
  arabic: string;
  pronunciation: string;
  arabicTransliteration: string;
  properties?: string;
}

export const numberTranslations: NumberTranslation[] = [
  { number: "1", lisan: "ايك", arabic: "واحد", pronunciation: "Aek", arabicTransliteration: "wāḥid", properties: 'Named as اصل العدد , "origin of numbers " it counts every number' },
  { number: "2", lisan: "بے", arabic: "اثنين", pronunciation: "Bey", arabicTransliteration: "ithnān", properties: "First even number" },
  { number: "3", lisan: "تين", arabic: "ثلاث", pronunciation: "Teen", arabicTransliteration: "thalātha", properties: "Counted as first odd number" },
  { number: "4", lisan: "چار", arabic: "اربع", pronunciation: "Chaar", arabicTransliteration: "arba'a", properties: "First radical number" },
  { number: "5", lisan: "پانچ", arabic: "خمس", pronunciation: "Panch", arabicTransliteration: "khamsah", properties: "عدد دائر the only number which keeps repeating when multiplied by itself" },
  { number: "6", lisan: "چهھ", arabic: "ست", pronunciation: "Chho", arabicTransliteration: "sitta", properties: "عدد تام adding up its multiples 3+2+1 gives six again" },
  { number: "7", lisan: "سات", arabic: "سبع", pronunciation: "Saat", arabicTransliteration: "sab'a", properties: "عدد كامل the complete number, as adding up one odd number and one even number before it gives the sum as seven, for example 3+4 or 2+5 or 6+1" },
  { number: "8", lisan: "آتهھ", arabic: "ثمانية", pronunciation: "Aanthh", arabicTransliteration: "thamāniya", properties: "First cubic number" },
  { number: "9", lisan: "نو", arabic: "تسعة", pronunciation: "Naw", arabicTransliteration: "tis'a", properties: "First odd root number" },
  { number: "10", lisan: "دس", arabic: "عشرة", pronunciation: "Dass", arabicTransliteration: "ashara", properties: "First number in tenths, similar to one in most properties" },
  { number: "11", lisan: "اگيار", arabic: "أحد عشر", pronunciation: "Agyaar", arabicTransliteration: "aḥada 'ashar", properties: "First prime number" },
  { number: "12", lisan: "بار", arabic: "اثنا عشر", pronunciation: "Baar", arabicTransliteration: "ithnā 'ashar", properties: "First plus number, meaning that its multiples increases in sum, that the number itself" },
  { number: "13", lisan: "تير", arabic: "ثلاثة عشر", pronunciation: "Tair", arabicTransliteration: "thalāthata 'ashar", properties: "Fibonacci number (8 + 5 = 13) and a prime number." },
  { number: "14", lisan: "چود", arabic: "أربعة عشر", pronunciation: "Chawwud", arabicTransliteration: "arba'ata 'ashar", properties: "Sum of first three sq" },
  { number: "15", lisan: "پندر", arabic: "خمسة عشر", pronunciation: "Pandar", arabicTransliteration: "khamsata 'ashar", properties: "triangular number (1 + 2 + … + 5 = 15)." },
  { number: "16", lisan: "سول", arabic: "ستة عشر", pronunciation: "Soul", arabicTransliteration: "sittata 'ashar", properties: "both a square and a power of 2." },
  { number: "17", lisan: "ستر", arabic: "سبعة عشر", pronunciation: "Sattar", arabicTransliteration: "sab'ata 'ashar", properties: "prime number that often appears in number puzzles (like the famous 17-gon)." },
  { number: "18", lisan: "ادهار", arabic: "ثمانية عشر", pronunciation: "Adhaar", arabicTransliteration: "thamāniyata 'ashar", properties: "Double of 9, and sum of digits (1 + 8 = 9) brings you back to 9!" },
  { number: "19", lisan: "اوگنيس", arabic: "تسعة عشر", pronunciation: "Augnees", arabicTransliteration: "tis'ata 'ashar" },
  { number: "20", lisan: "ويس", arabic: "عشرون", pronunciation: "Wees", arabicTransliteration: "ishrūn", properties: "Tetrahedral number: 1 + 3 + 6 + 10 = 20; also the base of counting in some ancient systems (vigesimal)" },
  { number: "21", lisan: "ايكويس", arabic: "واحد وعشرون", pronunciation: "Aekwees", arabicTransliteration: "wāḥid wa 'ishrūn" },
  { number: "22", lisan: "باويس", arabic: "اثنان وعشرون", pronunciation: "Baawees", arabicTransliteration: "ithnān wa 'ishrūn", properties: "Famous for π (22/7) — an approximation of" },
  { number: "23", lisan: "تيويس", arabic: "ثلاثة وعشرون", pronunciation: "Tewees", arabicTransliteration: "thalātha wa 'ishrūn" },
  { number: "24", lisan: "چوويس", arabic: "أربعة وعشرون", pronunciation: "Chowees", arabicTransliteration: "arba'a wa 'ishrūn", properties: "Highly composite — has 8 divisors (1, 2, 3, 4, 6, 8, 12, 24)." },
  { number: "25", lisan: "پچيس", arabic: "خمسة وعشرون", pronunciation: "Panchhees", arabicTransliteration: "khamsa wa 'ishrūn" },
  { number: "26", lisan: "چهويس", arabic: "ستة وعشرون", pronunciation: "Chawwees", arabicTransliteration: "sitta wa 'ishrūn", properties: "Only number that is one greater than a square (25) and one less than a cube (27)." },
  { number: "27", lisan: "ستاويس", arabic: "سبعة وعشرون", pronunciation: "Sattawees", arabicTransliteration: "sab'a wa 'ishrūn", properties: "3³ (cube of 3), and 2 + 7 = 9, which divides 27 perfectly." },
  { number: "28", lisan: "اتهاويس", arabic: "ثمانية وعشرون", pronunciation: "Athhawees", arabicTransliteration: "thamāniya wa 'ishrūn", properties: "perfect number: 1 + 2 + 4 + 7 + 14 = 28" },
  { number: "29", lisan: "اوگنتيس", arabic: "تسعة وعشرون", pronunciation: "Augantees", arabicTransliteration: "tis'a wa 'ishrūn" },
  { number: "30", lisan: "تيس", arabic: "ثلاثون", pronunciation: "Tees", arabicTransliteration: "thalāthūn", properties: "Smallest number with 3 different prime factors: 2 × 3 × 5 = 30." },
  { number: "31", lisan: "ايكتريس", arabic: "واحد وثلاثون", pronunciation: "Aekatrees", arabicTransliteration: "wāḥid wa thalāthūn" },
  { number: "32", lisan: "بتريس", arabic: "اثنان وثلاثون", pronunciation: "Batrees", arabicTransliteration: "ithnān wa thalāthūn", properties: "A power of 2 (2⁵) and represents binary strength (used in computers)." },
  { number: "33", lisan: "تيتريس", arabic: "ثلاثة وثلاثون", pronunciation: "Taitrees", arabicTransliteration: "thalātha wa thalāthūn", properties: "Palindrome (reads same both ways)" },
  { number: "34", lisan: "چوتريس", arabic: "اربعة وثلاثون", pronunciation: "Chotrees", arabicTransliteration: "arba'a wa thalāthūn" },
  { number: "35", lisan: "پانتريس", arabic: "خمسة وثلاثون", pronunciation: "Paatrees", arabicTransliteration: "khamsa wa thalāthūn" },
  { number: "36", lisan: "چهتريس", arabic: "ستة وثلاثون", pronunciation: "Chhatrees", arabicTransliteration: "sitta wa thalāthūn" },
  { number: "37", lisan: "سارتيس", arabic: "سبعة وثلاثون", pronunciation: "Saartees", arabicTransliteration: "sab'a wa thalāthūn", properties: "Has a magic multiplication pattern: 3 × 37 = 111, 6 × 37 = 222, etc." },
  { number: "38", lisan: "آرتيس", arabic: "ثمانية وثلاثون", pronunciation: "Aartees", arabicTransliteration: "thamāniya wa thalāthūn", properties: "Sum of two consecutive primes: 19 + 19 = 38 (a rare even twin-prime sum)." },
  { number: "39", lisan: "اوگنچاليس", arabic: "تسعة وثلاثون", pronunciation: "Oganchaalees", arabicTransliteration: "tis'a wa thalāthūn" },
  { number: "40", lisan: "چاليس", arabic: "اربعون", pronunciation: "Chaalees", arabicTransliteration: "arba'ūn" },
  { number: "41", lisan: "ايكتاليس", arabic: "واحد واربعون", pronunciation: "Aektalees", arabicTransliteration: "wāḥid wa arba'ūn" },
  { number: "42", lisan: "بيتاليس", arabic: "اثنان واربعون", pronunciation: "Betaalees", arabicTransliteration: "ithnān wa arba'ūn" },
  { number: "43", lisan: "تيتاليس", arabic: "ثلاثة واربعون", pronunciation: "Taitaalees", arabicTransliteration: "thalātha wa arba'ūn" },
  { number: "44", lisan: "چماليس", arabic: "اربعة واربعون", pronunciation: "Chummalees", arabicTransliteration: "arba'a wa arba'ūn" },
  { number: "45", lisan: "پستاليس", arabic: "خمسة واربعون", pronunciation: "Pistaalees", arabicTransliteration: "khamsa wa arba'ūn" },
  { number: "46", lisan: "چهتاليس", arabic: "ستة واربعون", pronunciation: "Chhetaalees", arabicTransliteration: "sitta wa arba'ūn" },
  { number: "47", lisan: "سرتاليس", arabic: "سبعة واربعون", pronunciation: "Surtaalees", arabicTransliteration: "sab'a wa arba'ūn", properties: "Prime and one less than 48, which is divisible by 16 — forms an interesting pair." },
  { number: "48", lisan: "ارتاليس", arabic: "ثمانية واربعون", pronunciation: "Artaalees", arabicTransliteration: "thamāniya wa arba'ūn" },
  { number: "49", lisan: "اوگنپچاس", arabic: "تسعة واربعون", pronunciation: "Oganchaalees", arabicTransliteration: "tis'a wa arba'ūn", properties: "Square of 7 (7²) and center of the 7×7 square grid — lucky number squared!" },
  { number: "50", lisan: "پچاس", arabic: "خمسون", pronunciation: "Panchaas", arabicTransliteration: "khamsūn", properties: "Half of 100; equal to 2 × 5², linking base 10 and square structure." },
  { number: "51", lisan: "ايكاون", arabic: "واحد وخمسون", pronunciation: "Aekawan", arabicTransliteration: "wāḥid wa khamsūn" },
  { number: "52", lisan: "باون", arabic: "اثنان وخمسون", pronunciation: "Baawan", arabicTransliteration: "ithnān wa khamsūn", properties: "Number of weeks in a year" },
  { number: "53", lisan: "تريپن", arabic: "ثلاثة وخمسون", pronunciation: "Trepan", arabicTransliteration: "thalātha wa khamsūn", properties: "Prime number; also the sum of five consecutive primes (5 + 7 + 11 + 13 + 17 = 53)." },
  { number: "54", lisan: "چوپن", arabic: "اربعة وخمسون", pronunciation: "Choppan", arabicTransliteration: "arba'a wa khamsūn" },
  { number: "55", lisan: "پنچاون-پچپن", arabic: "خمسة وخمسون", pronunciation: "Panchpan", arabicTransliteration: "khamsa wa khamsūn" },
  { number: "56", lisan: "چهپن", arabic: "ستة وخمسون", pronunciation: "Chhappan", arabicTransliteration: "sitta wa khamsūn" },
  { number: "57", lisan: "ستاون", arabic: "سبعة وخمسون", pronunciation: "Sattawan", arabicTransliteration: "sab'a wa khamsūn" },
  { number: "58", lisan: "اتهاون", arabic: "ثمانية وخمسون", pronunciation: "Atthhawan", arabicTransliteration: "thamāniya wa khamsūn" },
  { number: "59", lisan: "اوگنساهٹ", arabic: "تسعة وخمسون", pronunciation: "Ogansahatt", arabicTransliteration: "tis'a wa khamsūn" },
  { number: "60", lisan: "سھانٹ", arabic: "ستون", pronunciation: "Sahatt", arabicTransliteration: "sittūn" },
  { number: "61", lisan: "ايکسٹھ", arabic: "واحد وستون", pronunciation: "Aeksath", arabicTransliteration: "wāḥid wa sittūn" },
  { number: "62", lisan: "باسٹھ", arabic: "اثنان وستون", pronunciation: "Bahsathh", arabicTransliteration: "ithnān wa sittūn" },
  { number: "63", lisan: "تريسٹھ", arabic: "ثلاثة وستون", pronunciation: "Tresathh", arabicTransliteration: "thalātha wa sittūn" },
  { number: "64", lisan: "چوسٹھ", arabic: "اربعة وستون", pronunciation: "Chohsathh", arabicTransliteration: "arba'a wa sittūn" },
  { number: "65", lisan: "پانسٹھ", arabic: "خمسة وستون", pronunciation: "Pasathh", arabicTransliteration: "khamsa wa sittūn" },
  { number: "66", lisan: "چھاسٹھ", arabic: "ستة وستون", pronunciation: "Chhahsathh", arabicTransliteration: "sitta wa sittūn", properties: "Double of 33, multiple of 11, and sum of first 11 numbers = 66." },
  { number: "67", lisan: "سرسٹھ", arabic: "سبعة وستون", pronunciation: "Sarsathh", arabicTransliteration: "sab'a wa sittūn" },
  { number: "68", lisan: "ارسٹھ", arabic: "ثمانية وستون", pronunciation: "Arsathh", arabicTransliteration: "thamāniya wa sittūn" },
  { number: "69", lisan: "اوگنستير", arabic: "تسعة وستون", pronunciation: "Ogansittair", arabicTransliteration: "tis'a wa sittūn" },
  { number: "70", lisan: "ستير", arabic: "سبعون", pronunciation: "Sittair", arabicTransliteration: "sab'ūn" },
  { number: "71", lisan: "ايكوتير", arabic: "واحد وسبعون", pronunciation: "Aekohtair", arabicTransliteration: "wāḥid wa sab'ūn" },
  { number: "72", lisan: "بهتير", arabic: "اثنان وسبعون", pronunciation: "Bohattair", arabicTransliteration: "ithnān wa sab'ūn" },
  { number: "73", lisan: "تهوتير", arabic: "ثلاثة وسبعون", pronunciation: "Tihottair", arabicTransliteration: "thalātha wa sab'ūn" },
  { number: "74", lisan: "چومبوتير", arabic: "اربعة وسبعون", pronunciation: "Chumbottair", arabicTransliteration: "arba'a wa sab'ūn" },
  { number: "75", lisan: "پنچوتير", arabic: "خمسة وسبعون", pronunciation: "Pinchottair", arabicTransliteration: "khamsa wa sab'ūn" },
  { number: "76", lisan: "چهيوتير", arabic: "ستة وسبعون", pronunciation: "Chhiyottair", arabicTransliteration: "sitta wa sab'ūn", properties: "Palindromic in base 8 (in octal: 114 → reversed 411)" },
  { number: "77", lisan: "ستوتير", arabic: "سبعة وسبعون", pronunciation: "Sittohtair", arabicTransliteration: "sab'a wa sab'ūn" },
  { number: "78", lisan: "اٹھوتير", arabic: "ثمانية وسبعون", pronunciation: "Athottair", arabicTransliteration: "thamāniya wa sab'ūn" },
  { number: "79", lisan: "اوگناايسي", arabic: "تسعة وسبعون", pronunciation: "Ogna aesi", arabicTransliteration: "tis'a wa sab'ūn" },
  { number: "80", lisan: "ايسي", arabic: "ثمانون", pronunciation: "Aesii", arabicTransliteration: "thamānūn" },
  { number: "81", lisan: "اكياسي", arabic: "واحد وثمانون", pronunciation: "Aekyaasi", arabicTransliteration: "wāḥid wa thamānūn" },
  { number: "82", lisan: "بياسي", arabic: "اثنان وثمانون", pronunciation: "Biyyaasi", arabicTransliteration: "ithnān wa thamānūn" },
  { number: "83", lisan: "ترياسي", arabic: "ثلاثة وثمانون", pronunciation: "Tiryaasi", arabicTransliteration: "thalātha wa tha" },
  { number: "84", lisan: "چورياسي", arabic: "أربعة وثمانون", pronunciation: "Choryaasi", arabicTransliteration: "arba'a wa thamānūn" },
  { number: "85", lisan: "پنچياسي", arabic: "خمسة وثمانون", pronunciation: "Pinchyaasi", arabicTransliteration: "khamsa wa thamānūn" },
  { number: "86", lisan: "چهياسي", arabic: "ستة وثمانون", pronunciation: "Chiyyaasi", arabicTransliteration: "sitta wa thamānūn" },
  { number: "87", lisan: "ستياسي", arabic: "سبعة وثمانون", pronunciation: "Sityaasi", arabicTransliteration: "sab'a wa thamānūn" },
  { number: "88", lisan: "اٹياسي", arabic: "ثمانية وثمانون", pronunciation: "Athhyaasi", arabicTransliteration: "thamāniya wa thamānūn" },
  { number: "89", lisan: "نيوياسي", arabic: "تسعة وثمانون", pronunciation: "Nevvyaasi", arabicTransliteration: "tis'a wa thamānūn" },
  { number: "90", lisan: "نيوو", arabic: "تسعون", pronunciation: "Naiwuu", arabicTransliteration: "tis'ūn", properties: "Sum of first 9 even numbers, and right angle in degrees = 90°." },
  { number: "91", lisan: "ايكانو", arabic: "واحد وتسعون", pronunciation: "Aekkaanu", arabicTransliteration: "wāḥid wa tis'ūn" },
  { number: "92", lisan: "بانو", arabic: "اثنان وتسعون", pronunciation: "Baanu", arabicTransliteration: "ithnān wa tis'ūn" },
  { number: "93", lisan: "تانو", arabic: "ثلاثة وتسعون", pronunciation: "Taanu", arabicTransliteration: "thalātha wa tis'ūn" },
  { number: "94", lisan: "چورانو", arabic: "اربعة وتسعون", pronunciation: "Choraanu", arabicTransliteration: "arba'a wa tis'ūn" },
  { number: "95", lisan: "پنچانو", arabic: "خمسة وتسعون", pronunciation: "Panchaanu", arabicTransliteration: "khamsa wa tis'ūn" },
  { number: "96", lisan: "چهنو", arabic: "ستة وتسعون", pronunciation: "Channuu", arabicTransliteration: "sitta wa tis'ūn" },
  { number: "97", lisan: "ستانو", arabic: "سبعة وتسعون", pronunciation: "Sattanu", arabicTransliteration: "sab'a wa tis'ūn" },
  { number: "98", lisan: "اٹهانو", arabic: "ثمانية وتسعون", pronunciation: "Atthhaanu", arabicTransliteration: "thamāniya wa tis'ūn" },
  { number: "99", lisan: "نوانو", arabic: "تسعة وتسعون", pronunciation: "Nawwaanu", arabicTransliteration: "tis'a wa tis'ūn" },
  { number: "100", lisan: "سو", arabic: "مأئة", pronunciation: "So", arabicTransliteration: "mi'a", properties: 'Square of 10 (10²); represents perfection and completeness ("percent").' },
];

// Helper functions for number detection
export const isPrime = (num: number): boolean => {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
};

export const isPerfectSquare = (num: number): boolean => {
  if (num < 0) return false;
  const sqrt = Math.sqrt(num);
  return sqrt === Math.floor(sqrt);
};

export const isSquareRoot = (num: number): boolean => {
  // A number can be expressed as a square root if it's a perfect square
  return isPerfectSquare(num);
};

export const getNumberProperties = (num: number) => {
  return {
    isPrime: isPrime(num),
    isSquare: isPerfectSquare(num),
    isRoot: isSquareRoot(num),
  };
};
