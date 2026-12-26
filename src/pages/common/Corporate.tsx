import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import PageSEO from '../../components/SEO';
import vukaLogo from '../../assets/logos/vuka.png';
import vodaLogo from '../../assets/logos/voda.png';
import inkLogo from '../../assets/logos/ink.png';

/**
 * CORPORATE - Muncheez Technologies Limited
 * Apple-inspired corporate minimalism with Flagship Product (Muncheez) & Static Partner Showcase.
 *
 * Palette: Green (#00A082) <-> Gold (#D4AF37) exclusively.
 * Strict Design Rule: NO card padding, NO rounded container boxes, NO boxed backgrounds.
 */

const BottomCurve = ({ fill }: { fill: string }) => (
    <div className="absolute bottom-[-1px] left-0 w-full leading-[0] z-20">
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-[60px] md:h-[100px] block" preserveAspectRatio="none">
            <path fill={fill} fillOpacity="1" d="M0,0L48,10C96,20,192,40,288,50C384,60,480,60,576,50C672,40,768,20,864,15C960,10,1056,20,1152,30C1248,40,1344,50,1392,55L1440,60L1440,100L1392,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
        </svg>
    </div>
);

const muncheezSpecs = [
    { label: 'Network', value: 'Nairobi Metro Corridors' },
    { label: 'Verticals', value: 'Food · Grocery · Pharmacy' },
    { label: 'Settlement', value: 'Native M-Pesa & Wallets' },
    { label: 'Architecture', value: 'Real-Time Fleet Telemetry' },
];

const disciplines = [
    {
        code: '01',
        title: 'Software Engineering',
        subtitle: 'Foundational systems built from first principles.',
        body: 'We design and ship web platforms, mobile applications, cloud infrastructure, and practical artificial intelligence. Our engineering is not tied to a single vertical; it is built to adapt wherever modern software brings clarity and scale.',
    },
    {
        code: '02',
        title: 'Financial Infrastructure',
        subtitle: 'Programmable payments and automated clearing.',
        body: 'Every transaction across our ecosystem runs on software we control. We build mobile-money integrations, digital wallets, and double-entry settlement ledgers engineered for instant reconciliation and zero ambiguity.',
    },
    {
        code: '03',
        title: 'Research & Ventures',
        subtitle: 'Engineered for what comes next.',
        body: 'We treat live operations as a proving ground for broader technology. Our engineering organization continuously builds new digital tools, automation systems, and enterprise software for East Africa and beyond.',
    },
];

const commitments = [
    {
        label: 'Privacy & Data Protection',
        text: 'We treat personal data as a responsibility, never an asset to exploit, architecting our systems around explicit consent, data minimization, and the Kenya Data Protection Act.',
    },
    {
        label: 'Security & Integrity',
        text: 'From server-verifiable legal agreements and cryptographic document verification to strict access controls, trust is engineered into every layer of our software.',
    },
    {
        label: 'People & Community',
        text: 'Built in Nairobi by East African engineers and operators, our platforms are designed to help independent businesses grow, couriers earn with dignity, and partners scale.',
    },
];

const staticPartners = [
    {
        name: 'Vuka',
        logo: vukaLogo,
        imgClass: 'h-14 sm:h-16 md:h-20 w-auto object-contain brightness-0 opacity-90 hover:opacity-100 transition-opacity',
    },
    {
        name: 'Vodacom / M-Pesa',
        logo: vodaLogo,
        imgClass: 'h-14 sm:h-16 md:h-20 w-auto object-contain brightness-0 opacity-90 hover:opacity-100 transition-opacity',
    },
    {
        name: 'Ink',
        logo: inkLogo,
        imgClass: 'h-12 sm:h-14 md:h-16 w-auto object-contain brightness-0 opacity-90 hover:opacity-100 transition-opacity',
    },
];

