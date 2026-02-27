export type SpacingMode = 'compact' | 'normal' | 'spacious';
export type LayoutColumns = 1 | 2 | 3;

export interface ThemeConfig {
    emotion: string;
    bg: string;
    surface: string;
    primary: string;
    text: string;
    accent: string;
    fontFamily: string;
    fontSize: string;
    fontWeight: string;
    letterSpacing: string;
    lineHeight: string;
    borderRadius: string;
    spacing: SpacingMode;
    layoutColumns: LayoutColumns;
    shadowColor: string;
    particleColor: string;
    gradientStart: string;
    gradientEnd: string;
    transitionDuration: number;
}
