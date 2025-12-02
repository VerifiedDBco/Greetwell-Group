import React from 'react';
import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO, AGENCY_WHATSAPP, WHATSAPP_MESSAGES } from '../constants';

const Footer: React.FC = () => {
  const handleAgencyClick = () => {
    window.open(`https://wa.me/${AGENCY_WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MESSAGES.agency)}`, '_blank');
  };

  const handleClientWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`, '_blank');
  };

  return (
    <footer className="bg-gw-dark text-white pt-20 pb-6 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-white">
                    GreetWell <span className="text-gw-gold">Group</span>
                </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Global partners in agri-commodities. Delivering progress, purity, and trust from India to the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gw-gold transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gw-gold transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gw-gold transition-colors"><Facebook size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-gw-gold">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-gw-gold">Products</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Premium Turmeric</li>
              <li>Basmati Rice</li>
              <li>Indian Spices</li>
              <li>Fresh Fruits</li>
              <li>Vegetables</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
             <h4 className="font-serif font-bold text-lg mb-6 text-gw-gold">Reach Us</h4>
             <ul className="space-y-3 text-sm text-gray-400">
                 <li>{CONTACT_INFO.phone}</li>
                 <li className="break-all">{CONTACT_INFO.email}</li>
                 <li className="leading-relaxed mt-4 opacity-70">
                    C/o Adwani Publishing, House N-87, Hingana MIDC, Nagpur, Maharashtra, India
                 </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-xs text-gray-500 mb-2">
            © {new Date().getFullYear()} Greetwell Group of Companies. All Rights Reserved.
          </p>
          <button 
            onClick={handleAgencyClick}
            className="text-[10px] text-gray-600 hover:text-gw-gold transition-colors uppercase tracking-widest font-semibold"
          >
            Designed & Developed By The Unlock Sales
          </button>
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={handleClientWhatsapp}
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-400 transition-all hover:scale-110 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
          <MessageCircle size={28} fill="white" />
      </button>
    </footer>
  );
};

export default Footer;