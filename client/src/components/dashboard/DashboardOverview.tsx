import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Wallet,
  ShoppingCart,
  Clock,
  CheckCircle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useOrders } from "@/lib/store/orders";
import type { User } from "@/lib/store/auth";
import type { OrderStatus } from "@/lib/data/orders";

interface DashboardOverviewProps {
  user: User;
}

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-warning/10 text-warning",
  processing: "bg-primary/10 text-primary",
  completed: "bg-success/10 text-success",
  cancelled: "bg-destructive/10 text-destructive",
};

export default function DashboardOverview({ user }: DashboardOverviewProps) {
  const { getRecentOrders, getStats } = useOrders();
  const recentOrders = getRecentOrders(5);
  const stats = getStats();

  const statCards = [
    {
      title: "Balance",
      value: `$${user.balance.toFixed(2)}`,
      icon: Wallet,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Total Orders",
      value: stats.total.toString(),
      icon: ShoppingCart,
      color: "text-gold",
      bg: "bg-gold/10",
    },
    {
      title: "Active Orders",
      value: (stats.pending + stats.processing).toString(),
      icon: Clock,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      title: "Completed",
      value: stats.completed.toString(),
      icon: CheckCircle,
      color: "text-success",
      bg: "bg-success/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name}!</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-6" data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s/g, "-")}`}>
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
            <Link href="/dashboard/orders">
              <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-all-orders">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id} data-testid={`row-order-${order.id}`}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.serviceName}</TableCell>
                      <TableCell>{order.quantity.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={statusColors[order.status]}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">No orders yet</p>
              <Link href="/dashboard/new-order">
                <Button className="mt-4" data-testid="button-place-first-order">
                  Place Your First Order
                </Button>
              </Link>
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/dashboard/new-order">
              <Button className="w-full justify-start gap-2" data-testid="button-quick-new-order">
                <TrendingUp className="h-4 w-4" />
                New Order
              </Button>
            </Link>
            <Link href="/dashboard/add-funds">
              <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-quick-add-funds">
                <Wallet className="h-4 w-4" />
                Add Funds
              </Button>
            </Link>
            <Link href="/dashboard/services">
              <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-quick-browse">
                <ShoppingCart className="h-4 w-4" />
                Browse Services
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
