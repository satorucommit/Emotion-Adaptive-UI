import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { useEmotion } from '../../hooks/useEmotion';

const PARTICLE_COUNT = 50;

interface Particle {
    x: number; y: number;
    vx: number; vy: number;
    size: number; opacity: number;
    life: number; maxLife: number;
}

function randBetween(a: number, b: number) {
    return a + Math.random() * (b - a);
}

export function AdaptiveBackground() {
    const theme = useTheme();
    const { dominantEmotion } = useEmotion();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animRef = useRef<number>(0);
    const colorRef = useRef(theme.particleColor);

    useEffect(() => {
        colorRef.current = theme.particleColor;
    }, [theme.particleColor]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const spawn = (): Particle => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: randBetween(-0.3, 0.3),
            vy: randBetween(-0.6, -0.1),
            size: randBetween(1.5, 4),
            opacity: randBetween(0.1, 0.5),
            life: 0,
            maxLife: randBetween(120, 300),
        });

        particlesRef.current = Array.from({ length: PARTICLE_COUNT }, spawn);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const color = colorRef.current;

            particlesRef.current.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                p.life++;

                const lifeRatio = p.life / p.maxLife;
                const alphaScale = lifeRatio < 0.2
                    ? lifeRatio / 0.2
                    : lifeRatio > 0.8
                        ? 1 - (lifeRatio - 0.8) / 0.2
                        : 1;

                const alpha = p.opacity * alphaScale;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = color + Math.round(alpha * 200).toString(16).padStart(2, '0');
                ctx.fill();

                if (p.life >= p.maxLife || p.y < -10 || p.x < -50 || p.x > canvas.width + 50) {
                    particlesRef.current[i] = spawn();
                }
            });

            animRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 0,
                pointerEvents: 'none',
            }}
        >
            {/* Gradient mesh */}
            <motion.div
                animate={{
                    background: [
                        `radial-gradient(ellipse at 15% 50%, ${theme.gradientStart}55 0%, transparent 55%),
             radial-gradient(ellipse at 85% 20%, ${theme.gradientEnd}44 0%, transparent 50%),
             radial-gradient(ellipse at 50% 85%, ${theme.gradientStart}33 0%, transparent 55%)`,
                    ],
                }}
                transition={{ duration: theme.transitionDuration / 1000, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: 0 }}
            />

            {/* Vignette */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
                }}
            />

            {/* Particles canvas */}
            <canvas
                ref={canvasRef}
                style={{ position: 'absolute', inset: 0, opacity: 0.7 }}
            />
        </div>
    );
}
