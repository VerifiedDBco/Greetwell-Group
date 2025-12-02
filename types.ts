export interface NavLink {
  name: string;
  href: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  image: string;
  tags: string[];
}

export interface Stat {
  label: string;
  value: string;
  icon: any;
}

export interface Certification {
  name: string;
  logoText: string; // Using text for logo placeholder style
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  country: string;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  email: string;
  address: string[];
}