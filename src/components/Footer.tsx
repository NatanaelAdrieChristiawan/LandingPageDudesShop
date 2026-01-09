import { motion } from 'motion/react';
import { Instagram, Facebook, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3A5A40] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-[#FFC700] to-[#FFD700] p-2 rounded-xl">
                <span>🍚</span>
              </div>
              <span className="text-white">Dudeshop Solo</span>
            </div>
            <p className="text-white/70">
              Ahlinya Tumpeng & Nasi Box terbaik di Solo sejak 2017. Melayani dengan sepenuh hati
              untuk setiap momen spesial Anda.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="text-white mb-4">Menu Cepat</h3>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-white/70 hover:text-[#FFC700] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#produk" className="text-white/70 hover:text-[#FFC700] transition-colors">
                  Produk Kami
                </a>
              </li>
              <li>
                <a
                  href="#testimoni"
                  className="text-white/70 hover:text-[#FFC700] transition-colors"
                >
                  Testimoni
                </a>
              </li>
              <li>
                <a
                  href="#cara-pesan"
                  className="text-white/70 hover:text-[#FFC700] transition-colors"
                >
                  Cara Pesan
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-white mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              <motion.a
                href="https://instagram.com/dudeshop.solo"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-xl hover:bg-[#FFC700] hover:border-[#FFC700] transition-all duration-200"
              >
                <Instagram className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://facebook.com/dudeshop.solo"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-xl hover:bg-[#FFC700] hover:border-[#FFC700] transition-all duration-200"
              >
                <Facebook className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="mailto:info@dudeshopsolo.com"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-xl hover:bg-[#FFC700] hover:border-[#FFC700] transition-all duration-200"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="border-t border-white/20 pt-8 text-center"
        >
          <p className="text-white/60">
            © {currentYear} Dudeshop Solo. All Rights Reserved. Made with ❤️ in Solo
          </p>
        </motion.div>
      </div>
    </footer>
  );
}