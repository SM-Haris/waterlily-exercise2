interface PolicyYear {
  policyYear: number;
  age: number;
  policyLifetimeMaximum: number;
  grossPremium: number;
  midpointDividend: number;
  midpointNetPremium: number;
  netDividend: number;
  netPremium: number;
  cumulativeIllustratedDividend: number;
}

interface InflationPolicyYear {
  policyYear: number;
  age: number;
  maximumMonthlyBenefit: number;
  policyLifetimeMaximum: number;
  annualPremium: number;
}

// Policy
// Year Age

// Policy Lifetime
// Maximum1,4

// Gross
// Premium2,4

// Midpoint -
// Dividend3

// Midpoint -
// Net
// Premium4 
// Dividend3

// Net
// Premium4

// Cumulative
// Illustrated
// Dividend3
// 1 55 $175,000 $2,013 - $2,013 - $2,013 -
// 2 56 $180,250 $2,075 - $2,075 - $2,075 -
// 3 57 $185,658 $2,142 - $2,142 - $2,142 -
// 4 58 $191,227 $2,213 $2 $2,210 $4 $2,208 $4
// 5 59 $196,964 $2,289 $2 $2,286 $5 $2,284 $9
// 6 60 $202,873 $2,370 $3 $2,366 $6 $2,363 $15
// 7 61 $208,959 $2,456 $4 $2,452 $9 $2,448 $24
// 8 62 $215,228 $2,548 $6 $2,542 $12 $2,536 $36
// 9 63 $221,685 $2,651 $8 $2,642 $17 $2,634 $53
// 10 64 $228,335 $2,763 $11 $2,752 $22 $2,741 $75
// 11 65 $235,185 $2,887 $16 $2,871 $33 $2,854 $107
// 12 66 $242,241 $3,023 $23 $3,000 $46 $2,977 $153
// 13 67 $249,508 $3,170 $29 $3,141 $58 $3,112 $212
// 14 68 $256,993 $3,337 $37 $3,300 $75 $3,262 $286
// 15 69 $264,703 $3,524 $48 $3,476 $96 $3,428 $383
// 16 70 $272,644 $3,732 $65 $3,668 $129 $3,603 $512
// 17 71 $280,824 $3,963 $83 $3,880 $166 $3,797 $678
// 18 72 $289,248 $4,217 $109 $4,109 $217 $4,000 $895
// 19 73 $297,926 $4,499 $143 $4,356 $285 $4,213 $1,181
// 20 74 $306,864 $4,809 $188 $4,621 $376 $4,433 $1,556
// 21 75 $316,069 $5,149 $211 $4,938 $422 $4,727 $1,978
// 22 76 $325,552 $5,520 $281 $5,239 $563 $4,958 $2,541
// 23 77 $335,318 $5,925 $363 $5,562 $725 $5,200 $3,266
// 24 78 $345,378 $6,388 $470 $5,918 $940 $5,448 $4,206
// 25 79 $355,739 $6,917 $612 $6,305 $1,224 $5,693 $5,429
// 26 80 $366,411 $7,522 $755 $6,767 $1,510 $6,012 $6,940
// 27 81 $377,403 $8,213 $994 $7,220 $1,988 $6,226 $8,927
// 28 82 $388,726 $9,004 $1,294 $7,710 $2,588 $6,416 $11,515
// 29 83 $400,387 $9,908 $1,685 $8,224 $3,369 $6,539 $14,884
// 30 84 $412,399 $10,942 $2,203 $8,739 $4,405 $6,536 $19,290
// 31 85 $424,771 $12,123 $2,959 $9,164 $5,919 $6,205 $25,208


