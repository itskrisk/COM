import { motion } from 'framer-motion';
import { Timer, Sparkles, Activity, ShieldCheck } from 'lucide-react';

const stats = [
    {
        value: "20",
        unit: "min",
        label: "Village Market to Kilimani",
        icon: Timer
    },
    {
        value: "1k",
        unit: "+",
        label: "Nairobi's Best",
        icon: Sparkles
    },
    {
        value: "24",
        unit: "/7",
        label: "City Pulse",
        icon: Activity
    },
    {
        value: "100",
        unit: "%",
        label: "Trust the 254",
        icon: ShieldCheck
    }
];

export default function Stats() {
    return (
        <section className="relative py-20 md:py-24 lg:py-32 bg-[#D4AF37] text-gray-900 overflow-hidden">

            {/* Editorial Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay grayscale">
                <img
                    src="https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=2000"
                    alt=""
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container mx-auto relative z-10 px-6 md:px-10 lg:px-20">
                {/* 2x2 Grid on Mobile, 4-Column Grid on Desktop */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="flex flex-col md:items-center text-left md:text-center border-t border-gray-900/15 pt-6 md:border-t-0 md:pt-0 group"
                        >
                            {/* Unboxed Icon */}
                            <div className="mb-5 md:mb-8 text-gray-900/80 group-hover:text-gray-900 group-hover:-translate-y-0.5 transition-all duration-500">
                                <stat.icon size={24} strokeWidth={1.5} className="md:w-7 md:h-7" />
                            </div>

                            {/* Value */}
                            <div className="flex items-baseline md:justify-center mb-3 md:mb-5">
                                <span className="text-5xl sm:text-6xl md:text-7xl font-heading font-extralight tracking-tighter">{stat.value}</span>
                                <span className="text-xl sm:text-2xl font-light text-gray-900/50 ml-1">{stat.unit}</span>
                            </div>

                            {/* Label */}
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.45em] text-gray-900/65 leading-relaxed">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
