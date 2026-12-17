import { ArrowRight, Search } from 'lucide-react';
import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import LocationModal from './LocationModal';
import burgerImg from '../../assets/images/heroimg/burger.png';
import chickenImg from '../../assets/images/heroimg/chickenithink.png';
import groceryBagImg from '../../assets/images/heroimg/grocerybag.png';
import mojitoImg from '../../assets/images/heroimg/mojitolikeimg.png';
import wrapImg from '../../assets/images/heroimg/wrap.png';

const BottomCurve = ({ fill }: { fill: string }) => (
    <div className="absolute bottom-[-1px] left-0 w-full leading-[0] z-20 pointer-events-none">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-[50px] md:h-[90px] block" preserveAspectRatio="none">
            <path fill={fill} fillOpacity="1" d="M0,0L48,10C96,20,192,40,288,50C384,60,480,60,576,50C672,40,768,20,864,15C960,10,1056,20,1152,30C1248,40,1344,50,1392,55L1440,60L1440,100L1392,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
        </svg>
    </div>
);

interface FloatingCutout {
    src: string;
    alt: string;
    className: string;
    delay: number;
    tilt: number;
    scrollX: number;
    scrollY: number;
    scrollRotate: number;
}

// 5 background-free cutouts with scroll-driven exploded parallax vectors
const cutouts: FloatingCutout[] = [
    {
        src: burgerImg,
        alt: 'Signature burger',
        className: 'top-[14%] left-[4%] w-[48%] h-[48%] z-20',
        delay: 0.05,
        tilt: -4,
        scrollX: -48,
        scrollY: -75,
        scrollRotate: -10,
    },
    {
        src: mojitoImg,
        alt: 'Chilled mojito',
        className: 'top-[0%] right-[10%] w-[34%] h-[34%] z-10',
        delay: 0.12,
        tilt: 5,
        scrollX: 42,
        scrollY: -95,
        scrollRotate: 12,
    },
    {
        src: wrapImg,
        alt: 'Fresh wrap',
        className: 'top-[40%] right-[0%] w-[32%] h-[32%] z-20',
        delay: 0.18,
        tilt: -5,
        scrollX: 64,
        scrollY: -25,
        scrollRotate: -14,
    },
    {
        src: chickenImg,
        alt: 'Crispy chicken',
        className: 'bottom-[6%] left-[0%] w-[30%] h-[30%] z-10',
        delay: 0.24,
        tilt: 4,
        scrollX: -56,
        scrollY: 35,
        scrollRotate: 10,
    },
    {
        src: groceryBagImg,
        alt: 'Fresh grocery bag',
        className: 'bottom-[0%] left-[34%] w-[40%] h-[40%] z-30',
        delay: 0.3,
        tilt: -3,
        scrollX: 24,
        scrollY: 55,
        scrollRotate: 8,
    },
];

function ExplodedCutout({
    item,
    scrollYProgress,
}: {
    item: FloatingCutout;
    scrollYProgress: MotionValue<number>;
}) {
    const x = useTransform(scrollYProgress, [0, 1], [0, item.scrollX]);
    const y = useTransform(scrollYProgress, [0, 1], [0, item.scrollY]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, item.scrollRotate]);

    return (
        <motion.img
            src={item.src}
            alt={item.alt}
            style={{ x, y, rotate }}
            initial={{ opacity: 0, scale: 0.78, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                type: 'spring',
                stiffness: 220,
                damping: 18,
                delay: item.delay,
            }}
            whileHover={{
                scale: 1.15,
                y: -14,
                rotate: item.tilt,
                zIndex: 50,
                transition: { type: 'spring', stiffness: 320, damping: 18 },
            }}
            className={`absolute ${item.className} object-contain select-none drop-shadow-[0_24px_28px_rgba(0,0,0,0.45)] hover:drop-shadow-[0_36px_38px_rgba(0,0,0,0.62)] transition-[filter] duration-300`}
            loading="eager"
        />
    );
}

export default function Hero() {
    const navigate = useNavigate();
    const sectionRef = useRef<HTMLElement>(null);
    const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    return (
        <>
            <section
                ref={sectionRef}
                className="relative min-h-[100svh] lg:min-h-screen supports-[height:100dvh]:min-h-[100dvh] flex items-center bg-[#00A082] text-white overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-36 px-5 sm:px-8 md:px-12 lg:px-20"
            >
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

                        {/* 2. Pure Background-Free Cutouts with Scroll-Driven Exploded Parallax */}
                        <div className="order-2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 flex justify-center items-center py-4 lg:py-0">
                            <div className="relative w-[min(86vw,340px)] sm:w-[390px] md:w-[430px] lg:w-[490px] xl:w-[550px] aspect-square">
                                {cutouts.map((item) => (
                                    <ExplodedCutout
                                        key={item.alt}
                                        item={item}
                                        scrollYProgress={scrollYProgress}
                                    />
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
