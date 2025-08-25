# Enhanced Design System Documentation

This directory contains the enhanced design system foundation for the Graphic2UI platform. The system provides a comprehensive set of design tokens, component styles, and utilities for building consistent and modern user interfaces.

## File Structure

```
src/styles/
├── design-tokens.scss     # Core design tokens (colors, typography, spacing, etc.)
├── components.scss        # Component foundation styles and variants
├── global.scss           # Global styles and legacy compatibility
├── theme-config.js       # JavaScript theme configuration
├── index.js             # Design system utilities and exports
└── README.md            # This documentation
```

## Design Tokens

### Color System

The enhanced color system includes:

- **Brand Colors**: Purple-based primary palette with 11 shades (50-950)
- **Neutral Colors**: Refined grayscale with 11 shades for dark theme
- **Semantic Colors**: Success, warning, error, and info colors
- **Surface Colors**: Background and surface colors for dark theme

```scss
// Usage examples
background: var(--brand-500);
color: var(--text-primary);
border: 1px solid var(--border-primary);
```

### Typography System

- **Font Families**: Sans-serif and monospace stacks
- **Font Sizes**: 12 size scales from xs (12px) to 7xl (72px)
- **Font Weights**: 9 weight options from thin (100) to black (900)
- **Line Heights**: 6 line height options for different use cases
- **Letter Spacing**: 6 tracking options for fine typography control

```scss
// Usage examples
font-size: var(--text-lg);
font-weight: var(--font-semibold);
line-height: var(--leading-relaxed);
```

### Spacing System

Comprehensive spacing scale from 0 to 96 (384px) with fractional values:

```scss
// Usage examples
padding: var(--space-4);
margin: var(--space-8) 0;
gap: var(--space-6);
```

### Animation System

- **Duration**: 8 timing options from 75ms to 1000ms
- **Easing**: 8 easing functions including bounce and elastic
- **Transitions**: Pre-defined transition utilities

```scss
// Usage examples
transition: all var(--duration-200) var(--ease-out);
animation-duration: var(--duration-300);
```

## Component System

### Button Components

The button system includes multiple sizes and variants:

```html
<!-- Size variants -->
<button class="btn btn-sm btn-primary">Small</button>
<button class="btn btn-md btn-primary">Medium</button>
<button class="btn btn-lg btn-primary">Large</button>

<!-- Style variants -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-outline">Outline</button>
<button class="btn btn-ghost">Ghost</button>

<!-- Icon buttons -->
<button class="btn btn-icon btn-primary">🔥</button>
```

### Card Components

Cards with interactive states and variants:

```html
<!-- Basic card -->
<div class="card">
  <div class="card-header">Header</div>
  <div class="card-body">Content</div>
  <div class="card-footer">Footer</div>
</div>

<!-- Interactive card -->
<div class="card card-interactive">
  <div class="card-body">Clickable content</div>
</div>

<!-- Elevated card -->
<div class="card card-elevated">
  <div class="card-body">Elevated content</div>
</div>
```

### Input Components

Form inputs with states and sizes:

```html
<!-- Size variants -->
<input class="input input-sm" placeholder="Small input">
<input class="input input-md" placeholder="Medium input">
<input class="input input-lg" placeholder="Large input">

<!-- State variants -->
<input class="input input-error" placeholder="Error state">
<input class="input input-success" placeholder="Success state">
```

### Badge Components

Status and label badges:

```html
<!-- Color variants -->
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-error">Error</span>

<!-- Size variants -->
<span class="badge badge-sm">Small</span>
<span class="badge badge-lg">Large</span>
```

## Utility Classes

### Layout Utilities

```html
<div class="flex items-center justify-between gap-4">
  <div class="flex-1">Content</div>
  <div class="flex-shrink-0">Fixed</div>
</div>
```

### Text Utilities

```html
<h1 class="text-3xl font-bold text-primary">Heading</h1>
<p class="text-base text-secondary">Body text</p>
<span class="text-sm text-muted">Helper text</span>
```

### Spacing and Layout

```html
<div class="rounded-xl shadow-lg border p-6 m-4">
  Card with utilities
</div>
```

## JavaScript Integration

### Theme Configuration

```javascript
import { themeConfig, getCSSVar, componentVariants } from '@/styles';

// Access theme values
const primaryColor = themeConfig.colors.brand[500];
const largeFontSize = themeConfig.typography.fontSize['2xl'];

// Get CSS variables
const brandColor = getCSSVar('brand-500');
const spacing = getCSSVar('space-4');
```

### Component Variants

```javascript
import { componentVariants, cn } from '@/styles';

// Create button classes
const buttonClass = cn(
  'btn',
  componentVariants.button.size.lg,
  componentVariants.button.variant.primary
);

// Conditional classes
const cardClass = cn(
  'card',
  isInteractive && 'card-interactive',
  isElevated && 'card-elevated'
);
```

### Utility Functions

```javascript
import { cn, conditionalClasses, tokens } from '@/styles';

// Combine classes
const className = cn('flex', 'items-center', 'gap-4');

// Conditional classes
const buttonClass = conditionalClasses({
  [isLoading]: 'opacity-50 cursor-not-allowed',
  [isActive]: 'bg-brand-600',
  [isDisabled]: 'opacity-30'
});

// Access design tokens
const styles = {
  color: tokens.color('text-primary'),
  padding: tokens.space(4),
  fontSize: tokens.text('lg'),
  borderRadius: tokens.radius('xl')
};
```

## Migration Guide

### From Legacy Variables

The new system maintains backward compatibility through legacy variable mappings:

```scss
/* Old */
color: var(--fg);
background: var(--panel);
border: 1px solid var(--border);

/* New (recommended) */
color: var(--text-primary);
background: var(--surface-primary);
border: 1px solid var(--border-primary);
```

### Component Updates

Replace existing component styles with the new component classes:

```html
<!-- Old -->
<button class="cta-button">Click me</button>

<!-- New -->
<button class="btn btn-lg btn-primary">Click me</button>
```

## Best Practices

1. **Use Design Tokens**: Always use CSS custom properties instead of hardcoded values
2. **Component Classes**: Prefer component classes over custom styles
3. **Utility Classes**: Use utility classes for simple styling needs
4. **Consistent Spacing**: Use the spacing scale for all margins, padding, and gaps
5. **Semantic Colors**: Use semantic color names (primary, secondary) over specific colors
6. **Responsive Design**: Leverage the responsive utilities and breakpoints
7. **Performance**: The system is optimized for CSS performance and maintainability

## Browser Support

The design system supports all modern browsers and includes:

- CSS Custom Properties (CSS Variables)
- CSS Grid and Flexbox
- Modern CSS features with fallbacks
- Optimized for performance and accessibility

## Accessibility

The design system includes:

- WCAG 2.1 AA compliant color contrasts
- Focus indicators for all interactive elements
- Semantic HTML structure support
- Screen reader friendly components
- Keyboard navigation support
