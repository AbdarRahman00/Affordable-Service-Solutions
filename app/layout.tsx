import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from 'src/components/layout/Navbar';
import Footer from 'src/components/layout/Footer';
import { Phone } from 'lucide-react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Affordable Service Solutions | Heating & Cooling in Richmond, KY',
  description: 'Expert HVAC repairs, heating, cooling, and furnace installations in Richmond, KY. Available 24/7/365 for emergency repairs. Call (859) 972-7953!',
  metadataBase: new URL('https://affordableservicesolutions.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Affordable Service Solutions | HVAC Services Richmond KY',
    description: 'Trusted family-owned heating and air conditioning experts. Fast response, upfront rates, and professional service in Madison County.',
    url: 'https://affordableservicesolutions.com',
    siteName: 'Affordable Service Solutions',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inject HVACBusiness Schema for Local SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    'name': 'Affordable Service Solutions',
    'image': 'https://affordableservicesolutions.com/logo-image.png', // Fallback local placeholder
    'url': 'https://affordableservicesolutions.com',
    'telephone': '+18599727953',
    'priceRange': '$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '1660 E Main St',
      'addressLocality': 'Richmond',
      'addressRegion': 'KY',
      'postalCode': '40475',
      'addressCountry': 'US'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 37.7479,
      'longitude': -84.2702
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      'opens': '00:00',
      'closes': '23:59'
    },
    'sameAs': [
      'https://www.facebook.com/AffordableServiceSolutions/'
    ],
    'areaServed': [
      { '@type': 'AdministrativeArea', 'name': 'Richmond, KY' },
      { '@type': 'AdministrativeArea', 'name': 'Berea, KY' },
      { '@type': 'AdministrativeArea', 'name': 'Lexington, KY' },
      { '@type': 'AdministrativeArea', 'name': 'Nicholasville, KY' },
      { '@type': 'AdministrativeArea', 'name': 'Winchester, KY' },
      { '@type': 'AdministrativeArea', 'name': 'Waco, KY' }
    ]
  };

  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-bg-base text-text-main min-h-full flex flex-col`}>
        {/* Sticky Header */}
        <Navbar />
        
        {/* Main Content Area */}
        <main className="grow flex flex-col">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />

        {/* Sticky Mobile Tap-to-Call Bottom CTA */}
        <div className="fixed bottom-4 right-4 z-40 lg:hidden">
          <a
            href="tel:8599727953"
            className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold py-3.5 px-6 rounded-full shadow-2xl transition-all duration-300 animate-pulse-subtle border border-white/20"
            aria-label="Call HVAC emergency line"
          >
            <Phone className="h-5 w-5 fill-white" />
            <span>Call (859) 972-7953</span>
          </a>
        </div>
      </body>
    </html>
  );
}
