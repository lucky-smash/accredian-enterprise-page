'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'stats', 'clients', 'edge', 'cat', 'how-it-works', 'faqs', 'testimonials'];
      
      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom > 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Stats', href: '#stats', id: 'stats' },
    { name: 'Clients', href: '#clients', id: 'clients' },
    { name: 'Accredian Edge', href: '#edge', id: 'edge' },
    { name: 'CAT', href: '#cat', id: 'cat' },
    { name: 'How It Works', href: '#how-it-works', id: 'how-it-works' },
    { name: 'FAQs', href: '#faqs', id: 'faqs' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-blue-600">accredian</h1>
          <p className="text-[10px] tracking-[0.18em] text-slate-500 mt-[-2]">Credentials that matter</p>
        </div>

        <nav className="flex flex-wrap items-center gap-10 text-sm font-bold text-slate-800">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`transition-colors pb-1 ${
                activeSection === link.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}