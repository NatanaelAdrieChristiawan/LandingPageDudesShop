import { motion } from 'motion/react';
import { MessageSquare, CheckCircle, Truck } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: MessageSquare,
    title: 'Pilih Menu & Konsultasi',
    description: 'Hubungi kami via WhatsApp untuk konsultasi menu dan harga sesuai budget Anda',
  },
  {
    number: 2,
    icon: CheckCircle,
    title: 'Konfirmasi Pesanan',
    description: 'Setelah deal, lakukan konfirmasi pesanan dengan DP 50% untuk booking tanggal',
  },
  {
    number: 3,
    icon: Truck,
    title: 'Pesanan Siap Diantar',
    description: 'Tim kami akan mengantar pesanan tepat waktu dan siap meriahkan acara Anda',
  },
];

export function HowToOrder() {
  return (
    <section id="cara-pesan" className="py-20 bg-[#3A5A40] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-white mb-4 text-3xl sm:text-4xl lg:text-5xl">
            Pesan Anti Ribet dalam 3 Langkah Mudah
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Proses pemesanan yang simple dan cepat untuk kenyamanan Anda
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Liquid Glass Card */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:bg-white/15">
                  {/* Step Number */}
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-[#FFC700] to-[#FFD700] rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-[#3A5A40] text-xl">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="mt-8 mb-4">
                    <step.icon className="w-12 h-12 text-[#FFC700]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-white mb-3">{step.title}</h3>
                  <p className="text-white/70">{step.description}</p>
                </div>
              </motion.div>

              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
                  className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#FFC700]/50 to-transparent origin-left"
                  style={{ width: 'calc(100% - 2rem)' }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Important Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-[#FFC700]/20 backdrop-blur-xl border border-[#FFC700]/30 rounded-2xl p-6 text-center"
        >
          <p className="text-white">
            <span className="text-[#FFC700]">⚠️ Penting:</span> Mohon lakukan pemesanan minimal{' '}
            <span className="text-[#FFC700]">H-3 (tiga hari)</span> sebelum acara untuk hasil
            terbaik
          </p>
        </motion.div>
      </div>
    </section>
  );
}