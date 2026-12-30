import { useState } from "react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  
  
];

const hours = [
  { days: "Mon - Fri", time: "7:00 AM - 9:00 PM" },
  { days: "Saturday", time: "8:00 AM - 10:00 PM" },
  { days: "Sunday", time: "8:00 AM - 8:00 PM" },
];

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    path: "M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V14h2.7v8h3.1Z",
  },
  {
    name: "X",
    href: "https://x.com",
    path: "M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3h6.4l4.4 5.8L17.5 3Zm-1.1 16.2h1.7L7 4.7H5.2l11.2 14.5Z",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: connect to your backend / email service here
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#2B1D14] text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            Freshly roasted coffee, warm pastries, and a cozy corner to call
            your own. Come for the coffee, stay for the vibes.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 text-stone-300 transition hover:bg-amber-400 hover:text-stone-900"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition hover:text-amber-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours + contact */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Opening Hours
          </h3>
          <ul className="space-y-2 text-sm">
            {hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-stone-400">{h.time}</span>
              </li>
            ))}
          </ul>
          <address className="mt-6 space-y-1 text-sm not-italic text-stone-400">
            <p>123 Coffee Street, Bhubaneswar</p>
            <p>
              <a href="tel:+910000000000" className="hover:text-amber-400">
                +91 00000 00000
              </a>
            </p>
            <p>
              <a
                href="mailto:hello@brewandbean.com"
                className="hover:text-amber-400"
              >
                hello@slowpour.com
              </a>
            </p>
          </address>
        </div>

        {/* Logo */}
        <div className="h-full">
          <img src="/logoCafe.png" alt="Slow Pour Logo" className="w-full object-contain" />
          
          
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#4d4d4d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Slow Pour. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}