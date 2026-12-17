import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Share, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { useAuth } from '../../context/AuthContext';
import PWAWelcomeScreen from './PWAWelcomeScreen';

/**
 * Customer-only PWA shell enhancements:
 * - Mounted exclusively inside CustomerLayout (never rendered for Rider, Merchant, or Admin).
 * - Unboxed editorial design (no rounded card boxes or container padding).
 * - Displays an offline status hairline bar when disconnected.
 * - Prompts unauthenticated Customer PWA users to Sign In / Sign Up if not signed in.
 * - Displays an unobtrusive bottom install strip in mobile/desktop browsers when not installed.
 */
export default function CustomerPWAShell() {
    const location = useLocation();
    const { user, loading: authLoading } = useAuth();
    const {
        canInstallPrompt,
        isIOSSafari,
        isMobileDevice,
        isStandalone,
        isOnline,
        isDismissed,
        promptInstall,
        dismiss,
    } = usePWAInstall();
    const [showIOSGuide, setShowIOSGuide] = useState(false);
    const [authPromptDismissed, setAuthPromptDismissed] = useState(false);

    // Never interrupt active checkout, live order tracking, or auth screens
    const isTransactionalRoute =
        location.pathname.startsWith('/checkout') ||
        location.pathname.startsWith('/order/');
    const isAuthRoute =
        location.pathname.startsWith('/login') ||
        location.pathname.startsWith('/signup') ||
        location.pathname.startsWith('/auth/');

    const isMobilePWA = isStandalone && isMobileDevice;

    const showInstallStrip =
        isMobileDevice &&
        !isStandalone &&
        !isDismissed &&
        !isTransactionalRoute &&
        (canInstallPrompt || isIOSSafari);

    const showCustomerAuthPrompt =
        isMobilePWA &&
        !authLoading &&
        !user &&
        !authPromptDismissed &&
        !isTransactionalRoute &&
        !isAuthRoute;

    return (
        <>
            {/* PWA-Only Launch Welcome Animation (Mobile/Tablet Standalone Only) */}
            <PWAWelcomeScreen isStandalone={isMobilePWA} />

            {/* Offline Status Hairline Bar */}
            <AnimatePresence>
                {!isOnline && (
                    <motion.div
                        initial={{ y: -40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed top-0 left-0 right-0 z-[99998] bg-black/95 text-[#D4AF37] border-b border-[#D4AF37]/40 px-6 py-2.5 flex items-center justify-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.25em] backdrop-blur-xl"
                    >
                        <WifiOff size={13} />
                        <span>Offline — Reconnecting to Muncheez</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Unboxed Customer Sign In / Sign Up Prompt (Inside Installed PWA When Signed Out) */}
            <AnimatePresence>
                {showCustomerAuthPrompt && (
                    <motion.div
                        initial={{ y: 80, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 80, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-0 left-0 right-0 z-[9990] bg-black/95 text-white border-t border-white/15 backdrop-blur-2xl px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
                    >
                        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                            <div className="min-w-0">
                                <p className="text-sm font-heading font-semibold tracking-tight text-white">
                                    Welcome to Muncheez<span className="text-[#D4AF37]">.</span>
                                </p>
                                <p className="text-xs font-light text-white/65">
                                    Sign in or create a customer account to order &amp; track deliveries.
                                </p>
                            </div>

                            <div className="flex items-center gap-5 shrink-0">
                                <Link
                                    to="/login"
                                    className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-white border-b border-white/50 pb-0.5 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
                                >
                                    Sign In <ArrowRight size={12} />
                                </Link>
                                <Link
                                    to="/signup"
                                    className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#D4AF37] border-b border-[#D4AF37] pb-0.5 hover:text-white hover:border-white transition-colors"
                                >
                                    Sign Up <ArrowRight size={12} />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setAuthPromptDismissed(true)}
                                    aria-label="Browse as guest"
                                    className="text-white/45 hover:text-white transition-colors cursor-pointer p-1"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Unboxed Customer Install Strip (Browser Only) */}
            <AnimatePresence>
                {showInstallStrip && (
                    <motion.div
                        initial={{ y: 80, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 80, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-0 left-0 right-0 z-[9990] bg-black/95 text-white border-t border-white/15 backdrop-blur-2xl px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
                    >
                        <div className="max-w-7xl mx-auto flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-4 min-w-0">
                                    <img
                                        src="/android-chrome-192x192.png"
                                        alt="Muncheez"
                                        className="w-9 h-9 rounded-full shrink-0"
                                    />
                                    <div className="min-w-0">
                                        <p className="text-sm font-heading font-semibold tracking-tight text-white truncate">
                                            Muncheez<span className="text-[#D4AF37]">.</span> App
                                        </p>
                                        <p className="text-xs font-light text-white/65 truncate">
                                            Instant storefront launch &amp; live delivery tracking
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-5 shrink-0">
                                    {canInstallPrompt ? (
                                        <button
                                            type="button"
                                            onClick={() => void promptInstall()}
                                            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#D4AF37] border-b border-[#D4AF37] pb-0.5 hover:text-white hover:border-white transition-colors cursor-pointer"
                                        >
                                            Install <ArrowRight size={12} />
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setShowIOSGuide((prev) => !prev)}
                                            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#D4AF37] border-b border-[#D4AF37] pb-0.5 hover:text-white hover:border-white transition-colors cursor-pointer"
                                        >
                                            {showIOSGuide ? 'Hide' : 'Add to Home'} <ArrowRight size={12} />
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        onClick={dismiss}
                                        aria-label="Dismiss install prompt"
                                        className="text-white/45 hover:text-white transition-colors cursor-pointer p-1"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Inline iOS Safari Instructions (unboxed) */}
                            <AnimatePresence>
                                {showIOSGuide && isIOSSafari && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="overflow-hidden border-t border-white/10 pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-light text-white/80"
                                    >
                                        <span className="inline-flex items-center gap-1.5">
                                            1. Tap <Share size={13} className="text-[#D4AF37]" /> <strong className="font-medium text-white">Share</strong> in Safari
                                        </span>
                                        <span>
                                            2. Tap <strong className="font-medium text-white">Add to Home Screen</strong>
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
