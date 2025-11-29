import { useEffect } from "react";
import { useLocation, Route, Switch } from "wouter";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardOverview from "@/components/dashboard/DashboardOverview";
import ServicesPage from "@/components/dashboard/ServicesPage";
import NewOrderPage from "@/components/dashboard/NewOrderPage";
import OrdersPage from "@/components/dashboard/OrdersPage";
import AddFundsPage from "@/components/dashboard/AddFundsPage";
import SettingsPage from "@/components/dashboard/SettingsPage";
import { useAuth } from "@/lib/store/auth";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/auth/signin");
    }
  }, [isAuthenticated, setLocation]);

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout user={user}>
      <Switch>
        <Route path="/dashboard" component={() => <DashboardOverview user={user} />} />
        <Route path="/dashboard/services" component={ServicesPage} />
        <Route path="/dashboard/new-order" component={() => <NewOrderPage user={user} />} />
        <Route path="/dashboard/orders" component={OrdersPage} />
        <Route path="/dashboard/add-funds" component={() => <AddFundsPage user={user} />} />
        <Route path="/dashboard/settings" component={() => <SettingsPage user={user} />} />
      </Switch>
    </DashboardLayout>
  );
}
