import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { menuCategories } from '../data/menuData';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MenuSection() {
    return (
        <section id="menu" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-[#E9EDC9] text-[#3A5A40] text-sm font-semibold mb-4">
                        Layanan Kami
                    </span>
                    <h2 className="text-[#3A5A40] mb-4 text-3xl sm:text-4xl font-bold">
                        Pilihan Menu Terbaik
                    </h2>
                    <p className="text-[#212529]/70 max-w-2xl mx-auto text-lg">
                        Kami menyediakan berbagai pilihan paket catering untuk memenuhi kebutuhan acara Anda,
                        dari acara syukuran hingga rapat kantor.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {menuCategories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <ImageWithFallback
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                                <div className="absolute bottom-4 left-4 text-white">
                                    <h3 className="text-xl font-bold">{category.name}</h3>
                                </div>
                            </div>

                            <div className="p-6">
                                <p className="text-gray-600 mb-6 line-clamp-2">
                                    {category.description}
                                </p>

                                <div className="space-y-3 mb-6">
                                    {category.items.slice(0, 2).map((item, idx) => (
                                        <div key={idx} className="flex items-center text-sm text-gray-500">
                                            <Star className="w-4 h-4 text-[#FFC700] mr-2 fill-current" />
                                            <span className="truncate">{item.name}</span>
                                        </div>
                                    ))}
                                    {category.items.length > 2 && (
                                        <div className="text-xs text-gray-400 italic pl-6">
                                            + {category.items.length - 2} menu lainnya
                                        </div>
                                    )}
                                </div>

                                <Link
                                    to="/menu"
                                    className="inline-flex items-center text-[#3A5A40] font-semibold hover:text-[#FFC700] transition-colors"
                                >
                                    Lihat Detail <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Button to view full menu */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-center mt-12"
                >
                    <Link
                        to="/menu"
                        className="inline-flex items-center gap-3 bg-[#FFC700] hover:bg-[#FFD700] text-[#212529] font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                    >
                        <span>Lihat Menu Lengkap</span>
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
