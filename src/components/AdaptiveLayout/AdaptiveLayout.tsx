import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

interface AdaptiveLayoutProps {
    children: React.ReactNode;
}

const spacingMap: Record<string, string> = {
    compact: '16px',
    normal: '24px',
    spacious: '40px',
};

export function AdaptiveLayout({ children }: AdaptiveLayoutProps) {
    const theme = useTheme();
    const gap = spacingMap[theme.spacing] ?? '24px';
    const padding = spacingMap[theme.spacing] ?? '24px';

    return (
        <div
            style={{
                position: 'relative',
                zIndex: 10,
                minHeight: '100vh',
                paddingTop: '72px', // nav height
            }}
        >
            <motion.div
                layout
                transition={{
                    layout: {
                        duration: theme.transitionDuration / 1000,
                        ease: [0.65, 0, 0.35, 1],
                    },
                }}
                style={{
                    display: 'grid',
                    /* CSS transitions handle the column count change smoothly */
                    gridTemplateColumns: `repeat(${theme.layoutColumns}, 1fr)`,
                    gap,
                    padding: `${padding} ${padding} calc(${padding} + 100px)`,
                    maxWidth: '1280px',
                    margin: '0 auto',
                    alignItems: 'start',
                    /* CSS transition for grid — Firefox & Chrome support it */
                    transition: `grid-template-columns ${theme.transitionDuration}ms cubic-bezier(0.65, 0, 0.35, 1),
                       gap ${theme.transitionDuration}ms cubic-bezier(0.65, 0, 0.35, 1),
                       padding ${theme.transitionDuration}ms cubic-bezier(0.65, 0, 0.35, 1)`,
                }}
            >
                {children}
            </motion.div>
        </div>
    );
}
