import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicesData } from 'src/data/services';
import { Accordion } from 'src/components/ui/Accordion';
import { ContactForm } from 'src/components/forms/ContactForm';
import { 
  Phone, 
  Snowflake, 
  Flame, 
  Wind, 
  ShieldCheck, 
  Award, 
  Clock,
  CheckCircle,
  HelpCircle,
  ArrowLeft
} from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.slug);
  if (!service) return {};

  return {
    title: `${service.title} in Richmond, KY | Affordable Service Solutions`,
    description: `Expert ${service.title.toLowerCase()} services in Richmond, KY. Available 24/7 for emergency repairs. Family-owned, licensed, and upfront pricing. Call (859) 972-7953!`,
    alternates: {
      canonical: `/services/${resolvedParams.slug}`,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const isCooling = service.category === 'Cooling';
  const isHeating = service.category === 'Heating';
  
  return (
    <div className="w-full flex flex-col">
      {/* 1. Service Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 md:py-24 overflow-hidden border-b border-slate-900">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl z-0" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-start gap-4">
            <Link 
              href="/services"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Services
            </Link>

            <div className="flex items-center gap-3 mt-2">
              <div className={`p-2.5 rounded-xl ${isCooling ? 'bg-blue-500/10 text-secondary' : isHeating ? 'bg-rose-500/10 text-rose-400' : 'bg-teal-500/10 text-teal-400'}`}>
                {isCooling ? <Snowflake className="h-8 w-8" /> : isHeating ? <Flame className="h-8 w-8" /> : <Wind className="h-8 w-8" />}
              </div>
              <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">{service.category} Services</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-1 max-w-4xl">
              {service.title} in Richmond, KY
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed mt-2">
              {service.shortDesc}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4">
              <a 
                href="tel:8599727953"
                className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="h-4 w-4 fill-white" />
                Call (859) 972-7953
              </a>
              <Link 
                href="#schedule-form"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all text-center text-sm"
              >
                Request Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-10">
              {/* Detailed Description */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-primary">Service Overview</h2>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                  {service.longDesc}
                </p>
              </div>

              {/* Signs checklist */}
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-secondary" />
                  Signs You Need {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  HVAC systems usually show subtle warning signs before failing completely. Keep an eye out for these common symptoms in your Richmond home:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 pt-2">
                  {service.signs.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-secondary font-bold text-base leading-none mt-0.5">✓</span>
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Benefits */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary">Benefits of Choosing Our Professionals</h3>
                <p className="text-slate-600 text-sm">
                  Investing in timely HVAC service has a massive impact on your home safety, comfort, and monthly utility expenses.
                </p>
                <div className="grid grid-cols-1 gap-3 pt-2">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex gap-3 items-start border-b border-slate-100 pb-3 last:border-b-0">
                      <div className="bg-blue-50 text-secondary p-1.5 rounded-lg shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      <p className="text-slate-700 text-sm leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-1.5">
                  <HelpCircle className="h-5 w-5 text-secondary" />
                  Frequently Asked Questions
                </h3>
                <p className="text-slate-500 text-sm pb-2">
                  Have questions about {service.title.toLowerCase()}? We believe in absolute transparency—here are a few helpful answers.
                </p>
                <Accordion items={service.faqs} />
              </div>
            </div>

            {/* Right Form Sidebar Column */}
            <div id="schedule-form" className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <ContactForm compact />

              {/* Side Trust Badges */}
              <div className="bg-primary text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
                <h4 className="font-bold text-sm tracking-wider uppercase text-secondary">
                  Our Service Guarantee
                </h4>
                <p className="text-slate-300 text-xs leading-relaxed">
                  We stand 100% behind the quality of our work. If you are not completely satisfied with our HVAC repairs or installations, our family will make it right.
                </p>
                <div className="grid grid-cols-2 gap-3 text-center border-t border-slate-800/80 pt-4 text-[10px] font-bold tracking-wider text-slate-400">
                  <div className="flex flex-col items-center">
                    <Award className="h-5 w-5 text-secondary mb-1" />
                    <span>Family Owned</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Clock className="h-5 w-5 text-accent mb-1" />
                    <span>24/7 Emergency</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Re-emphasized Bottom CTA */}
      <section className="bg-secondary text-white py-12 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <h3 className="text-2xl md:text-3xl font-extrabold">Need Quick {service.title} Solutions?</h3>
          <p className="text-blue-100 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Our certified, local HVAC dispatchers are ready to restore your home safety 24/7/365.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-6 rounded-xl transition-all flex items-center gap-2 text-sm shadow-md"
            >
              <Phone className="h-4 w-4 fill-white" />
              Call Now: (859) 972-7953
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
