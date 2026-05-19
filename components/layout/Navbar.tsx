'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { servicesData } from 'src/data/services';
import { 
  Phone, 
  MapPin, 
  Star, 
  Menu, 
  X, 
  ChevronDown, 
  Flame, 
  Snowflake, 
  Wind, 
  Settings2,
  Clock
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    setIsMobileDropdownOpen(false);
  }, [pathname]);

  // Categorize services for the dropdown
  const coolingServices = servicesData.filter(s => s.category === 'Cooling');
  const heatingServices = servicesData.filter(s => s.category === 'Heating');
  const specialtyServices = servicesData.filter(s => s.category === 'Specialty' || s.category === 'Indoor Air');

  return (
    <>
      {/* Top Utility Ribbon */}
      <div className="bg-primary text-white text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Quick Info */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-slate-300">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin className="h-3.5 w-3.5 text-secondary" />
              1660 E Main St, Richmond, KY 40475
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Clock className="h-3.5 w-3.5 text-secondary" />
              Open 24/7 For Emergencies
            </span>
          </div>

          {/* Social Proof & Phone Link */}
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              5-Star Rated
            </span>
            <a 
              href="tel:8599727953" 
              className="flex items-center gap-1 text-accent font-bold hover:text-accent-hover transition-colors text-sm"
            >
              <Phone className="h-3.5 w-3.5 fill-accent" />
              (859) 972-7953
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header 
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-primary/95 backdrop-blur-md shadow-md py-3' 
            : 'bg-primary py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white group">
            <div className="bg-secondary p-2 rounded-xl group-hover:scale-105 transition-transform">
              <Flame className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-wide text-white">AFFORDABLE</span>
              <span className="text-slate-400 text-xs font-semibold tracking-wider leading-none">SERVICE SOLUTIONS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link 
              href="/" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/' ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
              }`}
            >
              Home
            </Link>
            
            <Link 
              href="/about" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/about' ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
              }`}
            >
              About Us
            </Link>

            {/* Dynamic Hover Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button 
                className={`text-sm font-semibold flex items-center gap-1 transition-colors py-2 focus:outline-none ${
                  pathname.startsWith('/services') ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
                }`}
                aria-expanded={isDropdownOpen}
              >
                Services
                <ChevronDown className="h-4 w-4 transition-transform duration-200" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none' }} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-[800px] bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl p-6 grid grid-cols-3 gap-6 z-50 text-left"
                  >
                    {/* Cooling Column */}
                    <div>
                      <h4 className="text-secondary font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-1.5 pb-1.5 border-b border-slate-800">
                        <Snowflake className="h-4 w-4" />
                        Cooling
                      </h4>
                      <ul className="space-y-2">
                        {coolingServices.map(s => (
                          <li key={s.slug}>
                            <Link 
                              href={`/services/${s.slug}`}
                              className="text-slate-300 hover:text-white hover:pl-1 transition-all text-xs font-semibold block"
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Heating Column */}
                    <div>
                      <h4 className="text-rose-500 font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-1.5 pb-1.5 border-b border-slate-800">
                        <Flame className="h-4 w-4" />
                        Heating
                      </h4>
                      <ul className="space-y-2">
                        {heatingServices.map(s => (
                          <li key={s.slug}>
                            <Link 
                              href={`/services/${s.slug}`}
                              className="text-slate-300 hover:text-white hover:pl-1 transition-all text-xs font-semibold block"
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specialty & IAQ Column */}
                    <div>
                      <h4 className="text-teal-400 font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-1.5 pb-1.5 border-b border-slate-800">
                        <Wind className="h-4 w-4" />
                        Specialty & IAQ
                      </h4>
                      <ul className="space-y-2">
                        {specialtyServices.map(s => (
                          <li key={s.slug}>
                            <Link 
                              href={`/services/${s.slug}`}
                              className="text-slate-300 hover:text-white hover:pl-1 transition-all text-xs font-semibold block"
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              href="/financing" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/financing' ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
              }`}
            >
              Financing
            </Link>

            <Link 
              href="/service-areas" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/service-areas' ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
              }`}
            >
              Service Areas
            </Link>

            <Link 
              href="/reviews" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/reviews' ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
              }`}
            >
              Reviews
            </Link>

            <Link 
              href="/contact" 
              className={`text-sm font-semibold transition-colors ${
                pathname === '/contact' ? 'text-secondary' : 'text-slate-100 hover:text-secondary'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link 
              href="/contact" 
              className="bg-accent hover:bg-accent-hover text-white text-sm font-bold py-2.5 px-5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-1.5"
            >
              Schedule Service
            </Link>
          </div>

          {/* Mobile Hamburguer Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-100 hover:text-secondary focus:outline-none transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden w-full bg-slate-900 border-t border-slate-800 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col text-slate-100">
                <Link 
                  href="/" 
                  className={`text-base font-semibold py-1.5 ${pathname === '/' ? 'text-secondary' : 'text-slate-200'}`}
                >
                  Home
                </Link>
                
                <Link 
                  href="/about" 
                  className={`text-base font-semibold py-1.5 ${pathname === '/about' ? 'text-secondary' : 'text-slate-200'}`}
                >
                  About Us
                </Link>

                {/* Mobile Services Accordion */}
                <div className="space-y-1">
                  <button 
                    onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                    className="flex justify-between items-center w-full text-base font-semibold py-1.5 text-slate-200 focus:outline-none text-left"
                  >
                    <span>Services</span>
                    <ChevronDown className="h-5 w-5 transition-transform duration-200" style={{ transform: isMobileDropdownOpen ? 'rotate(180deg)' : 'none' }} />
                  </button>

                  <AnimatePresence>
                    {isMobileDropdownOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pl-4 py-2 border-l border-slate-800 space-y-2 overflow-hidden"
                      >
                        <Link 
                          href="/services" 
                          className="text-xs font-bold text-secondary uppercase block tracking-wider"
                        >
                          All Services Index
                        </Link>
                        {servicesData.map(s => (
                          <Link 
                            key={s.slug} 
                            href={`/services/${s.slug}`}
                            className="block text-sm text-slate-400 hover:text-white py-1 transition-colors"
                          >
                            • {s.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link 
                  href="/financing" 
                  className={`text-base font-semibold py-1.5 ${pathname === '/financing' ? 'text-secondary' : 'text-slate-200'}`}
                >
                  Financing
                </Link>

                <Link 
                  href="/service-areas" 
                  className={`text-base font-semibold py-1.5 ${pathname === '/service-areas' ? 'text-secondary' : 'text-slate-200'}`}
                >
                  Service Areas
                </Link>

                <Link 
                  href="/reviews" 
                  className={`text-base font-semibold py-1.5 ${pathname === '/reviews' ? 'text-secondary' : 'text-slate-200'}`}
                >
                  Reviews
                </Link>

                <Link 
                  href="/contact" 
                  className={`text-base font-semibold py-1.5 ${pathname === '/contact' ? 'text-secondary' : 'text-slate-200'}`}
                >
                  Contact
                </Link>

                <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                  <a 
                    href="tel:8599727953" 
                    className="bg-primary-light hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-center border border-slate-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4 text-secondary fill-secondary" />
                    Call (859) 972-7953
                  </a>
                  <Link 
                    href="/contact" 
                    className="bg-accent hover:bg-accent-hover text-white font-bold py-3 px-4 rounded-xl text-center transition-colors shadow-md"
                  >
                    Schedule Service
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
export default Navbar;
