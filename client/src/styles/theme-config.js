/**
 * Theme Configuration
 * 
 * This file exports the theme configuration object that can be used
 * by JavaScript components to access design tokens programmatically.
 */

export const themeConfig = {
  colors: {
    brand: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
      950: '#2e1065'
    },
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a'
    },
    semantic: {
      success: {
        50: '#ecfdf5',
        500: '#10b981',
        600: '#059669'
      },
      warning: {
        50: '#fffbeb',
        500: '#f59e0b',
        600: '#d97706'
      },
      error: {
        50: '#fef2f2',
        500: '#ef4444',
        600: '#dc2626'
      },
      info: {
        50: '#ecfeff',
        500: '#06b6d4',
        600: '#0891b2'
      }
    }
  },
  
  typography: {
    fontFamily: {
      sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif'],
      mono: ['SF Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace']
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem'
    },
    fontWeight: {
      thin: 100,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900
    },
    lineHeight: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2
    }
  },
  
  spacing: {
    0: '0',
    px: '1px',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    11: '2.75rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
    36: '9rem',
    40: '10rem',
    44: '11rem',
    48: '12rem',
    52: '13rem',
    56: '14rem',
    60: '15rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
    96: '24rem'
  },
  
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    base: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px'
  },
  
  animation: {
    duration: {
      75: '75ms',
      100: '100ms',
      150: '150ms',
      200: '200ms',
      300: '300ms',
      500: '500ms',
      700: '700ms',
      1000: '1000ms'
    },
    easing: {
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    }
  },
  
  shadows: {
    xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    sm: '0 2px 4px 0 rgba(0, 0, 0, 0.3)',
    base: '0 4px 8px 0 rgba(0, 0, 0, 0.3)',
    md: '0 8px 16px 0 rgba(0, 0, 0, 0.3)',
    lg: '0 16px 32px 0 rgba(0, 0, 0, 0.4)',
    xl: '0 24px 48px 0 rgba(0, 0, 0, 0.5)'
  },
  
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  }
};

/**
 * Utility function to get CSS custom property value
 * @param {string} property - CSS custom property name (without --)
 * @returns {string} CSS custom property reference
 */
export const getCSSVar = (property) => `var(--${property})`;

/**
 * Utility function to create component variants
 * @param {string} base - Base component name
 * @param {Object} variants - Variant definitions
 * @returns {Object} Component variant classes
 */
export const createVariants = (base, variants) => {
  const result = {};
  
  Object.entries(variants).forEach(([variantType, options]) => {
    result[variantType] = {};
    Object.keys(options).forEach(option => {
      result[variantType][option] = `${base}-${variantType}-${option}`;
    });
  });
  
  return result;
};

/**
 * Component variant definitions
 */
export const componentVariants = {
  button: createVariants('btn', {
    size: { sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' },
    variant: { primary: 'primary', secondary: 'secondary', outline: 'outline', ghost: 'ghost' }
  }),
  
  card: createVariants('card', {
    size: { sm: 'sm', md: 'md', lg: 'lg' },
    variant: { default: 'default', elevated: 'elevated', interactive: 'interactive' }
  }),
  
  input: createVariants('input', {
    size: { sm: 'sm', md: 'md', lg: 'lg' },
    state: { default: 'default', error: 'error', success: 'success' }
  }),
  
  badge: createVariants('badge', {
    size: { sm: 'sm', md: 'md', lg: 'lg' },
    variant: { default: 'default', primary: 'primary', success: 'success', warning: 'warning', error: 'error', info: 'info' }
  })
};

export default themeConfig;