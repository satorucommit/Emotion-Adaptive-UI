import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { useEmotion } from '../../hooks/useEmotion';
import './TopNav.css';

export function TopNav() {
    const theme = useTheme();
    const { dominantEmotion, isDetecting } = useEmotion();

    return (
        <motion.nav
            className="top-nav"
            animate={{
                borderBottomColor: `${theme.primary}25`,
                backgroundColor: `${theme.bg}CC`,
            }}
            transition={{ duration: theme.transitionDuration / 1000 }}
            style={{
                borderBottom: `1px solid ${theme.primary}25`,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
            }}
        >
            {/* Logo */}
            <div className="nav-logo">
                <motion.div
                    className="nav-logo-dot"
                    animate={{ backgroundColor: theme.primary, boxShadow: `0 0 12px ${theme.primary}` }}
                    transition={{ duration: theme.transitionDuration / 1000 }}
                />
                <motion.span
                    className="nav-logo-text"
                    animate={{ color: theme.text }}
                    style={{ fontFamily: theme.fontFamily, fontWeight: 700 }}
                >
                    EmotionUI
                </motion.span>
            </div>

            {/* Center — current state pill */}
            <motion.div
                className="nav-state"
                key={dominantEmotion}
                initial={{ opacity: 0, y: -8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                style={{
                    background: `${theme.primary}15`,
                    border: `1px solid ${theme.primary}30`,
                    color: theme.primary,
                    fontFamily: 'Inter, sans-serif',
                }}
            >
                <span
                    className="nav-state-dot"
                    style={{ background: theme.primary, boxShadow: isDetecting ? `0 0 8px ${theme.primary}` : 'none' }}
                />
                {dominantEmotion}
                {isDetecting && <span className="nav-live">LIVE</span>}
            </motion.div>

            {/* Right — privacy badge */}
            <div className="nav-right">
                <div className="nav-privacy">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5L12 1z" />
                    </svg>
                    On-device
                </div>
            </div>
        </motion.nav>
    );
}
