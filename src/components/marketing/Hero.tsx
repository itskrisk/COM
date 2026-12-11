import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LocationModal from './LocationModal';
import theKitchenImg from '../../assets/images/THEKITCHEN.jpg';
import streetKingsImg from '../../assets/images/streetkings.jpg';
import kulaFitiImg from '../../assets/images/kulafiti.jpg';
import bakesAndBloomsImg from '../../assets/images/bakesandblooms.jpg';
import theMarketImg from '../../assets/images/themarket.jpg';

const BottomCurve = ({ fill }: { fill: string }) => (
    <div className="absolute bottom-[-1px] left-0 w-full leading-[0] z-20 pointer-events-none">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-[50px] md:h-[90px] block" preserveAspectRatio="none">
            <path fill={fill} fillOpacity="1" d="M0,0L48,10C96,20,192,40,288,50C384,60,480,60,576,50C672,40,768,20,864,15C960,10,1056,20,1152,30C1248,40,1344,50,1392,55L1440,60L1440,100L1392,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
        </svg>
    </div>
);

interface CircleConfig {
    src: string;
    alt: string;
    className: string;
    delay: number;
    kenDuration: number;
    panX: [number, number, number];
    panY: [number, number, number];
}

// 5 locked irregular circles with internal Ken Burns photography drift
const irregularCircles: CircleConfig[] = [
    {
        src: theKitchenImg,
        alt: 'Muncheez Kitchens',
        className: 'top-[18%] left-[12%] w-[44%] h-[44%] z-10',
        delay: 0.05,
        kenDuration: 12,
        panX: [-4, 4, -4],
        panY: [2, -4, 2],
    },
    {
        src: streetKingsImg,
        alt: 'Street food',
        className: 'top-[4%] right-[14%] w-[30%] h-[30%] z-20',
        delay: 0.12,
        kenDuration: 10,
        panX: [3, -3, 3],
        panY: [-3, 3, -3],
    },
    {
        src: kulaFitiImg,
        alt: 'Fresh bowls',
        className: 'top-[42%] right-[4%] w-[26%] h-[26%] z-10',
        delay: 0.18,
        kenDuration: 13,
        panX: [-3, 3, -3],
        panY: [-2, 4, -2],
    },
    {
        src: bakesAndBloomsImg,
        alt: 'Artisan bakery',
        className: 'bottom-[8%] left-[6%] w-[24%] h-[24%] z-20',
        delay: 0.24,
        kenDuration: 11,
        panX: [4, -2, 4],
        panY: [3, -3, 3],
    },
    {
        src: theMarketImg,
        alt: 'Fresh produce',
        className: 'bottom-[4%] left-[40%] w-[34%] h-[34%] z-20',
        delay: 0.3,
        kenDuration: 14,
        panX: [-3, 4, -3],
        panY: [4, -2, 4],
    },
];

export default function Hero() {
    const navigate = useNavigate();
    const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

    return (
        <>
            <section className="relative min-h-[100svh] lg:min-h-screen supports-[height:100dvh]:min-h-[100dvh] flex items-center bg-[#00A082] text-white overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-36 px-5 sm:px-8 md:px-12 lg:px-20">
                {/* Subtle Signature Grain */}
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container mx-auto relative z-10 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-7 lg:gap-x-10 lg:gap-y-8 items-center">

                        {/* 1. Headline (Top on Mobile, Top-Left on Desktop) */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="order-1 lg:col-span-6 lg:col-start-1 lg:self-end space-y-2 sm:space-y-3"
                        >
                            <span className="text-[10px] font-bold uppercase tracking-[0.45em] text-[#D4AF37] block">
                                Muncheez
                            </span>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-light tracking-tighter text-white leading-[1.02]">
                                Everything you crave, <span className="font-bold">delivered.</span>
                            </h1>
                        </motion.div>

                        {/* 2. Locked Irregular 5-Circle Display with Internal Ken Burns Pan & Hover Pop-Up */}
                        <div className="order-2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 flex justify-center items-center py-2 lg:py-0">
                            <div className="relative w-[min(82vw,310px)] sm:w-[360px] md:w-[400px] lg:w-[460px] xl:w-[520px] aspect-square">
                                {irregularCircles.map((item) => (
                                    <motion.div
                                        key={item.alt}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            duration: 0.65,
                                            delay: item.delay,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        whileHover={{
                                            scale: 1.12,
                                            y: -8,
                                            zIndex: 40,
                                            transition: { type: 'spring', stiffness: 320, damping: 20 },
                                        }}
                                        className={`absolute ${item.className} rounded-full overflow-hidden shadow-2xl ring-1 ring-white/25 hover:ring-2 hover:ring-[#D4AF37] transition-shadow duration-300 group`}
                                    >
                                        <motion.img
                                            src={item.src}
                                            alt={item.alt}
                                            animate={{
                                                scale: [1.06, 1.14, 1.06],
                                                x: item.panX,
                                                y: item.panY,
                                            }}
                                            transition={{
                                                duration: item.kenDuration,
                                                delay: item.delay,
                                                repeat: Infinity,
                                                ease: 'easeInOut',
                                            }}
                                            className="w-full h-full object-cover"
                                            loading="eager"
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* 3. Location Bar & Explore CTA (Under Food Display on Mobile, Bottom-Left on Desktop) */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="order-3 lg:col-span-6 lg:col-start-1 lg:self-start space-y-5"
                        >
                            {/* Transparent Bottom-Line Search Trigger */}
                            <div
                                onClick={() => setIsLocationModalOpen(true)}
                                className="group cursor-pointer border-b border-white/35 hover:border-white transition-colors pb-3 flex items-center justify-between max-w-md"
                            >
                                <div className="flex items-center gap-3">
                                    <Search size={16} className="text-white/55 group-hover:text-[#D4AF37] transition-colors" />
                                    <span className="text-sm md:text-base font-light text-white/65 group-hover:text-white transition-colors">
                                        Enter delivery address...
                                    </span>
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/75 group-hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                                    Locate <ArrowRight size={12} />
                                </span>
                            </div>

                            {/* Direct Explore Link */}
                            <div>
                                <Link
                                    to="/stores?v=market"
                                    className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white hover:text-[#D4AF37] border-b border-white/60 hover:border-[#D4AF37] pb-1 transition-colors"
                                >
                                    Explore All Stores
                                    <ArrowRight size={12} />
                                </Link>
                            </div>
                        </motion.div>

                    </div>
                </div>

                {/* Signature Curve Flowing into Services (#4A90E2 Blue) */}
                <BottomCurve fill="#4A90E2" />
            </section>

            {/* Location Modal */}
            <LocationModal
                isOpen={isLocationModalOpen}
                onClose={() => setIsLocationModalOpen(false)}
                onSelectLocation={() => {
                    setIsLocationModalOpen(false);
                    navigate('/stores?v=market');
                }}
            />
        </>
    );
}
