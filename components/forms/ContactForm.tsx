'use client';

import React, { useState } from 'react';
import { servicesData } from 'src/data/services';
import { Phone, Mail, User, Wrench, Send, CheckCircle2 } from 'lucide-react';

interface ContactFormProps {
  compact?: boolean;
}

export const ContactForm: React.FC<ContactFormProps> = ({ compact = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.service) newErrors.service = 'Please select a service';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
        <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4 animate-bounce" />
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Estimate Requested!</h3>
        <p className="text-slate-600 mb-6 max-w-sm">
          Thank you for choosing Affordable Service Solutions. One of our family dispatchers will contact you shortly at your provided phone number.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="bg-secondary hover:bg-secondary-light text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden ${compact ? 'p-6' : 'p-8 md:p-10'}`}>
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-bold text-primary">Schedule Service / Request Estimate</h3>
        <p className="text-slate-500 text-sm mt-1">Get fast solutions from our family-owned HVAC experts.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Input */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <User className="h-5 w-5" />
            </span>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                errors.name ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-secondary/20 focus:border-secondary'
              }`}
            />
          </div>
          {errors.name && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.name}</p>}
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Phone className="h-5 w-5" />
              </span>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(859) 555-0199"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                  errors.phone ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-secondary/20 focus:border-secondary'
                }`}
              />
            </div>
            {errors.phone && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                  errors.email ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-secondary/20 focus:border-secondary'
                }`}
              />
            </div>
            {errors.email && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email}</p>}
          </div>
        </div>

        {/* Service Select */}
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-1">
            Service Required <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Wrench className="h-5 w-5" />
            </span>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={`w-full pl-10 pr-10 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:bg-white transition-all appearance-none ${
                errors.service ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-secondary/20 focus:border-secondary'
              }`}
            >
              <option value="" disabled>-- Select a Service --</option>
              {servicesData.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
              <option value="other-inquiry">Other / General Inquiry</option>
            </select>
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              ▼
            </span>
          </div>
          {errors.service && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.service}</p>}
        </div>

        {/* Message Input */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">
            Message / Job Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={compact ? 3 : 4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us a little bit about what you need (e.g. AC blows warm air, need furnace installation, sizing quote...)"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary focus:bg-white transition-all resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed text-base"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Sending Details...
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Request Fast Estimate
            </>
          )}
        </button>

        <p className="text-center text-xs text-slate-400 mt-2">
          🛡️ 100% Privacy Guaranteed. We never sell your personal information.
        </p>
      </form>
    </div>
  );
};
