export interface ServiceAreaItem {
  name: string;
  county: string;
  description: string;
  featured: boolean;
}

export const serviceAreasData: ServiceAreaItem[] = [
  {
    name: 'Richmond',
    county: 'Madison County',
    description: 'Our primary headquarters! We provide fast, same-day heating and air conditioning services throughout Richmond, including near Eastern Kentucky University and historic downtown.',
    featured: true
  },
  {
    name: 'Berea',
    county: 'Madison County',
    description: 'We love serving our neighbors in the Crafts Capital of Kentucky. We offer full heat pump installation, AC repairs, and preventative tuning across Berea.',
    featured: true
  },
  {
    name: 'Lexington',
    county: 'Fayette County',
    description: 'Providing premium residential and commercial heating and cooling repairs and complete system upgrades across southern and eastern Lexington.',
    featured: true
  },
  {
    name: 'Nicholasville',
    county: 'Jessamine County',
    description: 'Reliable HVAC services for Nicholasville households. We resolve emergency cooling failures and offer flexible financing for system replacements.',
    featured: false
  },
  {
    name: 'Winchester',
    county: 'Clark County',
    description: 'Keeping Winchester warm in the winter and cool in the summer with expert furnace repairs, air conditioning service calls, and indoor air filtration.',
    featured: false
  },
  {
    name: 'Harrodsburg',
    county: 'Mercer County',
    description: 'Trusted heating and air solutions for Harrodsburg residents. Quality family-owned HVAC services backed by upfront pricing and satisfaction guarantees.',
    featured: false
  },
  {
    name: 'Lancaster',
    county: 'Garrard County',
    description: 'Quick response furnace and heat pump repairs for Lancaster, KY homes. We help lower your winter heating bills with high-efficiency system optimization.',
    featured: false
  },
  {
    name: 'Irvine',
    county: 'Estill County',
    description: 'Professional heating and cooling repair technicians ready to serve Estill County. Available 24/7 for freezing and heatwave system outages.',
    featured: false
  },
  {
    name: 'Mount Sterling',
    county: 'Montgomery County',
    description: 'Affordable commercial and residential HVAC maintenance, unit replacements, and AC diagnostic check-ups across Mount Sterling.',
    featured: false
  },
  {
    name: 'Waco',
    county: 'Madison County',
    description: 'Just down the road from our Richmond office! Quick-response heating and cooling repair, furnace tuning, and emergency HVAC services for Waco homes.',
    featured: true
  }
];
