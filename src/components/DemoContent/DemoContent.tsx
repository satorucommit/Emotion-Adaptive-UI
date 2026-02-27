import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { useEmotion } from '../../hooks/useEmotion';
import './DemoContent.css';

const EMOTION_BLURBS: Record<string, { headline: string; sub: string }> = {
    happy: { headline: 'Radiating Joy ✨', sub: 'Warm, bright, expansive. The world feels open.' },
    sad: { headline: 'In Quiet Reflection', sub: 'Still and contemplative. The interface softens with you.' },
    angry: { headline: 'Intensity Detected', sub: 'High contrast, bold edges. Your energy is matched.' },
    fearful: { headline: 'On Edge', sub: 'Cold and careful. Minimal noise, maximum focus.' },
    surprised: { headline: 'Whoa! 🚀', sub: 'Electric and expansive. Something amazing just happened.' },
    disgusted: { headline: 'Earthbound', sub: 'Grounded, muted. The UI retreats with you.' },
    neutral: { headline: 'Balanced & Clear', sub: 'Clean defaults. Ready for whatever comes next.' },
};

const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const cards = [
    { icon: '🔍', title: 'Face Detection', body: 'Tiny Face Detector model (193KB) runs at 2–3 fps, finding your face in the video stream with TensorFlow.js WASM backend.' },
    { icon: '🧠', title: 'Expression Classification', body: 'FaceExpressionNet maps 68 facial landmarks to 7 emotion classes with softmax probabilities summing to 1.0.' },
    { icon: '🔄', title: 'Rolling Average', body: '5-frame circular buffer smooths out noise from micro-expressions and detection jitter, keeping the UI stable.' },
    { icon: '🎨', title: 'Theme Engine', body: '7 fully distinct themes with unique fonts, palettes, and layout densities — each selected by your dominant emotion.' },
    { icon: '⚡', title: 'Framer Motion', body: 'All transitions are hardware-accelerated CSS transforms driven by Motion spring physics for silky 60fps animation.' },
    { icon: '🔒', title: 'Zero Telemetry', body: 'No analytics, no API calls. After the initial page load, DevTools Network tab stays completely empty.' },
];

