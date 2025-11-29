import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SiYoutube, SiInstagram, SiTiktok, SiFacebook, SiX, SiTelegram } from "react-icons/si";
import { services } from "@/lib/data/services";

const platformIcons: Record<string, React.ElementType> = {
  YouTube: SiYoutube,
  Instagram: SiInstagram,
  TikTok: SiTiktok,
  Facebook: SiFacebook,
  Twitter: SiX,
  Telegram: SiTelegram,
};

const platformColors: Record<string, string> = {
  YouTube: "text-red-500",
  Instagram: "text-pink-500",
  TikTok: "text-foreground",
  Facebook: "text-blue-600",
  Twitter: "text-foreground",
  Telegram: "text-sky-500",
};

export default function PopularServices() {
  const popularServices = services.slice(0, 6);

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Popular Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Most ordered services by our customers
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((service, index) => {
            const Icon = platformIcons[service.platform] || SiInstagram;
            const iconColor = platformColors[service.platform] || "text-primary";

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="group flex h-full flex-col p-6 hover-elevate" data-testid={`card-service-${service.id}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                      <Icon className={`h-6 w-6 ${iconColor}`} />
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      {service.category}
                    </Badge>
                  </div>
                  <div className="mt-4 flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Starting from</p>
                      <p className="text-xl font-bold text-primary">${service.rate.toFixed(2)}<span className="text-sm font-normal text-muted-foreground">/1k</span></p>
                    </div>
                    <Link href="/auth/signup">
                      <Button size="sm" variant="outline" className="gap-1" data-testid={`button-order-${service.id}`}>
                        Order
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/auth/signup">
            <Button size="lg" className="gap-2" data-testid="button-view-all-services">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
