export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  category: 'Cooling' | 'Heating' | 'Indoor Air' | 'Specialty';
  shortDesc: string;
  longDesc: string;
  iconName: string;
  benefits: string[];
  signs: string[];
  faqs: FAQItem[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: 'air-conditioning-repair',
    title: 'Air Conditioning Repair',
    category: 'Cooling',
    shortDesc: 'Fast, reliable 24/7 emergency AC repair in Richmond, KY. We diagnose and fix all major cooling systems to restore your home\'s comfort.',
    longDesc: 'When the summer heat rolls into Richmond, Kentucky, a broken air conditioner is more than an inconvenience—it can quickly become an emergency. At Affordable Service Solutions, we understand that AC breakdowns happen at the worst times. Our certified technicians are available 24/7 to provide prompt, reliable air conditioning repair services. We diagnose all makes and models, from traditional central AC units to advanced ductless mini-splits. We focus on finding the root cause of the issue and offering honest, affordable repair solutions that stand the test of time.',
    iconName: 'Wrench',
    benefits: [
      'Fast 24/7 response times for emergency cooling outages',
      'Accurate diagnostics by licensed and insured technicians',
      'Affordable, upfront pricing with no hidden diagnostic fees',
      'Extended cooling equipment life and improved energy efficiency',
      'Fully stocked service trucks so most repairs are completed same-day'
    ],
    signs: [
      'Warm or hot air blowing from your home\'s supply vents',
      'Weak airflow even when the thermostat is set to cool',
      'Frequent cycling (turning on and off continuously)',
      'Loud clanking, grinding, or squealing noises coming from the compressor',
      'Musty odors or burning smells coming through the duct system',
      'Sudden, unexplained spikes in your monthly electric utility bills'
    ],
    faqs: [
      {
        question: 'How much does a typical AC repair service call cost?',
        answer: 'Service call fees are highly affordable. We diagnose the issue and provide an upfront, fixed-rate quote for the repair before any work begins. There are never any hidden costs or surprise fees.'
      },
      {
        question: 'Are your cooling technicians licensed and certified?',
        answer: 'Yes! All of our technicians are fully licensed, EPA certified, background-checked, and regularly trained on the latest HVAC technologies to ensure your absolute safety and satisfaction.'
      },
      {
        question: 'What should I check before calling for AC repair?',
        answer: 'Check to make sure your thermostat has fresh batteries, is set to "Cool," and that the temperature setting is below the current indoor temperature. Also, inspect your air filter—a heavily clogged filter can cause the system to freeze up and stop cooling.'
      }
    ]
  },
  {
    slug: 'air-conditioning-installation',
    title: 'Air Conditioning Installation',
    category: 'Cooling',
    shortDesc: 'Upgrade your home with a premium, high-efficiency cooling system. We offer customized AC installation and flexible financing plans.',
    longDesc: 'If your existing air conditioning unit is more than 10 to 15 years old, constantly breaks down, or struggles to keep your home comfortable, it\'s time to consider a modern replacement. Affordable Service Solutions specializes in the professional design and installation of energy-efficient central air conditioning systems. We evaluate your home\'s specific layout, size, and insulation to size a system that provides consistent cooling, optimal dehumidification, and maximum energy savings. Plus, with our flexible financing options, upgrading to a premium brand AC system is easier and more affordable than ever.',
    iconName: 'Snowflake',
    benefits: [
      'Substantial reduction in your summer cooling energy bills',
      'Even, consistent temperature distribution across every room',
      'Advanced dehumidification capabilities for premium comfort',
      'Quiet operation from state-of-the-art compressors',
      'Industry-leading manufacturer warranties and 100% satisfaction guarantee'
    ],
    signs: [
      'Your AC is over 10-15 years old and requiring frequent repairs',
      'Cooling utility bills continue to rise year-over-year',
      'The compressor makes excessive noise or requires expensive replacement parts',
      'Your home feels humid, damp, or stuffy even when the AC is running',
      'The system uses outdated R-22 refrigerant (Freon), which is no longer produced'
    ],
    faqs: [
      {
        question: 'How long does a new air conditioning installation take?',
        answer: 'In most residential homes, a standard AC installation is completed within a single day. Our team arrives early, protects your flooring, installs the new equipment, tests performance metrics, and leaves your home spotless.'
      },
      {
        question: 'Do you offer financing for new AC systems?',
        answer: 'Absolutely! We offer flexible financing plans with low monthly payments and competitive interest rates, making it simple to get the comfort you need without breaking the bank.'
      },
      {
        question: 'What is SEER2, and why does it matter?',
        answer: 'SEER2 (Seasonal Energy Efficiency Ratio 2) measures an air conditioner\'s cooling efficiency. Higher SEER2 ratings mean the system uses less electricity to cool your home, leading to lower monthly power bills.'
      }
    ]
  },
  {
    slug: 'ac-maintenance',
    title: 'AC Maintenance & Tune-Up',
    category: 'Cooling',
    shortDesc: 'Prevent unexpected breakdowns with our comprehensive AC tune-up. We clean, inspect, and optimize your cooling system for summer.',
    longDesc: 'Preventative AC maintenance is the single best way to protect your cooling investment, keep your utility bills low, and avoid sudden system failures on hot summer afternoons. Our multi-point air conditioning tune-up includes a thorough cleaning of the condenser and evaporator coils, checking refrigerant levels, inspecting electrical connections, lubricating moving components, and testing thermostat calibration. By keeping your system clean and well-adjusted, we help you extend the lifespan of your unit and maintain your manufacturer warranty coverage.',
    iconName: 'ShieldCheck',
    benefits: [
      'Drastically reduces the risk of unexpected mid-summer breakdowns',
      'Improves airflow and operating efficiency, lowering monthly bills',
      'Extends the overall lifespan of your expensive cooling system',
      'Keeps valid manufacturer warranties active and fully compliant',
      'Identifies tiny issues before they turn into costly, emergency repairs'
    ],
    signs: [
      'It has been more than 12 months since your last professional HVAC service',
      'The AC seems to blow less air or takes longer to cool the home',
      'You notice a slight musty smell when the cooling cycle kicks on',
      'Outdoor condenser coils are covered in dirt, leaves, or grass clippings',
      'Air vents are dusty or showing signs of grime build-up'
    ],
    faqs: [
      {
        question: 'How often should my air conditioner receive maintenance?',
        answer: 'We recommend scheduling professional AC maintenance once per year, ideally in the spring before the heavy summer cooling season begins.'
      },
      {
        question: 'Does AC maintenance help lower my utility bills?',
        answer: 'Yes! Cleaning the coils and optimizing electrical components reduces the strain on your compressor, meaning it draws less power to cool your home.'
      },
      {
        question: 'Will maintaining my AC preserve my manufacturer warranty?',
        answer: 'Yes. Most major HVAC manufacturers (like Carrier, Trane, and Lennox) explicitly require documented annual maintenance to keep their comprehensive parts warranties valid.'
      }
    ]
  },
  {
    slug: 'heating-repair',
    title: 'Heating Repair',
    category: 'Heating',
    shortDesc: 'Affordable heating repair services in Richmond, KY. Keep your family warm and safe during the coldest winter days.',
    longDesc: 'A heating system failure during a freezing Kentucky winter is a major safety concern. Affordable Service Solutions offers expert heating repair services to restore your home\'s warmth quickly and safely. Our certified technicians are experienced in diagnosing and repairing all varieties of heating systems, including gas furnaces, electric furnaces, heat pumps, and boilers. We arrive prepared with a fully stocked truck to fix the most common heating problems in a single visit, maintaining a focus on safety, honesty, and family-oriented pricing.',
    iconName: 'Flame',
    benefits: [
      '24/7 availability for emergency heating failures in freezing conditions',
      'Thorough carbon monoxide safety checks included with gas furnace repairs',
      'Honest, accurate diagnostics by certified heating professionals',
      'Affordable repair solutions tailored to fit your household budget',
      'Same-day service to quickly restore heating comfort'
    ],
    signs: [
      'Your furnace is blowing cold air or only tepid air',
      'The thermostat is constantly requiring higher settings to maintain heat',
      'Loud banging, rattling, or clicking sounds inside the heating unit',
      'The pilot light on your gas furnace is yellow instead of blue (a safety risk)',
      'The furnace runs continuously without turning off'
    ],
    faqs: [
      {
        question: 'What does a yellow furnace burner flame indicate?',
        answer: 'A healthy gas burner flame should always be bright blue. A yellow flame indicates incomplete combustion, which can produce dangerous carbon monoxide gas. If you see a yellow flame, shut the system off and call us immediately.'
      },
      {
        question: 'Do you offer emergency heating repairs after hours?',
        answer: 'Yes! We provide 24/7 emergency service to ensure that your home stays warm and safe no matter when your heating system breaks down.'
      },
      {
        question: 'Why is my heater blowing cold air?',
        answer: 'This could be due to a tripped limit switch, a malfunctioning pilot light or electronic ignition, a faulty thermostat, or a heavily clogged air filter restricting airflow.'
      }
    ]
  },
  {
    slug: 'heating-installation',
    title: 'Heating Installation',
    category: 'Heating',
    shortDesc: 'Stay warm all winter long with a new, high-efficiency heating system. Professional installation and flexible financing available.',
    longDesc: 'When it\'s time to replace an old, inefficient heating system, you need a team you can trust to get the job done right. Affordable Service Solutions specializes in the professional design, sizing, and installation of premium, high-efficiency heating systems. Whether you are looking for a gas furnace, electric heat pump, or hybrid heating solution, we analyze your home\'s load requirements to install a system that delivers maximum warmth and minimum energy consumption. We back all installations with strong warranties and absolute respect for your home.',
    iconName: 'Sun',
    benefits: [
      'Lower winter heating bills with up to 98% AFUE high-efficiency options',
      'Consistent, reliable warmth even on the coldest Richmond nights',
      'Safer operation with modern combustion and exhaust venting',
      'Improved indoor air quality with updated blower motors and sealed ducts',
      'Comprehensive warranties on parts and professional installation workmanship'
    ],
    signs: [
      'Your heating system is more than 15-20 years old',
      'Your heating bills are skyrocketing compared to previous winters',
      'The heat exchanger is cracked, which is a major carbon monoxide hazard',
      'Frequent repairs are becoming more costly than buying a new unit',
      'Certain rooms in your home are freezing while others are overheating'
    ],
    faqs: [
      {
        question: 'How do I choose between a gas furnace and a heat pump?',
        answer: 'Gas furnaces are excellent for producing rapid, intense heat during extreme cold, while heat pumps are incredibly energy-efficient all-in-one systems. We will evaluate your utility access and home layout to recommend the most cost-effective option.'
      },
      {
        question: 'Do new heaters qualify for federal tax credits?',
        answer: 'Yes! Many high-efficiency heating systems qualify for significant Energy Efficient Home Improvement Tax Credits (Section 25C) and local utility rebates.'
      },
      {
        question: 'Is a free estimate provided for heating replacements?',
        answer: 'Yes, we provide completely free, detailed estimates for new heating system replacements. We outline all equipment choices and financing payments upfront.'
      }
    ]
  },
  {
    slug: 'heating-maintenance',
    title: 'Heating Maintenance',
    category: 'Heating',
    shortDesc: 'Ensure your heating system runs safely and efficiently. Protect your home from winter breakdowns and carbon monoxide leaks.',
    longDesc: 'Regular maintenance is the key to an efficient, safe, and long-lasting heating system. Our comprehensive heating maintenance service includes a multi-point safety inspection and tuning process. We clean burner assemblies, inspect the heat exchanger for cracks, check flue venting for obstructions, test all safety controls, tighten electrical connections, and calibrate your thermostat. This annual tune-up ensures that your furnace or heat pump is ready to handle freezing temperatures safely and efficiently all winter.',
    iconName: 'Settings',
    benefits: [
      'Protects your family from dangerous carbon monoxide and gas leaks',
      'Ensures reliable heating when outdoor temperatures drop below freezing',
      'Maximizes fuel and electrical efficiency to keep winter bills low',
      'Helps prevent up to 85% of all common winter heating breakdowns',
      'Meets manufacturer requirements to maintain your warranty status'
    ],
    signs: [
      'You haven\'t had a heating safety check in the last year',
      'You notice dynamic temperature fluctuations between different rooms',
      'There is a faint dusty or burning smell when you first turn the heat on',
      'The furnace blower motor makes a squealing or dry grinding noise',
      'You see soot or rust building up around the furnace flue vent'
    ],
    faqs: [
      {
        question: 'Why is carbon monoxide testing important during maintenance?',
        answer: 'A cracked heat exchanger can allow colorless, odorless carbon monoxide gas to leak into your home\'s breathing air. We use specialized equipment to check for cracked components and ensure your family\'s complete safety.'
      },
      {
        question: 'When is the best time to schedule heating maintenance?',
        answer: 'We recommend scheduling your heating system tune-up in the early autumn, before you need to turn the unit on for the first cold spell.'
      },
      {
        question: 'Will a tune-up make my furnace quieter?',
        answer: 'Yes. Lubricating moving parts, tightening loose bolts, and cleaning the blower wheel can resolve squealing, rattling, and vibrating sounds.'
      }
    ]
  },
  {
    slug: 'furnace-repair',
    title: 'Furnace Repair',
    category: 'Heating',
    shortDesc: 'Expert gas and electric furnace repair. We fix ignition problems, broken blowers, and cracked heat exchangers safely.',
    longDesc: 'A broken furnace is a stressful event, especially during a freezing winter night. Affordable Service Solutions provides specialized furnace repair services for both gas and electric heating units in Richmond, KY. Our factory-trained technicians can solve complex heating issues like pilot light failures, broken igniters, malfunctioning blowers, clogged burners, and cracked heat exchangers. We put your family\'s safety first by conducting thorough gas leak and carbon monoxide tests on every gas furnace repair.',
    iconName: 'Activity',
    benefits: [
      'Fast same-day response from licensed furnace repair technicians',
      'Comprehensive carbon monoxide safety scans on every service call',
      'Upfront pricing with no surprise charges after work is completed',
      'High-quality OEM replacement parts for durable, long-term repairs',
      '100% satisfaction guarantee on all furnace repair work'
    ],
    signs: [
      'The furnace turns on but only blows cold air through the vents',
      'Your carbon monoxide detector goes off (evacuate and call immediately)',
      'The furnace makes loud clanging, banging, or screeching sounds',
      'The burner flame is unsteady, flickers, or burns bright yellow',
      'The unit frequently turns on and off within a few minutes (short-cycling)'
    ],
    faqs: [
      {
        question: 'What causes a furnace to short-cycle?',
        answer: 'Short-cycling is frequently caused by a severely dirty air filter trapping heat inside the system, a failing thermostat, a faulty flame sensor, or an oversized furnace.'
      },
      {
        question: 'How long does a typical furnace repair take?',
        answer: 'Most standard repairs—such as replacing an igniter, flame sensor, or draft inducer motor—can be completed in 1 to 2 hours once the problem is diagnosed.'
      },
      {
        question: 'Should I repair or replace my broken furnace?',
        answer: 'If your furnace is over 15 years old and the repair cost is more than 50% of the price of a new unit, we generally recommend replacing it with a more efficient model.'
      }
    ]
  },
  {
    slug: 'furnace-installation',
    title: 'Furnace Installation',
    category: 'Heating',
    shortDesc: 'Professional gas and electric furnace installation. Lower your utility bills with up to 98% AFUE high-efficiency models.',
    longDesc: 'Upgrade your home\'s comfort and safety with a modern, high-efficiency furnace. Affordable Service Solutions offers expert furnace installation services tailored to the specific needs of your home. We install state-of-the-art gas and electric furnaces with AFUE ratings of up to 98%, meaning nearly all of the energy consumed is converted directly into heat. Our certified experts handle everything from correct heating load calculations to secure gas line hookups and optimal ventilation, ensuring a perfect installation.',
    iconName: 'FlameKindling',
    benefits: [
      'Up to 30% reduction in heating costs with high-efficiency 90%+ AFUE units',
      'Quiet, multi-stage blowers that distribute heat evenly and steadily',
      'Enhanced home safety with modern, robust sealed combustion chambers',
      'Consistent indoor temperature control with smart thermostat compatibility',
      'Peace of mind with a fresh manufacturer warranty and expert installation'
    ],
    signs: [
      'Your current furnace requires constant, expensive repair calls',
      'Your home has cold spots and temperature fluctuations in key areas',
      'Your furnace is past its 15-to-20-year operational life expectancy',
      'You want to lower your carbon footprint and reduce gas utility bills',
      'The structural heat exchanger is cracked, representing a major safety risk'
    ],
    faqs: [
      {
        question: 'What is an AFUE rating?',
        answer: 'AFUE stands for Annual Fuel Utilization Efficiency. It measures how efficiently a furnace converts gas fuel into heat. For example, a 96% AFUE furnace converts 96% of the gas into heat, while only 4% escapes through the exhaust flue.'
      },
      {
        question: 'Do you offer electric furnaces as well as gas furnaces?',
        answer: 'Yes! We install high-performance electric furnaces, which are highly reliable, have lower upfront installation costs, and are excellent for homes without gas line access.'
      },
      {
        question: 'Can I install a furnace myself?',
        answer: 'No. Installing a furnace requires specialized training in gas piping, high-voltage electrical wiring, structural venting, and local building codes. Professional installation is required to keep manufacturer warranties valid and ensure safety.'
      }
    ]
  },
  {
    slug: 'boiler-services',
    title: 'Boiler Services & Repair',
    category: 'Heating',
    shortDesc: 'Keep your radiant heating system operating smoothly. Expert boiler repair, maintenance, and replacement in Richmond.',
    longDesc: 'Radiant boiler heating systems require specialized knowledge that standard forced-air HVAC technicians often lack. At Affordable Service Solutions, our team is highly trained in all aspects of boiler systems. From repairing water leaks and bleeding radiator lines to replacing expansion tanks, circulator pumps, and zone valves, we ensure your boiler operates efficiently. We work on gas, oil, and electric boiler systems, keeping your radiant floor or radiator heating warm, reliable, and comfortable.',
    iconName: 'Thermometer',
    benefits: [
      'Specialized expertise in hot water and steam radiant heating systems',
      'Restores consistent, comfortable radiant heat without dry drafty air',
      'Prevents expensive water damage by resolving boiler leaks early',
      'Improves energy efficiency, lowering radiant heating fuel costs',
      'Extends the lifespan of your heavy-duty boiler system'
    ],
    signs: [
      'Radiators are cold at the top or fail to warm up completely',
      'You notice pooling water or slow leaks around the boiler base',
      'The boiler unit is making loud banging, rumbling, or whistling noises (kettling)',
      'Water pressure on the boiler pressure gauge is unusually high or low',
      'Your radiant floor heating system takes hours to reach temperature'
    ],
    faqs: [
      {
        question: 'What causes a boiler to make a rumbling "kettling" noise?',
        answer: 'Kettling is usually caused by lime scale or mineral build-up inside the heat exchanger, which restricts water flow and causes steam bubbles to form and pop, making a rumbling sound.'
      },
      {
        question: 'Why are my radiators cold at the top?',
        answer: 'This is usually caused by trapped air inside the radiator. Bleeding the radiator using a specialized radiator key releases the trapped air and allows hot water to fill the unit.'
      },
      {
        question: 'How long do residential boilers typically last?',
        answer: 'With regular annual maintenance, a high-quality residential boiler can last between 15 and 25 years, outlasting most standard forced-air furnaces.'
      }
    ]
  },
  {
    slug: 'heat-pump-services',
    title: 'Heat Pump Services',
    category: 'Specialty',
    shortDesc: 'All-in-one heating and cooling solutions. We offer expert heat pump repair, maintenance, and installations.',
    longDesc: 'Heat pumps are exceptionally efficient all-in-one comfort systems, providing quiet cooling in the summer and cozy warmth in the winter. Because they move heat rather than creating it, they use a fraction of the electricity of standard heating units. Affordable Service Solutions provides expert heat pump services, including emergency repairs, annual maintenance, and new high-efficiency installations. We understand the unique reversing valves and defrost boards that make heat pumps function, ensuring year-round reliability.',
    iconName: 'RefreshCw',
    benefits: [
      'All-in-one heating and cooling system simplifies your home comfort setup',
      'Incredible energy efficiency lowers utility bills in both summer and winter',
      'Environmentally friendly operation reduces your home\'s carbon footprint',
      'Quiet, consistent heating without the dry air drafts of standard furnaces',
      'Qualifies for maximum federal tax credits (up to $2,000 under Section 25C)'
    ],
    signs: [
      'The heat pump is iced over or covered in thick frost during winter',
      'The system refuses to switch between heating and cooling modes',
      'The outdoor fan runs but the indoor blower is silent, or vice versa',
      'Your electric bill spikes dramatically during moderately cold months',
      'The unit constantly runs in "Auxiliary Heat" or "Emergency Heat" mode'
    ],
    faqs: [
      {
        question: 'Is it normal for my heat pump to have frost on it in the winter?',
        answer: 'A light layer of frost is normal, and the heat pump will periodically enter "Defrost Mode" to melt it. However, if the unit is completely encased in thick ice, it indicates a malfunction (like a failed defrost control board or low refrigerant) that requires repair.'
      },
      {
        question: 'How does a heat pump provide both heating and cooling?',
        answer: 'A heat pump uses a reversing valve to change the direction of refrigerant flow. In the summer, it pumps heat out of your home to cool it. In the winter, it extracts heat from the outdoor air and pumps it inside.'
      },
      {
        question: 'At what temperature do heat pumps stop working efficiently?',
        answer: 'Modern cold-climate heat pumps can operate efficiently in temperatures well below freezing (down to -5°F or lower). For extremely cold days, they can be paired with an auxiliary heating coil or hybrid gas furnace.'
      }
    ]
  },
  {
    slug: 'commercial-hvac',
    title: 'Commercial HVAC Services',
    category: 'Specialty',
    shortDesc: 'Keep your business comfortable and productive. Reliable commercial heating, cooling, and maintenance plans.',
    longDesc: 'A breakdown in your commercial building\'s heating or cooling system can disrupt business, impact employee productivity, and turn customers away. Affordable Service Solutions offers prompt, professional commercial HVAC services in Richmond, KY. We service packaged rooftop units, commercial split systems, ventilation systems, and indoor air quality controls. We work around your business schedule to minimize disruptions, providing fast repairs, thorough maintenance, and complete replacements backed by experienced commercial technicians.',
    iconName: 'Building2',
    benefits: [
      'Minimizes business downtime with rapid 24/7 priority emergency service',
      'Reduces operational overhead by optimizing commercial system efficiency',
      'Improves indoor air quality for employee productivity and guest comfort',
      'Flexible scheduling to perform work during off-hours or low-impact times',
      'Tailored commercial maintenance contracts to extend equipment lifespans'
    ],
    signs: [
      'Employees or customers complain about uneven temperatures or high humidity',
      'Commercial energy bills are rising with no change in building usage',
      'Rooftop HVAC units are making loud, disruptive clattering sounds',
      'There is uneven airflow or stagnant air pockets in parts of the building',
      'The building automation or commercial thermostats are unresponsive'
    ],
    faqs: [
      {
        question: 'What size commercial systems do you service?',
        answer: 'We service light-to-medium commercial heating and cooling systems (up to 25 tons), including packaged rooftop units (RTUs), split systems, and ductless units.'
      },
      {
        question: 'Do you offer commercial maintenance agreements?',
        answer: 'Yes! We create custom preventative maintenance contracts tailored to your building\'s specific layout, system requirements, and budget to ensure peak reliability.'
      },
      {
        question: 'Can you perform HVAC work outside of normal business hours?',
        answer: 'Absolutely. We can schedule major commercial installations or heavy repairs during early mornings, evenings, or weekends to prevent disruption to your operations.'
      }
    ]
  },
  {
    slug: 'indoor-air-quality',
    title: 'Indoor Air Quality',
    category: 'Indoor Air',
    shortDesc: 'Breathe cleaner, healthier air inside your home. We install air purifiers, humidifiers, and UV lights to eliminate contaminants.',
    longDesc: 'According to the EPA, indoor air can be 2 to 5 times more polluted than outdoor air. Dust, pet dander, pollen, mold spores, viruses, and volatile organic compounds (VOCs) circulate through your HVAC system and impact your family\'s health, causing allergies, asthma, and respiratory issues. Affordable Service Solutions offers customized indoor air quality (IAQ) solutions. We evaluate your indoor air and install whole-home air purifiers, germicidal UV lights, whole-house humidifiers, and ventilation systems to keep your air fresh, clean, and healthy.',
    iconName: 'Wind',
    benefits: [
      'Eliminates up to 99.9% of indoor allergens, dust mites, and pet dander',
      'Kills airborne mold spores, viruses, and bacteria inside the ductwork',
      'Reduces asthma symptoms, dry skin, static electricity, and seasonal allergies',
      'Removes stubborn household odors from cooking, pets, and cleaning supplies',
      'Protects your expensive heating and cooling coils from dust build-up'
    ],
    signs: [
      'Family members suffer from chronic allergies, asthma, or dry throat',
      'You notice excessive dust accumulating on furniture shortly after cleaning',
      'The air inside your home feels dry, static-prone, or excessively humid',
      'You notice lingering pet, cooking, or musty smells that won\'t go away',
      'Visible mold or mildew speckles appear around air vents or window sills'
    ],
    faqs: [
      {
        question: 'What is a whole-home air purifier, and how does it work?',
        answer: 'Unlike portable room purifiers, a whole-house air purifier is installed directly into your central HVAC ductwork. It filters and cleans the air in every room of your house simultaneously as air circulates through the system.'
      },
      {
        question: 'Do UV lights inside an HVAC system actually work?',
        answer: 'Yes! Germicidal UV (Ultraviolet-C) lights damage the DNA of organic contaminants, killing mold spores, viruses, and bacteria on contact before they can recirculate into your home.'
      },
      {
        question: 'What is the ideal indoor humidity level?',
        answer: 'The ideal relative humidity for indoor comfort and health is between 30% and 50%. A whole-home humidifier or dehumidifier can maintain this range automatically.'
      }
    ]
  },
  {
    slug: 'air-filtration',
    title: 'Air Filtration Services',
    category: 'Indoor Air',
    shortDesc: 'Upgrade your HVAC filters for cleaner air. We install media air cleaners and HEPA filtration systems to trap micro-allergens.',
    longDesc: 'A standard 1-inch fiberglass air filter is designed to protect your HVAC equipment from large dust particles, not to clean the air you breathe. Affordable Service Solutions provides advanced air filtration services, including the installation of high-efficiency media air cleaners and HEPA (High-Efficiency Particulate Air) filtration systems. These systems trap up to 99.97% of airborne particles down to 0.3 microns, including micro-dust, smoke, pollen, and viruses, helping you breathe easier and keep your home cleaner.',
    iconName: 'Layers',
    benefits: [
      'Traps micro-particles including pollen, smoke, dust, and viruses',
      'Extends HVAC equipment efficiency by keeping blowers and coils spotless',
      'Reduces the frequency of air filter changes (media filters last 6-12 months)',
      'Drastically decreases dusting frequency throughout the house',
      'Relieves symptoms of severe asthma and environmental allergies'
    ],
    signs: [
      'Standard 1-inch retail filters clog and turn grey within 2 to 3 weeks',
      'A family member has severe respiratory conditions or weak immune systems',
      'You notice thin layers of dust on surfaces even when the system is running',
      'You have multiple indoor pets that shed hair and dander',
      'The air feels heavy, stale, or dusty when the HVAC fan runs'
    ],
    faqs: [
      {
        question: 'What is a MERV rating?',
        answer: 'MERV stands for Minimum Efficiency Reporting Value. Ratings range from 1 to 16. Higher MERV ratings indicate a tighter filter mesh that traps smaller particles. We recommend MERV 11 to 13 for optimal residential filtration without choking system airflow.'
      },
      {
        question: 'How often do high-capacity media filters need to be replaced?',
        answer: 'Unlike standard 1-inch filters that need monthly replacement, high-performance 4-inch or 5-inch media filters only need to be replaced once every 6 to 12 months.'
      },
      {
        question: 'Can a filter that is too thick damage my heating and cooling system?',
        answer: 'Yes. If a high-efficiency filter is installed without checking static pressure, it can restrict airflow, causing the furnace to overheat or the AC coil to freeze. We ensure your system is properly balanced for advanced filtration.'
      }
    ]
  },
  {
    slug: 'geothermal-units',
    title: 'Geothermal Systems',
    category: 'Specialty',
    shortDesc: 'Harness the earth\'s natural heat for ultra-efficient comfort. Expert geothermal loop installation and repair.',
    longDesc: 'Geothermal heating and cooling systems are the absolute pinnacle of sustainable, low-cost home comfort. By utilizing the stable, moderate temperature of the earth just a few feet below the surface, geothermal systems provide heating, cooling, and hot water with incredible efficiency. Affordable Service Solutions offers complete geothermal services, including ground loop installations, heat pump repairs, and preventative maintenance. A geothermal system uses up to 70% less energy than standard systems, making it a smart long-term investment.',
    iconName: 'Globe',
    benefits: [
      'Lowest operating costs of any heating and cooling technology available',
      'Lifespan of 25+ years for the indoor unit and 50+ years for the ground loop',
      'Extremely quiet operation with no noisy outdoor condenser unit',
      'Environmentally friendly system using clean, renewable thermal energy',
      'Eligible for 30% federal tax credits with no cap under the Residential Clean Energy Credit'
    ],
    signs: [
      'You want to eliminate fossil fuel use and lower heating costs',
      'Your existing outdoor HVAC unit is rusted and needs replacement',
      'Your current heating and cooling utility bills are excessively high',
      'You are building a custom home and want the most durable comfort system',
      'Your current geothermal loop system is losing pressure or showing error codes'
    ],
    faqs: [
      {
        question: 'How does a geothermal system work?',
        answer: 'A geothermal system circulates a water-based solution through underground pipes (ground loops). In the winter, the fluid absorbs heat from the earth and carries it to the indoor heat pump, which warms your home. In the summer, the process reverses to cool your home.'
      },
      {
        question: 'What is the payback period for a geothermal installation?',
        answer: 'Due to energy savings of up to 70% and a 30% federal tax credit, most homeowners recoup the initial cost of a geothermal system within 5 to 10 years, enjoying decades of free energy thereafter.'
      },
      {
        question: 'What is the difference between open and closed loop systems?',
        answer: 'Closed loop systems continuously circulate fluid through a sealed loop of pipe buried underground. Open loop systems draw water from a clean well, pass it through the heat exchanger, and discharge it safely. We will help you choose the best loop for your land.'
      }
    ]
  },
  {
    slug: 'emergency-hvac-repair',
    title: 'Emergency HVAC Services',
    category: 'Specialty',
    shortDesc: 'Available 24/7/365. Rapid response for emergency heating and cooling breakdowns in Richmond, KY.',
    longDesc: 'When your heating fails on a sub-zero winter night or your AC stops working during a dangerous summer heatwave, you can\'t wait days for an appointment. Affordable Service Solutions is proud to offer rapid, reliable 24/7 emergency HVAC services in Richmond, KY. We treat comfort emergencies with the urgency they deserve. Our fully loaded emergency service trucks are stocked with common replacement parts to get your system back up and running immediately, restoring safety and peace of mind to your household.',
    iconName: 'Clock',
    benefits: [
      'Live dispatcher answering your call 24 hours a day, 365 days a year',
      'Rapid dispatch times to quickly restore comfort and protect your home',
      'Fair, transparent emergency pricing with no high-pressure sales tactics',
      'Carbon monoxide and gas leak safety checks included with emergency calls',
      'Experienced, certified technicians equipped for immediate on-site repairs'
    ],
    signs: [
      'Indoor temperatures are reaching dangerous levels (above 85°F or below 45°F)',
      'The heating system has completely failed during an active freeze warning',
      'You smell gas or burning electrical odors coming from your furnace or AC unit',
      'A gas furnace flue is visibly blocked, or the system is venting into the home',
      'A family member has a medical condition that requires strict temperature control'
    ],
    faqs: [
      {
        question: 'What qualifies as an HVAC emergency?',
        answer: 'An HVAC emergency is any system failure that threatens the health and safety of your household or the physical structure of your home. This includes complete heating failure in freezing weather, cooling failure during extreme heat, and gas leaks or carbon monoxide alerts.'
      },
      {
        question: 'Do you charge extra for emergency after-hours calls?',
        answer: 'We charge a standard, affordable emergency diagnostic fee to cover dispatching a technician after hours. We always present the exact cost of the repair upfront before performing any work.'
      },
      {
        question: 'What should I do if my carbon monoxide alarm sounds?',
        answer: 'Evacuate your home immediately, leaving the front door open for ventilation. Do not turn off electrical switches. Call 911 or your local gas utility from outside, then call us to inspect and repair the furnace.'
      }
    ]
  }
];
