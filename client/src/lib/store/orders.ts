// todo: remove mock functionality - replace with JAP API integration
import { useState, useCallback } from "react";
import { mockOrders, type Order, type OrderStatus } from "../data/orders";

const ORDERS_KEY = "socialpulsehub_orders";

function getStoredOrders(): Order[] {
  try {
    const stored = localStorage.getItem(ORDERS_KEY);
    return stored ? JSON.parse(stored) : mockOrders;
  } catch {
    return mockOrders;
  }
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>(getStoredOrders);

  const addOrder = useCallback((order: Omit<Order, "id" | "createdAt" | "status">) => {
    const newOrder: Order = {
      ...order,
      id: "ORD-" + Date.now().toString().slice(-6),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    
    const updated = [newOrder, ...orders];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
    setOrders(updated);
    return newOrder;
  }, [orders]);

  const getOrdersByStatus = useCallback((status: OrderStatus) => {
    return orders.filter((o) => o.status === status);
  }, [orders]);

  const getRecentOrders = useCallback((limit = 5) => {
    return orders.slice(0, limit);
  }, [orders]);

  const getStats = useCallback(() => {
    return {
      total: orders.length,
      pending: orders.filter((o) => o.status === "pending").length,
      processing: orders.filter((o) => o.status === "processing").length,
      completed: orders.filter((o) => o.status === "completed").length,
      totalSpent: orders.reduce((sum, o) => sum + o.charge, 0),
    };
  }, [orders]);

  return {
    orders,
    addOrder,
    getOrdersByStatus,
    getRecentOrders,
    getStats,
  };
}
