import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export function HeroSection() {
  const whatsappLink = 'https://wa.me/6282135985136?text=Halo%20Selamat%20datang%20di%20DudeShopSolo%0ANama%3A%20%0APesanan%3A%20Tumpeng%20Nasi%20Kuning%0APorsi%3A%20%0ATanggal%3A%20%0AJam%20Diambil%3A%20%0ACatatan%20lain%3A%20';

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom Animation */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1747055884659-fe1726ed8e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW1wZW5nJTIwaW5kb25lc2lhbiUyMHJpY2UlMjBjb25lfGVufDF8fHx8MTc1OTg2MzM1M3ww&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#F8F9FA]" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 sm:p-12 shadow-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white mb-4 text-4xl sm:text-5xl lg:text-6xl"
          >
            Ahlinya Tumpeng & Nasi Box
            <br />
            <span className="text-[#FFC700]">Terbaik di Solo</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-white/90 mb-8 max-w-2xl mx-auto text-lg sm:text-xl"
          >
            Sejak 2017, siap meriahkan setiap momen spesial Anda dengan cita rasa otentik yang tak
            terlupakan.
          </motion.p>

          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 bg-[#FFC700] hover:bg-[#FFD700] text-[#212529] px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-lg">Konsultasi Menu Sekarang</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}