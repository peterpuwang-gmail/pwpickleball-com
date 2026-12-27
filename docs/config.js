// PW Pickleball — config.js
// Site settings live HERE. Apps/cards live in modules.js. index.html should not need edits.
// Copy rules: no word "AI" in marketing copy — use "App". Keep the hero line exact.
window.SITE = {
  brand: { mark: "PW", name: "PICKLEBALL" },

  // Page <title> and meta description.
  meta: {
    title: "PW Pickleball — Play wise, win more.",
    description: "PW Pickleball App hub. Play wise, win more."
  },

  // "dark" | "light". Visitor's own choice (saved in localStorage) wins.
  theme: {
    default: "dark",
    navy: "#0A1931",
    yellow: "#E6FF57",
    lightBg: "#F6F7F3",
    lightAccentText: "#5A6B00"
  },

  hero: {
    eyebrow: "PW Pickleball App Hub",
    line1: "Play wise,",
    line2: "win more.",
    lede: "One home for your books, drills, rating, coaches and community. Less guessing. Better decisions."
  },

  // Set any section to null to hide it (and remove its dock link below).
  system: {
    title: "The System",
    sub: "Simple on court, even under pressure.",
    steps: [
      { title: "Read", text: "Read the ball, opponents and score. See the pattern first." },
      { title: "Drill", text: "Drill one decision at a time until the right choice feels automatic." },
      { title: "Win", text: "Win more with less — fewer forced errors, smarter targets, calmer points." }
    ]
  },

  quote: {
    text: "You don’t need more power. You need a clearer decision on the next ball.",
    author: "Coach Peter Wang"
  },

  // Email capture. Leave `action` empty to run in placeholder mode.
  // Formspree: action "https://formspree.io/f/XXXXXXXX", mode "fetch".
  // Mailchimp/ConvertKit hosted form URL: mode "form" (opens provider page in a new tab).
  email: {
    heading: "Get the next drill",
    sub: "One practical idea. No spam.",
    label: "Email address",
    placeholder: "you@example.com",
    button: "Join",
    action: "",
    mode: "fetch",
    fieldName: "email",
    placeholderMessage: "Thanks — placeholder only. Connect your email provider to go live.",
    successMessage: "Thanks — you’re on the list.",
    errorMessage: "Something went wrong. Please try again."
  },

  // Bottom pill dock. `href` must match a section id: #system, #about, #contact.
  dock: [
    { label: "System", href: "#system" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ]
};
