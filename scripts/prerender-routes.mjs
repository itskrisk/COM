/**
 * Post-build route metadata prerenderer (zero visual flash).
 *
 * Generates dist/<route>/index.html for every public route with its own
 * <title>, <meta name="description">, <link rel="canonical">, og:*, and twitter:* tags,
 * while keeping <div id="root"></div> clean so React mounts seamlessly with zero flash.
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { ROOT } from './sitemap-lib.mjs';
import { SITE_URL } from './sitemap.config.mjs';

const DIST_DIR = resolve(ROOT, 'dist');
const BASE_HTML_PATH = resolve(DIST_DIR, 'index.html');

const ROUTES = [
    {
        path: '/stores',
        title: 'Explore Nairobi Stores | Muncheez',
        description: 'Browse restaurants, supermarkets, mama mboga stalls, bakeries, and pharmacies across Nairobi. Order online with fast delivery and M-Pesa.',
    },
    {
        path: '/company/corporate',
        title: 'Muncheez Technologies Limited | Muncheez',
        description: 'Muncheez Technologies Limited is a Kenyan logistics and software engineering company building modern technology and urban fulfillment systems.',
    },
    {
        path: '/company/story',
        title: 'Our Story | Muncheez',
        description: 'How Muncheez became East Africa’s hyper-local logistics engine, born in Nairobi’s culinary underground.',
    },
    {
        path: '/company/team',
        title: 'Leadership & Team | Muncheez',
        description: 'Meet the builders, engineers, and city operators behind Muncheez Technologies Limited in Nairobi, Kenya.',
    },
    {
        path: '/company/careers',
        title: 'Careers | Muncheez',
        description: 'Join Muncheez Technologies Limited in Nairobi across software engineering, product design, and city logistics operations.',
    },
    {
        path: '/company/news',
        title: 'Newsroom | Muncheez',
        description: 'Official announcements, press releases, and media contacts for Muncheez Technologies Limited.',
    },
    {
        path: '/company/news/press-releases',
        title: 'Press Releases | Muncheez',
        description: 'Official press releases and company announcements from Muncheez Technologies Limited.',
    },
    {
        path: '/company/news/media-kit',
        title: 'Brand & Media Kit | Muncheez',
        description: 'Official Muncheez logos, brand guidelines, and press resources.',
    },
    {
        path: '/company/news/corporate',
        title: 'Corporate Information | Muncheez',
        description: 'Legal identity, registration details, and operating profile for Muncheez Technologies Limited.',
    },
    {
        path: '/company/investors',
        title: 'Investor Relations | Muncheez',
        description: 'Company thesis, network economics, and strategic growth roadmap for Muncheez Technologies Limited.',
    },
    {
        path: '/help',
        title: 'Help Center | Muncheez',
        description: 'Get help with Muncheez orders, live delivery tracking, M-Pesa payments, and customer support in Nairobi.',
    },
    {
        path: '/help/faq',
        title: 'Frequently Asked Questions | Muncheez',
        description: 'Answers to common questions about ordering, Nairobi delivery zones, M-Pesa checkout, and refunds on Muncheez.',
    },
    {
        path: '/contact',
        title: 'Contact Us | Muncheez',
        description: 'Contact Muncheez customer support, merchant partnerships, or corporate operations in Nairobi, Kenya.',
    },
    {
        path: '/terms',
        title: 'Terms of Service | Muncheez',
        description: 'Terms of Service, Merchant Marketplace SLA, and Independent Courier Agreement for Muncheez Technologies Limited.',
    },
    {
        path: '/privacy',
        title: 'Privacy Policy | Muncheez',
        description: 'How Muncheez Technologies Limited collects, protects, and processes personal data under the Kenya Data Protection Act, 2019.',
    },
    {
        path: '/cookies',
        title: 'Cookie Policy | Muncheez',
        description: 'How Muncheez uses essential, performance, and preference cookies across Nairobi.',
    },
    {
        path: '/waitlist',
        title: 'Join the Waitlist | Muncheez',
        description: 'Request early access to new Nairobi delivery zones and Muncheez platform features.',
    },
    {
        path: '/merchant/signup',
        title: 'Partner With Muncheez | Merchant Signup',
        description: 'Onboard your restaurant, supermarket, bakery, or pharmacy onto Muncheez for real-time dispatch and M-Pesa payouts.',
    },
    {
        path: '/rider/signup',
        title: 'Ride With Muncheez | Courier Signup',
        description: 'Join the Muncheez courier network in Nairobi and earn on your own schedule with instant wallet payouts.',
    },
];

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderRouteHtml(baseHtml, route) {
    const url = `${SITE_URL}${route.path}`;
    const t = escapeHtml(route.title);
    const d = escapeHtml(route.description);

    return baseHtml
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
        .replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${t}" />`)
        .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${d}" />`)
        .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
        .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
        .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${t}" />`)
        .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${d}" />`)
        .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${url}" />`)
        .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${t}" />`)
        .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${d}" />`);
}

function main() {
    const baseHtml = readFileSync(BASE_HTML_PATH, 'utf8');
    let count = 0;

    for (const route of ROUTES) {
        const rel = route.path.replace(/^\//, '');
        const outFile = resolve(DIST_DIR, rel, 'index.html');
        mkdirSync(dirname(outFile), { recursive: true });
        writeFileSync(outFile, renderRouteHtml(baseHtml, route), 'utf8');
        count++;
    }

    console.log(`Prerendered ${count} static route HTML files in dist/ (zero-flash).`);
}

main();
