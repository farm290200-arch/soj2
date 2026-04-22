import { motion } from 'motion/react';
import { Camera, CloudRain, Users, Home } from 'lucide-react';

const FEATURES = [
  {
    icon: <Camera className="w-8 h-8" />,
    title: "Đồ Họa Tuyệt Đỉnh",
    desc: "Sử dụng công nghệ Ray Tracing và DLSS mang lại hình ảnh võ hiệp chân thực đến từng chi tiết nhỏ nhất."
  },
  {
    icon: <CloudRain className="w-8 h-8" />,
    title: "Vạn Vật Hữu Linh",
    desc: "Hệ thống thời tiết động và môi trường có thể tương tác hoàn toàn. Mưa, tuyết, gió bão đều ảnh hưởng tới chiến đấu."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Giang Hồ Sống Động",
    desc: "Mỗi NPC đều có AI riêng biệt, họ có cuộc sống, cảm xúc và ký ức về người chơi. Bạn không hề đơn độc."
  },
  {
    icon: <Home className="w-8 h-8" />,
    title: "Lối Chơi Tự Do",
    desc: "Không chỉ chiến đấu, bạn có thể xây dựng gia viên, thi thố âm nhạc, hội họa hay thậm chí đi buôn bán."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative bg-ink">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4 italic">KIỆT TÁC TÂN TIẾN</h2>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 glass-panel feature-card-accent transition-all duration-500 group"
            >
              <span className="font-serif text-gold text-[10px] tracking-[0.2em] mb-4 block opacity-60">0{i + 1}</span>
              <h3 className="text-xl font-serif mb-4 tracking-tight group-hover:text-gold transition-colors">
                {feature.title}
              </h3>
              <p className="text-paper/40 leading-relaxed text-xs">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