export const myCarePolicy: PolicyYear[] = [

  { policyYear: 1,  age: 55, policyLifetimeMaximum: 175000, grossPremium: 2013,  midpointDividend: 0,    midpointNetPremium: 2013, netDividend: 0,    netPremium: 2013, cumulativeIllustratedDividend: 0 },
  { policyYear: 2,  age: 56, policyLifetimeMaximum: 180250, grossPremium: 2075,  midpointDividend: 0,    midpointNetPremium: 2075, netDividend: 0,    netPremium: 2075, cumulativeIllustratedDividend: 0 },
  { policyYear: 3,  age: 57, policyLifetimeMaximum: 185658, grossPremium: 2142,  midpointDividend: 0,    midpointNetPremium: 2142, netDividend: 0,    netPremium: 2142, cumulativeIllustratedDividend: 0 },
  { policyYear: 4,  age: 58, policyLifetimeMaximum: 191227, grossPremium: 2213,  midpointDividend: 2,    midpointNetPremium: 2210, netDividend: 4,    netPremium: 2208, cumulativeIllustratedDividend: 4 },
  { policyYear: 5,  age: 59, policyLifetimeMaximum: 196964, grossPremium: 2289,  midpointDividend: 2,    midpointNetPremium: 2286, netDividend: 5,    netPremium: 2284, cumulativeIllustratedDividend: 9 },
  { policyYear: 6,  age: 60, policyLifetimeMaximum: 202873, grossPremium: 2370,  midpointDividend: 3,    midpointNetPremium: 2366, netDividend: 6,    netPremium: 2363, cumulativeIllustratedDividend: 15 },
  { policyYear: 7,  age: 61, policyLifetimeMaximum: 208959, grossPremium: 2456,  midpointDividend: 4,    midpointNetPremium: 2452, netDividend: 9,    netPremium: 2448, cumulativeIllustratedDividend: 24 },
  { policyYear: 8,  age: 62, policyLifetimeMaximum: 215228, grossPremium: 2548,  midpointDividend: 6,    midpointNetPremium: 2542, netDividend: 12,   netPremium: 2536, cumulativeIllustratedDividend: 36 },
  { policyYear: 9,  age: 63, policyLifetimeMaximum: 221685, grossPremium: 2651,  midpointDividend: 8,    midpointNetPremium: 2642, netDividend: 17,   netPremium: 2634, cumulativeIllustratedDividend: 53 },
  { policyYear: 10, age: 64, policyLifetimeMaximum: 228335, grossPremium: 2763,  midpointDividend: 11,   midpointNetPremium: 2752, netDividend: 22,   netPremium: 2741, cumulativeIllustratedDividend: 75 },

  { policyYear: 11, age: 65, policyLifetimeMaximum: 235185, grossPremium: 2887,  midpointDividend: 16,   midpointNetPremium: 2871, netDividend: 33,   netPremium: 2854, cumulativeIllustratedDividend: 107 },
  { policyYear: 12, age: 66, policyLifetimeMaximum: 242241, grossPremium: 3023,  midpointDividend: 23,   midpointNetPremium: 3000, netDividend: 46,   netPremium: 2977, cumulativeIllustratedDividend: 153 },
  { policyYear: 13, age: 67, policyLifetimeMaximum: 249508, grossPremium: 3170,  midpointDividend: 29,   midpointNetPremium: 3141, netDividend: 58,   netPremium: 3112, cumulativeIllustratedDividend: 212 },
  { policyYear: 14, age: 68, policyLifetimeMaximum: 256993, grossPremium: 3337,  midpointDividend: 37,   midpointNetPremium: 3300, netDividend: 75,   netPremium: 3262, cumulativeIllustratedDividend: 286 },
  { policyYear: 15, age: 69, policyLifetimeMaximum: 264703, grossPremium: 3524,  midpointDividend: 48,   midpointNetPremium: 3476, netDividend: 96,   netPremium: 3428, cumulativeIllustratedDividend: 383 },

  { policyYear: 16, age: 70, policyLifetimeMaximum: 272644, grossPremium: 3732,  midpointDividend: 65,   midpointNetPremium: 3668, netDividend: 129,  netPremium: 3603, cumulativeIllustratedDividend: 512 },
  { policyYear: 17, age: 71, policyLifetimeMaximum: 280824, grossPremium: 3963,  midpointDividend: 83,   midpointNetPremium: 3880, netDividend: 166,  netPremium: 3797, cumulativeIllustratedDividend: 678 },
  { policyYear: 18, age: 72, policyLifetimeMaximum: 289248, grossPremium: 4217,  midpointDividend: 109,  midpointNetPremium: 4109, netDividend: 217,  netPremium: 4000, cumulativeIllustratedDividend: 895 },
  { policyYear: 19, age: 73, policyLifetimeMaximum: 297926, grossPremium: 4499,  midpointDividend: 143,  midpointNetPremium: 4356, netDividend: 285,  netPremium: 4213, cumulativeIllustratedDividend: 1181 },
  { policyYear: 20, age: 74, policyLifetimeMaximum: 306864, grossPremium: 4809,  midpointDividend: 188,  midpointNetPremium: 4621, netDividend: 376,  netPremium: 4433, cumulativeIllustratedDividend: 1556 },

  { policyYear: 21, age: 75, policyLifetimeMaximum: 316069, grossPremium: 5149,  midpointDividend: 211,  midpointNetPremium: 4938, netDividend: 422,  netPremium: 4727, cumulativeIllustratedDividend: 1978 },
  { policyYear: 22, age: 76, policyLifetimeMaximum: 325552, grossPremium: 5520,  midpointDividend: 281,  midpointNetPremium: 5239, netDividend: 563,  netPremium: 4958, cumulativeIllustratedDividend: 2541 },
  { policyYear: 23, age: 77, policyLifetimeMaximum: 335318, grossPremium: 5925,  midpointDividend: 363,  midpointNetPremium: 5562, netDividend: 725,  netPremium: 5200, cumulativeIllustratedDividend: 3266 },
  { policyYear: 24, age: 78, policyLifetimeMaximum: 345378, grossPremium: 6388,  midpointDividend: 470,  midpointNetPremium: 5918, netDividend: 940,  netPremium: 5448, cumulativeIllustratedDividend: 4206 },
  { policyYear: 25, age: 79, policyLifetimeMaximum: 355739, grossPremium: 6917,  midpointDividend: 612,  midpointNetPremium: 6305, netDividend: 1224, netPremium: 5693, cumulativeIllustratedDividend: 5429 },

  { policyYear: 26, age: 80, policyLifetimeMaximum: 366411, grossPremium: 7522,  midpointDividend: 755,  midpointNetPremium: 6767, netDividend: 1510, netPremium: 6012, cumulativeIllustratedDividend: 6940 },
  { policyYear: 27, age: 81, policyLifetimeMaximum: 377403, grossPremium: 8213,  midpointDividend: 994,  midpointNetPremium: 7220, netDividend: 1988, netPremium: 6226, cumulativeIllustratedDividend: 8927 },
  { policyYear: 28, age: 82, policyLifetimeMaximum: 388726, grossPremium: 9004,  midpointDividend: 1294, midpointNetPremium: 7710, netDividend: 2588, netPremium: 6416, cumulativeIllustratedDividend: 11515 },

  { policyYear: 29, age: 83, policyLifetimeMaximum: 400387, grossPremium: 9908,  midpointDividend: 1685, midpointNetPremium: 8224, netDividend: 3369, netPremium: 6539, cumulativeIllustratedDividend: 14884 },

  { policyYear: 30, age: 84, policyLifetimeMaximum: 412399, grossPremium: 10942, midpointDividend: 2203, midpointNetPremium: 8739, netDividend: 4405, netPremium: 6536, cumulativeIllustratedDividend: 19290 },

  { policyYear: 31, age: 85, policyLifetimeMaximum: 424771, grossPremium: 12123, midpointDividend: 2959, midpointNetPremium: 9164, netDividend: 5919, netPremium: 6205, cumulativeIllustratedDividend: 25208 }

];


