import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ConsentGate.css';

interface ConsentGateProps {
    onConsent: () => void;
}

const features = [
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        label: '100% Private',
        desc: 'Your face is never uploaded or stored anywhere.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
            </svg>
        ),
        label: 'On-Device AI',
        desc: 'TensorFlow.js inference runs entirely in your browser.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
            </svg>
        ),
        label: 'Real-Time',
        desc: 'UI adapts within seconds of an expression change.',
    },
];

export function ConsentGate({ onConsent }: ConsentGateProps) {
    return (
        <div className="cg-root">
            {/* Ambient orbs */}
            <div className="cg-orb cg-orb-1" />
            <div className="cg-orb cg-orb-2" />
            <div className="cg-orb cg-orb-3" />

            {/* Grid overlay */}
            <div className="cg-grid" />

            <motion.div
                className="cg-card"
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Top badge */}
                <motion.div
                    className="cg-badge"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                >
                    <span className="cg-badge-dot" />
                    Emotion-Adaptive UI
                </motion.div>

                {/* Title */}
                <motion.h1
                    className="cg-title"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.6 }}
                >
                    Your face.
                    <br />
                    <span className="cg-title-accent">Your interface.</span>
                </motion.h1>

                <motion.p
                    className="cg-desc"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                >
                    A real-time UI that detects your emotion and transforms its entire design — colors, fonts, layout, and atmosphere — to match how you feel, all in your browser.
                </motion.p>

                {/* Feature pills */}
                <motion.div
                    className="cg-features"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                >
                    {features.map((f, i) => (
                        <motion.div
                            key={f.label}
                            className="cg-feature"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + i * 0.08 }}
                        >
                            <span className="cg-feature-icon">{f.icon}</span>
                            <div>
                                <div className="cg-feature-label">{f.label}</div>
                                <div className="cg-feature-desc">{f.desc}</div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Privacy strip */}
                <motion.div
                    className="cg-privacy"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.85 }}
                >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5L12 1z" />
                    </svg>
                    Zero network requests after load · No data ever leaves this page
                </motion.div>

                {/* CTA */}
                <motion.button
                    id="consent-cta-btn"
                    className="cg-cta"
                    onClick={onConsent}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75, duration: 0.5 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 7l-7 5 7 5V7z" />
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                    Enable Camera &amp; Begin
                    <span className="cg-cta-arrow">→</span>
                </motion.button>

                <motion.p
                    className="cg-footnote"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.95 }}
                >
                    No camera? You can manually control the emotion theme after loading.
                </motion.p>
            </motion.div>

            {/* Floating emotion pills */}
            {['happy', 'surprised', 'sad', 'neutral', 'angry', 'fearful'].map((e, i) => (
                <motion.div
                    key={e}
                    className={`cg-floating-pill cg-pill-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: [0, 0.7, 0.4, 0.7], y: [20, 0, -8, 0] }}
                    transition={{
                        delay: 1 + i * 0.15,
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                >
                    {e}
                </motion.div>
            ))}
        </div>
    );
}
