import { motion } from 'motion/react';
import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';

export function FinalCTA() {
  const whatsappLink = 'https://wa.me/6282135985136';

  return (
    <section className="py-20 bg-gradient-to-b from-[#F8F9FA] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#3A5A40] mb-4 text-3xl sm:text-4xl lg:text-5xl">
              Siap Meriahkan Momen Spesial Anda?
            </h2>
            <p className="text-[#212529]/70 mb-8 text-lg">
              Jangan ragu untuk menghubungi kami. Tim Dudeshop Solo siap membantu merencanakan
              hidangan terbaik untuk acara Anda!
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-4 mb-8">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-4 bg-white/80 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-lg"
              >
                <div className="bg-[#FFC700] p-3 rounded-lg">
                  <Phone className="w-5 h-5 text-[#3A5A40]" />
                </div>
                <div>
                  <p className="text-[#212529]/60 text-sm">WhatsApp</p>
                  <p className="text-[#3A5A40]">0821-3598-5136</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-4 bg-white/80 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-lg"
              >
                <div className="bg-[#FFC700] p-3 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#3A5A40]" />
                </div>
                <div>
                  <p className="text-[#212529]/60 text-sm">Alamat</p>
                  <p className="text-[#3A5A40]">
                    Perum Mega Permai 1 No. 41 Ngabeyan, Kartasura, Sukoharjo
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center space-x-4 bg-white/80 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-lg"
              >
                <div className="bg-[#FFC700] p-3 rounded-lg">
                  <Clock className="w-5 h-5 text-[#3A5A40]" />
                </div>
                <div>
                  <p className="text-[#212529]/60 text-sm">Jam Operasional</p>
                  <p className="text-[#3A5A40]">Senin - Sabtu: 08.00 - 20.00 WIB</p>
                </div>
              </motion.div>
            </div>

            {/* CTA Button with Pulse Animation */}
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-[#FFC700] hover:bg-[#FFD700] text-[#212529] px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl relative overflow-hidden group"
            >
              {/* Pulse Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-[#FFC700] rounded-xl"
              />
              <MessageCircle className="w-6 h-6 relative z-10" />
              <span className="relative z-10 text-lg">Hubungi Kami via WhatsApp Sekarang!</span>
            </motion.a>
          </motion.div>

          {/* Right Content - Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.2793832205307!2d110.7427232!3d-7.544480699999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a14912fcf83ab%3A0x983342d3c09bbe1c!2sTumpeng%20Solo%20Dudeshopsolo!5e0!3m2!1sid!2sid!4v1767761081816!5m2!1sid!2sid" 
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dudeshop Solo Location"
                className="w-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}