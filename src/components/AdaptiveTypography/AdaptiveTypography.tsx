import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

interface AdaptiveTypographyProps {
    children: React.ReactNode;
}

export function AdaptiveTypography({ children }: AdaptiveTypographyProps) {
    // Typography is applied via CSS vars from AdaptiveShell — this component
    // just provides a stable wrapper without display:contents issues.
    const theme = useTheme();

    return (
        <motion.div
            animate={{ color: theme.text }}
            transition={{ duration: theme.transitionDuration / 1000, ease: [0.65, 0, 0.35, 1] }}
            style={{ display: 'contents' }}
        >
            {children}
        </motion.div>
    );
}
