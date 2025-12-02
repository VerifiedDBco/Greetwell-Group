import { NavLink, Product, Stat, Certification, Testimonial, FAQItem, ContactInfo } from './types';
import { Globe, ShieldCheck, Leaf, Anchor, Truck, Users } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Process', href: '#process' },
  { name: 'Contact', href: '#contact' },
];

export const CONTACT_INFO: ContactInfo = {
  phone: '+919588479681',
  whatsapp: '919588479681',
  email: 'greetwellimpexperts@gmail.com',
  address: [
    'C/o Adwani Publishing, House N-87',
    'Hingana MIDC, Nagpur, Pincode – 441110',
    'Maharashtra, India'
  ]
};

export const WHATSAPP_MESSAGES = {
  general: "Hi GreetWell Group, I’m interested in your export products. Please share details.",
  agency: "Hi, I liked the GreetWell Group website. Please build a website for our company also."
};

export const AGENCY_WHATSAPP = '918629933125';

export const STATS: Stat[] = [
  { label: 'Countries Served', value: '10+', icon: Globe },
  { label: 'Quality Checked', value: '100%', icon: ShieldCheck },
  { label: 'Documentation', value: 'On-Time', icon: Anchor },
];

export const PRODUCTS: Product[] = [
  {
    id: 'turmeric',
    title: 'Premium Turmeric',
    category: 'Spices',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?q=80&w=800&auto=format&fit=crop',
    tags: ['High Curcumin', 'Polished/Unpolished', 'Bulk']
  },
  {
    id: 'basmati',
    title: 'Basmati Rice',
    category: 'Grains',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop',
    tags: ['1121 Steam', 'Extra Long', 'Aged']
  },
  {
    id: 'spices',
    title: 'Indian Spices (Mixed)',
    category: 'Spices',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    tags: ['Whole', 'Powdered', 'Custom Blends']
  },
  {
    id: 'fruits',
    title: 'Fresh Fruits',
    category: 'Fresh Produce',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop',
    tags: ['Mangoes', 'Pomegranates', 'Grapes']
  },
  {
    id: 'veg',
    title: 'Fresh Vegetables',
    category: 'Fresh Produce',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?q=80&w=800&auto=format&fit=crop',
    tags: ['Onions', 'Potatoes', 'Green Chillies']
  },
  {
    id: 'custom',
    title: 'Private Label / Bulk',
    category: 'Services',
    image: 'https://images.unsplash.com/photo-1586806651234-9727409c00b0?q=80&w=800&auto=format&fit=crop',
    tags: ['Branding', 'Custom Packaging', 'Wholesale']
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Federation of Indian Export Organization', logoText: 'FIEO' },
  { name: 'Directorate General of Foreign Trade', logoText: 'DGFT' },
  { name: 'APEDA', logoText: 'APEDA' },
  { name: 'Global Federation of Entrepreneurs', logoText: 'GFE' },
  { name: 'Gujarat Chamber of Commerce', logoText: 'GCCI' },
  { name: 'MSME', logoText: 'MSME' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ahmed Al-Fayed",
    role: "Procurement Manager",
    company: "Golden Spices Trading",
    country: "UAE",
    quote: "GreetWell has been our most reliable partner for turmeric sourcing. The consistency in curcumin content and timely documentation is unmatched."
  },
  {
    name: "Sarah Johnson",
    role: "Director",
    company: "Organic Earth Foods",
    country: "UK",
    quote: "We appreciate their transparency. From farm sourcing to the final shipment, they keep us informed. Truly a progress-driven partner."
  },
  {
    name: "Rajesh Patel",
    role: "CEO",
    company: "Global Commodity Wholesalers",
    country: "USA",
    quote: "Packaging was our biggest concern, but GreetWell delivered custom private labeling that helped us launch our brand smoothly."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What products do you export?",
    answer: "We specialize in premium Turmeric, Basmati & Non-Basmati Rice, a wide range of Indian Spices, and fresh Fruits & Vegetables."
  },
  {
    question: "Which countries do you currently supply?",
    answer: "We have an active presence across Asia, the Middle East, Africa, Europe, and North America."
  },
  {
    question: "Do you support private labeling?",
    answer: "Yes, we offer comprehensive private labeling and custom packaging solutions tailored to your brand requirements."
  },
  {
    question: "How do you ensure quality?",
    answer: "Every batch undergoes rigorous quality checks and lab testing. We operate with APEDA, ISO, and FSSAI compliant processes."
  },
  {
    question: "What is the lead time for shipments?",
    answer: "Lead times vary by product and volume, but we pride ourselves on structured planning to ensure the fastest possible dispatch."
  },
  {
    question: "How do I start working with you?",
    answer: "Simply use the 'Send Enquiry' form below or contact us on WhatsApp. Our team will guide you through the onboarding process."
  }
];

export const STRENGTHS = [
  { icon: Leaf, text: "Premium Farm-sourced Raw Material" },
  { icon: ShieldCheck, text: "APEDA, ISO & FSSAI Certified" },
  { icon: Users, text: "Dedicated Importer Support" },
  { icon: Anchor, text: "Moisture-controlled Products" },
];