export const goldInflationPolicy: InflationPolicyYear[] = [

  { policyYear: 1, age: 55, maximumMonthlyBenefit: 5000, policyLifetimeMaximum: 175000, annualPremium: 2013 },
  { policyYear: 2, age: 56, maximumMonthlyBenefit: 5150, policyLifetimeMaximum: 180250, annualPremium: 2075 },
  { policyYear: 3, age: 57, maximumMonthlyBenefit: 5305, policyLifetimeMaximum: 185658, annualPremium: 2142 },
  { policyYear: 4, age: 58, maximumMonthlyBenefit: 5464, policyLifetimeMaximum: 191227, annualPremium: 2213 },
  { policyYear: 5, age: 59, maximumMonthlyBenefit: 5628, policyLifetimeMaximum: 196964, annualPremium: 2289 },

  { policyYear: 6, age: 60, maximumMonthlyBenefit: 5796, policyLifetimeMaximum: 202873, annualPremium: 2370 },
  { policyYear: 7, age: 61, maximumMonthlyBenefit: 5970, policyLifetimeMaximum: 208959, annualPremium: 2456 },
  { policyYear: 8, age: 62, maximumMonthlyBenefit: 6149, policyLifetimeMaximum: 215228, annualPremium: 2548 },
  { policyYear: 9, age: 63, maximumMonthlyBenefit: 6334, policyLifetimeMaximum: 221685, annualPremium: 2651 },
  { policyYear: 10, age: 64, maximumMonthlyBenefit: 6524, policyLifetimeMaximum: 228335, annualPremium: 2763 },

  { policyYear: 11, age: 65, maximumMonthlyBenefit: 6720, policyLifetimeMaximum: 235185, annualPremium: 2887 },
  { policyYear: 12, age: 66, maximumMonthlyBenefit: 6921, policyLifetimeMaximum: 242241, annualPremium: 3023 },
  { policyYear: 13, age: 67, maximumMonthlyBenefit: 7129, policyLifetimeMaximum: 249508, annualPremium: 3170 },
  { policyYear: 14, age: 68, maximumMonthlyBenefit: 7343, policyLifetimeMaximum: 256993, annualPremium: 3337 },
  { policyYear: 15, age: 69, maximumMonthlyBenefit: 7563, policyLifetimeMaximum: 264703, annualPremium: 3524 },

  { policyYear: 16, age: 70, maximumMonthlyBenefit: 7790, policyLifetimeMaximum: 272644, annualPremium: 3732 },
  { policyYear: 17, age: 71, maximumMonthlyBenefit: 8024, policyLifetimeMaximum: 280824, annualPremium: 3963 },
  { policyYear: 18, age: 72, maximumMonthlyBenefit: 8264, policyLifetimeMaximum: 289248, annualPremium: 4217 },
  { policyYear: 19, age: 73, maximumMonthlyBenefit: 8512, policyLifetimeMaximum: 297926, annualPremium: 4499 },
  { policyYear: 20, age: 74, maximumMonthlyBenefit: 8768, policyLifetimeMaximum: 306864, annualPremium: 4809 },

  { policyYear: 21, age: 75, maximumMonthlyBenefit: 9031, policyLifetimeMaximum: 316069, annualPremium: 5149 },
  { policyYear: 22, age: 76, maximumMonthlyBenefit: 9302, policyLifetimeMaximum: 325552, annualPremium: 5520 },
  { policyYear: 23, age: 77, maximumMonthlyBenefit: 9581, policyLifetimeMaximum: 335318, annualPremium: 5925 },
  { policyYear: 24, age: 78, maximumMonthlyBenefit: 9868, policyLifetimeMaximum: 345378, annualPremium: 6388 },
  { policyYear: 25, age: 79, maximumMonthlyBenefit: 10164, policyLifetimeMaximum: 355739, annualPremium: 6917 },

  { policyYear: 26, age: 80, maximumMonthlyBenefit: 10469, policyLifetimeMaximum: 366411, annualPremium: 7522 },
  { policyYear: 27, age: 81, maximumMonthlyBenefit: 10783, policyLifetimeMaximum: 377403, annualPremium: 8213 },
  { policyYear: 28, age: 82, maximumMonthlyBenefit: 11106, policyLifetimeMaximum: 388726, annualPremium: 9004 },
  { policyYear: 29, age: 83, maximumMonthlyBenefit: 11439, policyLifetimeMaximum: 400387, annualPremium: 9908 },
  { policyYear: 30, age: 84, maximumMonthlyBenefit: 11783, policyLifetimeMaximum: 412399, annualPremium: 10942 },

  { policyYear: 31, age: 85, maximumMonthlyBenefit: 12136, policyLifetimeMaximum: 424771, annualPremium: 12123 },
  { policyYear: 32, age: 86, maximumMonthlyBenefit: 12500, policyLifetimeMaximum: 437514, annualPremium: 13510 },
  { policyYear: 33, age: 87, maximumMonthlyBenefit: 12875, policyLifetimeMaximum: 450639, annualPremium: 15040 },
  { policyYear: 34, age: 88, maximumMonthlyBenefit: 13261, policyLifetimeMaximum: 464158, annualPremium: 16810 },
  { policyYear: 35, age: 89, maximumMonthlyBenefit: 13660, policyLifetimeMaximum: 478083, annualPremium: 18804 }

];