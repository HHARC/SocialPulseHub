import { DollarSign, Zap, LayoutDashboard, HeadphonesIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const features = [
  {
    icon: DollarSign,
    title: "Best Rates",
    description: "Competitive pricing with no hidden fees. Get more value for your budget.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Most orders start within seconds. Watch your growth in real-time.",
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    description: "Easy-to-use interface to manage all your orders in one place.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Our team is always here to help you with any questions.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-muted/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Join thousands of satisfied customers who trust us for their social growth
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full p-6 text-center hover-elevate" data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s/g, "-")}`}>
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${feature.bg}`}>
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
