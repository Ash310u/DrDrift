/**
 * DR. DRIFT - Configuration File
 * ================================
 * All editable content is controlled from this single config object.
 * Users can easily modify product details, theme colors, and assets.
 */

const CONFIG = {
  // Brand Information
  brand: {
    name: "Dr. Drift",
    tagline: "Science-Driven Clean",
    logo: null, // Optional: URL to logo image
  },

  // Global Theme Settings
  theme: {
    defaultMode: "dark", // "dark" or "light"
    accentColor: "#00D4AA", // Default accent color
  },

  // Navigation Links
  navigation: [
    { label: "Products", href: "#products" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Safety", href: "#safety" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  // Social Media Links
  social: {
    instagram: "https://instagram.com/drdrift",
    twitter: "https://twitter.com/drdrift",
    facebook: "https://facebook.com/drdrift",
    youtube: "https://youtube.com/drdrift",
  },

  // Products Array - Each product is fully configurable
  products: [
    {
      id: 1,
      name: "HydroPure",
      subtitle: "Advanced Floor Hygiene Formula",
      description: "Engineered with nano-active compounds for deep molecular cleaning. Eliminates 99.9% of bacteria while leaving surfaces streak-free and brilliantly polished.",
      themeColor: "#00D4AA",
      mode: "dark", // "dark", "light", or "inherit"
      animatedWebpUrl: "https://lrcqwbnytcceesofhdot.supabase.co/storage/v1/object/public/asset/hero/Sequence01-ezgif.com-video-to-webp-converter%20(1).webp",
      productImageUrl: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400",
    },
    {
      id: 2,
      name: "CrystalShield",
      subtitle: "Glass & Surface Protectant",
      description: "Revolutionary hydrophobic technology creates an invisible barrier against water spots, fingerprints, and everyday grime. One application lasts up to 30 days.",
      themeColor: "#6C5CE7",
      mode: "dark",
      animatedWebpUrl: "https://lrcqwbnytcceesofhdot.supabase.co/storage/v1/object/public/asset/hero/Sequence01-ezgif.com-video-to-webp-converter%20(1).webp",
      productImageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400",
    },
    {
      id: 3,
      name: "AeroZen",
      subtitle: "Atmospheric Purification System",
      description: "Bio-enzymatic air treatment that neutralizes odors at the molecular level. Infused with essential oils for a subtle, calming ambient experience.",
      themeColor: "#FF6B6B",
      mode: "light",
      animatedWebpUrl: "https://lrcqwbnytcceesofhdot.supabase.co/storage/v1/object/public/asset/hero/Sequence01-ezgif.com-video-to-webp-converter%20(1).webp",
      productImageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
    },
    {
      id: 4,
      name: "VelvetTouch",
      subtitle: "Fabric Care Excellence",
      description: "Premium textile conditioner with silk protein technology. Restores softness, eliminates static, and provides long-lasting freshness to all fabrics.",
      themeColor: "#FDCB6E",
      mode: "dark",
      animatedWebpUrl: "https://lrcqwbnytcceesofhdot.supabase.co/storage/v1/object/public/asset/hero/Sequence01-ezgif.com-video-to-webp-converter%20(1).webp",
      productImageUrl: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400",
    },
  ],

  // Ingredients Section
  ingredients: {
    title: "The Science Behind Clean",
    subtitle: "Every formula is crafted with precision and purpose",
    items: [
      {
        icon: "🧬",
        name: "Nano-Active Compounds",
        description: "Microscopic cleaning agents that penetrate deep into surfaces for thorough sanitization.",
      },
      {
        icon: "🌿",
        name: "Plant-Based Surfactants",
        description: "Derived from sustainable coconut and corn sources, gentle yet highly effective.",
      },
      {
        icon: "💧",
        name: "Purified H2O Matrix",
        description: "Triple-filtered water base ensuring zero residue and optimal formula stability.",
      },
      {
        icon: "🔬",
        name: "Bio-Enzymatic Actives",
        description: "Living enzymes that continue working long after application, breaking down organic matter.",
      },
      {
        icon: "🍃",
        name: "Essential Oil Infusions",
        description: "Therapeutic-grade aromatics for a sensory experience beyond just cleaning.",
      },
      {
        icon: "⚡",
        name: "Ionic Bonding Technology",
        description: "Creates protective molecular bonds that repel future dirt and contamination.",
      },
    ],
  },

  // Safety Section
  safety: {
    title: "Safety & Certifications",
    subtitle: "Rigorously tested, transparently formulated",
    cards: [
      {
        title: "EPA Safer Choice",
        value: "Certified",
        description: "Meets strict environmental and health criteria",
      },
      {
        title: "pH Balanced",
        value: "6.5 - 7.5",
        description: "Neutral formulas safe for all surfaces",
      },
      {
        title: "VOC Content",
        value: "< 0.1%",
        description: "Ultra-low volatile organic compounds",
      },
      {
        title: "Biodegradable",
        value: "100%",
        description: "Fully breaks down within 28 days",
      },
      {
        title: "Dermatologist",
        value: "Tested",
        description: "Hypoallergenic and skin-safe",
      },
      {
        title: "Cruelty Free",
        value: "Always",
        description: "Never tested on animals",
      },
    ],
  },

  // Reviews Section
  reviews: {
    title: "What Professionals Say",
    subtitle: "Trusted by cleaning experts worldwide",
    items: [
      {
        name: "Sarah Mitchell",
        role: "Professional Cleaner, NYC",
        avatar: "https://i.pravatar.cc/100?img=1",
        rating: 5,
        text: "Dr. Drift has completely transformed my business. Clients notice the difference immediately. The streak-free finish is unmatched.",
      },
      {
        name: "James Chen",
        role: "Hotel Operations Manager",
        avatar: "https://i.pravatar.cc/100?img=3",
        rating: 5,
        text: "We switched our entire 200-room property to Dr. Drift products. Guest satisfaction scores have never been higher.",
      },
      {
        name: "Maria Santos",
        role: "Residential Cleaning Co.",
        avatar: "https://i.pravatar.cc/100?img=5",
        rating: 5,
        text: "The efficiency is remarkable. We use 40% less product while achieving better results. The science really works.",
      },
      {
        name: "David Park",
        role: "Facility Director",
        avatar: "https://i.pravatar.cc/100?img=8",
        rating: 5,
        text: "Finally, professional-grade products that are safe for our staff and the environment. Dr. Drift is the future of clean.",
      },
    ],
  },

  // FAQ Section
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know",
    items: [
      {
        question: "Are Dr. Drift products safe for pets and children?",
        answer: "Absolutely. All our formulas are rigorously tested and certified safe for households with pets and children. Our plant-based ingredients and neutral pH levels ensure no harmful residues are left behind after cleaning.",
      },
      {
        question: "How long does one bottle typically last?",
        answer: "Our concentrated formulas are designed for efficiency. A standard 500ml bottle provides approximately 50-60 applications, lasting the average household 2-3 months with regular use.",
      },
      {
        question: "Can I use Dr. Drift products on all surfaces?",
        answer: "Most of our products are designed for multi-surface use. However, we recommend checking individual product labels for specific surface compatibility. When in doubt, test on a small, inconspicuous area first.",
      },
      {
        question: "What makes Dr. Drift different from other cleaning brands?",
        answer: "We combine cutting-edge bio-enzymatic technology with sustainable, plant-based ingredients. Our nano-active compounds provide deeper cleaning at the molecular level while maintaining complete environmental responsibility.",
      },
      {
        question: "Do you offer bulk or commercial quantities?",
        answer: "Yes, we provide commercial partnerships for businesses of all sizes. Contact our B2B team for custom pricing, formulations, and private labeling options.",
      },
      {
        question: "Where are Dr. Drift products manufactured?",
        answer: "All products are formulated and manufactured in our state-of-the-art facility in Switzerland, adhering to the strictest European quality and environmental standards.",
      },
    ],
  },

  // Contact Section
  contact: {
    title: "Get In Touch",
    subtitle: "We're here to help",
    email: "hello@drdrift.com",
    phone: "+1 (800) 555-DRIFT",
    address: "1234 Clean Street, Suite 500\nSan Francisco, CA 94102",
  },

  // Footer
  footer: {
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
    copyright: "© 2026 Dr. Drift. All rights reserved.",
    tagline: "Precision Cleaning for Modern Living",
  },
};

// Export for module usage (optional)
if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}

