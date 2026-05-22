import { Customer } from './types';

// Let's create a rich, realistic seed dataset of 85 customers carefully engineered
// to display distinctive clusters when analyzed by demographic, behavioral, or mixed dimensions.
export const INITIAL_CUSTOMERS: Customer[] = [
  // --- SEGMENT 1: High Earners, High Spenders (VIPs/Affluents) ---
  {
    id: "C-1001",
    name: "Eleanor Sterling",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 34,
    gender: "Female",
    annualIncome: 142,
    spendingScore: 92,
    transactionVolume: 24,
    averageOrderValue: 320,
    lastActive: 8,
    preferredCategory: "Fashion",
    region: "North"
  },
  {
    id: "C-1002",
    name: "Marcus Vance",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 41,
    gender: "Male",
    annualIncome: 165,
    spendingScore: 88,
    transactionVolume: 18,
    averageOrderValue: 410,
    lastActive: 14,
    preferredCategory: "Electronics",
    region: "West"
  },
  {
    id: "C-1003",
    name: "Seraphina Hawke",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 38,
    gender: "Female",
    annualIncome: 125,
    spendingScore: 95,
    transactionVolume: 32,
    averageOrderValue: 280,
    lastActive: 3,
    preferredCategory: "Beauty",
    region: "South"
  },
  {
    id: "C-1004",
    name: "Julian Delacroix",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 45,
    gender: "Male",
    annualIncome: 158,
    spendingScore: 81,
    transactionVolume: 14,
    averageOrderValue: 550,
    lastActive: 19,
    preferredCategory: "Electronics",
    region: "North"
  },
  {
    id: "C-1005",
    name: "Sienna Lockhart",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 29,
    gender: "Female",
    annualIncome: 110,
    spendingScore: 90,
    transactionVolume: 22,
    averageOrderValue: 310,
    lastActive: 5,
    preferredCategory: "Fashion",
    region: "East"
  },
  {
    id: "C-1006",
    name: "Alastair Knight",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 48,
    gender: "Male",
    annualIncome: 172,
    spendingScore: 85,
    transactionVolume: 19,
    averageOrderValue: 480,
    lastActive: 12,
    preferredCategory: "Home",
    region: "West"
  },
  {
    id: "C-1007",
    name: "Genevieve Thorne",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 36,
    gender: "Female",
    annualIncome: 135,
    spendingScore: 89,
    transactionVolume: 20,
    averageOrderValue: 350,
    lastActive: 10,
    preferredCategory: "Fashion",
    region: "North"
  },
  {
    id: "C-1008",
    name: "Charles Kensington",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 52,
    gender: "Male",
    annualIncome: 195,
    spendingScore: 78,
    transactionVolume: 15,
    averageOrderValue: 620,
    lastActive: 22,
    preferredCategory: "Home",
    region: "East"
  },
  {
    id: "C-1009",
    name: "Victoria Montgomery",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 33,
    gender: "Female",
    annualIncome: 118,
    spendingScore: 94,
    transactionVolume: 28,
    averageOrderValue: 290,
    lastActive: 2,
    preferredCategory: "Beauty",
    region: "South"
  },
  {
    id: "C-1010",
    name: "Lawrence Sterling",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 44,
    gender: "Male",
    annualIncome: 148,
    spendingScore: 84,
    transactionVolume: 17,
    averageOrderValue: 420,
    lastActive: 17,
    preferredCategory: "Electronics",
    region: "North"
  },

  // --- SEGMENT 2: High Earners, Low Spenders (Dormant Affluents/Miners) ---
  {
    id: "C-1011",
    name: "Beatrix Ward",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 55,
    gender: "Female",
    annualIncome: 138,
    spendingScore: 22,
    transactionVolume: 3,
    averageOrderValue: 390,
    lastActive: 145,
    preferredCategory: "Home",
    region: "East"
  },
  {
    id: "C-1012",
    name: "Arthur Pendelton",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 62,
    gender: "Male",
    annualIncome: 170,
    spendingScore: 18,
    transactionVolume: 2,
    averageOrderValue: 580,
    lastActive: 180,
    preferredCategory: "Electronics",
    region: "West"
  },
  {
    id: "C-1013",
    name: "Priscilla Hayes",
    avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 50,
    gender: "Female",
    annualIncome: 120,
    spendingScore: 28,
    transactionVolume: 4,
    averageOrderValue: 240,
    lastActive: 110,
    preferredCategory: "Fashion",
    region: "South"
  },
  {
    id: "C-1014",
    name: "Preston Barlow",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 58,
    gender: "Male",
    annualIncome: 155,
    spendingScore: 15,
    transactionVolume: 2,
    averageOrderValue: 450,
    lastActive: 220,
    preferredCategory: "Electronics",
    region: "East"
  },
  {
    id: "C-1015",
    name: "Lilia Ravenswood",
    avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 49,
    gender: "Female",
    annualIncome: 115,
    spendingScore: 35,
    transactionVolume: 5,
    averageOrderValue: 220,
    lastActive: 95,
    preferredCategory: "Home",
    region: "West"
  },
  {
    id: "C-1016",
    name: "Reginald Faust",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 64,
    gender: "Male",
    annualIncome: 182,
    spendingScore: 12,
    transactionVolume: 1,
    averageOrderValue: 710,
    lastActive: 260,
    preferredCategory: "Home",
    region: "North"
  },
  {
    id: "C-1017",
    name: "Clarissa Sterling",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 51,
    gender: "Female",
    annualIncome: 140,
    spendingScore: 25,
    transactionVolume: 3,
    averageOrderValue: 320,
    lastActive: 130,
    preferredCategory: "Fashion",
    region: "North"
  },
  {
    id: "C-1018",
    name: "Winston Deveraux",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 60,
    gender: "Male",
    annualIncome: 168,
    spendingScore: 21,
    transactionVolume: 3,
    averageOrderValue: 460,
    lastActive: 165,
    preferredCategory: "Electronics",
    region: "West"
  },

  // --- SEGMENT 3: Moderate Income, High Spenders (Young Achievers / Tech Enthusiasts / Fashion Lovers) ---
  {
    id: "C-1019",
    name: "Zoe Hayashi",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 24,
    gender: "Female",
    annualIncome: 65,
    spendingScore: 82,
    transactionVolume: 28,
    averageOrderValue: 95,
    lastActive: 4,
    preferredCategory: "Fashion",
    region: "West"
  },
  {
    id: "C-1020",
    name: "Dylan Thorne",
    avatar: "https://images.unsplash.com/photo-1520155707862-5b32817388d6?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 27,
    gender: "Male",
    annualIncome: 78,
    spendingScore: 85,
    transactionVolume: 35,
    averageOrderValue: 120,
    lastActive: 2,
    preferredCategory: "Electronics",
    region: "East"
  },
  {
    id: "C-1021",
    name: "Chloe Bennett",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 26,
    gender: "Female",
    annualIncome: 58,
    spendingScore: 78,
    transactionVolume: 22,
    averageOrderValue: 85,
    lastActive: 6,
    preferredCategory: "Beauty",
    region: "South"
  },
  {
    id: "C-1022",
    name: "Leo Tanaka",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 23,
    gender: "Male",
    annualIncome: 51,
    spendingScore: 92,
    transactionVolume: 38,
    averageOrderValue: 65,
    lastActive: 1,
    preferredCategory: "Sports",
    region: "West"
  },
  {
    id: "C-1023",
    name: "Maya Patel",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 28,
    gender: "Female",
    annualIncome: 82,
    spendingScore: 86,
    transactionVolume: 26,
    averageOrderValue: 140,
    lastActive: 5,
    preferredCategory: "Electronics",
    region: "North"
  },
  {
    id: "C-1024",
    name: "Ryan Carter",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 31,
    gender: "Male",
    annualIncome: 75,
    spendingScore: 76,
    transactionVolume: 24,
    averageOrderValue: 110,
    lastActive: 7,
    preferredCategory: "Sports",
    region: "East"
  },
  {
    id: "C-1025",
    name: "Amara Okoye",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 25,
    gender: "Female",
    annualIncome: 62,
    spendingScore: 88,
    transactionVolume: 30,
    averageOrderValue: 90,
    lastActive: 3,
    preferredCategory: "Fashion",
    region: "South"
  },
  {
    id: "C-1026",
    name: "Jordan Wu",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 29,
    gender: "Male",
    annualIncome: 85,
    spendingScore: 84,
    transactionVolume: 29,
    averageOrderValue: 155,
    lastActive: 4,
    preferredCategory: "Electronics",
    region: "West"
  },
  {
    id: "C-1027",
    name: "Tessa Vance",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 30,
    gender: "Female",
    annualIncome: 72,
    spendingScore: 79,
    transactionVolume: 21,
    averageOrderValue: 118,
    lastActive: 9,
    preferredCategory: "Beauty",
    region: "North"
  },
  {
    id: "C-1028",
    name: "Ethan Albright",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 27,
    gender: "Male",
    annualIncome: 68,
    spendingScore: 81,
    transactionVolume: 27,
    averageOrderValue: 105,
    lastActive: 6,
    preferredCategory: "Sports",
    region: "East"
  },

  // --- SEGMENT 4: Moderate/Low Income, Moderate Spenders (Averagely Satisified Family Base) ---
  {
    id: "C-1029",
    name: "Sarah Jenkins",
    avatar: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 42,
    gender: "Female",
    annualIncome: 55,
    spendingScore: 49,
    transactionVolume: 12,
    averageOrderValue: 75,
    lastActive: 28,
    preferredCategory: "Groceries",
    region: "North"
  },
  {
    id: "C-1030",
    name: "David Miller",
    avatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 46,
    gender: "Male",
    annualIncome: 62,
    spendingScore: 42,
    transactionVolume: 10,
    averageOrderValue: 85,
    lastActive: 35,
    preferredCategory: "Home",
    region: "West"
  },
  {
    id: "C-1031",
    name: "Fiona Gallagher",
    avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 38,
    gender: "Female",
    annualIncome: 48,
    spendingScore: 55,
    transactionVolume: 14,
    averageOrderValue: 60,
    lastActive: 21,
    preferredCategory: "Groceries",
    region: "East"
  },
  {
    id: "C-1032",
    name: "Timothy Higgins",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 50,
    gender: "Male",
    annualIncome: 58,
    spendingScore: 45,
    transactionVolume: 11,
    averageOrderValue: 78,
    lastActive: 42,
    preferredCategory: "Home",
    region: "South"
  },
  {
    id: "C-1033",
    name: "Diana Rossi",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 35,
    gender: "Female",
    annualIncome: 52,
    spendingScore: 50,
    transactionVolume: 13,
    averageOrderValue: 70,
    lastActive: 18,
    preferredCategory: "Groceries",
    region: "West"
  },
  {
    id: "C-1034",
    name: "Samuel Brody",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 47,
    gender: "Male",
    annualIncome: 64,
    spendingScore: 48,
    transactionVolume: 11,
    averageOrderValue: 88,
    lastActive: 31,
    preferredCategory: "Home",
    region: "East"
  },
  {
    id: "C-1035",
    name: "Isla Stewart",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 43,
    gender: "Female",
    annualIncome: 50,
    spendingScore: 53,
    transactionVolume: 15,
    averageOrderValue: 68,
    lastActive: 25,
    preferredCategory: "Groceries",
    region: "North"
  },
  {
    id: "C-1036",
    name: "Oliver Peterson",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 55,
    gender: "Male",
    annualIncome: 66,
    spendingScore: 40,
    transactionVolume: 9,
    averageOrderValue: 95,
    lastActive: 50,
    preferredCategory: "Home",
    region: "West"
  },
  {
    id: "C-1037",
    name: "Laura Hudson",
    avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 39,
    gender: "Female",
    annualIncome: 53,
    spendingScore: 47,
    transactionVolume: 12,
    averageOrderValue: 72,
    lastActive: 29,
    preferredCategory: "Fashion",
    region: "South"
  },
  {
    id: "C-1038",
    name: "Zander Sterling",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 41,
    gender: "Male",
    annualIncome: 59,
    spendingScore: 46,
    transactionVolume: 12,
    averageOrderValue: 82,
    lastActive: 33,
    preferredCategory: "Groceries",
    region: "North"
  },

  // --- SEGMENT 5: Low Income, High Spenders (Frugal Impulse Buyers / Trend Followers) ---
  {
    id: "C-1039",
    name: "Tiffany Chen",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 21,
    gender: "Female",
    annualIncome: 24,
    spendingScore: 78,
    transactionVolume: 16,
    averageOrderValue: 35,
    lastActive: 15,
    preferredCategory: "Fashion",
    region: "East"
  },
  {
    id: "C-1040",
    name: "Jackson Price",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 25,
    gender: "Male",
    annualIncome: 30,
    spendingScore: 84,
    transactionVolume: 19,
    averageOrderValue: 42,
    lastActive: 8,
    preferredCategory: "Sports",
    region: "West"
  },
  {
    id: "C-1041",
    name: "Keira Knightley",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 22,
    gender: "Female",
    annualIncome: 21,
    spendingScore: 81,
    transactionVolume: 14,
    averageOrderValue: 28,
    lastActive: 12,
    preferredCategory: "Beauty",
    region: "North"
  },
  {
    id: "C-1042",
    name: "Toby Maguire",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 24,
    gender: "Male",
    annualIncome: 35,
    spendingScore: 73,
    transactionVolume: 13,
    averageOrderValue: 45,
    lastActive: 19,
    preferredCategory: "Electronics",
    region: "South"
  },
  {
    id: "C-1043",
    name: "Daisy Ridley",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 23,
    gender: "Female",
    annualIncome: 28,
    spendingScore: 85,
    transactionVolume: 21,
    averageOrderValue: 31,
    lastActive: 5,
    preferredCategory: "Fashion",
    region: "East"
  },
  {
    id: "C-1044",
    name: "Oscar Isaac",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 26,
    gender: "Male",
    annualIncome: 32,
    spendingScore: 79,
    transactionVolume: 17,
    averageOrderValue: 40,
    lastActive: 11,
    preferredCategory: "Sports",
    region: "West"
  },

  // --- SEGMENT 6: Low Income, Low Spenders (Frugal Saver/Inactive) ---
  {
    id: "C-1045",
    name: "Mildred Vance",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 68,
    gender: "Female",
    annualIncome: 22,
    spendingScore: 15,
    transactionVolume: 3,
    averageOrderValue: 25,
    lastActive: 120,
    preferredCategory: "Groceries",
    region: "West"
  },
  {
    id: "C-1046",
    name: "Harold Geller",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 72,
    gender: "Male",
    annualIncome: 34,
    spendingScore: 19,
    transactionVolume: 4,
    averageOrderValue: 32,
    lastActive: 95,
    preferredCategory: "Home",
    region: "East"
  },
  {
    id: "C-1047",
    name: "Gertrude Stone",
    avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 65,
    gender: "Female",
    annualIncome: 18,
    spendingScore: 24,
    transactionVolume: 2,
    averageOrderValue: 20,
    lastActive: 160,
    preferredCategory: "Groceries",
    region: "North"
  },
  {
    id: "C-1048",
    name: "Ebenezer Scrooge",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 78,
    gender: "Male",
    annualIncome: 45,
    spendingScore: 5,
    transactionVolume: 1,
    averageOrderValue: 15,
    lastActive: 280,
    preferredCategory: "Groceries",
    region: "North"
  },
  {
    id: "C-1049",
    name: "Agnes Blank",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 61,
    gender: "Female",
    annualIncome: 25,
    spendingScore: 18,
    transactionVolume: 4,
    averageOrderValue: 28,
    lastActive: 105,
    preferredCategory: "Groceries",
    region: "South"
  },
  {
    id: "C-1050",
    name: "Walter White",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 52,
    gender: "Male",
    annualIncome: 38,
    spendingScore: 14,
    transactionVolume: 3,
    averageOrderValue: 35,
    lastActive: 140,
    preferredCategory: "Home",
    region: "West"
  },

  // --- MIXED MORE DATA FOR GRADUAL STABILITY ---
  // VIP additions
  {
    id: "C-1051",
    name: "Sébastien Chabal",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 39,
    gender: "Male",
    annualIncome: 130,
    spendingScore: 84,
    transactionVolume: 21,
    averageOrderValue: 310,
    lastActive: 9,
    preferredCategory: "Sports",
    region: "West"
  },
  {
    id: "C-1052",
    name: "Helena Bonham",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 43,
    gender: "Female",
    annualIncome: 145,
    spendingScore: 91,
    transactionVolume: 25,
    averageOrderValue: 380,
    lastActive: 4,
    preferredCategory: "Fashion",
    region: "East"
  },
  // Dormant Affluent additions
  {
    id: "C-1053",
    name: "Victor Frankenstein",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 48,
    gender: "Male",
    annualIncome: 160,
    spendingScore: 23,
    transactionVolume: 4,
    averageOrderValue: 470,
    lastActive: 195,
    preferredCategory: "Electronics",
    region: "North"
  },
  {
    id: "C-1054",
    name: "Victoria Wood",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 52,
    gender: "Female",
    annualIncome: 125,
    spendingScore: 31,
    transactionVolume: 5,
    averageOrderValue: 260,
    lastActive: 102,
    preferredCategory: "Home",
    region: "East"
  },
  // Young high spender additions
  {
    id: "C-1055",
    name: "Naomi Osaka",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 23,
    gender: "Female",
    annualIncome: 70,
    spendingScore: 89,
    transactionVolume: 34,
    averageOrderValue: 115,
    lastActive: 2,
    preferredCategory: "Sports",
    region: "East"
  },
  {
    id: "C-1056",
    name: "Tyler Durden",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 32,
    gender: "Male",
    annualIncome: 55,
    spendingScore: 75,
    transactionVolume: 20,
    averageOrderValue: 80,
    lastActive: 10,
    preferredCategory: "Fashion",
    region: "West"
  },
  // Averagely satisfied families additions
  {
    id: "C-1057",
    name: "Pamela Beesly",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 36,
    gender: "Female",
    annualIncome: 50,
    spendingScore: 51,
    transactionVolume: 12,
    averageOrderValue: 71,
    lastActive: 24,
    preferredCategory: "Groceries",
    region: "East"
  },
  {
    id: "C-1058",
    name: "Jim Halpert",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 37,
    gender: "Male",
    annualIncome: 56,
    spendingScore: 48,
    transactionVolume: 13,
    averageOrderValue: 84,
    lastActive: 27,
    preferredCategory: "Home",
    region: "East"
  },
  // Low income high spender additions
  {
    id: "C-1059",
    name: "Billie Eilish",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 22,
    gender: "Female",
    annualIncome: 29,
    spendingScore: 82,
    transactionVolume: 18,
    averageOrderValue: 33,
    lastActive: 14,
    preferredCategory: "Fashion",
    region: "West"
  },
  {
    id: "C-1060",
    name: "Spike Lee",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 28,
    gender: "Male",
    annualIncome: 33,
    spendingScore: 87,
    transactionVolume: 22,
    averageOrderValue: 39,
    lastActive: 6,
    preferredCategory: "Sports",
    region: "East"
  },
  // Low income low spender additions
  {
    id: "C-1061",
    name: "Daisy Buchanan",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 62,
    gender: "Female",
    annualIncome: 28,
    spendingScore: 22,
    transactionVolume: 3,
    averageOrderValue: 26,
    lastActive: 110,
    preferredCategory: "Groceries",
    region: "South"
  },
  {
    id: "C-1062",
    name: "Norman Bates",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80",
    age: 59,
    gender: "Male",
    annualIncome: 34,
    spendingScore: 11,
    transactionVolume: 2,
    averageOrderValue: 22,
    lastActive: 175,
    preferredCategory: "Home",
    region: "West"
  },

  // Adding the rest to reach 85 with solid distribution
  { id: "C-1063", name: "Alisha Keys", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 37, gender: "Female", annualIncome: 115, spendingScore: 87, transactionVolume: 19, averageOrderValue: 275, lastActive: 6, preferredCategory: "Fashion", region: "South" },
  { id: "C-1064", name: "Robert De Niro", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 50, gender: "Male", annualIncome: 185, spendingScore: 83, transactionVolume: 16, averageOrderValue: 590, lastActive: 21, preferredCategory: "Electronics", region: "North" },
  { id: "C-1065", name: "Kylie Jenner", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 26, gender: "Female", annualIncome: 140, spendingScore: 94, transactionVolume: 26, averageOrderValue: 340, lastActive: 3, preferredCategory: "Beauty", region: "West" },
  { id: "C-1066", name: "Lewis Hamilton", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 38, gender: "Male", annualIncome: 162, spendingScore: 82, transactionVolume: 15, averageOrderValue: 490, lastActive: 14, preferredCategory: "Sports", region: "East" },
  { id: "C-1067", name: "Pharrell Williams", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 44, gender: "Male", annualIncome: 135, spendingScore: 19, transactionVolume: 3, averageOrderValue: 340, lastActive: 160, preferredCategory: "Fashion", region: "West" },
  { id: "C-1068", name: "Grace Kelly", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 56, gender: "Female", annualIncome: 130, spendingScore: 26, transactionVolume: 4, averageOrderValue: 310, lastActive: 135, preferredCategory: "Home", region: "East" },
  { id: "C-1069", name: "Denzel Washington", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 61, gender: "Male", annualIncome: 175, spendingScore: 11, transactionVolume: 1, averageOrderValue: 690, lastActive: 245, preferredCategory: "Home", region: "North" },
  { id: "C-1070", name: "Serena Williams", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 40, gender: "Female", annualIncome: 148, spendingScore: 29, transactionVolume: 4, averageOrderValue: 390, lastActive: 115, preferredCategory: "Sports", region: "South" },
  { id: "C-1071", name: "Gigi Hadid", avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 26, gender: "Female", annualIncome: 88, spendingScore: 84, transactionVolume: 29, averageOrderValue: 160, lastActive: 7, preferredCategory: "Fashion", region: "North" },
  { id: "C-1072", name: "Zayn Malik", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 29, gender: "Male", annualIncome: 74, spendingScore: 81, transactionVolume: 23, averageOrderValue: 125, lastActive: 5, preferredCategory: "Fashion", region: "West" },
  { id: "C-1073", name: "Tom Holland", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 24, gender: "Male", annualIncome: 60, spendingScore: 85, transactionVolume: 29, averageOrderValue: 100, lastActive: 3, preferredCategory: "Electronics", region: "South" },
  { id: "C-1074", name: "Zendaya Coleman", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 25, gender: "Female", annualIncome: 88, spendingScore: 91, transactionVolume: 32, averageOrderValue: 180, lastActive: 2, preferredCategory: "Beauty", region: "West" },
  { id: "C-1075", name: "Harry Styles", avatar: "https://images.unsplash.com/photo-1520155707862-5b32817388d6?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 28, gender: "Male", annualIncome: 79, spendingScore: 88, transactionVolume: 33, averageOrderValue: 145, lastActive: 4, preferredCategory: "Fashion", region: "East" },
  { id: "C-1076", name: "Dua Lipa", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 27, gender: "Female", annualIncome: 81, spendingScore: 80, transactionVolume: 26, averageOrderValue: 130, lastActive: 8, preferredCategory: "Beauty", region: "North" },
  { id: "C-1077", name: "Michael Scott", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 45, gender: "Male", annualIncome: 65, spendingScore: 47, transactionVolume: 12, averageOrderValue: 80, lastActive: 22, preferredCategory: "Electronics", region: "North" },
  { id: "C-1078", name: "Linda Belcher", avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 41, gender: "Female", annualIncome: 46, spendingScore: 54, transactionVolume: 15, averageOrderValue: 58, lastActive: 19, preferredCategory: "Groceries", region: "East" },
  { id: "C-1079", name: "Bob Belcher", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 44, gender: "Male", annualIncome: 47, spendingScore: 45, transactionVolume: 10, averageOrderValue: 65, lastActive: 31, preferredCategory: "Groceries", region: "East" },
  { id: "C-1080", name: "Marge Simpson", avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 39, gender: "Female", annualIncome: 51, spendingScore: 50, transactionVolume: 14, averageOrderValue: 72, lastActive: 15, preferredCategory: "Groceries", region: "West" },
  { id: "C-1081", name: "Homer Simpson", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 42, gender: "Male", annualIncome: 54, spendingScore: 43, transactionVolume: 11, averageOrderValue: 77, lastActive: 44, preferredCategory: "Groceries", region: "West" },
  { id: "C-1082", name: "Lana Del Rey", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 35, gender: "Female", annualIncome: 30, spendingScore: 81, transactionVolume: 15, averageOrderValue: 38, lastActive: 10, preferredCategory: "Fashion", region: "South" },
  { id: "C-1083", name: "Mac DeMarco", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 30, gender: "Male", annualIncome: 28, spendingScore: 76, transactionVolume: 13, averageOrderValue: 32, lastActive: 18, preferredCategory: "Sports", region: "West" },
  { id: "C-1084", name: "Jane Goodall", avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 70, gender: "Female", annualIncome: 35, spendingScore: 9, transactionVolume: 2, averageOrderValue: 40, lastActive: 220, preferredCategory: "Groceries", region: "North" },
  { id: "C-1085", name: "Atticus Finch", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80", age: 55, gender: "Male", annualIncome: 42, spendingScore: 16, transactionVolume: 3, averageOrderValue: 38, lastActive: 130, preferredCategory: "Home", region: "South" }
];

// Helper to generate a random dataset if needed or for scaling purposes
export function generateSyntheticCustomers(count: number): Customer[] {
  const names = [
    "Sophia", "Liam", "Jackson", "Olivia", "Noah", "Emma", "Aiden", "Ava", "Lucas", "Isabella",
    "Ethan", "Mia", "Oliver", "Amelia", "Zoe", "Caleb", "Charlotte", "Mason", "Lily", "Benjamin_White",
    "Emily", "Madison", "Logan", "Evelyn", "Abigail", "Alexander", "Daniel", "Henry", "Ella", "Jacob",
    "Michael", "Matthew", "Grace", "Samuel", "Wyatt", "Harper", "Avery", "Jack", "Scarlett", "Victoria"
  ];
  const lastNames = [
    "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
    "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
    "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson"
  ];
  const categories: Array<'Fashion' | 'Electronics' | 'Home' | 'Groceries' | 'Beauty' | 'Sports'> = ["Fashion", "Electronics", "Home", "Groceries", "Beauty", "Sports"];
  const regions: Array<'North' | 'South' | 'East' | 'West'> = ["North", "South", "East", "West"];

  const list: Customer[] = [];

  // Generate with cluster tendencies
  for (let i = 0; i < count; i++) {
    // Determine random cluster assignment seed
    const dice = Math.random();
    let age = 30;
    let gender: 'Male' | 'Female' = Math.random() > 0.5 ? 'Male' : 'Female';
    let annualIncome = 50;
    let spendingScore = 50;
    let transactionVolume = 10;
    let averageOrderValue = 50;
    let lastActive = 20;
    let preferredCategory = categories[Math.floor(Math.random() * categories.length)];

    if (dice < 0.15) {
      //VIP High Earners / Spenders
      age = Math.floor(Math.random() * 20) + 28; // 28 - 48
      annualIncome = Math.floor(Math.random() * 80) + 110; // 110 - 190
      spendingScore = Math.floor(Math.random() * 20) + 78; // 78 - 98
      transactionVolume = Math.floor(Math.random() * 15) + 15; // 15 - 30
      averageOrderValue = Math.floor(Math.random() * 300) + 250; // 250 - 550
      preferredCategory = Math.random() > 0.4 ? (Math.random() > 0.5 ? "Fashion" : "Electronics") : "Beauty";
    } else if (dice < 0.3) {
      // Dormant Affluents (High Earners, Low Spenders)
      age = Math.floor(Math.random() * 20) + 45; // 45 - 65
      annualIncome = Math.floor(Math.random() * 70) + 110; // 110 - 180
      spendingScore = Math.floor(Math.random() * 25) + 5; // 5 - 30
      transactionVolume = Math.floor(Math.random() * 4) + 1; // 1 - 5
      averageOrderValue = Math.floor(Math.random() * 350) + 200; // 200 - 550
      lastActive = Math.floor(Math.random() * 180) + 90; // 90 - 270
      preferredCategory = Math.random() > 0.5 ? "Home" : "Electronics";
    } else if (dice < 0.5) {
      // Young Trend Followers (Mod Income, High Spenders)
      age = Math.floor(Math.random() * 12) + 20; // 20 - 32
      annualIncome = Math.floor(Math.random() * 35) + 50; // 50 - 85
      spendingScore = Math.floor(Math.random() * 25) + 75; // 75 - 100
      transactionVolume = Math.floor(Math.random() * 20) + 20; // 20 - 40
      averageOrderValue = Math.floor(Math.random() * 100) + 60; // 60 - 160
      lastActive = Math.floor(Math.random() * 8) + 1; // 1 - 9
      preferredCategory = Math.random() > 0.3 ? (Math.random() > 0.5 ? "Electronics" : "Sports") : "Beauty";
    } else if (dice < 0.75) {
      // Conservative Mainstream Families (Mod Income, Mod Spenders)
      age = Math.floor(Math.random() * 20) + 35; // 35 - 55
      annualIncome = Math.floor(Math.random() * 25) + 45; // 45 - 70
      spendingScore = Math.floor(Math.random() * 20) * (Math.random() > 0.5 ? 1 : 1) + 40; // 40 - 60
      transactionVolume = Math.floor(Math.random() * 8) + 8; // 8 - 16
      averageOrderValue = Math.floor(Math.random() * 50) + 50; // 50 - 100
      lastActive = Math.floor(Math.random() * 35) + 14; 
      preferredCategory = Math.random() > 0.4 ? "Groceries" : "Home";
    } else {
      // Frugal Saver / Casual (Low Income, Low Spenders)
      age = Math.floor(Math.random() * 25) + 55; // 55 - 80
      annualIncome = Math.floor(Math.random() * 25) + 15; // 15 - 40
      spendingScore = Math.floor(Math.random() * 25) + 5; // 5 - 30
      transactionVolume = Math.floor(Math.random() * 4) + 1; 
      averageOrderValue = Math.floor(Math.random() * 30) + 15; // 15 - 45
      lastActive = Math.floor(Math.random() * 180) + 60; 
      preferredCategory = "Groceries";
    }

    const firstName = names[Math.floor(Math.random() * names.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const id = `C-S${1000 + i}`;

    list.push({
      id,
      name: `${firstName} ${lastName}`,
      avatar: `https://images.unsplash.com/photo-${i % 2 === 0 ? "1534528741775-53994a69daeb" : "1507003211169-0a1dd7228f2d"}?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80`,
      age,
      gender,
      annualIncome,
      spendingScore,
      transactionVolume,
      averageOrderValue,
      lastActive,
      preferredCategory,
      region: regions[Math.floor(Math.random() * regions.length)]
    });
  }

  return list;
}
