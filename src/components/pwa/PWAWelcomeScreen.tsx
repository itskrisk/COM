import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'muncheez_pwa_welcomed';

/**
 * PWA-only Launch Welcome Screen
 * - Plays once per standalone PWA launch.
 * - Pure white (#FFFFFF) canvas, black (#000000) "Muncheez" text, blue (#4A90E2) dot.
 * - Stage 1: "M  u  n  c  h  e  e  z  ." drops onto the white screen spread wide.
 * - Stage 2: Smoothly squeezes together into the tight "Muncheez." wordmark.
 * - Stage 3: Clean fade into the storefront (~2.25s total).
 */
export default function PWAWelcomeScreen({ isStandalone }: { isStandalone: boolean }) {
    const [visible, setVisible] = useState<boolean>(() => {
        if (!isStandalone || typeof window === 'undefined') return false;
        try {
            return sessionStorage.getItem(SESSION_KEY) !== '1';
        } catch {
            return true;
        }
    });

    useEffect(() => {
        if (!isStandalone) return;
        try {
            if (sessionStorage.getItem(SESSION_KEY) === '1') {
                setVisible(false);
                return;
            }
            sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
            // ignore storage errors
        }

        setVisible(true);
        const timer = setTimeout(() => {
            setVisible(false);
        }, 1850);

        return () => clearTimeout(timer);
    }, [isStandalone]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-[100000] bg-white flex items-center justify-center select-none pointer-events-auto px-6"
                >
                    <motion.div
                        initial={{ opacity: 0, y: -18, letterSpacing: '0.32em' }}
                        animate={{
                            opacity: [0, 1, 1],
                            y: [-18, 0, 0],
                            letterSpacing: ['0.32em', '0.32em', '-0.04em'],
                        }}
                        transition={{
                            duration: 1.25,
                            times: [0, 0.42, 1],
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-black whitespace-nowrap flex items-baseline"
                    >
                        <span>Muncheez</span>
                        <motion.span
                            initial={{ scale: 0.8 }}
                            animate={{ scale: [0.8, 1, 1.2, 1] }}
                            transition={{
                                duration: 1.25,
                                times: [0, 0.45, 0.85, 1],
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="text-[#4A90E2] inline-block"
                        >
                            .
                        </motion.span>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
