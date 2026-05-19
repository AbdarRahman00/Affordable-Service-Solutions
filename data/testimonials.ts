export interface TestimonialItem {
  id: number;
  name: string;
  rating: number;
  reviewText: string;
  location: string;
  date: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: 'Robert Miller',
    rating: 5,
    reviewText: 'Affordable Service Solutions lives up to their name! Our AC went out on a hot Friday afternoon. They had a tech at our house in Richmond within two hours, and the repair cost was extremely reasonable. Honest and professional company!',
    location: 'Richmond, KY',
    date: 'July 2025'
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    rating: 5,
    reviewText: 'We hired them to install a new high-efficiency heat pump. The team explained all the financing options and helped us select the perfect system. The installation was neat, fast, and our electric bill has already dropped by 25%!',
    location: 'Berea, KY',
    date: 'October 2025'
  },
  {
    id: 3,
    name: 'David Vance',
    rating: 5,
    reviewText: 'Superb service! My gas furnace started short-cycling during a winter freeze. The technician identified a dirty flame sensor and checked the whole unit for carbon monoxide leaks. I appreciate the emphasis on safety. Highly recommended!',
    location: 'Richmond, KY',
    date: 'January 2026'
  },
  {
    id: 4,
    name: 'Melissa Thorne',
    rating: 5,
    reviewText: 'I own a local business in Richmond, and Affordable Service Solutions manages all of our commercial HVAC maintenance. They are always reliable, schedule work after-hours so they don\'t disrupt our customers, and keep our rooftop units running smoothly.',
    location: 'Richmond, KY',
    date: 'March 2026'
  },
  {
    id: 5,
    name: 'James Collins',
    rating: 5,
    reviewText: 'I called them for an annual AC tune-up and was thoroughly impressed. They cleaned the coils, checked the pressure, and gave me clear, honest advice without any high-pressure sales tactics. Will definitely be a customer for life!',
    location: 'Lexington, KY',
    date: 'April 2026'
  },
  {
    id: 6,
    name: 'Amanda Gibson',
    rating: 5,
    reviewText: 'The team installed an indoor air quality filtration system for us. My husband\'s chronic allergies have significantly improved since the installation. Excellent communication and very professional installers!',
    location: 'Winchester, KY',
    date: 'December 2025'
  }
];
