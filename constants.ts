import { AppData } from './types';

export const CATEGORIES = [
  "All",
  "Governance",
  "Health",
  "Finance",
  "Agriculture",
  "Education",
  "Transport",
  "Utilities"
];

export const MOCK_APPS: AppData[] = [
  {
    id: "gov-001",
    name: "DigiLocker",
    developer: "MeitY, Government of India",
    category: "Governance",
    iconUrl: "https://picsum.photos/seed/digilocker/200/200",
    rating: 4.5,
    downloads: "100M+",
    size: "25 MB",
    description: "DigiLocker is a flagship initiative of Ministry of Electronics & IT (MeitY) under Digital India programme. DigiLocker aims at 'Digital Empowerment' of citizens by providing access to authentic digital documents to citizen's digital document wallet.",
    screenshots: [
      "https://picsum.photos/seed/digi1/400/800",
      "https://picsum.photos/seed/digi2/400/800",
      "https://picsum.photos/seed/digi3/400/800"
    ],
    reviews: [
      { id: "r1", userId: "u1", userName: "Rajesh K.", rating: 5, comment: "Very useful for keeping driving license handy.", date: "2023-10-15", helpfulCount: 120 },
      { id: "r2", userId: "u2", userName: "Priya S.", rating: 4, comment: "Interface could be faster, but great initiative.", date: "2023-11-02", helpfulCount: 45 }
    ],
    versions: [{ version: "4.1.2", date: "2023-11-01", changes: ["Bug fixes", "UI improvements"] }],
    tags: ["Documents", "Wallet", "Identity"],
    isVerified: true,
    minAndroidVer: "6.0",
    lastUpdated: "Nov 1, 2023"
  },
  {
    id: "gov-002",
    name: "BHIM UPI",
    developer: "NPCI",
    category: "Finance",
    iconUrl: "https://picsum.photos/seed/bhim/200/200",
    rating: 4.7,
    downloads: "500M+",
    size: "18 MB",
    description: "Bharat Interface for Money (BHIM) is a payment app that lets you make simple, easy and quick transactions using Unified Payments Interface (UPI).",
    screenshots: [
      "https://picsum.photos/seed/bhim1/400/800",
      "https://picsum.photos/seed/bhim2/400/800"
    ],
    reviews: [],
    versions: [{ version: "3.5", date: "2023-12-10", changes: ["Enhanced security"] }],
    tags: ["Payments", "Banking", "Finance"],
    isVerified: true,
    minAndroidVer: "5.0",
    lastUpdated: "Dec 10, 2023"
  },
  {
    id: "gov-003",
    name: "UMANG",
    developer: "MeitY, NeGD",
    category: "Governance",
    iconUrl: "https://picsum.photos/seed/umang/200/200",
    rating: 4.2,
    downloads: "50M+",
    size: "42 MB",
    description: "Unified Mobile Application for New-age Governance (UMANG) is developed by Ministry of Electronics and Information Technology (MeitY) and National e-Governance Division (NeGD) to drive Mobile Governance in India.",
    screenshots: ["https://picsum.photos/seed/umang1/400/800"],
    reviews: [],
    versions: [],
    tags: ["Services", "PF", "Utility"],
    isVerified: true,
    minAndroidVer: "7.0",
    lastUpdated: "Oct 20, 2023"
  },
  {
    id: "gov-004",
    name: "Aarogya Setu",
    developer: "NIC",
    category: "Health",
    iconUrl: "https://picsum.photos/seed/setu/200/200",
    rating: 4.0,
    downloads: "200M+",
    size: "12 MB",
    description: "Aarogya Setu is a mobile application developed by the Government of India to connect essential health services with the people of India in our combined fight against COVID-19.",
    screenshots: ["https://picsum.photos/seed/setu1/400/800"],
    reviews: [],
    versions: [],
    tags: ["Health", "Covid", "Tracking"],
    isVerified: true,
    minAndroidVer: "5.0",
    lastUpdated: "Sep 05, 2023"
  },
  {
    id: "gov-005",
    name: "mParivahan",
    developer: "NIC",
    category: "Transport",
    iconUrl: "https://picsum.photos/seed/parivahan/200/200",
    rating: 3.8,
    downloads: "100M+",
    size: "30 MB",
    description: "mParivahan empowers citizens with instant access to various information, services and utilities related to the Transport Sector. Perfect for RC/DL status.",
    screenshots: ["https://picsum.photos/seed/pari1/400/800"],
    reviews: [],
    versions: [],
    tags: ["Transport", "Driving", "Vehicle"],
    isVerified: true,
    minAndroidVer: "6.0",
    lastUpdated: "Jan 15, 2024"
  },
  {
    id: "gov-006",
    name: "PM-KISAN",
    developer: "NIC",
    category: "Agriculture",
    iconUrl: "https://picsum.photos/seed/kisan/200/200",
    rating: 4.3,
    downloads: "10M+",
    size: "15 MB",
    description: "Mobile App for PM-Kisan Samman Nidhi Yojana. Farmers can view the status of their application, update Aadhaar cards, and view payment history.",
    screenshots: ["https://picsum.photos/seed/kisan1/400/800"],
    reviews: [],
    versions: [],
    tags: ["Farmers", "Agriculture", "Subsidy"],
    isVerified: true,
    minAndroidVer: "5.0",
    lastUpdated: "Feb 01, 2024"
  }
];