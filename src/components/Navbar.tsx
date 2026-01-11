import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageCircle } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Menu Kami', href: '#menu' },
    { label: 'Cara Pesan', href: '#cara-pesan' },
    { label: 'Testimoni', href: '#testimoni' },
  ];

  const whatsappLink = 'https://wa.me/6282135985136?text=Halo%20Selamat%20datang%20di%20DudeShopSolo%0ANama%3A%20%0APesanan%3A%20Tumpeng%20Nasi%20Kuning%0APorsi%3A%20%0ATanggal%3A%20%0AJam%20Diambil%3A%20%0ACatatan%20lain%3A%20';

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mt-4 rounded-2xl transition-all duration-300 ${isScrolled
              ? 'bg-white/80 backdrop-blur-xl border border-white/20 shadow-lg'
              : 'bg-white/60 backdrop-blur-md border border-white/10'
              }`}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4">
              {/* Logo */}
              <motion.a
                href="#hero"
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="bg-gradient-to-br from-[#FFC700] to-[#FFD700] p-2 rounded-xl">
                  <span className="text-[#3A5A40]">🍚</span>
                </div>
                <span className="text-[#3A5A40]">Dudeshop Solo</span>
              </motion.a>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-8">
                {menuItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-[#212529] hover:text-[#3A5A40] transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* CTA Button */}
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center space-x-2 bg-[#FFC700] hover:bg-[#FFD700] text-[#212529] px-6 py-2.5 rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Pesan via WhatsApp</span>
              </motion.a>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-[#212529]"
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu with Liquid Glass Effect */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel - Liquid Glass Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed top-20 right-4 left-4 z-50 bg-white/50 backdrop-blur-2xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.6)] rounded-3xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.4) 100%)',
              }}
            >
              <div className="p-6 space-y-4">
                {menuItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 text-[#212529] hover:bg-[#FFC700]/10 rounded-xl transition-colors duration-200"
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: menuItems.length * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center space-x-2 bg-[#FFC700] text-[#212529] px-6 py-3 rounded-xl mt-4 w-full"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Pesan via WhatsApp</span>
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}