// todo: remove mock functionality - replace with JAP API integration
export interface Service {
  id: string;
  name: string;
  category: string;
  platform: string;
  rate: number;
  min: number;
  max: number;
  description: string;
}

export const services: Service[] = [
  {
    id: "1",
    name: "Instagram Followers",
    category: "Followers",
    platform: "Instagram",
    rate: 0.99,
    min: 100,
    max: 50000,
    description: "High-quality Instagram followers with instant delivery",
  },
  {
    id: "2",
    name: "YouTube Views",
    category: "Views",
    platform: "YouTube",
    rate: 1.50,
    min: 500,
    max: 100000,
    description: "Real YouTube views with high retention",
  },
  {
    id: "3",
    name: "TikTok Likes",
    category: "Likes",
    platform: "TikTok",
    rate: 0.75,
    min: 100,
    max: 25000,
    description: "Authentic TikTok likes for your videos",
  },
  {
    id: "4",
    name: "Facebook Page Likes",
    category: "Likes",
    platform: "Facebook",
    rate: 2.00,
    min: 100,
    max: 10000,
    description: "Quality Facebook page likes from real accounts",
  },
  {
    id: "5",
    name: "Twitter/X Followers",
    category: "Followers",
    platform: "Twitter",
    rate: 1.25,
    min: 100,
    max: 25000,
    description: "Premium Twitter followers with profile pictures",
  },
  {
    id: "6",
    name: "Telegram Members",
    category: "Members",
    platform: "Telegram",
    rate: 1.00,
    min: 100,
    max: 50000,
    description: "Active Telegram group or channel members",
  },
  {
    id: "7",
    name: "Instagram Likes",
    category: "Likes",
    platform: "Instagram",
    rate: 0.50,
    min: 50,
    max: 25000,
    description: "Fast Instagram likes from real accounts",
  },
  {
    id: "8",
    name: "YouTube Subscribers",
    category: "Subscribers",
    platform: "YouTube",
    rate: 3.50,
    min: 100,
    max: 10000,
    description: "Real YouTube channel subscribers",
  },
  {
    id: "9",
    name: "TikTok Followers",
    category: "Followers",
    platform: "TikTok",
    rate: 1.20,
    min: 100,
    max: 50000,
    description: "Quality TikTok followers for your profile",
  },
  {
    id: "10",
    name: "Instagram Comments",
    category: "Comments",
    platform: "Instagram",
    rate: 5.00,
    min: 10,
    max: 1000,
    description: "Custom Instagram comments from real users",
  },
];

export const categories = Array.from(new Set(services.map((s) => s.category)));
export const platforms = Array.from(new Set(services.map((s) => s.platform)));
