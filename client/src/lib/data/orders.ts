// todo: remove mock functionality - replace with JAP API integration
export type OrderStatus = "pending" | "processing" | "completed" | "cancelled";

export interface Order {
  id: string;
  serviceId: string;
  serviceName: string;
  platform: string;
  link: string;
  quantity: number;
  charge: number;
  status: OrderStatus;
  createdAt: string;
  startCount?: number;
  remains?: number;
}

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    serviceId: "1",
    serviceName: "Instagram Followers",
    platform: "Instagram",
    link: "https://instagram.com/example",
    quantity: 1000,
    charge: 0.99,
    status: "completed",
    createdAt: "2024-11-28T10:30:00Z",
    startCount: 1500,
    remains: 0,
  },
  {
    id: "ORD-002",
    serviceId: "2",
    serviceName: "YouTube Views",
    platform: "YouTube",
    link: "https://youtube.com/watch?v=example",
    quantity: 5000,
    charge: 7.50,
    status: "processing",
    createdAt: "2024-11-28T14:20:00Z",
    startCount: 2500,
    remains: 2500,
  },
  {
    id: "ORD-003",
    serviceId: "3",
    serviceName: "TikTok Likes",
    platform: "TikTok",
    link: "https://tiktok.com/@example/video/123",
    quantity: 500,
    charge: 0.38,
    status: "pending",
    createdAt: "2024-11-29T08:00:00Z",
  },
  {
    id: "ORD-004",
    serviceId: "5",
    serviceName: "Twitter/X Followers",
    platform: "Twitter",
    link: "https://twitter.com/example",
    quantity: 2000,
    charge: 2.50,
    status: "completed",
    createdAt: "2024-11-27T16:45:00Z",
    startCount: 500,
    remains: 0,
  },
  {
    id: "ORD-005",
    serviceId: "7",
    serviceName: "Instagram Likes",
    platform: "Instagram",
    link: "https://instagram.com/p/example",
    quantity: 1500,
    charge: 0.75,
    status: "processing",
    createdAt: "2024-11-29T09:15:00Z",
    startCount: 200,
    remains: 800,
  },
];
