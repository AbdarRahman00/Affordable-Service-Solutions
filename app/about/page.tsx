import React from 'react';
import Link from 'next/link';
import { 
  Phone, 
  Award, 
  Users, 
  ShieldCheck, 
  Heart,
  ChevronRight,
  Flame
} from 'lucide-react';

export const metadata = {
  title: 'About Us | Affordable Service Solutions | HVAC Richmond KY',
  description: 'Learn about Affordable Service Solutions, a trusted family-owned heating and air conditioning company in Richmond, KY. Dedicated to reliable, honest work since 2012.',
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 text-center border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Our Story & Family Values</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Get to know the dedicated HVAC experts protecting your home comfort in Richmond, KY.
          </p>
        </div>
      </section>

      {/* 2. Story Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Box */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-800 relative overflow-hidden min-h-[350px] flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-secondary/15 p-20 rounded-full blur-2xl z-0" />
                <div className="relative z-10">
                  <div className="bg-secondary p-3 w-12 h-12 rounded-xl mb-4">
                    <Flame className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Madison County Heritage</h3>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    {"We aren't a massive, out-of-town corporate franchise. Richmond, Kentucky is our home, and we take genuine pride in taking care of our neighbors."}
                  </p>
                </div>
                <div className="border-t border-slate-800/80 pt-6 mt-8 flex justify-between items-center relative z-10">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Established</span>
                    <span className="text-base font-bold text-white">Year 2012</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">HQ Location</span>
                    <span className="text-base font-bold text-white">Richmond, KY</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-bold tracking-wider uppercase text-secondary">Who We Are</h2>
              <p className="text-3xl font-extrabold text-primary leading-tight">
                Family-Owned HVAC Experts Dedicated to Richmond
              </p>
              
              <div className="text-slate-600 space-y-4 text-sm md:text-base leading-relaxed">
                <p>
                  Affordable Service Solutions was founded with a clear, singular goal: to provide top-tier heating and air conditioning services without charging the inflated, corporate premiums of national franchises. We believed central Kentucky deserved an honest, local company focused on craftsmanship, rapid emergency responses, and family-oriented pricing.
                </p>
                <p>
                  Since opening our doors in 2012, we have expanded our fleet, certified our technicians, and helped thousands of households optimize their energy efficiency. Despite our growth, our core commitment remains unchanged: we stand 100% behind our diagnostics, recommend only what your system truly needs, and treat your household with complete respect.
                </p>
              </div>

              {/* Badges Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <Award className="h-5 w-5 text-secondary" />
                  <span className="font-bold text-slate-800 text-xs sm:text-sm">EPA Licensed</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <ShieldCheck className="h-5 w-5 text-secondary" />
                  <span className="font-bold text-slate-800 text-xs sm:text-sm">NATE-Certified</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-wider uppercase text-secondary mb-2">Our Foundation</h2>
            <p className="text-3xl font-extrabold text-primary">Core Company Pillars</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="bg-blue-50 text-secondary p-3 w-12 h-12 rounded-xl flex items-center justify-center">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Absolute Integrity</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We believe in complete transparency. We outline repairs clearly, provide upfront fixed pricing, and never push unnecessary equipment swaps.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="bg-blue-50 text-secondary p-3 w-12 h-12 rounded-xl flex items-center justify-center">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">True Family Values</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We treat our clients like family. Our dispatchers are friendly, our techs are clean and polite, and we always protect your floors and walls.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="bg-blue-50 text-secondary p-3 w-12 h-12 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Local Authority</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We are deeply embedded in Richmond and Madison County. We know local codes, understand local weather patterns, and support local community groups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA Row */}
      <section className="bg-secondary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-extrabold">Ready to Experience the Difference?</h2>
          <p className="text-blue-100 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Get top-quality, affordable heating and air services today. Talk to a friendly dispatcher now!
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-6 rounded-xl transition-all flex items-center gap-2 text-sm shadow-md"
            >
              <Phone className="h-4 w-4 fill-white" />
              Call (859) 972-7953
            </a>
            <Link 
              href="/contact"
              className="bg-primary hover:bg-primary-light text-white font-bold py-3.5 px-6 rounded-xl transition-all text-sm"
            >
              Schedule Service Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
