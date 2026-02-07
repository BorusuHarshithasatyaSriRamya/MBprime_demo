import React from 'react';
import { Menu, X, Download, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import brochurePdf from '../assets/MB-Prime-Villas-Plots-Srikakulam.pdf';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'About Us', href: '#about' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${isScrolled ? 'py-4 bg-primary/90 backdrop-blur-lg border-b border-white/10 shadow-2xl' : 'py-6 bg-transparent'}`}>
      <div className="container flex justify-between items-center">
        <a href="#projects" className="cursor-pointer flex items-center gap-2">
          <span className="text-secondary font-serif text-2xl md:text-3xl font-extrabold leading-none">MB</span>
          <span className="text-white font-sans text-lg md:text-xl font-light tracking-[0.2em] leading-none">PRIME</span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium tracking-wider text-textMuted hover:text-secondary transition-colors">
              {link.name}
            </a>
          ))}
          <a href={brochurePdf} className="flex items-center gap-2 px-6 py-2 border border-secondary text-secondary rounded-sm text-sm font-semibold hover:bg-secondary/10 transition-colors" download>
            <Download size={18} /> Brochure
          </a>
        </nav>

        <div className="flex items-center gap-6">
          <a href="tel:+919876543210" className="hidden sm:flex items-center gap-2 text-secondary hover:text-white transition-colors">
            <Phone size={18} />
            <span className="text-sm font-bold font-sans">+91 **********</span>
          </a>
          <a href="tel:+919876543210" className="sm:hidden text-secondary">
            <Phone size={20} />
          </a>
          <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="lg:hidden bg-primary border-b border-white/10 flex flex-col py-4 overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-8 py-4 text-[1.1rem] border-b border-white/10 hover:text-secondary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href={brochurePdf} className="px-8 py-4 text-[1.1rem] text-secondary flex items-center gap-3" download>
              <Download size={18} /> Download Brochure
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
