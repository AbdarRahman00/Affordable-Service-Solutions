import React from 'react';
import Link from 'next/link';
import { serviceAreasData } from 'src/data/serviceAreas';
import { 
  Phone, 
  MapPin
} from 'lucide-react';

export const metadata = {
  title: 'Our Service Areas | HVAC Heating & Cooling Richmond KY',
  description: 'View all locations served by Affordable Service Solutions. We offer 24/7 emergency air conditioning and heating services across Richmond, Berea, Lexington, and more.',
};

export default function ServiceAreasPage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 text-center border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">HVAC Service Areas</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Proudly serving Richmond, Kentucky, and 10 surrounding municipal communities with premium, high-efficiency heating and cooling solutions.
          </p>
        </div>
      </section>

      {/* 2. Main Service Area Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-wider uppercase text-secondary mb-2">Locally Dispatched</h2>
            <p className="text-3xl font-extrabold text-primary leading-tight">
              Cities We Serve in Central Kentucky
            </p>
            <p className="text-slate-600 text-sm md:text-base mt-3 leading-relaxed">
              Our service fleet is radio-dispatched throughout Madison, Fayette, Estill, Jessamine, Clark, Mercer, Jessamine, and Garrard counties to ensure rapid arrivals.
            </p>
          </div>

          {/* Interactive coverage cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceAreasData.map((area) => (
              <div 
                key={area.name}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 hover:shadow-md hover:border-secondary/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="flex items-center gap-1.5 font-extrabold text-primary text-xl">
                      <MapPin className="h-5 w-5 text-secondary" />
                      HVAC in {area.name}, KY
                    </span>
                    {area.featured && (
                      <span className="bg-blue-50 text-secondary border border-blue-100 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Primary Hub
                      </span>
                    )}
                  </div>
                  <span className="block text-xs text-slate-400 font-bold uppercase tracking-wider">{area.county}</span>
                  <p className="text-slate-600 text-sm leading-relaxed">{area.description}</p>
                </div>

                <div className="border-t border-slate-200/60 pt-4 mt-6 flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Response: same-day / 24-hr</span>
                  <a 
                    href="tel:8599727953" 
                    className="text-secondary hover:text-secondary-light font-bold flex items-center gap-1"
                  >
                    Request dispatch →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Coverage Promise */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="bg-blue-50 text-secondary text-xs font-bold py-1 px-3 rounded-full border border-blue-100 uppercase tracking-wider">
                Our Guarantee
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-primary">
                {"Don't See Your Area Listed? Give Us a Call!"}
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                We frequently send technicians outside our standard mapped zones for complex heating installations, geothermal evaluations, and high-efficiency system configurations. Contact our Richmond dispatch office to verify service availability at your location.
              </p>
            </div>
            <div className="lg:col-span-4 text-center lg:text-right">
              <a 
                href="tel:8599727953"
                className="bg-accent hover:bg-accent-hover text-white font-extrabold py-4 px-8 rounded-xl transition-all duration-300 shadow-md inline-flex items-center gap-2 text-base"
              >
                <Phone className="h-5 w-5 fill-white" />
                (859) 972-7953
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA Row */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold">Need Rapid Emergency Dispatch?</h2>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Our HVAC technicians are available 24/7/365 across Madison and surrounding counties.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-secondary hover:bg-secondary-light text-white font-extrabold py-3.5 px-6 rounded-xl transition-all flex items-center gap-2 text-sm shadow-md"
            >
              <Phone className="h-4 w-4 fill-white" />
              Call Now: (859) 972-7953
            </a>
            <Link 
              href="/contact" 
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all text-sm"
            >
              Request Dispatch Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
