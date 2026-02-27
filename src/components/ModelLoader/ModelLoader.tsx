import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadModels } from '../../core/EmotionEngine';
import './ModelLoader.css';

interface ModelLoaderProps {
    onReady: () => void;
    onError?: (err: string) => void;
}

const STAGES = ['Face Detector', 'Expression Model'];

export function ModelLoader({ onReady, onError }: ModelLoaderProps) {
    const [stage, setStage] = useState(0);
    const [failed, setFailed] = useState(false);
    const [statusText, setStatusText] = useState('Initializing…');
    const hasLoaded = useRef(false);

    const circumference = 2 * Math.PI * 38; // r=38
    const percent = Math.round((stage / 2) * 100);
    const dashOffset = circumference * (1 - percent / 100);

    const load = async () => {
        setFailed(false);
        setStage(0);
        setStatusText('Initializing TensorFlow.js…');
        try {
            await loadModels((s, _t) => {
                setStage(s);
                const msgs = [
                    'Initializing TensorFlow.js…',
                    'Loading face detector model…',
                    'Loading expression model…',
                ];
                setStatusText(msgs[s] ?? 'Almost ready…');
            });
            await new Promise((r) => setTimeout(r, 400));
            onReady();
        } catch {
            setFailed(true);
            onError?.('Failed to load models.');
        }
    };

    useEffect(() => {
        if (hasLoaded.current) return;
        hasLoaded.current = true;
        load();
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                className="ml-root"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="ml-orb ml-orb-1" />
                <div className="ml-orb ml-orb-2" />

                <motion.div
                    className="ml-card"
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* SVG ring */}
                    <div className="ml-ring-wrap">
                        <svg className="ml-ring-svg" width="100" height="100" viewBox="0 0 100 100">
                            <defs>
                                <linearGradient id="mlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#3A6DB5" />
                                    <stop offset="100%" stopColor="#6C8EBF" />
                                </linearGradient>
                            </defs>
                            <circle className="ml-ring-track" cx="50" cy="50" r="38" />
                            <motion.circle
                                className="ml-ring-fill"
                                cx="50"
                                cy="50"
                                r="38"
                                strokeDasharray={circumference}
                                strokeDashoffset={dashOffset}
                                animate={{ strokeDashoffset: dashOffset }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            />
                        </svg>
                        <div className="ml-ring-pct">
                            <motion.div
                                className="ml-pct-num"
                                animate={{ opacity: [1, 0.7, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                {percent}%
                            </motion.div>
                            <div className="ml-pct-label">loaded</div>
                        </div>
                    </div>

                    <h2 className="ml-title">Loading emotion engine</h2>
                    <p className="ml-status">{statusText}</p>

                    {/* Progress bar */}
                    <div className="ml-bar-track">
                        <div className="ml-bar-fill" style={{ width: `${percent}%` }} />
                    </div>

                    {/* Stage chips */}
                    <div className="ml-stages">
                        {STAGES.map((label, i) => (
                            <div
                                key={label}
                                className={`ml-stage ${stage > i ? 'done' : stage === i ? 'active' : ''}`}
                            >
                                <div className="ml-stage-dot" />
                                {stage > i ? '✓ ' : ''}{label}
                            </div>
                        ))}
                    </div>

                    {failed && (
                        <motion.div
                            className="ml-error"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <p>Failed to load models. Check your connection and try again.</p>
                            <button className="ml-retry-btn" onClick={load}>Retry</button>
                        </motion.div>
                    )}

                    <div className="ml-privacy">
                        🔒 All models run 100% on-device — no data sent anywhere
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
