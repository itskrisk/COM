import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import theKitchenImg from '../../assets/images/THEKITCHEN.jpg';
import theMarketImg from '../../assets/images/themarket.jpg';
import bakesAndBloomsImg from '../../assets/images/bakesandblooms.jpg';
import apothecaryImg from '../../assets/images/apothecary.jpg';

const offerings = [
    {
        id: "01",
        category: "Fine Dining to Street Eats",
        title: "The Kitchens",
        description: "From Westlands' boutique dining to the legendary food carts of the city center. Delivered with soul.",
        image: theKitchenImg,
    },
    {
        id: "02",
        category: "Supermarkets & Mama Mboga",
        title: "The Market",
        description: "Full supermarket hauls and fresh produce from local stalls, handled with the respect they deserve.",
        image: theMarketImg,
    },
    {
        id: "03",
        category: "Bakeries & Florists",
        title: "Bakes & Blooms",
        description: "Artisan sourdough, delicate pastries, and the city's most vibrant floral arrangements.",
        image: bakesAndBloomsImg,
    },
    {
        id: "04",
        category: "Health & Hydration",
        title: "The Apothecary",
        description: "Quick, discreet pharmacy essentials and professional-grade water delivery for your home.",
        image: apothecaryImg,
    }
];

export default function Services() {
    const ref = useRef(null);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    return (
        <section ref={ref} className="relative py-20 md:py-28 lg:py-36 bg-[#4A90E2] text-white overflow-hidden" id="about">

            {/* Faint Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay grayscale">
                <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600"
                    alt=""
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container mx-auto relative z-10 px-6 md:px-10 lg:px-20">
                {/* Header */}
                <div className="mb-14 md:mb-20 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/60 mb-4 block">Our Offerings</span>
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-light text-white leading-[1.1] tracking-tighter">
                            Essentials, <br className="hidden lg:block" />
                            Elevated.
                        </h2>
                    </motion.div>
                </div>

                {/* Desktop & Tablet: Circular Editorial Grid with Orbital Ring & Kinetic Lift */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 border-t border-b border-white/20 py-14 lg:py-16">
                    {offerings.map((item, idx) => {
                        const isDimmed = hoveredId !== null && hoveredId !== item.id;
                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: idx * 0.08 }}
                                onMouseEnter={() => setHoveredId(item.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={`group flex flex-col items-center text-center transition-opacity duration-500 ${
                                    isDimmed ? 'opacity-50' : 'opacity-100'
                                }`}
                            >
                                <Link to="/stores?v=market" className="relative mb-8 block w-52 h-52 lg:w-56 lg:h-56 xl:w-64 xl:h-64">
                                    {/* Outer Orbital Halo Ring (rotates & expands on hover) */}
                                    <div className="absolute -inset-3 rounded-full border border-dashed border-white/30 group-hover:border-[#D4AF37] group-hover:scale-105 group-hover:rotate-45 transition-all duration-700 ease-out pointer-events-none" />

                                    {/* Circular Image Disc */}
                                    <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl group-hover:-translate-y-1.5 transition-transform duration-500 ease-out">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80 group-hover:opacity-35 transition-opacity duration-500" />
                                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[11px] font-mono font-bold tracking-[0.3em] text-white/85 group-hover:text-[#D4AF37] transition-colors">
                                            {item.id}
                                        </span>
                                    </div>
                                </Link>

                                {/* Unboxed Copy */}
                                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/65 mb-2 block">
                                    {item.category}
                                </span>
                                <h3 className="text-2xl lg:text-3xl font-heading font-light tracking-tight text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-white/80 font-light leading-relaxed mb-6 max-w-xs">
                                    {item.description}
                                </p>
                                <Link
                                    to="/stores?v=market"
                                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white border-b border-white/50 pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors mt-auto"
                                >
                                    Explore
                                    <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile only: Horizontal Snap Scroll with Circular Discs */}
                <div className="md:hidden -mx-6">
                    <div className="flex overflow-x-auto gap-8 snap-x snap-mandatory px-6 pb-8 scrollbar-hide border-t border-b border-white/20 py-10">
                        {offerings.map((item) => (
                            <Link
                                key={item.id}
                                to="/stores?v=market"
                                className="shrink-0 w-[72vw] snap-center flex flex-col items-center text-center group"
                            >
                                <div className="relative w-52 h-52 mb-6">
                                    <div className="absolute -inset-2.5 rounded-full border border-dashed border-white/30 group-active:border-[#D4AF37] group-active:scale-105 transition-all duration-500 pointer-events-none" />
                                    <div className="relative w-full h-full rounded-full overflow-hidden shadow-xl">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-active:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                                        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold tracking-[0.3em] text-white/85">
                                            {item.id}
                                        </span>
                                    </div>
                                </div>

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/65 mb-1.5 block">
                                    {item.category}
                                </span>
                                <h3 className="text-2xl font-heading font-light text-white mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-white/80 font-light leading-relaxed max-w-[240px]">
                                    {item.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
