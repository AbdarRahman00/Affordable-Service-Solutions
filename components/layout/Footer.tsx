'use client';

import React from 'react';
import Link from 'next/link';
import { servicesData } from 'src/data/services';
import { serviceAreasData } from 'src/data/serviceAreas';
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  Flame, 
  Star,
  Award
} from 'lucide-react';


export const Footer: React.FC = () => {
  // Sort services to display the top 8
  const featuredServices = servicesData.slice(0, 8);
  const mainServiceAreas = serviceAreasData.slice(0, 6);

  return (
    <footer className="bg-primary text-slate-100 border-t-4 border-secondary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-white group">
              <div className="bg-secondary p-2 rounded-xl">
                <Flame className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight tracking-wide text-white">AFFORDABLE</span>
                <span className="text-slate-400 text-xs font-semibold tracking-wider leading-none">SERVICE SOLUTIONS</span>
              </div>
            </Link>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              Family-owned and locally operated in Richmond, KY. We provide premium, high-quality HVAC repairs, replacements, and routine maintenance that keep your home perfectly comfortable all year.
            </p>

            <div className="flex items-center gap-3">
              <a 
                href="https://www.facebook.com/AffordableServiceSolutions/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-slate-800 hover:bg-secondary p-2.5 rounded-xl transition-all duration-300 text-slate-300 hover:text-white"
                aria-label="Visit us on Facebook"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <div className="bg-slate-800 p-2.5 rounded-xl flex items-center gap-1.5 text-xs text-amber-400 font-bold border border-slate-700">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400 animate-pulse" />
                5-Star Google Rated
              </div>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-base tracking-wider uppercase text-white pb-2 border-b border-slate-800">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map(s => (
                <li key={s.slug}>
                  <Link 
                    href={`/services/${s.slug}`}
                    className="text-slate-400 hover:text-secondary hover:pl-1 transition-all duration-200 block"
                  >
                    • {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  href="/services" 
                  className="text-secondary hover:text-secondary-light font-bold hover:underline block"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick & Service Areas Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-base tracking-wider uppercase text-white pb-2 border-b border-slate-800">
              Service Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mainServiceAreas.map(area => (
                <li key={area.name}>
                  <Link 
                    href="/service-areas"
                    className="text-slate-400 hover:text-secondary hover:pl-1 transition-all duration-200 block"
                  >
                    • HVAC Services in {area.name}, KY
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  href="/service-areas" 
                  className="text-secondary hover:text-secondary-light font-bold hover:underline block"
                >
                  All Coverage Areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-4">
            <h3 className="font-bold text-base tracking-wider uppercase text-white pb-2 border-b border-slate-800">
              Contact & Hours
            </h3>
            
            <div className="space-y-3.5 text-sm text-slate-400">
              <a 
                href="tel:8599727953" 
                className="flex items-start gap-2.5 hover:text-white transition-colors group"
              >
                <Phone className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-200 font-bold group-hover:text-secondary transition-colors">Call (859) 972-7953</span>
                  <span className="text-xs">24/7 Emergency Line</span>
                </div>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-200 font-bold">1660 E Main St</span>
                  <span className="text-xs">Richmond, KY 40475</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-200 font-bold">Open 24 Hours</span>
                  <span className="text-xs">Monday – Sunday, 365 Days</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-200 font-bold">General Inquiries</span>
                  <span className="text-xs">info@affordableservicesolutions.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Credentials Bar */}
        <div className="border-t border-slate-800 py-6 flex flex-wrap gap-4 justify-between items-center text-xs text-slate-400">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1">
              <Award className="h-4 w-4 text-secondary" />
              Licensed & Insured
            </span>
            <span>•</span>
            <span>Family-Owned Since 2012</span>
            <span>•</span>
            <span>EPA Certified Technicians</span>
          </div>
          <div>
            <span className="bg-slate-800 px-3 py-1 rounded-full text-slate-300 font-medium">
              Financing Available
            </span>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-slate-800/60 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Affordable Service Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
