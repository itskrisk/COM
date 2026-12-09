import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import PageSEO from '../../components/SEO';

/**
 * CORPORATE - Muncheez Technologies Limited
 * Pure Apple-inspired corporate minimalism with full substantive content.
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

const chapters = [
    {
        title: 'Logistics',
        subtitle: 'Urban fulfillment in real time.',
        body: 'Our commercial delivery network across Nairobi connects households, local merchants, and independent couriers through one synchronized system. From food and groceries to pharmacy and everyday retail, every dispatch, route, and handoff is engineered for speed and reliability.',
    },
    {
        title: 'Software Engineering',
        subtitle: 'Foundational systems built from first principles.',
        body: 'Beyond our delivery network, we design and ship web platforms, mobile applications, cloud infrastructure, and practical artificial intelligence. Our engineering is not tied to a single vertical—it is built to adapt wherever modern software can bring clarity and scale.',
    },
    {
        title: 'Financial Infrastructure',
        subtitle: 'Programmable payments and automated clearing.',
        body: 'Every transaction across our ecosystem runs on software we control. We build mobile-money integrations, digital wallets, and double-entry settlement ledgers engineered for instant reconciliation, auditability, and zero ambiguity.',
    },
    {
        title: 'Research & Ventures',
        subtitle: 'Engineered for what comes next.',
        body: 'We treat our live operations as a proving ground for broader technology. Our engineering team continuously builds and refines new digital tools, automation systems, and enterprise solutions for organizations across East Africa and beyond.',
    },
];

const commitments = [
    {
        label: 'Privacy & Data Protection',
        text: 'We treat personal data as a responsibility, never an asset to exploit—architecting our systems around explicit consent, data minimization, and the Kenya Data Protection Act.',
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

export default function Corporate() {
    return (
        <div className="min-h-screen bg-[#00A082] text-white font-sans selection:bg-white selection:text-[#00A082] overflow-x-hidden relative">
            <Navbar />
            <PageSEO
                title="Muncheez Technologies Limited"
                description="Muncheez Technologies Limited is a Kenyan logistics and software company creating systems people and organizations rely on every day."
                path="/company/corporate"
            />

            {/* ── BAND 1: GREEN (#00A082) — HERO ── */}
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

            {/* ── BAND 2: GOLD (#D4AF37) — WHO WE ARE ── */}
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
                            Born in logistics. <br />
                            <span className="font-bold">Built for what’s next.</span>
                        </h2>
                        <div className="space-y-6 text-base sm:text-lg md:text-xl text-gray-900/80 font-light leading-relaxed max-w-2xl mx-auto">
                            <p>
                                Founded in Nairobi in 2026, Muncheez Technologies Limited started with a practical conviction: software should solve real physical and operational problems, not just live on a screen.
                            </p>
                            <p>
                                Proving our technology in Nairobi’s demanding urban delivery environment forced us to master real-time dispatch, mobile-first payments, and resilient cloud systems under real-world network and traffic conditions.
                            </p>
                            <p>
                                Today, we operate both our commercial logistics network and an independent software organization—building dependable platforms, cloud infrastructure, and intelligent tools wherever modern technology is needed.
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

            {/* ── BAND 3: GREEN (#00A082) — WHAT WE BUILD ── */}
            <section className="relative bg-[#00A082] text-white py-36 lg:py-52 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container max-w-4xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mb-24 space-y-6"
                    >
                        <p className="text-[11px] font-mono uppercase tracking-[0.45em] text-white/65">
                            What We Build
                        </p>
                        <h2 className="text-4xl sm:text-6xl md:text-7xl font-heading font-light tracking-tighter text-white leading-[0.98]">
                            Two disciplines. <br />
                            <span className="font-bold">No boundaries.</span>
                        </h2>
                    </motion.div>

                    <div className="space-y-20 max-w-2xl mx-auto">
                        {chapters.map((chapter, idx) => (
                            <div key={chapter.title}>
                                {idx > 0 && <div className="w-16 h-[1px] bg-white/25 mx-auto mb-20" />}
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6 }}
                                    className="space-y-4"
                                >
                                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-heading font-light tracking-tight text-white">
                                        {chapter.title}
                                    </h3>
                                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/60">
                                        {chapter.subtitle}
                                    </p>
                                    <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed pt-2">
                                        {chapter.body}
                                    </p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>

                <BottomCurve fill="#D4AF37" />
            </section>

            {/* ── BAND 4: GOLD (#D4AF37) — VALUES, GOVERNANCE & DIRECTORY ── */}
            <section className="relative bg-[#D4AF37] text-gray-900 py-36 lg:py-52 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-multiply" />

                <div className="container max-w-4xl mx-auto relative z-10 text-center">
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

                        <div className="pt-14 border-t border-gray-900/15 space-y-6">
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
                                <a href="mailto:corporate@muncheez.com" className="hover:text-gray-900 border-b border-transparent hover:border-gray-900 pb-0.5 transition-colors">
                                    corporate@muncheez.com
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