export function DemoContent() {
    const theme = useTheme();
    const { dominantEmotion } = useEmotion();
    const blurb = EMOTION_BLURBS[dominantEmotion] ?? EMOTION_BLURBS.neutral;

    return (
        <motion.div
            className="dc-wrapper"
            variants={container}
            initial="hidden"
            animate="show"
            style={{ gridColumn: '1 / -1' }}
        >
            {/* ── HERO ── */}
            <motion.section
                variants={fadeUp}
                className="dc-hero"
                style={{
                    '--hero-border': `${theme.primary}30`,
                    '--hero-bg': theme.surface,
                    '--hero-shadow': `0 0 0 1px ${theme.primary}18, 0 20px 60px ${theme.shadowColor}`,
                    borderRadius: theme.borderRadius,
                } as React.CSSProperties}
            >
                {/* Mood tag */}
                <motion.div
                    key={dominantEmotion + '-tag'}
                    className="dc-mood-tag"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    style={{
                        background: `${theme.primary}18`,
                        border: `1px solid ${theme.primary}35`,
                        color: theme.primary,
                    }}
                >
                    <span
                        className="dc-mood-dot"
                        style={{ background: theme.primary, boxShadow: `0 0 8px ${theme.primary}` }}
                    />
                    {dominantEmotion.toUpperCase()}
                </motion.div>

                {/* Headline */}
                <motion.h1
                    key={dominantEmotion + '-h1'}
                    className="dc-hero-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ color: theme.text }}
                >
                    {blurb.headline}
                </motion.h1>

                <motion.p
                    key={dominantEmotion + '-sub'}
                    className="dc-hero-sub"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    style={{ color: `${theme.text}88` }}
                >
                    {blurb.sub}
                </motion.p>

                {/* Metric strip */}
                <div className="dc-metrics">
                    {[
                        { v: '7', l: 'Emotions' },
                        { v: '400ms', l: 'Poll Rate' },
                        { v: '5×', l: 'Smoothing' },
                        { v: '0', l: 'API Calls' },
                    ].map(({ v, l }) => (
                        <motion.div
                            key={l}
                            className="dc-metric"
                            style={{
                                background: `${theme.primary}0F`,
                                border: `1px solid ${theme.primary}20`,
                                borderRadius: theme.borderRadius,
                            }}
                        >
                            <div className="dc-metric-val" style={{ color: theme.primary }}>{v}</div>
                            <div className="dc-metric-label" style={{ color: `${theme.text}55` }}>{l}</div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA row */}
                <div className="dc-actions">
                    <motion.button
                        className="dc-btn-primary"
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                            background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                            borderRadius: theme.borderRadius,
                            boxShadow: `0 8px 32px ${theme.shadowColor}`,
                            fontFamily: theme.fontFamily,
                        }}
                    >
                        Explore Themes
                    </motion.button>
                    <motion.button
                        className="dc-btn-outline"
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                            border: `1.5px solid ${theme.primary}40`,
                            borderRadius: theme.borderRadius,
                            color: theme.primary,
                            fontFamily: theme.fontFamily,
                        }}
                    >
                        View Source ↗
                    </motion.button>
                </div>

                {/* Decorative gradient bar */}
                <motion.div
                    className="dc-hero-bar"
                    animate={{
                        background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent}, ${theme.primary})`,
                    }}
                    transition={{ duration: theme.transitionDuration / 1000 }}
                />
            </motion.section>

            {/* ── FEATURE CARDS ── */}
            {cards.map((card, _i) => (
                <motion.div
                    key={card.title}
                    variants={fadeUp}
                    layout
                    className="dc-card"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    style={{
                        background: theme.surface,
                        border: `1px solid ${theme.primary}20`,
                        borderRadius: theme.borderRadius,
                        boxShadow: `0 4px 24px ${theme.shadowColor}`,
                        transition: `background ${theme.transitionDuration}ms ease, border-color ${theme.transitionDuration}ms ease`,
                    }}
                >
                    <div className="dc-card-icon">{card.icon}</div>
                    <h3 className="dc-card-title" style={{ color: theme.text, fontFamily: theme.fontFamily }}>
                        {card.title}
                    </h3>
                    <p className="dc-card-body" style={{ color: `${theme.text}80`, fontFamily: theme.fontFamily }}>
                        {card.body}
                    </p>
                    <motion.div
                        className="dc-card-accent-line"
                        animate={{ background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})` }}
                        transition={{ duration: theme.transitionDuration / 1000 }}
                    />
                </motion.div>
            ))}

            {/* ── EMOTION THEME SHOWCASE ── */}
            <motion.div
                variants={fadeUp}
                layout
                className="dc-showcase"
                style={{
                    gridColumn: '1 / -1',
                    background: theme.surface,
                    border: `1px solid ${theme.primary}20`,
                    borderRadius: theme.borderRadius,
                }}
            >
                <h2 className="dc-showcase-title" style={{ color: theme.text, fontFamily: theme.fontFamily }}>
                    All 7 Emotion Themes
                </h2>
                <p className="dc-showcase-sub" style={{ color: `${theme.text}66` }}>
                    Use the HUD panel to switch themes manually
                </p>
                <div className="dc-theme-grid">
                    {[
                        { name: 'happy', color: '#FFB800', font: 'Nunito' },
                        { name: 'sad', color: '#4A90A4', font: 'Lora' },
                        { name: 'angry', color: '#FF1A1A', font: 'Oswald' },
                        { name: 'fearful', color: '#7B6FF0', font: 'IBM Plex Mono' },
                        { name: 'surprised', color: '#FF00FF', font: 'Righteous' },
                        { name: 'disgusted', color: '#6B8C3A', font: 'Merriweather' },
                        { name: 'neutral', color: '#6C8EBF', font: 'Inter' },
                    ].map(({ name, color, font }) => (
                        <motion.div
                            key={name}
                            className={`dc-theme-chip ${dominantEmotion === name ? 'dc-theme-chip-active' : ''}`}
                            whileHover={{ scale: 1.06 }}
                            style={{
                                borderColor: dominantEmotion === name ? color : `${color}30`,
                                background: dominantEmotion === name ? `${color}18` : `${color}08`,
                            }}
                        >
                            <div className="dc-chip-dot" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
                            <div>
                                <div className="dc-chip-name" style={{ color: dominantEmotion === name ? color : `${color}AA` }}>
                                    {name}
                                </div>
                                <div className="dc-chip-font" style={{ color: `${color}55` }}>{font}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
