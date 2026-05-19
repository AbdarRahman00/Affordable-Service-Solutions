'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { servicesData } from 'src/data/services';
import { testimonialsData } from 'src/data/testimonials';
import { serviceAreasData } from 'src/data/serviceAreas';
import { ContactForm } from 'src/components/forms/ContactForm';
import { SmoothReveal } from 'src/components/ui/SmoothReveal';
import { 
  Phone, 
  Star, 
  ShieldCheck, 
  ThumbsUp, 
  Zap, 
  DollarSign, 
  ArrowRight, 
  Snowflake, 
  Flame, 
  Wind, 
  Clock, 
  MapPin, 
  Award,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function HomePage() {
  const [currentReview, setCurrentReview] = useState(0);

  // Filter 9 primary services for the home grid
  const homeServices = servicesData.filter(s => 
    [
      'air-conditioning-repair',
      'air-conditioning-installation',
      'heating-repair',
      'furnace-installation',
      'heat-pump-services',
      'boiler-services',
      'commercial-hvac',
      'indoor-air-quality',
      'geothermal-units'
    ].includes(s.slug)
  );

  const handleNextReview = () => {
    setCurrentReview((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrevReview = () => {
    setCurrentReview((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <div className="w-full flex flex-col">
      {/* 2. Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white pt-20 pb-28 overflow-hidden">
        {/* Soft Background Accent Gradients */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/10 right-1/10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/80 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider text-secondary uppercase">
                <span className="flex h-2 w-2 rounded-full bg-accent animate-ping" />
                24/7 Emergency HVAC Response
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                Trusted Heating & <br />
                <span className="text-secondary">Cooling Services</span> <br />
                in Richmond, KY
              </h1>

              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl">
                24/7 HVAC repair, high-efficiency installations, and custom preventative maintenance backed by expert local technicians and honest family pricing.
              </p>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a 
                  href="tel:8599727953"
                  className="bg-accent hover:bg-accent-hover text-white text-base font-extrabold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  <Phone className="h-5 w-5 fill-white" />
                  Call Now: (859) 972-7953
                </a>
                <Link 
                  href="/contact"
                  className="bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-white text-base font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Request Fast Estimate
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Hero highlights / badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="bg-slate-800 p-1.5 rounded-lg">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  </div>
                  <span className="text-xs font-bold text-slate-300">5-Star Rated</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-800 p-1.5 rounded-lg">
                    <DollarSign className="h-4 w-4 text-emerald-400" />
                  </div>
                  <span className="text-xs font-bold text-slate-300">Financing Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-800 p-1.5 rounded-lg">
                    <Award className="h-4 w-4 text-secondary" />
                  </div>
                  <span className="text-xs font-bold text-slate-300">Family-Owned</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-800 p-1.5 rounded-lg">
                    <Clock className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-xs font-bold text-slate-300">24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Hero Right Card / Teaser */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-secondary/10 p-10 rounded-full blur-xl" />
                
                <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
                  <ShieldCheck className="h-5 w-5 text-secondary" />
                  Family Values, Honest Pricing
                </h3>

                <ul className="space-y-4 text-slate-400 text-sm">
                  <li className="flex items-start gap-2.5">
                    <span className="text-secondary font-bold text-base mt-0.5">✓</span>
                    <div>
                      <strong className="text-slate-200">No Hidden Trip Fees</strong>
                      <p className="text-xs">We outline repair fees clearly before completing any service calls.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-secondary font-bold text-base mt-0.5">✓</span>
                    <div>
                      <strong className="text-slate-200">NATE-Certified Techs</strong>
                      <p className="text-xs">All technicians are licensed, certified, and fully background-checked.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-secondary font-bold text-base mt-0.5">✓</span>
                    <div>
                      <strong className="text-slate-200">Flexible Payment Rates</strong>
                      <p className="text-xs">We work with multiple credit agencies to ensure your cooling is affordable.</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 bg-slate-950 p-4 rounded-2xl flex justify-between items-center border border-slate-800">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400">Need immediate repair?</span>
                    <span className="text-sm font-bold text-white">Emergency Services Open</span>
                  </div>
                  <a href="tel:8599727953" className="bg-secondary hover:bg-secondary-light text-white text-xs font-bold py-2 px-4 rounded-xl transition-all">
                    Call 24/7
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Bar */}
      <section className="bg-white py-6 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="p-2 flex flex-col items-center">
              <div className="bg-blue-50 text-secondary p-3 rounded-full mb-2.5 shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="font-bold text-slate-900 text-sm md:text-base leading-tight">Licensed & Insured</span>
              <span className="text-xs text-slate-500 mt-0.5">100% compliant and protected</span>
            </div>

            <div className="p-2 pt-4 md:pt-2 flex flex-col items-center">
              <div className="bg-blue-50 text-secondary p-3 rounded-full mb-2.5 shrink-0">
                <ThumbsUp className="h-6 w-6" />
              </div>
              <span className="font-bold text-slate-900 text-sm md:text-base leading-tight">Satisfaction Guarantee</span>
              <span className="text-xs text-slate-500 mt-0.5">We make sure it is fixed right</span>
            </div>

            <div className="p-2 pt-4 md:pt-2 flex flex-col items-center">
              <div className="bg-blue-50 text-secondary p-3 rounded-full mb-2.5 shrink-0">
                <Zap className="h-6 w-6" />
              </div>
              <span className="font-bold text-slate-900 text-sm md:text-base leading-tight">Fast Emergency Response</span>
              <span className="text-xs text-slate-500 mt-0.5">Dispatched quickly in Richmond</span>
            </div>

            <div className="p-2 pt-4 md:pt-2 flex flex-col items-center">
              <div className="bg-blue-50 text-secondary p-3 rounded-full mb-2.5 shrink-0">
                <DollarSign className="h-6 w-6" />
              </div>
              <span className="font-bold text-slate-900 text-sm md:text-base leading-tight">Upfront Honest Pricing</span>
              <span className="text-xs text-slate-500 mt-0.5">No sudden surprise markups</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Overview Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-wider uppercase text-secondary mb-2">Our HVAC Expertise</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-primary">
              Premium Heating & Cooling Services
            </p>
            <p className="text-slate-600 mt-4 text-base md:text-lg">
              We specialize in keeping central Kentucky homes perfectly comfortable. Click any service to learn more about benefits, symptoms, and FAQs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeServices.map((service, idx) => {
              // Custom category icon render helper
              const renderCategoryBadge = () => {
                if (service.category === 'Cooling') {
                  return <span className="bg-blue-50 text-secondary text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1"><Snowflake className="h-3 w-3" /> Cooling</span>;
                }
                if (service.category === 'Heating') {
                  return <span className="bg-red-50 text-rose-500 text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1"><Flame className="h-3 w-3" /> Heating</span>;
                }
                if (service.category === 'Indoor Air') {
                  return <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1"><Wind className="h-3 w-3" /> Air Quality</span>;
                }
                return <span className="bg-teal-50 text-teal-600 text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1">Specialty</span>;
              };

              return (
                <SmoothReveal key={service.slug} delay={idx * 0.05}>
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-slate-50 text-secondary p-3 rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">
                        {service.slug.includes('cooling') || service.slug.includes('conditioning') ? <Snowflake className="h-6 w-6" /> : <Flame className="h-6 w-6" />}
                      </div>
                      {renderCategoryBadge()}
                    </div>

                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm leading-relaxed mb-6 grow">
                      {service.shortDesc}
                    </p>

                    <Link 
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center text-sm font-bold text-secondary hover:text-secondary-light group/link mt-auto pt-4 border-t border-slate-50"
                    >
                      View Service Details
                      <ArrowRight className="h-4 w-4 ml-1.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </SmoothReveal>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-md hover:shadow-lg text-sm"
            >
              Browse All 15 Dedicated Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-50 rounded-full blur-3xl z-0" />
              
              <div className="relative z-10 bg-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-800 overflow-hidden flex flex-col justify-between min-h-[380px]">
                <div className="absolute top-0 right-0 bg-secondary/15 p-16 rounded-full blur-2xl" />
                
                <div>
                  <Award className="h-12 w-12 text-accent mb-4 animate-bounce" />
                  <h3 className="text-2xl font-extrabold text-white leading-tight">Family Owned & Locally Crafted</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    Since 2012, our central mission has been providing the highest professional work standard without charging inflated franchise premiums.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center gap-4">
                  <div className="bg-slate-800 p-2 rounded-xl text-amber-400 text-lg font-black shrink-0 border border-slate-700">
                    ★ ★ ★ ★ ★
                  </div>
                  <div>
                    <span className="block text-white text-xs font-bold">100% Positive Feedback</span>
                    <span className="text-[10px] text-slate-500">Verified Local Business</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-bold tracking-wider uppercase text-secondary">The Local Choice</h2>
              <p className="text-3xl md:text-4xl font-extrabold text-primary leading-tight">
                Why Richmond Chooses Affordable Service Solutions
              </p>
              
              <p className="text-slate-600">
                {"We aren't an out-of-town corporate franchise. We are a family-owned HVAC business centered right here in Richmond, Kentucky. We live in the communities we serve and take genuine pride in protecting your home's safety."}
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-4">
                  <div className="bg-blue-50 text-secondary p-2.5 h-10 w-10 rounded-lg flex items-center justify-center shrink-0">
                    <span className="font-bold text-sm">01</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Family Owned Since 2012</h4>
                    <p className="text-slate-500 text-sm leading-relaxed mt-0.5">We treat our customers like extended family, providing honest diagnostics and friendly customer support.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-blue-50 text-secondary p-2.5 h-10 w-10 rounded-lg flex items-center justify-center shrink-0">
                    <span className="font-bold text-sm">02</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Emergency HVAC Support</h4>
                    <p className="text-slate-500 text-sm leading-relaxed mt-0.5">Available 24 hours a day, 365 days a year. We answer our phones immediately to handle cooling and heating outages.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-blue-50 text-secondary p-2.5 h-10 w-10 rounded-lg flex items-center justify-center shrink-0">
                    <span className="font-bold text-sm">03</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Affordable Financing Options</h4>
                    <p className="text-slate-500 text-sm leading-relaxed mt-0.5">Flexible payment plans and competitive terms to fit brand-new high-efficiency units into any household budget.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-blue-50 text-secondary p-2.5 h-10 w-10 rounded-lg flex items-center justify-center shrink-0">
                    <span className="font-bold text-sm">04</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Highly Certified Technicians</h4>
                    <p className="text-slate-500 text-sm leading-relaxed mt-0.5">Our installers regularly undergo safety and technical training to resolve complex HVAC issues accurately.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Financing Section */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider text-accent uppercase">
            <DollarSign className="h-4 w-4" />
            Comfort Now, Pay Later
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Flexible Financing For Your New System
          </h2>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {"Don't wait in the heat or freezing cold. We provide flexible financing plans with low monthly payments to make premium AC and heating installations highly affordable."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              href="/financing"
              className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg text-sm"
            >
              Check Financing Options
            </Link>
            <a 
              href="tel:8599727953"
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 text-sm"
            >
              Call For Details
            </a>
          </div>
        </div>
      </section>

      {/* 7. Service Areas */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold tracking-wider uppercase text-secondary mb-2">Local Service Mapping</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-primary">
              Where We Provide HVAC Services
            </p>
            <p className="text-slate-600 mt-4">
              We proudly serve Richmond, Kentucky, and surrounding municipalities with rapid, dispatch-ready cooling and heating trucks.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {serviceAreasData.map((area, idx) => (
              <div 
                key={area.name} 
                className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:border-secondary/40 hover:shadow-md transition-all duration-300 text-center"
              >
                <MapPin className="h-5 w-5 text-secondary mx-auto mb-2" />
                <span className="block font-bold text-slate-800 text-sm">{area.name}</span>
                <span className="text-[10px] text-slate-400 font-semibold">{area.county}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link 
              href="/service-areas" 
              className="text-secondary hover:text-secondary-light font-bold text-sm underline inline-flex items-center gap-1"
            >
              Learn about our full central Kentucky coverage area →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Testimonials / Reviews */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-wider uppercase text-secondary mb-2">Client Testimonials</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-primary">
              What Our Customers Say
            </p>
          </div>

          {/* Testimonial Slider Structure */}
          <div className="max-w-3xl mx-auto bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-10 shadow-sm relative">
            <div className="flex items-center justify-between mb-6">
              <span className="text-amber-400 text-lg md:text-xl font-bold tracking-wider">
                ★ ★ ★ ★ ★
              </span>
              <span className="bg-slate-200 text-slate-700 text-xs font-bold py-1 px-3 rounded-full">
                Verified Review
              </span>
            </div>

            <p className="text-slate-700 text-base md:text-lg italic leading-relaxed mb-6 min-h-[100px]">
              &quot;{testimonialsData[currentReview].reviewText}&quot;
            </p>

            <div className="flex justify-between items-center border-t border-slate-200/60 pt-4">
              <div>
                <strong className="block text-slate-900 text-base">{testimonialsData[currentReview].name}</strong>
                <span className="text-xs text-slate-500">{testimonialsData[currentReview].location} • {testimonialsData[currentReview].date}</span>
              </div>

              {/* Slide controls */}
              <div className="flex gap-2">
                <button 
                  onClick={handlePrevReview}
                  className="bg-white hover:bg-slate-100 p-2 rounded-lg border border-slate-200 transition-colors text-slate-700 focus:outline-none"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={handleNextReview}
                  className="bg-white hover:bg-slate-100 p-2 rounded-lg border border-slate-200 transition-colors text-slate-700 focus:outline-none"
                  aria-label="Next review"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA Banner */}
      <section className="py-16 bg-secondary text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Need Fast, Professional HVAC Service?
          </h2>
          
          <p className="text-blue-100 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Our expert heating and cooling technicians are available 24/7/365. We offer upfront rates and family-quality repairs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-accent hover:bg-accent-hover text-white text-base font-extrabold py-4 px-8 rounded-xl transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group"
            >
              <Phone className="h-5 w-5 fill-white" />
              Call Now: (859) 972-7953
            </a>
            <Link 
              href="/contact"
              className="bg-primary hover:bg-primary-light text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-md text-sm"
            >
              Request Free Estimate Online
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Contact & Maps Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Form Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <ContactForm />
            </div>

            {/* Information & Map Column */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-6">
                <h3 className="text-2xl font-bold text-primary">Office Details & Business Hours</h3>
                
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
                </div>
              </div>

              {/* Fully Responsive Embedded Google Map centering Richmond Main St address */}
              <div className="w-full grow min-h-[300px] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 relative">
                <iframe 
                  title="Affordable Service Solutions Richmond KY Office Location"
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
    </div>
  );
}
