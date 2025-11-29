# SocialPulseHub Design Guidelines

## Design Approach
**Reference-Based**: Modern SaaS platforms (Stripe, Linear, Vercel) - premium, clean, trustworthy aesthetic that elevates SMM panels to professional software level.

## Brand Identity

**Color Palette:**
- Primary: #4F46E5 (Indigo) - CTAs, links, accents
- Accent: #FACC15 (Gold) - highlights, premium features
- Dark Text: #111827
- Light Background: #F9FAFB
- Card Background: #FFFFFF
- Success: #10B981
- Warning: #F59E0B
- Error: #EF4444

**Visual Style:**
- Rounded cards with soft shadows
- Subtle gradients for depth
- Elegant, smooth animations (Framer Motion)
- Premium SaaS feel, NOT typical SMM panel

## Typography
- **Headings**: Bold, modern sans-serif (Inter/Poppins weight 600-700)
- **Body**: Clean, readable (Inter/Poppins weight 400-500)
- **Hierarchy**: H1 (48px), H2 (36px), H3 (24px), Body (16px), Small (14px)

## Layout System
**Spacing**: Tailwind units - 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

## Landing Page Structure

### Hero Section
- Large hero with soft gradient background (indigo to lighter tones)
- Headline: "Grow Your Social Presence Instantly."
- Subheadline explaining value proposition
- Dual CTAs: "Get Started" (primary indigo) + "View Services" (outlined)
- Subtle fade-in animations
- Hero image/illustration showing social growth/engagement

### Social Proof Stats
- 3-4 stat cards in grid: "10,000+ orders", "99% uptime", "Fast delivery"
- Large numbers with icons, clean card design

### How It Works
- 4-step horizontal timeline/cards
- Icons + numbered steps + brief descriptions
- Visual flow showing user journey

### Supported Platforms
- Grid of platform icons (YouTube, Instagram, TikTok, Facebook, Telegram, X)
- Modern, colorful icons with platform names
- 2 columns mobile, 3-6 columns desktop

### Popular Services
- 6 service cards in grid
- Each card: Platform icon, service name, "From $x.xx per 1000"
- Hover effects with subtle elevation

### Why Choose Us
- 4 benefit cards with icons
- "Best rates", "Instant delivery", "Smart dashboard", "24/7 support"
- Clean, scannable layout

### Testimonials
- 3-4 testimonial cards with customer photo placeholders, quote, name, role
- Subtle background variation

### FAQ
- 8 collapsible questions with clean accordion design
- Indigo accent for active state

### Footer
- Multi-column layout: Links, Contact, Legal
- Social icons, copyright, trust badges

## Authentication Pages
- Centered card design (max-width 400px)
- Clean form fields with validation states
- Primary CTA buttons
- Links to switch between signin/signup/forgot

## Dashboard Layout
- Sidebar navigation (collapsible on mobile)
- Top bar with balance, user menu
- Main content area with white cards on light background
- Clean data tables with hover states
- Form inputs with proper validation styling

## Components
- **Cards**: White background, rounded-lg, shadow-sm, hover:shadow-md
- **Buttons**: Rounded-lg, indigo primary, outlined secondary, smooth transitions
- **Forms**: Clean inputs with focus states (indigo ring)
- **Tables**: Striped rows, hover states, responsive on mobile
- **Stats**: Large numbers, icons, colored backgrounds (light tints)

## Animations
- Fade-in on scroll for sections
- Smooth hover elevations on cards
- Slide-in for modals/toasts
- Minimal, purposeful motion

## Images
- **Hero**: Large illustration/graphic showing social media growth concept
- **Platform Icons**: Use modern icon set (Heroicons/Lucide)
- **Testimonials**: Circular avatar placeholders
- No stock photos - maintain clean, illustrated aesthetic

## Responsiveness
- Mobile-first approach
- Stack columns on mobile
- Collapsible sidebar for dashboard
- Touch-friendly buttons (min 44px height)

## SEO Elements
- Structured headings (H1 → H6)
- Meta descriptions and OG tags
- Semantic HTML
- Alt text for images