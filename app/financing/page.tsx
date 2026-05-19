import React from 'react';
import Link from 'next/link';
import { 
  Phone, 
  DollarSign, 
  Percent, 
  Calendar, 
  ShieldCheck, 
  Award,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

export const metadata = {
  title: 'Financing Options | Affordable Service Solutions | Richmond KY',
  description: 'Flexible financing plans for new HVAC, AC, and heating systems. Pay over time with low monthly options. Call Affordable Service Solutions at (859) 972-7953!',
};

export default function FinancingPage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 text-center border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Flexible HVAC Financing</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Upgrade your home comfort now and pay comfortably over time with low monthly payments and flexible terms.
          </p>
        </div>
      </section>

      {/* 2. Financing Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Promo Grid */}
            <div className="lg:col-span-5 relative">
              <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-800 relative overflow-hidden min-h-[380px] flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-accent/10 p-20 rounded-full blur-2xl z-0" />
                
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex bg-accent/15 border border-accent/20 px-3 py-1 rounded-full text-xs font-bold text-accent tracking-wide uppercase">
                    Zero Interest Promo
                  </div>
                  <h3 className="text-2xl font-extrabold text-white leading-tight">Special 12-Month Financing</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Qualified buyers can enjoy special promotional financing on new high-efficiency heat pumps, AC replacements, and furnace systems.
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl relative z-10 flex items-center justify-between mt-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Minimum Purchase</span>
                    <span className="text-base font-bold text-white">$1,500</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Subject To</span>
                    <span className="text-base font-bold text-secondary">Credit Approval</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-bold tracking-wider uppercase text-secondary">Simple & Direct</h2>
              <p className="text-3xl font-extrabold text-primary leading-tight">
                Why Finance Your New HVAC Installation?
              </p>
              
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                {"A new high-efficiency heating and cooling system is a vital investment in your home safety, air quality, and monthly utility expenses. We provide competitive, flexible payment options so that unexpected breakdowns won't disrupt your household budget."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex gap-3">
                  <div className="bg-blue-50 text-secondary p-2 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
                    <Percent className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Competitive Rates</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">Affordable interest options tailored to fit different credit profiles.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-50 text-secondary p-2 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Low Monthly Payments</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">Spread the costs over multiple months or years to fit your budget.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-50 text-secondary p-2 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
                    <TrendingDown className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Tax Credit Benefits</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">Receive up to $2,000 in federal tax credits for high-efficiency heat pumps.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-50 text-secondary p-2 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">No Prepayment Penalties</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">Pay off your balance early at any point with zero added surcharges.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Tax Credits Highlight */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="bg-emerald-50 text-emerald-600 text-xs font-bold py-1 px-3 rounded-full border border-emerald-100 uppercase tracking-wider">
                Federal Tax Incentives
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-primary">
                Save Up To $2,000 on Energy-Efficient Heat Pumps
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Under the federal **Energy Efficient Home Improvement Credit (Section 25C)**, upgrading to an energy-efficient heat pump qualifies you for a tax credit of 30% of the complete installation cost, up to a maximum of $2,000. Combined with our flexible financing payments, modern comfort is extremely pocket-friendly!
              </p>
            </div>
            <div className="lg:col-span-4 text-center">
              <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm inline-block">
                <span className="text-[10px] text-slate-400 font-extrabold tracking-widest uppercase block mb-1">Estimated Savings</span>
                <span className="text-4xl font-extrabold text-slate-900 text-gradient-accent">30% CREDIT</span>
                <span className="text-xs text-slate-500 block mt-1.5 font-medium leading-none">On high-efficiency heat pumps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Action CTA */}
      <section className="bg-secondary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-extrabold">Ready to Find Your Flexible Payment Plan?</h2>
          <p className="text-blue-100 text-sm md:text-base max-w-xl mx-auto">
            Talk directly to a dispatcher. We will walk you through promotional interest periods, monthly billing, and pre-qualification triggers!
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-6 rounded-xl transition-all flex items-center gap-2 text-sm shadow-md"
            >
              <Phone className="h-4 w-4 fill-white" />
              Call Now: (859) 972-7953
            </a>
            <Link 
              href="/contact"
              className="bg-primary hover:bg-primary-light text-white font-bold py-3.5 px-6 rounded-xl transition-all text-sm"
            >
              Apply / Contact Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
