export interface MenuItem {
    name: string;
    description: string;
    price: string;
    image?: string;
}

export interface MenuCategory {
    id: string;
    name: string;
    description: string;
    image: string;
    items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
    {
        id: 'tumpeng-solo',
        name: 'Tumpeng Solo',
        description: 'Tumpeng khas Solo dengan lauk lengkap dan presentasi menarik untuk berbagai acara istimewa',
        image: 'https://images.unsplash.com/photo-1747055884659-fe1726ed8e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW1wZW5nJTIwaW5kb25lc2lhbiUyMHJpY2UlMjBjb25lfGVufDF8fHx8MTc1OTg2MzM1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
        items: [
            {
                name: 'Tumpeng Ingkung Komplit',
                description: 'Tumpeng nasi kuning dengan ayam ingkung utuh, lengkap dengan lauk pauk tradisional Solo',
                price: 'Rp 350.000'
            },
            {
                name: 'Tumpeng Nasi Kuning',
                description: 'Tumpeng klasik nasi kuning dengan aneka lauk: ayam goreng, telur, tempe, dan sayuran',
                price: 'Rp 275.000'
            },
            {
                name: 'Tumpeng Nasi Putih',
                description: 'Tumpeng nasi putih pulen dengan lauk komplit khas Solo',
                price: 'Rp 250.000'
            },
            {
                name: 'Tumpeng Nasi Uduk',
                description: 'Tumpeng nasi uduk gurih dengan lauk pelengkap tradisional',
                price: 'Rp 265.000'
            },
        ]
    },
    {
        id: 'nasi-box',
        name: 'Nasi Box Praktis',
        description: 'Solusi praktis untuk acara kantor, rapat, dan berbagai kebutuhan dengan menu variatif',
        image: 'https://images.unsplash.com/photo-1649349025977-4b6a0f0b8699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwbmFzaSUyMGJveHxlbnwxfHx8fDE3NTk4NjMzNTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        items: [
            {
                name: 'Nasi Box Ayam Goreng Kremes',
                description: 'Nasi putih dengan ayam goreng kremes, lalapan, sambal, dan kerupuk',
                price: 'Rp 25.000'
            },
            {
                name: 'Nasi Box Ayam Bakar Madu',
                description: 'Nasi dengan ayam bakar bumbu madu manis gurih, lengkap dengan lalapan',
                price: 'Rp 28.000'
            },
            {
                name: 'Nasi Box Empal Gepuk',
                description: 'Nasi dengan empal gepuk empuk, sambal, dan lauk pelengkap',
                price: 'Rp 30.000'
            },
            {
                name: 'Nasi Box Ikan Goreng',
                description: 'Nasi dengan ikan goreng renyah, sambal terasi, dan lalapan segar',
                price: 'Rp 27.000'
            },
            {
                name: 'Nasi Box Rendang Sapi',
                description: 'Nasi dengan rendang sapi empuk bumbu rempah khas',
                price: 'Rp 35.000'
            },
            {
                name: 'Nasi Box Gudeg Jogja',
                description: 'Nasi dengan gudeg manis, ayam kampung, dan telur pindang',
                price: 'Rp 32.000'
            },
        ]
    },
    {
        id: 'snack-tampah',
        name: 'Snack Tampah',
        description: 'Aneka kudapan tradisional dalam tampilan elegan untuk berbagai acara',
        image: 'https://images.unsplash.com/photo-1659758058868-214380ccf253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwc25hY2tzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU5ODYzMzU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        items: [
            {
                name: 'Snack Tampah 25 pcs',
                description: 'Tampah berisi 25 jenis snack tradisional: onde-onde, klepon, lemper, dll',
                price: 'Rp 75.000'
            },
            {
                name: 'Snack Tampah 50 pcs',
                description: 'Tampah besar berisi 50 jenis snack tradisional pilihan',
                price: 'Rp 140.000'
            },
            {
                name: 'Kue Tradisional Box',
                description: 'Box berisi aneka kue tradisional Solo: serabi, putu, cenil',
                price: 'Rp 45.000'
            },
            {
                name: 'Snack Box Modern',
                description: 'Box snack kombinasi modern dan tradisional untuk acara formal',
                price: 'Rp 35.000'
            },
        ]
    },
    {
        id: 'tumpeng-mini',
        name: 'Tumpeng Mini Personal',
        description: 'Tumpeng kecil untuk acara intimate dan personal celebration',
        image: 'https://images.unsplash.com/photo-1638569099509-2f46eb4bb94e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwY2F0ZXJpbmclMjBmb29kfGVufDF8fHx8MTc1OTg2MzM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
        items: [
            {
                name: 'Tumpeng Mini Nasi Kuning',
                description: 'Tumpeng mini nasi kuning untuk 1-2 orang dengan lauk komplit',
                price: 'Rp 150.000'
            },
            {
                name: 'Tumpeng Mini Nasi Putih',
                description: 'Tumpeng mini nasi putih dengan lauk pilihan untuk personal',
                price: 'Rp 135.000'
            },
            {
                name: 'Tumpeng Mini Ingkung',
                description: 'Tumpeng mini dengan ayam ingkung kecil utuh',
                price: 'Rp 175.000'
            },
        ]
    },
    {
        id: 'prasmanan',
        name: 'Prasmanan Buffet',
        description: 'Hidangan prasmanan untuk acara besar dengan menu lengkap dan pelayanan profesional',
        image: 'https://images.unsplash.com/photo-1545105580-06fbbf96241e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwYnVmZmV0JTIwcHJhc21hbmFufGVufDF8fHx8MTc1OTg2MzM1NHww&ixlib=rb-4.1.0&q=80&w=1080',
        items: [
            {
                name: 'Paket Prasmanan 50 Pax',
                description: 'Prasmanan lengkap untuk 50 orang: 5 menu utama, 3 sayur, sambal, kerupuk',
                price: 'Rp 1.500.000'
            },
            {
                name: 'Paket Prasmanan 100 Pax',
                description: 'Prasmanan lengkap untuk 100 orang dengan variasi menu lebih banyak',
                price: 'Rp 2.800.000'
            },
            {
                name: 'Paket Prasmanan 200 Pax',
                description: 'Prasmanan besar untuk 200 orang, cocok untuk acara pernikahan',
                price: 'Rp 5.200.000'
            },
            {
                name: 'Paket Custom',
                description: 'Prasmanan dengan menu dan jumlah porsi sesuai kebutuhan Anda',
                price: 'Hubungi Kami'
            },
        ]
    },
    {
        id: 'hampers',
        name: 'Hampers & Bingkisan',
        description: 'Paket hadiah spesial untuk berbagai momen istimewa seperti Lebaran, Natal, dan lainnya',
        image: 'https://images.unsplash.com/photo-1638569099509-2f46eb4bb94e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwY2F0ZXJpbmclMjBmb29kfGVufDF8fHx8MTc1OTg2MzM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
        items: [
            {
                name: 'Hampers Lebaran Premium',
                description: 'Hampers berisi aneka kue kering, sirup, dan makanan ringan premium',
                price: 'Rp 350.000'
            },
            {
                name: 'Hampers Lebaran Standard',
                description: 'Hampers berisi kue kering pilihan dan makanan ringan',
                price: 'Rp 250.000'
            },
            {
                name: 'Bingkisan Kue Kering',
                description: 'Bingkisan berisi 5 toples kue kering homemade',
                price: 'Rp 150.000'
            },
            {
                name: 'Hampers Custom',
                description: 'Hampers dengan isi sesuai pilihan dan budget Anda',
                price: 'Mulai Rp 100.000'
            },
        ]
    },
];

