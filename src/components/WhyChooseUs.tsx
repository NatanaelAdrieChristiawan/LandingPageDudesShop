import { motion } from 'motion/react';
import { Award, ShoppingBag, Leaf, ThumbsUp } from 'lucide-react';
import { useState, useRef } from 'react';

const features = [
  {
    icon: Award,
    title: 'Berpengalaman Sejak 2017',
    description: 'Telah melayani ribuan pelanggan dengan kepuasan maksimal',
  },
  {
    icon: ShoppingBag,
    title: 'Proses Pesan Anti Ribet',
    description: 'Pemesanan mudah via WhatsApp, tanpa proses berbelit-belit',
  },
  {
    icon: Leaf,
    title: 'Bahan Baku Pilihan',
    description: 'Menggunakan bahan segar dan berkualitas tinggi setiap hari',
  },
  {
    icon: ThumbsUp,
    title: 'Cita Rasa Otentik',
    description: 'Rasa khas Solo yang terjaga konsistensinya di setiap hidangan',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#F8F9FA] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[#3A5A40] mb-4 text-3xl sm:text-4xl lg:text-5xl">
            Mengapa Memilih Dudeshop Solo?
          </h2>
          <p className="text-[#212529]/70 max-w-2xl mx-auto">
            Kami berkomitmen memberikan pengalaman katering terbaik untuk setiap acara Anda
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const Icon = feature.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onMouseMove={handleMouseMove}
      className="relative group"
    >
      {/* Liquid Glass Card */}
      <div className="relative bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
        {/* Hover Glow Effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle 120px at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 199, 0, 0.15), transparent)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          <div className="bg-gradient-to-br from-[#FFC700] to-[#FFD700] w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-7 h-7 text-[#3A5A40]" />
          </div>
          <h3 className="text-[#3A5A40] mb-2">{feature.title}</h3>
          <p className="text-[#212529]/70">{feature.description}</p>
        </div>
      </div>
    </motion.div>
  );
}