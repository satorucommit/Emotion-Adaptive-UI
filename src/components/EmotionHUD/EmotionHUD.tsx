import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEmotion } from '../../hooks/useEmotion';
import { useTheme } from '../../hooks/useTheme';
import { EmotionContextFull } from '../../context/EmotionContext';
import type { Expressions } from '../../core/EmotionEngine';
import './EmotionHUD.css';

const EMOTION_META: Record<string, { color: string; emoji: string }> = {
    happy: { color: '#FFB800', emoji: '😊' },
    sad: { color: '#4A90A4', emoji: '😢' },
    angry: { color: '#FF2A2A', emoji: '😠' },
    fearful: { color: '#8B7FF0', emoji: '😨' },
    surprised: { color: '#FF00FF', emoji: '😲' },
    disgusted: { color: '#6B8C3A', emoji: '🤢' },
    neutral: { color: '#6C8EBF', emoji: '😐' },
};

export function EmotionHUD() {
    const [open, setOpen] = useState(true);
    const { dominantEmotion, scores, isDetecting, noFaceTimer } = useEmotion();
    const theme = useTheme();
    const ctx = useContext(EmotionContextFull);
    const forceEmotion = (ctx as unknown as { forceEmotion?: (e: string) => void })?.forceEmotion;

    const meta = EMOTION_META[dominantEmotion] ?? EMOTION_META.neutral;
    const emotions = Object.entries(scores) as [keyof Expressions, number][];

    return (
        <div className="hud-root">
            {/* Toggle button */}
            <motion.button
                id="hud-toggle-btn"
                className="hud-toggle"
                onClick={() => setOpen((v) => !v)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                title={open ? 'Hide emotion panel' : 'Show emotion panel'}
                style={{
                    background: theme.surface,
                    borderColor: `${theme.primary}33`,
                    color: theme.primary,
                }}
            >
                {open ? '✕' : '◉'}
            </motion.button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="hud-panel"
                        initial={{ opacity: 0, x: 30, scale: 0.94 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 30, scale: 0.9 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            background: `${theme.surface}F2`,
                            border: `1px solid ${theme.primary}28`,
                            borderRadius: theme.borderRadius,
                            boxShadow: `0 0 0 1px ${theme.primary}10, 0 20px 60px rgba(0,0,0,0.5), 0 8px 24px ${theme.shadowColor}`,
                        }}
                    >
                        {/* Header */}
                        <div className="hud-header">
                            <motion.span
                                className="hud-emoji"
                                key={dominantEmotion}
                                initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
                                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            >
                                {meta.emoji}
                            </motion.span>

                            <div className="hud-header-text">
                                <motion.div
                                    className="hud-emotion-name"
                                    key={dominantEmotion + '-name'}
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    style={{ color: meta.color, fontFamily: theme.fontFamily }}
                                >
                                    {dominantEmotion}
                                </motion.div>
                                <div className="hud-status-row">
                                    <motion.div
                                        className="hud-live-dot"
                                        animate={{
                                            backgroundColor: isDetecting ? '#4CAF50' : '#666',
                                            boxShadow: isDetecting
                                                ? ['0 0 0px #4CAF50', '0 0 10px #4CAF50', '0 0 0px #4CAF50']
                                                : '0 0 0px #666',
                                        }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    />
                                    <span className="hud-status-label">
                                        {isDetecting ? 'live detection' : 'paused'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {noFaceTimer > 5 && (
                            <motion.div
                                className="hud-no-face"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{ color: `${theme.accent}CC`, borderColor: `${theme.accent}22` }}
                            >
                                👁 No face — fading to neutral
                            </motion.div>
                        )}

                        {/* Bars */}
                        <div className="hud-bars">
                            {emotions.map(([emotion, score]) => {
                                const m = EMOTION_META[emotion as string] ?? EMOTION_META.neutral;
                                const pct = Math.round(score * 100);
                                const isActive = emotion === dominantEmotion;
                                return (
                                    <div key={emotion} className="hud-bar-row">
                                        <span className="hud-bar-emoji">{m.emoji}</span>
                                        <div className="hud-bar-track">
                                            <motion.div
                                                className="hud-bar-fill"
                                                animate={{ width: `${pct}%` }}
                                                transition={{ duration: 0.35, ease: 'easeOut' }}
                                                style={{
                                                    background: isActive
                                                        ? `linear-gradient(90deg, ${m.color}88, ${m.color})`
                                                        : `linear-gradient(90deg, ${m.color}44, ${m.color}66)`,
                                                    boxShadow: isActive ? `0 0 8px ${m.color}66` : 'none',
                                                }}
                                            />
                                        </div>
                                        <span
                                            className={`hud-bar-pct ${isActive ? 'hud-bar-pct-active' : ''}`}
                                            style={{ color: isActive ? m.color : `${m.color}66` }}
                                        >
                                            {pct}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Manual override */}
                        {forceEmotion && (
                            <div className="hud-override">
                                <div className="hud-override-title">Override</div>
                                <div className="hud-override-grid">
                                    {Object.entries(EMOTION_META).map(([e, m]) => (
                                        <motion.button
                                            key={e}
                                            id={`override-${e}`}
                                            className={`hud-chip ${dominantEmotion === e ? 'hud-chip-active' : ''}`}
                                            onClick={() => forceEmotion(e)}
                                            whileHover={{ scale: 1.06 }}
                                            whileTap={{ scale: 0.93 }}
                                            style={{
                                                borderColor: dominantEmotion === e ? m.color : `${m.color}25`,
                                                background: dominantEmotion === e ? `${m.color}22` : 'transparent',
                                                color: dominantEmotion === e ? m.color : `${m.color}88`,
                                                fontFamily: theme.fontFamily,
                                            }}
                                        >
                                            <span>{m.emoji}</span>
                                            <span>{e}</span>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
