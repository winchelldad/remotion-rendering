// Voiceover flags - plays public/voiceover.mp3 only when the file exists
export const VOICEOVER = {
  studioPreview: true,
  render: true,
};

// Color Scheme - Option 1
export const theme = {
  colors: {
    background: '#FFFFFF',
    primary: '#6366F1',
    secondary: '#EC4899',
    accent: '#F59E0B',
    text: '#1F2937',
    textLight: '#6B7280',
    white: '#FFFFFF',
    black: '#000000',
  },
  typography: {
    fontFamily: "'Hind Siliguri', sans-serif",
    sizes: {
      h1: 72,
      h2: 56,
      h3: 44,
      body: 32,
      small: 20,
    },
    weights: {
      regular: 400,
      medium: 500,
      bold: 700,
    },
  },
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
  },
  animations: {
    // Easing presets
    easeInOut: [0.4, 0, 0.2, 1],
    easeOut: [0, 0, 0.2, 1],
    easeIn: [0.4, 0, 1, 1],
  },
  timing: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
  },
};
