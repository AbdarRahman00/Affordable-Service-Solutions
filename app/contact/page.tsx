import React from 'react';
import { ContactForm } from 'src/components/forms/ContactForm';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Award,
  ShieldCheck
} from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Affordable Service Solutions | Richmond KY',
  description: 'Contact Affordable Service Solutions in Richmond, KY for 24/7 heating and cooling repairs. Request an estimate, schedule service, or check office hours. Call (859) 972-7953!',
};

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 text-center border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Contact Our Dispatch Office</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Available 24/7/365 for emergency cooling and heating outages in Richmond and Madison County.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Form Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <ContactForm />
            </div>

            {/* Right Information & Map Column */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 space-y-6">
                <h3 className="text-2xl font-bold text-primary">Office Details & Hours</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-600">
                  <div className="space-y-2">
                    <strong className="block text-slate-800">Phone Contact</strong>
                    <a href="tel:8599727953" className="block text-secondary font-bold text-base hover:underline">
                      (859) 972-7953
                    </a>
                    <span className="text-xs text-slate-400 block leading-tight">Emergency dispatch available 24/7/365.</span>
                  </div>

                  <div className="space-y-2">
                    <strong className="block text-slate-800">Company Address</strong>
                    <span className="block text-slate-900 font-medium">1660 E Main St</span>
                    <span className="block text-slate-500 text-xs mt-0.5">Richmond, KY 40475</span>
                  </div>

                  <div className="space-y-2 col-span-1 sm:col-span-2 border-t border-slate-200/60 pt-4">
                    <strong className="block text-slate-800 mb-1">Standard Business & Dispatch Hours</strong>
                    <div className="flex justify-between max-w-sm">
                      <span>Monday – Sunday:</span>
                      <span className="font-semibold text-slate-900">24 Hours / Day</span>
                    </div>
                    <span className="text-xs text-secondary font-medium block mt-1">✓ Available during public holidays and severe winter storms.</span>
                  </div>

                  <div className="space-y-2 col-span-1 sm:col-span-2 border-t border-slate-200/60 pt-4">
                    <strong className="block text-slate-800 mb-1">Email Inquiries</strong>
                    <span className="block text-slate-900 font-medium">info@affordableservicesolutions.com</span>
                  </div>
                </div>
              </div>

              {/* Fully Responsive Embedded Google Map */}
              <div className="w-full grow min-h-[300px] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 relative">
                <iframe 
                  title="Affordable Service Solutions Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3154.2185792224097!2d-84.27242852355523!3d37.74786701358988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8842e47e30d7fd9b%3A0xe543e061803fd59c!2s1660%20E%20Main%20St%2C%20Richmond%2C%20KY%2040475!5e0!3m2!1sen!2sus!4v1716071239851!5m2!1sen!2sus"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Credentials Footer Bar */}
      <section className="bg-primary text-white py-10 text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-300 font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-5 w-5 text-secondary" /> EPA Certified</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5"><Award className="h-5 w-5 text-secondary" /> NATE-Certified Techs</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5"><Clock className="h-5 w-5 text-accent" /> Available 24/7</span>
        </div>
      </section>
    </div>
  );
}
