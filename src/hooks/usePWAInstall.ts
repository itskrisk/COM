import { useState, useEffect, useCallback } from 'react';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'muncheez_pwa_install_dismissed_at';
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function detectStandalone(): boolean {
    if (typeof window === 'undefined') return false;
    const nav = window.navigator as Navigator & { standalone?: boolean };
    return (
        window.matchMedia('(display-mode: standalone)').matches ||
        nav.standalone === true
    );
}

function detectIOSSafari(): boolean {
    if (typeof window === 'undefined') return false;
    const ua = window.navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
    return isIOS && isSafari;
}

function detectMobileOrTablet(): boolean {
    if (typeof window === 'undefined') return false;
    const ua = window.navigator.userAgent;
    const hasTouch = (navigator.maxTouchPoints > 0) || ('ontouchstart' in window);
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return isMobileUA || (hasTouch && window.innerWidth < 1024);
}

export function usePWAInstall() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [isStandalone, setIsStandalone] = useState<boolean>(detectStandalone);
    const [isOnline, setIsOnline] = useState<boolean>(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
    const [isDismissed, setIsDismissed] = useState<boolean>(() => {
        try {
            const raw = localStorage.getItem(DISMISS_KEY);
            if (!raw) return false;
            return Date.now() - Number(raw) < DISMISS_COOLDOWN_MS;
        } catch {
            return false;
        }
    });

    const isIOSSafari = detectIOSSafari();
    const isMobileDevice = detectMobileOrTablet();

    useEffect(() => {
        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e as BeforeInstallPromptEvent);
        };

        const handleAppInstalled = () => {
            setIsStandalone(true);
            setDeferredPrompt(null);
        };

        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        const media = window.matchMedia('(display-mode: standalone)');
        const handleDisplayChange = () => setIsStandalone(detectStandalone());

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        window.addEventListener('appinstalled', handleAppInstalled);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        media.addEventListener('change', handleDisplayChange);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
            window.removeEventListener('appinstalled', handleAppInstalled);
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
            media.removeEventListener('change', handleDisplayChange);
        };
    }, []);

    const promptInstall = useCallback(async () => {
        if (!deferredPrompt) return false;
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        setDeferredPrompt(null);
        if (choice.outcome === 'accepted') {
            setIsStandalone(true);
            return true;
        }
        return false;
    }, [deferredPrompt]);

    const dismiss = useCallback(() => {
        setIsDismissed(true);
        try {
            localStorage.setItem(DISMISS_KEY, String(Date.now()));
        } catch {
            // ignore storage errors
        }
    }, []);

    return {
        canInstallPrompt: Boolean(deferredPrompt),
        isIOSSafari,
        isMobileDevice,
        isStandalone,
        isOnline,
        isDismissed,
        promptInstall,
        dismiss,
    };
}
