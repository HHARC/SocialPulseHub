import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is SocialPulseHub?",
    answer: "SocialPulseHub is a leading SMM (Social Media Marketing) panel that provides affordable and reliable social media engagement services. We help creators, brands, and agencies grow their online presence across all major platforms.",
  },
  {
    question: "How fast is the delivery?",
    answer: "Most orders start within seconds to a few minutes. Delivery speed depends on the service and quantity ordered, but we pride ourselves on being one of the fastest panels in the industry.",
  },
  {
    question: "Is it safe to use your services?",
    answer: "Yes, our services are safe to use. We use gradual delivery methods to ensure natural-looking growth and minimize any risks to your accounts. We never ask for your password.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept various payment methods including credit/debit cards, PayPal, cryptocurrency, and other popular payment options. All transactions are secured and encrypted.",
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer refunds for orders that cannot be completed or for unused balance. Please contact our support team for refund requests.",
  },
  {
    question: "What happens if my order doesn't complete?",
    answer: "If an order cannot be completed, the remaining balance will be automatically refunded to your account. You can also contact our 24/7 support for assistance.",
  },
  {
    question: "Do followers/likes drop?",
    answer: "We offer high-quality services with minimal drop rates. However, some natural drop is normal due to platform algorithms. Many of our services include a refill guarantee.",
  },
  {
    question: "Can I resell your services?",
    answer: "Yes! Many of our customers are resellers. We offer competitive wholesale rates and an API for automation. Contact us for more information about our reseller program.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-muted/30 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Everything you need to know about our services
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border bg-card px-6"
                data-testid={`accordion-faq-${index}`}
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
