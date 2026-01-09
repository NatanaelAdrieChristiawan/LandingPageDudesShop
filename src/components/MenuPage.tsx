import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Star, X, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { menuCategories, MenuCategory, MenuItem } from '../data/menuData';
import { Footer } from './Footer';
import { ScrollArea, ScrollBar } from './ui/scroll-area';

export function MenuPage() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
    const whatsappLink = 'https://wa.me/6282135985136';
    const navRef = useRef<HTMLDivElement>(null);

    const filteredCategories = activeCategory
        ? menuCategories.filter((cat) => cat.id === activeCategory)
        : menuCategories;

    // Scroll active category into view
    useEffect(() => {
        if (activeCategory && navRef.current) {
            const activeButton = navRef.current.querySelector(`button[data-id="${activeCategory}"]`);
            if (activeButton) {
                activeButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        }
    }, [activeCategory]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <section className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                    {/* Back Button */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-3 sm:mb-6 mt-2 sm:mt-4"
                    >
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#3A5A40] transition-colors group"
                        >
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-[#3A5A40]/10 transition-colors">
                                <ArrowLeft className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-xs sm:text-sm">Kembali ke Beranda</span>
                        </Link>
                    </motion.div>

                    {/* Title */}
                    <div className="text-center max-w-3xl mx-auto px-2">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#3A5A40] mb-2 sm:mb-3"
                        >
                            Menu Lengkap Kami
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-600 text-xs sm:text-base max-w-xl mx-auto"
                        >
                            Temukan berbagai pilihan hidangan lezat untuk setiap momen spesial Anda.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Category Navigation - Horizontal Scrollable Carousel */}
            <section className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto">
                    <div className="relative group">
                        {/* Fade gradients for scroll indication */}
                        <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                        <div className="absolute right-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                        {/* Scrollable container */}
                        <ScrollArea
                            ref={navRef}
                            className="w-full whitespace-nowrap"
                            orientation="horizontal"
                        >
                            <div className="flex gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 min-w-max">
                                <button
                                    onClick={() => setActiveCategory(null)}
                                    data-id="all"
                                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap border ${activeCategory === null
                                        ? 'bg-[#3A5A40] text-white border-[#3A5A40] shadow-lg shadow-[#3A5A40]/30 transform scale-105'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-[#3A5A40] hover:text-[#3A5A40]'
                                        }`}
                                >
                                    Semua Menu
                                </button>
                                {menuCategories.map((category) => (
                                    <button
                                        key={category.id}
                                        data-id={category.id}
                                        onClick={() => setActiveCategory(category.id)}
                                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap border ${activeCategory === category.id
                                            ? 'bg-[#3A5A40] text-white border-[#3A5A40] shadow-lg shadow-[#3A5A40]/30 transform scale-105'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-[#3A5A40] hover:text-[#3A5A40]'
                                            }`}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                                {/* Padding-right spacer */}
                                <div className="w-2" />
                            </div>
                        </ScrollArea>
                    </div>
                </div>
            </section>

            {/* Menu Content */}
            <section className="py-4 sm:py-8 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-6 sm:space-y-12">
                        {filteredCategories.map((category, index) => (
                            <CategorySection
                                key={category.id}
                                category={category}
                                index={index}
                                onProductClick={setSelectedProduct}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />

            {/* Product Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <ProductModal
                        product={selectedProduct}
                        categories={menuCategories}
                        onClose={() => setSelectedProduct(null)}
                        whatsappLink={whatsappLink}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

function CategorySection({
    category,
    index,
    onProductClick
}: {
    category: MenuCategory;
    index: number;
    onProductClick: (item: MenuItem) => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="scroll-mt-24"
            id={`category-${category.id}`}
        >
            {/* Category Header */}
            <div className="relative rounded-2xl overflow-hidden mb-4 h-32 sm:h-40 md:h-52 shadow-lg group">
                <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div className="absolute inset-0 flex items-center p-4 sm:p-6">
                    <div className="max-w-lg">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#FFC700] text-[#212529] text-xs font-bold mb-1 shadow-sm">
                            Kategori Pilihan
                        </span>
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 drop-shadow-md">
                            {category.name}
                        </h2>
                        <p className="text-white/90 text-xs sm:text-sm line-clamp-2 max-w-sm drop-shadow-sm">
                            {category.description}
                        </p>
                    </div>
                </div>
            </div>

            {/* Menu Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4 mb-6">
                {category.items.map((item, itemIndex) => (
                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: itemIndex * 0.05 }}
                        onClick={() => onProductClick(item)}
                        className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col h-full border border-gray-100"
                    >
                        {/* Card Image */}
                        <div className="relative aspect-square overflow-hidden bg-gray-100">
                            <ImageWithFallback
                                src={item.image || category.image}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                            {/* Price Tag - Mobile Friendly Position */}
                            <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
                                <div className="bg-white/95 backdrop-blur-xs px-2 py-1 rounded-lg shadow-sm text-xs font-bold text-[#3A5A40]">
                                    {item.price}
                                </div>
                            </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-2 sm:p-3 flex-1 flex flex-col">
                            <h3 className="font-semibold text-xs sm:text-sm text-gray-900 mb-1 line-clamp-2 group-hover:text-[#3A5A40] transition-colors">
                                {item.name}
                            </h3>

                            <div className="mt-auto pt-1 flex items-center justify-between text-[#3A5A40] text-xs font-medium">
                                <span>Lihat Menu</span>
                                <div className="w-4 h-4 rounded-full bg-[#3A5A40]/10 flex items-center justify-center group-hover:bg-[#3A5A40] group-hover:text-white transition-all">
                                    <ChevronRight className="w-2.5 h-2.5" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}

// Extracted Modal Component for cleaner code
function ProductModal({ product, categories, onClose, whatsappLink }: { product: MenuItem, categories: MenuCategory[], onClose: () => void, whatsappLink: string }) {
    return (
        <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998]"
                onClick={onClose}
            />
            <div className="fixed inset-0 flex items-center justify-center p-3 sm:p-4 z-[9999] pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto flex flex-col pointer-events-auto"
                >
                    {/* Modal Image */}
                    <div className="relative h-40 sm:h-56 shrink-0 bg-gray-100">
                        <ImageWithFallback
                            src={product.image || categories.find(c => c.items.includes(product))?.image || ''}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:bg-white shadow-lg transition-transform hover:scale-105 z-10"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{product.name}</h3>
                            <div className="flex items-center gap-2">
                                <span className="text-lg sm:text-xl font-bold text-[#3A5A40]">{product.price}</span>
                                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-100">
                                    <Star className="w-3 h-3 text-[#FFC700] fill-current" />
                                    <span className="text-xs sm:text-sm font-semibold text-gray-700">4.9</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Deskripsi</h4>
                                <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
                                    {product.description || "Hidangan lezat khas Dudeshop Solo yang disiapkan dengan bahan berkualitas."}
                                </p>
                            </div>

                            <a
                                href={`${whatsappLink}?text=Halo Dudeshop Solo, saya tertarik dengan menu: ${encodeURIComponent(product.name)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 sm:py-3 rounded-xl text-center font-bold shadow-lg hover:shadow-green-500/30 transition-all active:scale-[0.98]"
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <MessageCircle className="w-4 h-4" />
                                    <span className="text-xs sm:text-sm">Pesan Sekarang</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
}