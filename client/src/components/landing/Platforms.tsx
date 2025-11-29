import { motion } from "framer-motion";
import { SiYoutube, SiInstagram, SiTiktok, SiFacebook, SiTelegram, SiX } from "react-icons/si";

const platforms = [
  { name: "YouTube", icon: SiYoutube, color: "text-red-500", bg: "bg-red-500/10" },
  { name: "Instagram", icon: SiInstagram, color: "text-pink-500", bg: "bg-pink-500/10" },
  { name: "TikTok", icon: SiTiktok, color: "text-foreground", bg: "bg-muted" },
  { name: "Facebook", icon: SiFacebook, color: "text-blue-600", bg: "bg-blue-600/10" },
  { name: "Telegram", icon: SiTelegram, color: "text-sky-500", bg: "bg-sky-500/10" },
  { name: "X / Twitter", icon: SiX, color: "text-foreground", bg: "bg-muted" },
];

export default function Platforms() {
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
            Supported Platforms
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We support all major social media platforms
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group flex flex-col items-center gap-3 rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md hover-elevate"
              data-testid={`card-platform-${platform.name.toLowerCase().replace(/\s|\//g, "-")}`}
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${platform.bg}`}>
                <platform.icon className={`h-7 w-7 ${platform.color}`} />
              </div>
              <span className="text-sm font-medium text-foreground">{platform.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
