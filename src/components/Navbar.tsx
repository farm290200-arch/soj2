import { motion } from 'motion/react';
import { Menu, X, Sword, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang Chủ', href: '#' },
    { name: 'Môn Phái', href: '#sects' },
    { name: 'Tính Năng', href: '#features' },
    { name: 'Cộng Đồng', href: '#' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      isScrolled ? "bg-ink/80 backdrop-blur-md py-4 border-bottom border-white/5" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 border border-gold rounded-none flex items-center justify-center group-hover:rotate-90 transition-transform duration-700">
            <Sword className="w-5 h-5 text-gold" />
          </div>
          <span className="font-serif text-xl tracking-[0.2em] text-gold border-b border-gold/40 pb-0.5 ml-2">NGHỊCH THỦY HÀN</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[10px] uppercase tracking-[0.25em] hover:text-gold transition-all duration-300 font-medium opacity-70 hover:opacity-100"
            >
              {link.name}
            </a>
          ))}
          <button className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-ink transition-all duration-300 font-bold uppercase text-xs tracking-widest rounded-sm">
            Tải Game
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-ink/95 backdrop-blur-xl border-t border-white/5 py-8 px-6 flex flex-col gap-6 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-lg font-serif text-gold/80 hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="w-full py-4 bg-gold text-ink font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2">
            <Download className="w-5 h-5" /> Tải Ngay
          </button>
        </motion.div>
      )}
    </nav>
  );
}
