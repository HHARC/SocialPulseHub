import { Link } from "wouter";
import { Zap } from "lucide-react";
import { SiInstagram, SiX, SiTelegram, SiDiscord } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    product: [
      { href: "/#services", label: "Services" },
      { href: "/#how-it-works", label: "How It Works" },
      { href: "/auth/signup", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
    ],
    company: [
      { href: "/", label: "About Us" },
      { href: "/", label: "Contact" },
      { href: "/", label: "Terms of Service" },
      { href: "/", label: "Privacy Policy" },
    ],
  };

  const socials = [
    { icon: SiInstagram, href: "#", label: "Instagram" },
    { icon: SiX, href: "#", label: "X / Twitter" },
    { icon: SiTelegram, href: "#", label: "Telegram" },
    { icon: SiDiscord, href: "#", label: "Discord" },
  ];

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2" data-testid="link-footer-logo">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">SocialPulseHub</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your #1 destination for affordable and reliable social media growth services.
            </p>
            <div className="mt-6 flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                  data-testid={`link-social-${social.label.toLowerCase().replace(/\s|\//g, "-")}`}
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Product</h3>
            <ul className="mt-4 space-y-3">
              {links.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-3">
              {links.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Get Started</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/auth/signup"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  data-testid="link-footer-signup"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  href="/auth/signin"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  data-testid="link-footer-signin"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} SocialPulseHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
