/**
 * Design System Index
 * 
 * This file exports all design system utilities and configurations
 * for easy importing in React components.
 */

export { 
  themeConfig, 
  getCSSVar, 
  createVariants, 
  componentVariants 
} from './theme-config.js';

// CSS class utilities for programmatic use
export const cssClasses = {
  // Layout utilities
  layout: {
    flex: 'flex',
    inlineFlex: 'inline-flex',
    grid: 'grid',
    block: 'block',
    inlineBlock: 'inline-block',
    hidden: 'hidden'
  },
  
  // Flex utilities
  flex: {
    col: 'flex-col',
    row: 'flex-row',
    itemsCenter: 'items-center',
    itemsStart: 'items-start',
    itemsEnd: 'items-end',
    justifyCenter: 'justify-center',
    justifyBetween: 'justify-between',
    justifyStart: 'justify-start',
    justifyEnd: 'justify-end',
    flex1: 'flex-1',
    shrink0: 'flex-shrink-0'
  },
  
  // Gap utilities
  gap: {
    1: 'gap-1',
    2: 'gap-2',
    3: 'gap-3',
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8'
  },
  
  // Text utilities
  text: {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    
    center: 'text-center',
    left: 'text-left',
    right: 'text-right',
    
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
    muted: 'text-muted',
    brand: 'text-brand',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error'
  },
  
  // Background utilities
  bg: {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    surface: 'bg-surface'
  },
  
  // Border utilities
  border: {
    default: 'border',
    secondary: 'border-secondary',
    t: 'border-t',
    b: 'border-b',
    l: 'border-l',
    r: 'border-r'
  },
  
  // Rounded utilities
  rounded: {
    none: 'rounded-none',
    sm: 'rounded-sm',
    base: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    full: 'rounded-full'
  },
  
  // Shadow utilities
  shadow: {
    sm: 'shadow-sm',
    base: 'shadow',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  },
  
  // Transition utilities
  transition: {
    default: 'transition',
    colors: 'transition-colors',
    transform: 'transition-transform'
  },
  
  // Transform utilities
  transform: {
    scale105: 'hover:scale-105',
    scale110: 'hover:scale-110',
    translateY1: 'hover:-translate-y-1',
    translateY2: 'hover:-translate-y-2'
  }
};

/**
 * Utility function to combine CSS classes
 * @param {...string} classes - CSS class names
 * @returns {string} Combined class string
 */
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Utility function to create conditional classes
 * @param {Object} conditions - Object with condition: className pairs
 * @returns {string} Conditional class string
 */
export const conditionalClasses = (conditions) => {
  return Object.entries(conditions)
    .filter(([condition]) => condition)
    .map(([, className]) => className)
    .join(' ');
};

/**
 * Design token access helpers
 */
export const tokens = {
  color: (path) => getCSSVar(path),
  space: (size) => getCSSVar(`space-${size}`),
  text: (size) => getCSSVar(`text-${size}`),
  radius: (size) => getCSSVar(`radius-${size}`),
  shadow: (size) => getCSSVar(`shadow-dark-${size}`),
  duration: (time) => getCSSVar(`duration-${time}`),
  ease: (type) => getCSSVar(`ease-${type}`)
};

export default {
  themeConfig,
  cssClasses,
  cn,
  conditionalClasses,
  tokens,
  componentVariants
};