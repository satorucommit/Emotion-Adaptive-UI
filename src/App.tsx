import { useState, useRef, useCallback, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EmotionProvider, EmotionContextFull } from './context/EmotionContext';
import { ConsentGate } from './components/ConsentGate/ConsentGate';
import { ModelLoader } from './components/ModelLoader/ModelLoader';
import { AdaptiveShell } from './components/AdaptiveShell/AdaptiveShell';
import { AdaptiveBackground } from './components/AdaptiveBackground/AdaptiveBackground';
import { AdaptiveLayout } from './components/AdaptiveLayout/AdaptiveLayout';
import { AdaptiveTypography } from './components/AdaptiveTypography/AdaptiveTypography';
import { DemoContent } from './components/DemoContent/DemoContent';
import { EmotionHUD } from './components/EmotionHUD/EmotionHUD';
import { TopNav } from './components/TopNav/TopNav';
import { WebcamController } from './core/WebcamController';

type AppState = 'consent' | 'loading' | 'running';

const isLowEnd =
  typeof navigator !== 'undefined' &&
  navigator.hardwareConcurrency != null &&
  navigator.hardwareConcurrency < 4;

/** Inner component — runs inside EmotionProvider so it can use context */
function AppInner() {
  const [appState, setAppState] = useState<AppState>('consent');
  const [cameraError, setCameraError] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const webcamRef = useRef(new WebcamController());
  const ctx = useContext(EmotionContextFull);
  const startDetection = (ctx as unknown as { startDetection?: (v: HTMLVideoElement) => void })?.startDetection;

  const handleConsent = useCallback(() => {
    setAppState('loading');
  }, []);

  const handleModelsReady = useCallback(async () => {
    if (videoRef.current) {
      try {
        await webcamRef.current.startStream(videoRef.current);
        startDetection?.(videoRef.current);
      } catch (err) {
        const code = (err as { code?: string }).code ?? 'UNKNOWN';
        const messages: Record<string, string> = {
          PERMISSION_DENIED: 'Camera permission denied — using manual mode.',
          NO_CAMERA: 'No camera found — using manual mode.',
          UNKNOWN: 'Camera unavailable — using manual override instead.',
        };
        setCameraError(messages[code] ?? messages.UNKNOWN);
      }
    }
    setAppState('running');
  }, [startDetection]);

  return (
    <>
      {/* Hidden webcam video element */}
      <video
        ref={videoRef}
        muted
        autoPlay
        playsInline
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: 'none',
          top: 0,
          left: 0,
        }}
      />

      <AnimatePresence mode="wait">
        {appState === 'consent' && (
          <motion.div key="consent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ConsentGate onConsent={handleConsent} />
          </motion.div>
        )}

        {appState === 'loading' && (
          <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ModelLoader onReady={handleModelsReady} />
          </motion.div>
        )}

        {appState === 'running' && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AdaptiveShell>
              <AdaptiveBackground />
              <TopNav />
              <AdaptiveLayout>
                <AdaptiveTypography>
                  {cameraError && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        gridColumn: '1 / -1',
                        padding: '12px 18px',
                        background: 'rgba(255, 160, 60, 0.08)',
                        border: '1px solid rgba(255, 160, 60, 0.2)',
                        borderRadius: '12px',
                        color: '#FFA04A',
                        fontSize: '13px',
                        fontFamily: 'Inter, sans-serif',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      ⚠️ {cameraError} Use the HUD panel to override emotions manually.
                    </motion.div>
                  )}
                  {isLowEnd && (
                    <div
                      style={{
                        gridColumn: '1 / -1',
                        padding: '10px 18px',
                        background: 'rgba(200, 200, 50, 0.06)',
                        border: '1px solid rgba(200, 200, 50, 0.15)',
                        borderRadius: '12px',
                        color: '#B8B84A',
                        fontSize: '12px',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      ⚙️ Low-end device detected — inference rate reduced to 1000ms.
                    </div>
                  )}
                  <DemoContent />
                </AdaptiveTypography>
              </AdaptiveLayout>
              <EmotionHUD />
            </AdaptiveShell>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <EmotionProvider inferenceRateMs={isLowEnd ? 1000 : 400}>
      <AppInner />
    </EmotionProvider>
  );
}
