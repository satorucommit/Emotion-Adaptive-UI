import { useEmotionContext } from '../context/EmotionContext';
import type { ThemeConfig } from '../themes/types';

export function useTheme(): ThemeConfig {
    return useEmotionContext().theme;
}
