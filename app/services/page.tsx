'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { servicesData } from 'src/data/services';
import { 
  Search, 
  Snowflake, 
  Flame, 
  Wind, 
  ArrowRight,
  Phone,
  HelpCircle
} from 'lucide-react';

export default function ServicesIndexPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Cooling' | 'Heating' | 'Indoor Air' | 'Specialty'>('All');

  // Filter services dynamically based on search & category select
  const filteredServices = servicesData.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full flex flex-col">
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 text-center border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Our Dedicated HVAC Services</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From emergency midnight repairs to high-efficiency custom installations, we have Richmond, KY covered. Explore our 15 specialized service pages.
          </p>
        </div>
      </section>

      {/* 2. Interactive Search & Filters Area */}
      <section className="py-8 bg-slate-50 border-b border-slate-200/60 sticky top-[72px] z-30 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Search className="h-5 w-5" />
              </span>
              <input
                type="text"
                placeholder="Search services (e.g. AC Repair, Furnace...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all text-sm"
              />
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
              {(['All', 'Cooling', 'Heating', 'Indoor Air', 'Specialty'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-2 px-4 rounded-xl border transition-all ${
                    selectedCategory === cat
                      ? 'bg-secondary border-secondary text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat === 'Indoor Air' ? 'Air Quality' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Grid Catalog Section */}
      <section className="py-16 bg-white min-h-[400px]">
        <div className="max-w-7xl mx-auto px-4">
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <HelpCircle className="h-14 w-14 text-slate-300 mx-auto" />
              <h3 className="text-xl font-bold text-primary">No Matching Services Found</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                {"We couldn't find any services matching \""}{searchQuery}{"\". Try broadening your terms or select another category above."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => {
                const isCooling = service.category === 'Cooling';
                const isHeating = service.category === 'Heating';

                return (
                  <div 
                    key={service.slug}
                    className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:bg-white hover:border-secondary/20 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-2.5 rounded-xl ${
                        isCooling ? 'bg-blue-50 text-secondary' : isHeating ? 'bg-red-50 text-rose-500' : 'bg-teal-50 text-teal-600'
                      }`}>
                        {isCooling ? <Snowflake className="h-6 w-6" /> : isHeating ? <Flame className="h-6 w-6" /> : <Wind className="h-6 w-6" />}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white border border-slate-100 px-2.5 py-1 rounded-full">
                        {service.category === 'Indoor Air' ? 'Air Quality' : service.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm leading-relaxed mb-6 grow">
                      {service.shortDesc}
                    </p>

                    <Link 
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center text-sm font-bold text-secondary hover:text-secondary-light group/link mt-auto pt-4 border-t border-slate-200/60"
                    >
                      View Details & FAQs
                      <ArrowRight className="h-4 w-4 ml-1.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Bottom Emergency Prompt */}
      <section className="bg-primary text-white py-14 text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold">Need Fast HVAC Repair?</h2>
          <p className="text-slate-300 text-sm md:text-base max-w-lg mx-auto">
            Available 24 hours a day, 365 days a year for emergency heating and cooling solutions.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-6 rounded-xl transition-all flex items-center gap-2 text-sm shadow-md"
            >
              <Phone className="h-4 w-4 fill-white" />
              Call (859) 972-7953
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
