/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  Camera,
  Gift,
  Music,
  Instagram,
  Facebook,
  PlayCircle,
  MessageCircle
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Acasă', href: '#home' },
    { name: 'Servicii', href: '#services' },
    { name: 'Cadouri', href: '#gifts' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif tracking-tighter font-light"
        >
          DANUT <span className="font-bold text-indigo-900">ABABEI</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors font-medium"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2 bg-indigo-900 text-white rounded-full text-xs uppercase tracking-widest hover:bg-indigo-800 transition-all duration-300"
          >
            Rezervă Acum
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-black/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-serif italic"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-[10px] uppercase tracking-[0.2em] text-indigo-900 mb-6 font-bold">
            Evenimente Memorabile & Creativitate
          </div>
          <h1 className="text-6xl md:text-7xl font-serif leading-[1.1] tracking-tight mb-8">
            Transformăm <br />
            <span className="italic text-indigo-900">Momentele</span> în <br />
            Amintiri Eterne.
          </h1>
          <p className="text-lg text-black/60 max-w-md mb-10 leading-relaxed">
            De la servicii profesionale Foto-Video și DJ/MC, până la cadouri personalizate unice. Tot ce ai nevoie pentru un eveniment de neuitat.
          </p>
          <div className="flex flex-wrap gap-6">
            <a href="#services" className="px-8 py-4 bg-indigo-900 text-white rounded-full text-sm uppercase tracking-widest hover:bg-indigo-950 transition-all flex items-center gap-2 group">
              Servicii Evenimente
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#gifts" className="px-8 py-4 border border-black/10 rounded-full text-sm uppercase tracking-widest hover:bg-black/5 transition-all">
              Magazin Cadouri
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/photography/600/800" alt="Photography" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/dj/600/600" alt="DJ Services" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4 pt-12"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/gift/600/600" alt="Personalized Gifts" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/video/600/800" alt="Video Services" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
          
          {/* Floating Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-2xl z-20 border-4 border-indigo-50">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-900">3 în 1</div>
              <div className="text-[8px] uppercase tracking-widest text-black/40">Soluții Complete</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const categories = [
    {
      title: "Servicii Foto-Video",
      desc: "Capturăm emoția fiecărui moment prin lentile profesionale. De la nunți și botezuri la evenimente corporate.",
      icon: <Camera size={32} />,
      features: ["Fotografie 4K", "Videografie Cinematică", "Editare Profesională", "Dronă"],
      color: "bg-blue-50 text-blue-900 border-blue-100"
    },
    {
      title: "Servicii DJ & MC",
      desc: "Atmosferă garantată cu sunet de înaltă fidelitate și lumini spectaculoase. Muzică pentru toate gusturile.",
      icon: <Music size={32} />,
      features: ["Sisteme Sunet Premium", "Show Lumini", "MC Carismatic", "Playlist Personalizat"],
      color: "bg-purple-50 text-purple-900 border-purple-100"
    },
    {
      title: "Cadouri Personalizate",
      desc: "Creează cadoul perfect pentru cei dragi. Obiecte unice, imprimate sau gravate cu amintirile tale.",
      icon: <Gift size={32} />,
      features: ["Tablouri Canvas", "Tricouri Personalizate", "Stikere", "Fotografii Ceramică"],
      color: "bg-rose-50 text-rose-900 border-rose-100"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Categorii de Servicii</h2>
          <p className="text-black/60 text-lg">
            Oferim o gamă diversificată de servicii profesionale pentru a asigura succesul oricărui eveniment sau pentru a oferi bucurie prin cadouri unice.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 rounded-[32px] border ${cat.color} transition-all duration-500 hover:shadow-2xl hover:-translate-y-2`}
            >
              <div className="mb-8">{cat.icon}</div>
              <h3 className="text-2xl font-serif mb-4">{cat.title}</h3>
              <p className="opacity-70 mb-8 leading-relaxed">
                {cat.desc}
              </p>
              <ul className="space-y-3 mb-10">
                {cat.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-2xl bg-white/50 border border-current/10 font-bold uppercase text-[10px] tracking-widest hover:bg-white transition-all">
                Cere Ofertă
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GiftsSection = () => {
  const gifts = [
    { name: "Tablou Canvas", price: "de la 80 RON", img: "https://picsum.photos/seed/canvas/400/500" },
    { name: "Tricou Personalizat", price: "de la 55 RON", img: "https://picsum.photos/seed/tshirt/400/500" },
    { name: "Stikere Custom", price: "de la 15 RON", img: "https://picsum.photos/seed/stickers/400/500" },
    { name: "Fotografie Ceramică", price: "de la 120 RON", img: "https://picsum.photos/seed/ceramic/400/500" },
  ];

  return (
    <section id="gifts" className="py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-serif mb-4">Cadouri Personalizate</h2>
            <p className="text-black/50">Surprinde-i pe cei dragi cu ceva cu adevărat special.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-indigo-900 font-bold uppercase text-[10px] tracking-widest">
            Vezi Tot Magazinul <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {gifts.map((gift, i) => (
            <motion.div
              key={gift.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-4 relative">
                <img src={gift.img} alt={gift.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">Personalizează</button>
                </div>
              </div>
              <h4 className="font-serif text-lg">{gift.name}</h4>
              <p className="text-indigo-900 font-bold text-sm">{gift.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-indigo-950 rounded-[48px] overflow-hidden grid lg:grid-cols-2 shadow-2xl">
          <div className="p-12 md:p-20 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-5xl font-serif mb-8 leading-tight">Să planificăm <br /><span className="italic opacity-60">evenimentul tău.</span></h2>
              <p className="text-white/60 mb-12 max-w-md leading-relaxed">
                Fie că ai nevoie de un DJ, un fotograf sau un cadou special, suntem aici să te ajutăm. Trimite-ne un mesaj și revenim cu o ofertă personalizată.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-indigo-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Email</div>
                    <div className="text-lg">danutababei@yahoo.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-indigo-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Telefon</div>
                    <div className="text-lg">0740289776</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-indigo-300">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest opacity-40 mb-1">WhatsApp</div>
                    <div className="text-lg">0740289776</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-6">
              <a href="https://www.instagram.com/ababeidanut65/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-indigo-950 transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/ababeidanut" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-indigo-950 transition-all">
                <Facebook size={20} />
              </a>
              <a href="https://wa.me/40740289776" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-indigo-950 transition-all">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div className="bg-white p-12 md:p-20">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Nume</label>
                  <input type="text" className="w-full border-b border-black/10 py-3 focus:border-indigo-600 outline-none transition-colors" placeholder="Numele tău" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Email</label>
                  <input type="email" className="w-full border-b border-black/10 py-3 focus:border-indigo-600 outline-none transition-colors" placeholder="email@exemplu.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Serviciul Dorit</label>
                <select className="w-full border-b border-black/10 py-3 focus:border-indigo-600 outline-none transition-colors bg-transparent">
                  <option>Foto-Video</option>
                  <option>DJ & MC</option>
                  <option>Cadouri Personalizate</option>
                  <option>Pachet Complet</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Mesaj</label>
                <textarea rows={4} className="w-full border-b border-black/10 py-3 focus:border-indigo-600 outline-none transition-colors resize-none" placeholder="Spune-ne mai multe despre evenimentul tău..."></textarea>
              </div>
              <button className="w-full py-5 bg-indigo-900 text-white rounded-2xl text-sm uppercase tracking-widest font-bold hover:bg-indigo-950 transition-all shadow-lg shadow-indigo-900/20">
                Trimite Mesajul
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          <div className="text-2xl font-serif tracking-tighter font-light">
            DANUT <span className="font-bold text-indigo-900">ABABEI</span>
          </div>
          <div className="flex gap-12">
            <a href="#home" className="text-[10px] uppercase tracking-widest font-bold hover:text-indigo-600 transition-colors">Acasă</a>
            <a href="#services" className="text-[10px] uppercase tracking-widest font-bold hover:text-indigo-600 transition-colors">Servicii</a>
            <a href="#gifts" className="text-[10px] uppercase tracking-widest font-bold hover:text-indigo-600 transition-colors">Cadouri</a>
            <a href="#contact" className="text-[10px] uppercase tracking-widest font-bold hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-black/5 gap-6">
          <div className="text-[10px] uppercase tracking-widest text-black/40">
            © {new Date().getFullYear()} Danut Ababei. Toate drepturile rezervate.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-black/40 hover:text-indigo-600 transition-colors">Politică Confidențialitate</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-black/40 hover:text-indigo-600 transition-colors">Termeni și Condiții</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] selection:bg-indigo-900 selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      
      {/* Visual Showcase Section */}
      <section className="py-24 bg-indigo-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-serif mb-8 italic">Pasiune pentru <br />perfecțiune.</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                Fiecare proiect este o nouă provocare de a crea ceva unic. Combinăm tehnologia de ultimă oră cu viziunea artistică pentru a oferi rezultate care depășesc așteptările.
              </p>
              <div className="flex gap-12">
                <div>
                  <div className="text-4xl font-serif mb-2">100%</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-40">Dedicare</div>
                </div>
                <div>
                  <div className="text-4xl font-serif mb-2">24/7</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-40">Suport</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-[32px] overflow-hidden shadow-2xl relative group cursor-pointer">
                <img src="https://picsum.photos/seed/showcase/1200/800" alt="Showcase" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <PlayCircle size={64} className="text-white opacity-80 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              {/* Decorative circle */}
              <div className="absolute -top-12 -right-12 w-48 h-48 border border-white/10 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      <GiftsSection />
      <Contact />
      <Footer />
    </div>
  );
}
