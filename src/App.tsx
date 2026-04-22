/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sects from './components/Sects';
import Features from './components/Features';

export default function App() {
  return (
    <main className="relative bg-ink min-h-screen selection:bg-gold selection:text-ink wuxia-gradient">
      <Navbar />
      <Hero />
      <Sects />
      <Features />
      
      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-ink/50">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-8 opacity-40">
            <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center">
              <span className="text-xs">NH</span>
            </div>
            <span className="font-serif tracking-widest uppercase">Nghịch Thủy Hàn</span>
          </div>
          <p className="text-white/30 text-xs font-light tracking-[0.2em] mb-4">
            PHÁT TRIỂN BỞI NETEASE GAMES & VNG GAMES
          </p>
          <div className="flex justify-center gap-8 mb-12">
            <a href="#" className="text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-widest">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-widest">Support</a>
          </div>
          <p className="text-white/20 text-[10px]">&copy; 2026 NGHỊCH THỦY HÀN. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </main>
  );
}
