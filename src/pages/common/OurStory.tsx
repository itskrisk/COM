import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import PageSEO from "../../components/SEO";

/**
 * OUR STORY - Tech Logistics Enterprise & Storyteller Alignment
 * - Background Sequence: Blue (#4A90E2) -> Gold (#D4AF37) -> Green (#00A082) -> Blue (#4A90E2)
 * - Signature SVG Curve transitions
 * - Content: Section 1 (Origin & Proof of Concept) -> Section 2 (Who We Are & What We Do as Tech Logistics) -> Section 3 (Ecosystem & Platform OS) -> Section 4 (Mission & Scale)
 * - Strict Rule: NO PADDING, NO ROUNDED CARDS, NO BOXED CONTAINERS
 */
export default function OurStory() {
    // Standardized SVG Curves
    const BottomCurve = ({ fill }: { fill: string }) => (
        <div className="absolute bottom-[-1px] left-0 w-full leading-[0] z-20">
            <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-[60px] md:h-[100px] block" preserveAspectRatio="none">
                <path fill={fill} fillOpacity="1" d="M0,0L48,10C96,20,192,40,288,50C384,60,480,60,576,50C672,40,768,20,864,15C960,10,1056,20,1152,30C1248,40,1344,50,1392,55L1440,60L1440,100L1392,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
            </svg>
        </div>
    );

    return (
        <div className="min-h-screen bg-black font-sans selection:bg-white selection:text-black overflow-x-hidden relative">
            <Navbar />
            <PageSEO
                title="Our Story"
                description="How Muncheez became East Africa's hyper-local logistics engine, born in Nairobi's culinary underground."
                path="/company/story"
            />

            {/* SECTION 1: BLUE (#4A90E2) - THE ORIGIN & PROOF OF CONCEPT */}
            <section className="relative bg-[#4A90E2] text-white pt-40 pb-36 lg:pt-48 lg:pb-52 px-6 min-h-[92vh] flex flex-col justify-center">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container max-w-6xl mx-auto relative z-10">
                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/65 mb-6 block font-mono">
                            The Origin &bull; Muncheez Technologies
                        </span>
                        <h1 className="text-5xl sm:text-7xl md:text-8xl font-heading font-light tracking-tighter text-white leading-[0.92] mb-8">
                            A City of <span className="font-bold">Hidden Gems.</span>
                        </h1>
                        <p className="font-heading font-light text-2xl md:text-3xl text-white/95 leading-snug max-w-3xl mb-12">
                            It started with a simple realization: <strong className="font-semibold">Food is the ultimate stress test for last-mile logistics.</strong>
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 border-t border-white/20 pt-10 text-sm md:text-base font-light text-white/85 leading-relaxed">
                            <p>
                                The best <em>kuku choma</em> was not in a shiny shopping mall; it was tucked away in a backyard in Westlands. The most authentic sourdough was baking quietly in a micro-kitchen in Karen. Nairobi was bursting with merchant vitality, but legacy delivery platforms treated food like generic cargo, ignoring the craft behind it.
                            </p>
                            <p>
                                Moving temperature-sensitive meals through Nairobi's urban density demands sub-second dispatch algorithms, thermal preservation, and respect for the merchant. Mastering culinary delivery proved our architecture, laying the foundation for Muncheez Technologies Limited as an East African logistics and software company.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-white/20 mt-10 pt-8 items-center">
                            <p className="md:col-span-6 text-white font-medium text-sm md:text-base border-l-2 border-white/40 pl-5 italic">
                                "If you can master moving hot meals through Nairobi traffic with sub-minute precision, you can power urban logistics for everything."
                            </p>
                            <div className="md:col-span-3">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-white/60 block mb-1">Coverage Area</span>
                                <p className="text-base font-heading font-light text-white">Primary Urban Hubs</p>
                            </div>
                            <div className="md:col-span-3">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-white/60 block mb-1">Architecture</span>
                                <p className="text-base font-heading font-light text-white">Real-Time Dispatch AI</p>
                            </div>
                        </div>
                    </div>
                </div>

                <BottomCurve fill="#D4AF37" />
            </section>

            {/* SECTION 2: GOLD (#D4AF37) - WHO WE ARE */}
            <section className="relative bg-[#D4AF37] text-gray-900 py-32 lg:py-48 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-multiply" />

                <div className="container max-w-6xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end border-b border-gray-900/20 pb-12 mb-12">
                        <div className="lg:col-span-7">
                            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-900/55 mb-5 block font-mono">
                                Muncheez Technologies Limited &bull; The Company
                            </span>
                            <h2 className="text-5xl sm:text-6xl md:text-8xl font-heading font-light tracking-tighter text-gray-900 leading-[0.92]">
                                We Move <span className="font-bold">Cities.</span>
                            </h2>
                        </div>
                        <div className="lg:col-span-5">
                            <p className="font-heading font-light text-xl md:text-2xl text-gray-900 leading-snug">
                                Muncheez Technologies Limited is a <strong className="font-semibold">logistics and software company</strong> building the digital infrastructure that powers real-time urban commerce across East Africa.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                        <div className="space-y-3">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-900/55 block">01 &bull; The Engine</span>
                            <h3 className="text-2xl font-heading font-semibold text-gray-900">Built Underneath</h3>
                            <p className="text-sm md:text-base text-gray-900/80 font-light leading-relaxed">
                                We are more than a marketplace. Our platform connects merchants, consumers, and courier fleets through one intelligent network: dispatching orders in real time, clearing payments automatically, and coordinating fleets without manual calls.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-900/55 block">02 &bull; Beyond Food</span>
                            <h3 className="text-2xl font-heading font-semibold text-gray-900">Multi-Vertical Rails</h3>
                            <p className="text-sm md:text-base text-gray-900/80 font-light leading-relaxed">
                                What started as culinary delivery now powers groceries, pharmacy, retail, and broader software systems. Our engineering is built to scale across industries wherever real-time coordination matters.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-900/55 block">03 &bull; Nairobi, Kenya &bull; Est. 2026</span>
                            <h3 className="text-2xl font-heading font-semibold text-gray-900">The Next Decade</h3>
                            <p className="text-gray-900 font-medium text-sm md:text-base border-l-2 border-gray-900/40 pl-5 py-1 italic leading-relaxed">
                                "We are building the infrastructure layer that East Africa's urban commerce and modern software will run on for the next decade."
                            </p>
                        </div>
                    </div>
                </div>

                <BottomCurve fill="#00A082" />
            </section>

            {/* SECTION 3: GREEN (#00A082) - THE ECOSYSTEM & URBAN OPERATING SYSTEM */}
            <section className="relative bg-[#00A082] text-white py-32 lg:py-48 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container max-w-6xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
                        <div className="lg:col-span-7">
                            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/60 mb-5 block font-mono">
                                Ecosystem Architecture
                            </span>
                            <h2 className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-[0.95]">
                                The Urban Commerce <br />
                                <span className="font-light italic font-serif text-white/90">Operating System.</span>
                            </h2>
                        </div>
                        <div className="lg:col-span-5">
                            <p className="text-base md:text-lg text-white/85 font-light leading-relaxed">
                                Muncheez operates as a synchronized three-sided network engineered to create sustainable economic value for city consumers, merchant partners, and courier operators.
                            </p>
                        </div>
                    </div>

                    {/* Unboxed Editorial Ledger Rows (NO PADDING CARDS) */}
                    <div className="border-t border-b border-white/20 divide-y divide-white/20 text-left">
                        <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                            <span className="lg:col-span-3 text-xs font-mono uppercase tracking-widest text-white/65">
                                Pillar 01 &bull; Consumers
                            </span>
                            <h3 className="lg:col-span-4 text-3xl font-heading font-light text-white">
                                Frictionless Experience
                            </h3>
                            <div className="lg:col-span-5 space-y-3">
                                <p className="text-sm md:text-base text-white/85 font-light leading-relaxed">
                                    Single-tap M-Pesa checkout, multi-department store discovery, live route telemetry, and guaranteed sub-30 minute delivery SLAs.
                                </p>
                                <p className="text-xs font-mono text-white/70">
                                    Instant One-Tap Checkout &bull; Real-Time Route Telemetry
                                </p>
                            </div>
                        </div>

                        <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                            <span className="lg:col-span-3 text-xs font-mono uppercase tracking-widest text-white/65">
                                Pillar 02 &bull; Merchants
                            </span>
                            <h3 className="lg:col-span-4 text-3xl font-heading font-light text-white">
                                Merchant Terminals
                            </h3>
                            <div className="lg:col-span-5 space-y-3">
                                <p className="text-sm md:text-base text-white/85 font-light leading-relaxed">
                                    Real-time Order Display Terminals, live inventory control, automated financial ledgers, and fair partner commissions.
                                </p>
                                <p className="text-xs font-mono text-white/70">
                                    Kitchen &amp; Store Dispatch Systems &bull; Transparent Revenue Analytics
                                </p>
                            </div>
                        </div>

                        <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                            <span className="lg:col-span-3 text-xs font-mono uppercase tracking-widest text-white/65">
                                Pillar 03 &bull; Fleet Navigators
                            </span>
                            <h3 className="lg:col-span-4 text-3xl font-heading font-light text-white">
                                Courier Network
                            </h3>
                            <div className="lg:col-span-5 space-y-3">
                                <p className="text-sm md:text-base text-white/85 font-light leading-relaxed">
                                    Mobile fleet operating app, automated batch routing, instant digital wallet payouts, rider safety telematics, and career dignity.
                                </p>
                                <p className="text-xs font-mono text-white/70">
                                    Instant Wallet Payouts &bull; Telematics &amp; Safety Support
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <BottomCurve fill="#4A90E2" />
            </section>

            {/* SECTION 4: BLUE (#4A90E2) - MISSION, SCALE & CORPORATE SIGNATURE */}
            <section className="relative bg-[#4A90E2] text-white py-32 lg:py-48 px-6">
                <div className="absolute inset-0 z-[5] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay" />

                <div className="container max-w-5xl mx-auto relative z-10 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/70 mb-6 block font-mono">
                        Our Mission &amp; Vision
                    </span>
                    <h2 className="text-5xl md:text-8xl font-heading font-light tracking-tight text-white mb-8 leading-[0.95]">
                        Engineering the Future of <br />
                        <span className="font-bold text-white">East African Logistics.</span>
                    </h2>
                    <p className="text-lg md:text-xl font-light text-white/90 leading-relaxed max-w-3xl mx-auto mb-16">
                        Muncheez Technologies Limited is expanding its urban logistics and software network across major commercial corridors. We build the physical and digital infrastructure that empowers local businesses to scale, riders to thrive, and urban dwellers to access instant friction-free delivery.
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 border-t border-white/20 pt-16">
                        <p className="font-heading font-bold text-2xl tracking-widest uppercase text-white">
                            Muncheez Technologies Limited<span className="text-[#D4AF37]">.</span>
                        </p>
                        <span className="text-xs font-mono tracking-widest text-white/70 uppercase">
                            Nairobi, Kenya &bull; Reg No. CPR/2026/MUNCHEEZ &bull; Urban Logistics Infrastructure
                        </span>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