export default function Corporate() {
    return (
        <div className="min-h-screen bg-[#00A082] text-white font-sans selection:bg-white selection:text-[#00A082] overflow-x-hidden relative">
            <Navbar />
            <PageSEO
                title="Muncheez Technologies Limited"
                description="Muncheez Technologies Limited is a Kenyan logistics and software company creating systems people and organizations rely on every day."
                path="/company/corporate"
            />

            {/* BAND 1: GREEN (#00A082) - HERO */}
            <header className="relative bg-[#00A082] text-white pt-48 pb-40 lg:pt-60 lg:pb-52 px-6 min-h-[88vh] flex flex-col justify-center">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container max-w-5xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-white/65 mb-8">
                            Muncheez Technologies Limited
                        </p>
                        <h1 className="text-5xl sm:text-7xl md:text-8xl font-heading font-light tracking-tighter text-white leading-[0.95] mb-8">
                            Technology built for <br />
                            <span className="font-bold">the real world.</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-white/85 font-light leading-relaxed max-w-2xl mx-auto">
                            A Kenyan logistics and software company creating systems people and organizations rely on every day.
                        </p>
                    </motion.div>
                </div>

                <BottomCurve fill="#D4AF37" />
            </header>

            {/* BAND 2: GOLD (#D4AF37) - CORPORATE NARRATIVE */}
            <section className="relative bg-[#D4AF37] text-gray-900 py-36 lg:py-52 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-multiply" />

                <div className="container max-w-4xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10"
                    >
                        <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-gray-900/55">
                            Who We Are
                        </p>
                        <h2 className="text-4xl sm:text-6xl md:text-7xl font-heading font-light tracking-tighter text-gray-900 leading-[0.98]">
                            From a city’s hardest problem <br />
                            <span className="font-bold">to an engineering company.</span>
                        </h2>
                        <div className="space-y-6 text-base sm:text-lg md:text-xl text-gray-900/80 font-light leading-relaxed max-w-2xl mx-auto">
                            <p>
                                Every city has a rhythm, and Nairobi’s is unforgiving. When Muncheez Technologies Limited set out in 2026 to coordinate kitchens, grocers, pharmacies, and couriers across live traffic, off-the-shelf tools broke immediately. We had to write our own rules.
                            </p>
                            <p>
                                Solving physical movement in real time forced us to master low-latency dispatch, mobile-first M-Pesa clearing, and fault-tolerant cloud systems. What began as operational survival became our core institutional strength.
                            </p>
                            <p>
                                Today, Muncheez Technologies Limited operates as both a commercial logistics network and an independent software organization, building software products and digital infrastructure designed to endure.
                            </p>
                        </div>

                        <div className="pt-8 border-t border-gray-900/15 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-mono uppercase tracking-[0.25em] text-gray-900/65">
                            <span>Nairobi, Kenya</span>
                            <span>Incorporated 2026</span>
                            <span>CPR/2026/MUNCHEEZ</span>
                            <span>Privately Held</span>
                        </div>
                    </motion.div>
                </div>

                <BottomCurve fill="#00A082" />
            </section>

            {/* BAND 3: GREEN (#00A082) - FLAGSHIP PRODUCT (NAVI) & CORE DISCIPLINES */}
            <section className="relative bg-[#00A082] text-white py-36 lg:py-52 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container max-w-5xl mx-auto relative z-10">
                    {/* Unique Flagship Product Spotlight: MUNCHEEZ */}
                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center pb-24 border-b border-white/20"
                    >
                        <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-[#D4AF37] mb-6">
                            Flagship Product &bull; Urban Delivery
                        </p>
                        <h2 className="text-6xl sm:text-8xl md:text-9xl font-heading font-bold tracking-tighter text-white leading-none mb-6">
                            Muncheez<span className="text-[#D4AF37]">.</span>
                        </h2>
                        <p className="text-lg sm:text-xl md:text-2xl font-heading font-light text-white/90 max-w-2xl mx-auto leading-relaxed mb-12">
                            Our flagship delivery application connecting Nairobi households, local merchants, and independent couriers through one real-time urban fulfillment network.
                        </p>

                        {/* Unboxed Architectural Spec Strip */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-white/20 py-8 text-left max-w-4xl mx-auto mb-10">
                            {muncheezSpecs.map((spec) => (
                                <div key={spec.label}>
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/55 block mb-1">
                                        {spec.label}
                                    </span>
                                    <p className="text-sm md:text-base font-heading font-light text-white">
                                        {spec.value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-8">
                            <a
                                href="https://muncheez.co.ke"
                                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.25em] text-white border-b border-white pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors group"
                            >
                                Launch Muncheez Storefront
                                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                            <Link
                                to="/stores"
                                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-white/75 border-b border-white/30 pb-1 hover:text-white hover:border-white transition-colors group"
                            >
                                Browse Stores
                                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Broader Engineering Disciplines */}
                    <div className="pt-24 max-w-4xl mx-auto text-center">
                        <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-white/60 mb-5">
                            Beyond Delivery
                        </p>
                        <h3 className="text-3xl sm:text-5xl font-heading font-light tracking-tighter text-white leading-[1.02] mb-20">
                            Core Engineering <span className="font-bold">Disciplines.</span>
                        </h3>

                        <div className="space-y-20 max-w-2xl mx-auto">
                            {disciplines.map((item, idx) => (
                                <div key={item.title}>
                                    {idx > 0 && <div className="w-16 h-[1px] bg-white/25 mx-auto mb-20" />}
                                    <motion.div
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6 }}
                                        className="space-y-4"
                                    >
                                        <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#D4AF37] block">
                                            {item.code}
                                        </span>
                                        <h4 className="text-3xl sm:text-4xl md:text-5xl font-heading font-light tracking-tight text-white">
                                            {item.title}
                                        </h4>
                                        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/60">
                                            {item.subtitle}
                                        </p>
                                        <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed pt-2">
                                            {item.body}
                                        </p>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <BottomCurve fill="#D4AF37" />
            </section>

            {/* BAND 4: GOLD (#D4AF37) - VALUES, STATIC PARTNERS & GOVERNANCE */}
            <section className="relative bg-[#D4AF37] text-gray-900 py-36 lg:py-48 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-multiply" />

                <div className="container max-w-5xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-12"
                    >
                        <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-gray-900/55">
                            Our Standard
                        </p>
                        <h2 className="text-4xl sm:text-6xl md:text-7xl font-heading font-light tracking-tighter text-gray-900 leading-[0.98]">
                            Simple to use. <br />
                            <span className="font-bold">Built to endure.</span>
                        </h2>

                        <div className="space-y-14 max-w-2xl mx-auto pt-6">
                            {commitments.map((item, idx) => (
                                <div key={item.label} className="space-y-3">
                                    {idx > 0 && <div className="w-12 h-[1px] bg-gray-900/15 mx-auto mb-10" />}
                                    <h3 className="text-2xl sm:text-3xl font-heading font-light text-gray-900">
                                        {item.label}
                                    </h3>
                                    <p className="text-base sm:text-lg text-gray-900/80 font-light leading-relaxed">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Static Partners (Large, Clean, No Extra Words) */}
                        <div className="pt-20">
                            <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-gray-900/55 mb-10">
                                Partners
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-gray-900/20 divide-y sm:divide-y-0 sm:divide-x divide-gray-900/20">
                                {staticPartners.map((partner) => (
                                    <div
                                        key={partner.name}
                                        className="py-12 px-6 flex items-center justify-center"
                                    >
                                        <img
                                            src={partner.logo}
                                            alt={partner.name}
                                            className={partner.imgClass}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Corporate Registry & Directory */}
                        <div className="pt-12 space-y-6">
                            <p className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-gray-900">
                                Muncheez Technologies Limited
                            </p>
                            <p className="text-xs font-mono uppercase tracking-[0.3em] text-gray-900/60">
                                Nairobi, Kenya &bull; Reg No. CPR/2026/MUNCHEEZ &bull; Republic of Kenya
                            </p>

                            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-4 text-xs font-mono uppercase tracking-widest text-gray-900/80">
                                <Link to="/company/story" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Our Story
                                </Link>
                                <Link to="/company/team" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Team
                                </Link>
                                <Link to="/company/investors" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Investors
                                </Link>
                                <Link to="/company/news" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Newsroom
                                </Link>
                                <Link to="/company/news/corporate" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Legal Profile
                                </Link>
                                <Link to="/company/careers" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Careers
                                </Link>
                                <Link to="/contact" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    Contact
                                </Link>
                                <a href="mailto:company@muncheez.co.ke" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    company@muncheez.co.ke
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
