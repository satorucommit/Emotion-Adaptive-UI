import type { ThemeConfig } from './types';
import { happyTheme } from './happy.theme';
import { sadTheme } from './sad.theme';
import { angryTheme } from './angry.theme';
import { fearfulTheme } from './fearful.theme';
import { surprisedTheme } from './surprised.theme';
import { disgustedTheme } from './disgusted.theme';
import { neutralTheme } from './neutral.theme';

export const themeMap: Record<string, ThemeConfig> = {
    happy: happyTheme,
    sad: sadTheme,
    angry: angryTheme,
    fearful: fearfulTheme,
    surprised: surprisedTheme,
    disgusted: disgustedTheme,
    neutral: neutralTheme,
};

export const getTheme = (emotion: string): ThemeConfig =>
    themeMap[emotion] ?? neutralTheme;
