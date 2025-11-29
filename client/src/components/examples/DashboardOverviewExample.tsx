import DashboardOverview from "../dashboard/DashboardOverview";
import type { User } from "@/lib/store/auth";

const mockUser: User = {
  id: "user_demo",
  name: "John Doe",
  email: "john@example.com",
  balance: 125.50,
  currency: "USD",
  timezone: "America/New_York",
  createdAt: new Date().toISOString(),
};

export default function DashboardOverviewExample() {
  return <DashboardOverview user={mockUser} />;
}
