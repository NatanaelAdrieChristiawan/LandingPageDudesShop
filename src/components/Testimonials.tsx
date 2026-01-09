import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Bu Siti Rahayu',
    role: 'Ibu Rumah Tangga',
    rating: 5,
    text: 'Tumpeng dari Dudeshop Solo selalu jadi andalan keluarga untuk acara syukuran. Rasanya enak, tampilannya cantik, dan pelayanannya ramah. Sudah beberapa kali pesan dan selalu puas!',
  },
  {
    name: 'Pak Bambang Wijaya',
    role: 'Manager PT. Sinar Jaya',
    rating: 5,
    text: 'Untuk acara kantor, kami selalu pesan nasi box dari Dudeshop Solo. Praktis, higienis, dan yang paling penting rasanya konsisten enak. Karyawan-karyawan puas semua!',
  },
  {
    name: 'Mbak Dina Kusuma',
    role: 'Event Organizer',
    rating: 5,
    text: 'Sebagai EO, saya butuh vendor yang bisa diandalkan. Dudeshop Solo selalu tepat waktu dan kualitas makanannya terjaga. Recommended banget untuk berbagai acara!',
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimoni" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[#3A5A40] mb-4 text-3xl sm:text-4xl lg:text-5xl">
            Apa Kata Pelanggan Setia Kami?
          </h2>
          <p className="text-[#212529]/70 max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas utama kami
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative min-h-[300px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="w-full"
              >
                {/* Liquid Glass Card */}
                <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl p-8 sm:p-12 shadow-2xl">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-[#FFC700] text-[#FFC700]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="mb-8">
                    <p className="text-[#212529] text-lg sm:text-xl text-center leading-relaxed">
                      "{testimonials[currentIndex].text}"
                    </p>
                  </div>

                  {/* Author */}
                  <div className="text-center">
                    <p className="text-[#3A5A40]">{testimonials[currentIndex].name}</p>
                    <p className="text-[#212529]/60">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/80 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center shadow-lg hover:bg-[#FFC700] hover:border-[#FFC700] transition-all duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-[#3A5A40]" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-[#FFC700] w-8' : 'bg-[#212529]/20'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/80 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center shadow-lg hover:bg-[#FFC700] hover:border-[#FFC700] transition-all duration-200"
            >
              <ChevronRight className="w-6 h-6 text-[#3A5A40]" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}