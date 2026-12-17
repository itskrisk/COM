import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Cookie, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCookieConsent } from '../../../hooks/useCookieConsent';
import { CookieConsentPreferences } from '../../../lib/cookieService';

export type CookiePreferences = CookieConsentPreferences;

interface CookieModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CookieModal({ isOpen, onClose }: CookieModalProps) {
    const { preferences, savePreferences, acceptAll, rejectOptional } = useCookieConsent();
    const [localState, setLocalState] = useState({
        analytics: preferences.analytics,
        personalization: preferences.personalization,
        marketing: preferences.marketing,
    });
    const [savedSuccess, setSavedSuccess] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setLocalState({
                analytics: preferences.analytics,
                personalization: preferences.personalization,
                marketing: preferences.marketing,
            });
        }
    }, [isOpen, preferences]);

    const handleSave = () => {
        savePreferences(localState);
        setSavedSuccess(true);
        setTimeout(() => {
            setSavedSuccess(false);
            onClose();
        }, 650);
    };

    const handleAcceptAll = () => {
        acceptAll();
        setSavedSuccess(true);
        setTimeout(() => {
            setSavedSuccess(false);
            onClose();
        }, 650);
    };

    const handleRejectOptional = () => {
        rejectOptional();
        setSavedSuccess(true);
        setTimeout(() => {
            setSavedSuccess(false);
            onClose();
        }, 650);
    };

    const toggle = (key: 'analytics' | 'personalization' | 'marketing') => {
        setLocalState(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const optionalCategories: Array<{
        key: 'analytics' | 'personalization' | 'marketing';
        num: string;
        title: string;
        description: string;
    }> = [
        {
            key: 'analytics',
            num: '02',
            title: 'Performance & Analytics',
            description: 'Anonymized telemetry to measure storefront speed and service reliability.',
        },
        {
            key: 'personalization',
            num: '03',
            title: 'Neighborhood & Personalization',
            description: 'Remembers your Nairobi delivery sector across visits instead of resetting.',
        },
        {
            key: 'marketing',
            num: '04',
            title: 'Promotions & Vouchers',
            description: 'Curated partner offers and voucher notifications.',
        },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[1020] flex items-center justify-center p-4 text-neutral-900">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.98, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: 12 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-xl bg-white border-t-2 border-t-[#4A90E2] border-b border-neutral-200 shadow-2xl"
                    >
                        {/* Header */}
                        <div className="px-6 sm:px-8 pt-7 pb-6 border-b border-neutral-100 flex items-start justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Cookie size={14} className="text-[#4A90E2]" />
                                    <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#4A90E2] font-bold">
                                        Privacy &amp; Consent · Kenya DPA 2019
                                    </span>
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-heading font-light tracking-tight text-neutral-900">
                                    Cookie Preferences<span className="text-[#4A90E2] font-bold">.</span>
                                </h3>
                                <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                                    Control how Muncheez stores preferences on your device.{' '}
                                    <Link
                                        to="/cookies"
                                        onClick={onClose}
                                        className="text-neutral-900 underline underline-offset-4 hover:text-[#4A90E2] transition-colors"
                                    >
                                        Read Policy
                                    </Link>
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="text-neutral-400 hover:text-neutral-900 transition-colors p-1 cursor-pointer"
                                aria-label="Close"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="px-6 sm:px-8 py-6">
                            {savedSuccess ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="py-14 text-center space-y-3"
                                >
                                    <div className="w-11 h-11 rounded-full border border-[#00A082] bg-[#00A082]/10 flex items-center justify-center mx-auto text-[#00A082]">
                                        <Check size={20} />
                                    </div>
                                    <h4 className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-900 font-bold">
                                        Preferences Saved
                                    </h4>
                                    <p className="text-xs text-neutral-500">
                                        Your privacy choices are active.
                                    </p>
                                </motion.div>
                            ) : (
                                <>
                                    <div className="divide-y divide-neutral-100 mb-8">
                                        {/* 01 Strictly Necessary */}
                                        <div className="py-4 flex items-center justify-between gap-4">
                                            <div className="flex items-start gap-3.5">
                                                <span className="text-[10px] font-mono text-neutral-300 mt-1 shrink-0">01</span>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-heading font-medium text-neutral-900">
                                                            Strictly Necessary
                                                        </span>
                                                        <Lock size={12} className="text-[#4A90E2]" />
                                                    </div>
                                                    <p className="text-xs text-neutral-500 leading-relaxed mt-0.5">
                                                        Authentication sessions, cart checkout, and payment security. Always active.
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="text-[10px] font-mono uppercase text-[#00A082] font-bold tracking-[0.18em] shrink-0">
                                                Always On
                                            </span>
                                        </div>

                                        {/* 02–04 Optional Categories */}
                                        {optionalCategories.map((cat) => {
                                            const enabled = localState[cat.key];
                                            return (
                                                <div key={cat.key} className="py-4 flex items-center justify-between gap-4">
                                                    <div className="flex items-start gap-3.5">
                                                        <span className="text-[10px] font-mono text-neutral-300 mt-1 shrink-0">
                                                            {cat.num}
                                                        </span>
                                                        <div>
                                                            <span className="text-sm font-heading font-medium text-neutral-900 block">
                                                                {cat.title}
                                                            </span>
                                                            <p className="text-xs text-neutral-500 leading-relaxed mt-0.5">
                                                                {cat.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        role="switch"
                                                        aria-checked={enabled}
                                                        aria-label={`Toggle ${cat.title}`}
                                                        onClick={() => toggle(cat.key)}
                                                        className={`w-11 h-6 rounded-full transition-colors duration-300 relative shrink-0 cursor-pointer ${
                                                            enabled
                                                                ? 'bg-[#00A082]'
                                                                : 'bg-neutral-200 hover:bg-neutral-300'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`block w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${
                                                                enabled ? 'translate-x-6' : 'translate-x-1'
                                                            }`}
                                                        />
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Clean Editorial Actions */}
                                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-5 border-t border-neutral-100 font-mono text-[11px] uppercase tracking-[0.18em]">
                                        <button
                                            type="button"
                                            onClick={handleRejectOptional}
                                            className="text-neutral-400 hover:text-neutral-900 text-left transition-colors cursor-pointer py-1"
                                        >
                                            Reject Optional
                                        </button>
                                        <div className="flex items-center justify-end gap-6">
                                            <button
                                                type="button"
                                                onClick={handleSave}
                                                className="text-neutral-700 hover:text-[#4A90E2] border-b border-neutral-300 hover:border-[#4A90E2] pb-0.5 transition-colors cursor-pointer"
                                            >
                                                Save Current
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleAcceptAll}
                                                className="px-5 py-2.5 bg-[#4A90E2] text-white hover:bg-[#3a7bc8] transition-colors cursor-pointer"
                                            >
                                                Accept All
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
