import { motion } from 'motion/react';
import { Play, Download, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax & Filter */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518173946687-a4c8a9b749f5?q=80&w=2574&auto=format&fit=crop" 
          alt="Ancient Chinese Landscape" 
          className="w-full h-full object-cover scale-110 opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="text-gold font-serif italic text-base tracking-[0.4em] mb-8 block opacity-80">
            Hơi Thở Của Giang Hồ
          </span>
          <h1 className="text-7xl md:text-[120px] font-serif font-normal mb-8 leading-[0.95] tracking-tight">
            NGHỊCH <br /> 
            <span className="text-gold">THỦY HÀN</span>
          </h1>
          <p className="text-paper/60 md:text-xl italic font-serif max-w-xl mx-auto mb-16 leading-relaxed tracking-wide">
            Kiệt tác kiếm hiệp nhập vai với đồ họa đỉnh cao, nơi mỗi hơi thở của nhân gian đều được tái hiện chân thực.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
            <button className="group relative px-12 py-5 bg-gold text-ink font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 overflow-hidden">
              <span className="relative z-10">Bắt Đầu Hành Trình</span>
            </button>
            <button className="group relative pb-1 border-b border-paper/40 hover:border-gold transition-colors text-paper/80 hover:text-gold uppercase tracking-[0.2em] text-xs font-bold">
              Xem Trailer Điện Ảnh
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-16 writing-mode-vertical text-[10px] tracking-[0.4em] text-gold/40 uppercase font-medium">
        KHÁM PHÁ CHI TIẾT — JUSTICE ONLINE
      </div>
    </section>
  );
}
