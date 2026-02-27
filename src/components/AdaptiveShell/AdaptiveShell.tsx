import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { useEmotion } from '../../hooks/useEmotion';

interface AdaptiveShellProps {
    children: React.ReactNode;
}

function injectCssVars(theme: ReturnType<typeof useTheme>) {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', theme.bg);
    root.style.setProperty('--theme-surface', theme.surface);
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-text', theme.text);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-font-family', theme.fontFamily);
    root.style.setProperty('--theme-font-size', theme.fontSize);
    root.style.setProperty('--theme-font-weight', theme.fontWeight);
    root.style.setProperty('--theme-letter-spacing', theme.letterSpacing);
    root.style.setProperty('--theme-line-height', theme.lineHeight);
    root.style.setProperty('--theme-border-radius', theme.borderRadius);
    root.style.setProperty('--theme-shadow-color', theme.shadowColor);
}

export function AdaptiveShell({ children }: AdaptiveShellProps) {
    const theme = useTheme();
    const { dominantEmotion } = useEmotion();

    useEffect(() => {
        injectCssVars(theme);
    }, [theme]);

    return (
        <motion.div
            className="adaptive-shell"
            animate={{
                backgroundColor: theme.bg,
                color: theme.text,
            }}
            transition={{
                duration: theme.transitionDuration / 1000,
                ease: [0.65, 0, 0.35, 1],
            }}
            style={{
                minHeight: '100vh',
                fontFamily: theme.fontFamily,
                fontSize: theme.fontSize,
                fontWeight: theme.fontWeight,
                letterSpacing: theme.letterSpacing,
                lineHeight: theme.lineHeight,
                // CSS transitions for font properties (which Motion can't animate across families)
                transition: `font-family ${theme.transitionDuration}ms ease,
                     font-size ${theme.transitionDuration}ms ease,
                     font-weight ${theme.transitionDuration}ms ease,
                     letter-spacing ${theme.transitionDuration}ms ease`,
            }}
        >
            {children}
        </motion.div>
    );
}
