import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

// todo: remove mock functionality
const testimonials = [
  {
    name: "Sarah M.",
    role: "Content Creator",
    content: "SocialPulseHub has been a game-changer for my Instagram growth. The delivery is incredibly fast and the results are real!",
    rating: 5,
    initials: "SM",
  },
  {
    name: "James K.",
    role: "Marketing Agency",
    content: "We use this platform for all our clients. The dashboard makes it easy to manage multiple accounts and the support is excellent.",
    rating: 5,
    initials: "JK",
  },
  {
    name: "Elena R.",
    role: "YouTuber",
    content: "Started using this service a month ago and my channel has grown significantly. Highly recommend for any creator looking to boost their presence.",
    rating: 5,
    initials: "ER",
  },
  {
    name: "Mike D.",
    role: "Small Business Owner",
    content: "Affordable prices and reliable service. I've tried other panels before but this one is by far the best for quality and speed.",
    rating: 5,
    initials: "MD",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Trusted by thousands of creators and businesses worldwide
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="flex h-full flex-col p-6" data-testid={`card-testimonial-${index}`}>
                <div className="mb-4 flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <div className="relative flex-1">
                  <Quote className="absolute -left-1 -top-1 h-6 w-6 text-primary/10" />
                  <p className="pl-4 text-sm text-muted-foreground">"{testimonial.content}"</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t pt-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
