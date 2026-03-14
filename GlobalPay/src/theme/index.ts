export const theme = {
  colors: {
    primary: '#4F46E5', // Indigo
    secondary: '#9333EA', // Purple
    background: '#FFFFFF',
    card: '#FFFFFF',
    text: '#111827',
    textLight: '#6B7280',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    border: '#F3F4F6',
    overlay: 'rgba(0,0,0,0.5)',
  },
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
    sizes: {
      h1: 32,
      h2: 24,
      h3: 18,
      body: 16,
      caption: 14,
      small: 12,
    },
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    s: 8,
    m: 12,
    l: 16,
    xl: 24,
    round: 9999,
  },
  shadows: {
    soft: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    medium: {
      shadowColor: '#4F46E5',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 16,
      elevation: 6,
    },
  },
  animation: {
    duration: 300,
    short: 200,
  },
};
