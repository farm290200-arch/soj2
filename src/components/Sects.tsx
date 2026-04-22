import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useState } from 'react';

const SECTS = [
  {
    id: 'toai-mong',
    name: 'Toái Mộng',
    title: 'Thích Khách Vô Ảnh',
    desc: 'Sát thủ với tốc độ cực nhanh, sử dụng đơn đao để kết liễu kẻ thù trong chớp mắt. Lối chơi hoa mỹ nhưng yêu cầu kỹ năng cực cao.',
    color: 'border-white',
    bg: 'https://images.unsplash.com/photo-1540655030389-17dd046328a6?q=80&w=2574&auto=format&fit=crop'
  },
  {
    id: 'than-tuong',
    name: 'Thần Tướng',
    title: 'Hộ Vệ Giang Sơn',
    desc: 'Những chiến binh dũng mãnh sử dụng thương pháp, là khiên chắn vững chắc cho đồng đội với khả năng phòng ngự và khống chế tuyệt vời.',
    color: 'border-gold',
    bg: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=2671&auto=format&fit=crop'
  },
  {
    id: 'to-van',
    name: 'Tố Vấn',
    title: 'Y Sư Thanh Khiết',
    desc: 'Xinh đẹp và nhẹ nhàng, Tố Vấn sử dụng dải lụa mềm mại để chữa lành và hỗ trợ đồng đội, mang lại sự sống cho giang hồ.',
    color: 'border-blue-400',
    bg: 'https://images.unsplash.com/photo-1508197149814-0cc02e8b7f74?q=80&w=2590&auto=format&fit=crop'
  },
  {
    id: 'huyet-ha',
    name: 'Huyết Hà',
    title: 'Chiến Thần Thiết Huyết',
    desc: 'Phong cách chiến đấu cuồng bạo, sử dụng đại đao với lượng máu lớn, sẵn sàng lao vào tâm bão kẻ thù.',
    color: 'border-crimson',
    bg: 'https://images.unsplash.com/photo-1605806616949-1e87b487fc2f?q=80&w=2574&auto=format&fit=crop'
  }
];

export default function Sects() {
  const [activeSect, setActiveSect] = useState(SECTS[0]);

  return (
    <section id="sects" className="py-24 bg-ink relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold mb-4">MÔN PHÁI</h2>
            <p className="text-gold uppercase tracking-[0.4em] text-sm">Lựa chọn con đường hành hiệp của bạn</p>
          </div>
          <div className="h-px flex-1 bg-white/10 mx-8 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sect List */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {SECTS.map((sect) => (
              <button
                key={sect.id}
                onClick={() => setActiveSect(sect)}
                className={cn(
                  "group relative p-8 text-left transition-all duration-500 overflow-hidden",
                  activeSect.id === sect.id ? "bg-white/5 border-l-4 border-gold" : "hover:bg-white/5 border-l-4 border-transparent"
                )}
              >
                <h3 className={cn(
                  "text-2xl font-serif mb-1 transition-colors duration-300",
                  activeSect.id === sect.id ? "text-gold" : "text-white/40 group-hover:text-white"
                )}>
                  {sect.name}
                </h3>
                <p className="text-xs uppercase tracking-widest opacity-50">{sect.title}</p>
              </button>
            ))}
          </div>

          {/* Sect Detail Display */}
          <div className="lg:col-span-8 relative min-h-[500px]">
             <motion.div 
               key={activeSect.id}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="h-full w-full glass-panel p-10 flex flex-col md:flex-row gap-10"
             >
                <div className="flex-1 space-y-8">
                  <div>
                    <h4 className="text-4xl font-serif text-gold mb-2">{activeSect.name}</h4>
                    <p className="text-white/40 italic">{activeSect.title}</p>
                  </div>
                  <p className="text-white/60 leading-relax tracking-wide text-lg">
                    {activeSect.desc}
                  </p>
                  <div className="grid grid-cols-2 gap-6 pt-8">
                    <div className="space-y-2">
                       <p className="text-xs uppercase text-white/40 tracking-widest">Độ Khó</p>
                       <div className="flex gap-1">
                          {[1,2,3,4,5].map(i => (
                            <div key={i} className={cn("w-2 h-2 rounded-full", i <= (activeSect.id === 'toai-mong' ? 5 : 3) ? "bg-gold" : "bg-white/10")} />
                          ))}
                       </div>
                    </div>
                    <div className="space-y-2">
                       <p className="text-xs uppercase text-white/40 tracking-widest">Sức Mạnh</p>
                       <div className="flex gap-1">
                          {[1,2,3,4,5].map(i => (
                            <div key={i} className={cn("w-2 h-1 bg-gold", i <= 4 ? "opacity-100" : "opacity-20")} />
                          ))}
                       </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 h-80 md:h-auto overflow-hidden relative group">
                  <img src={activeSect.bg} alt={activeSect.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-ink/30 pointer-events-none" />
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