// Preview images untuk MenuSection (homepage)
export const menuPreviewImages = [
    {
        url: 'https://images.unsplash.com/photo-1747055884659-fe1726ed8e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW1wZW5nJTIwaW5kb25lc2lhbiUyMHJpY2UlMjBjb25lfGVufDF8fHx8MTc1OTg2MzM1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Tumpeng Special',
    },
    {
        url: 'https://images.unsplash.com/photo-1649349025977-4b6a0f0b8699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwbmFzaSUyMGJveHxlbnwxfHx8fDE3NTk4NjMzNTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Nasi Box',
    },
    {
        url: 'https://images.unsplash.com/photo-1638569099509-2f46eb4bb94e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwY2F0ZXJpbmclMjBmb29kfGVufDF8fHx8MTc1OTg2MzM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Catering Setup',
    },
    {
        url: 'https://images.unsplash.com/photo-1659758058868-214380ccf253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwc25hY2tzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU5ODYzMzU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Snacks',
    },
    {
        url: 'https://images.unsplash.com/photo-1545105580-06fbbf96241e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwYnVmZmV0JTIwcHJhc21hbmFufGVufDF8fHx8MTc1OTg2MzM1NHww&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Buffet',
    },
    {
        url: 'https://images.unsplash.com/photo-1747055884659-fe1726ed8e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW1wZW5nJTIwaW5kb25lc2lhbiUyMHJpY2UlMjBjb25lfGVufDF8fHx8MTc1OTg2MzM1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Celebration',
    },
];
