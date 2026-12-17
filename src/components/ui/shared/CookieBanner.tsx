import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from 'lucide-react';
import { Link } from 'react-router-dom';
import CookieModal from './CookieModal';
import { useCookieConsent } from '../../../hooks/useCookieConsent';

export default function CookieBanner() {
    const { hasChosen, acceptAll, rejectOptional } = useCookieConsent();
    const [isVisible, setIsVisible] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (!hasChosen) {
            const timer = setTimeout(() => setIsVisible(true), 1200);
            return () => clearTimeout(timer);
        } else {
            setIsVisible(false);
        }
    }, [hasChosen]);

    const handleAcceptAll = () => {
        acceptAll();
        setIsVisible(false);
    };

    const handleRejectOptional = () => {
        rejectOptional();
        setIsVisible(false);
    };

    if (!isVisible && !isModalOpen) return null;

    return (
        <>
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-0 inset-x-0 z-[60] bg-white/95 backdrop-blur-md border-t-2 border-t-[#4A90E2] text-neutral-900 shadow-lg"
                    >
                        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start sm:items-center gap-3 text-xs text-neutral-600 font-sans tracking-tight">
                                <Cookie size={15} className="text-[#4A90E2] shrink-0 mt-0.5 sm:mt-0" />
                                <span>
                                    Muncheez uses cookies to deliver a fast, secure shopping experience across Nairobi in compliance with Kenya DPA 2019.{' '}
                                    <Link
                                        to="/cookies"
                                        className="text-neutral-900 underline underline-offset-4 hover:text-[#4A90E2] transition-colors"
                                    >
                                        Cookie Policy
                                    </Link>
                                </span>
                            </div>

                            <div className="flex items-center gap-5 text-[11px] font-mono uppercase tracking-[0.16em] shrink-0 self-end sm:self-auto">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(true)}
                                    className="text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
                                >
                                    Preferences
                                </button>
                                <button
                                    type="button"
                                    onClick={handleRejectOptional}
                                    className="text-neutral-700 hover:text-[#4A90E2] border-b border-neutral-300 hover:border-[#4A90E2] pb-0.5 transition-colors cursor-pointer"
                                >
                                    Reject Optional
                                </button>
                                <button
                                    type="button"
                                    onClick={handleAcceptAll}
                                    className="px-4 py-2 bg-[#4A90E2] text-white hover:bg-[#3a7bc8] transition-colors cursor-pointer"
                                >
                                    Accept All
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <CookieModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    if (hasChosen) {
                        setIsVisible(false);
                    }
                }}
            />
        </>
    );
}
