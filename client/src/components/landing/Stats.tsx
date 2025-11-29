import { ShoppingCart, Clock, Zap, Shield } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: ShoppingCart,
    value: "10,000+",
    label: "Orders Processed",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Clock,
    value: "99.9%",
    label: "Uptime Guaranteed",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Zap,
    value: "< 1 min",
    label: "Average Delivery",
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Secure Payments",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

export default function Stats() {
  return (
    <section className="border-y bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-foreground sm:text-3xl" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}>
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
