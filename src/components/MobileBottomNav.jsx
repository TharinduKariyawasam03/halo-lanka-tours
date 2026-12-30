import React from 'react';
import { BriefcaseBusiness, Home, Info, MapPin, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#', icon: Home },
  { label: 'Places', href: '#destinations', icon: MapPin },
  { label: 'Tour Packages', href: '#packages', icon: BriefcaseBusiness },
  { label: 'About', href: '#about', icon: Info },
  { label: 'Contact', href: '#contact', icon: Phone },
];

export default function MobileBottomNav() {
  const handleNavClick = (event, href) => {
    event.preventDefault();

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 84;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200/80 bg-ivory-100/95 pb-[env(safe-area-inset-bottom)] shadow-soft backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {navLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            onClick={(event) => handleNavClick(event, href)}
            className="flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[0.65rem] font-semibold text-charcoal-600 transition-colors hover:text-sand-700 focus:outline-none focus:text-sand-700"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
