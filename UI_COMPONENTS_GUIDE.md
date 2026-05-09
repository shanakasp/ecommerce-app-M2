# Enhanced UI System Documentation

## Overview
This document outlines the new enhanced UI components and CSS utilities added to maintain a consistent red neon theme with advanced glassmorphism effects and smooth animations.

## New UI Components

### 1. **FeatureCard**
A visually appealing card component for showcasing features.
```tsx
import { FeatureCard } from '@/components/UIKit';

<FeatureCard
  icon={<IconComponent />}
  title="Feature Title"
  description="Feature description goes here"
  badge="New"
/>
```

### 2. **Button**
Enhanced button component with multiple variants.
```tsx
import { Button } from '@/components/UIKit';

<Button variant="neon" size="lg" loading={false}>
  Click Me
</Button>

// Variants: primary, secondary, ghost, neon, glass, outline
// Sizes: sm, md, lg
```

### 3. **NeonCard**
Neon-themed card with glassmorphism effects.
```tsx
import { NeonCard } from '@/components/UIKit';

<NeonCard variant="neon" title="Card Title">
  Card content here
</NeonCard>

// Variants: neon, glass, gradient-border
```

### 4. **Input**
Advanced input component with error handling.
```tsx
import { Input } from '@/components/UIKit';

<Input
  label="Email"
  variant="neon"
  error={error}
  helperText="Enter your email"
  icon={<IconComponent />}
/>

// Variants: neon, glass
```

### 5. **Section**
Layout component for organizing page sections.
```tsx
import { Section } from '@/components/UIKit';

<Section title="Section Title" variant="hero">
  Section content
</Section>

// Variants: hero, normal, dark
```

### 6. **Badge**
Small badge/tag component.
```tsx
import { Badge } from '@/components/UIKit';

<Badge variant="red">New</Badge>
<Badge variant="blue">Featured</Badge>
<Badge variant="animated">Hot</Badge>
```

### 7. **Alert**
Alert notification component.
```tsx
import { Alert } from '@/components/UIKit';

<Alert type="success" title="Success" message="Operation completed" />

// Types: success, error, warning, info
```

### 8. **LoadingSpinner**
Loading indicator component.
```tsx
import { LoadingSpinner } from '@/components/UIKit';

<LoadingSpinner size="md" text="Loading..." />

// Sizes: sm, md, lg
```

### 9. **Tabs**
Tabbed navigation component.
```tsx
import { Tabs } from '@/components/UIKit';

<Tabs
  tabs={[
    { id: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
    { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> }
  ]}
/>
```

### 10. **ProgressBar**
Progress tracking component.
```tsx
import { ProgressBar } from '@/components/UIKit';

<ProgressBar value={65} label="Progress" showLabel={true} />
```

### 11. **Breadcrumb**
Navigation breadcrumb component.
```tsx
import { Breadcrumb } from '@/components/UIKit';

<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Product Detail' }
  ]}
/>
```

### 12. **StatItem**
Statistics display component.
```tsx
import { StatItem } from '@/components/UIKit';

<StatItem value="1,234" label="Total Users" icon={<IconComponent />} />
```

### 13. **Grid**
Responsive grid layout component.
```tsx
import { Grid } from '@/components/UIKit';

<Grid cols={3} gap="md">
  {/* Items */}
</Grid>

// Cols: 1, 2, 3, 4
// Gap: sm, md, lg
```

## CSS Classes & Utilities

### Button Variants
- `.btn-neon` - Neon glowing button
- `.btn-glass` - Glassmorphism button
- `.btn-ghost-red` - Ghost red button
- `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-outline`

### Card Variants
- `.card-neon` - Neon card with glow effect
- `.card-glass-effect` - Glassmorphism card
- `.feature-card` - Feature showcase card
- `.card-gradient-border` - Gradient border card

### Input Variants
- `.input-neon` - Neon input field
- `.input-glass` - Glassmorphism input field

### Tags & Badges
- `.tag` - Red theme tag
- `.tag-blue` - Blue theme tag
- `.badge-animated` - Animated badge with pulse

### Animations
- `.animate-wave` - Wave motion effect
- `.animate-pulse-glow` - Pulsing glow animation
- `.animate-bounce-in` - Bounce in animation
- `.animate-fade-in-up` - Fade in from below
- `.animate-scale-pulse` - Scale pulsing animation
- `.animate-float-up` - Floating animation
- `.text-shimmer` - Shimmering text effect
- `.gradient-animate` - Gradient shift animation

### Hover Effects
- `.hover-glow` - Neon glow on hover
- `.hover-lift` - Lift on hover
- `.hover-shadow-lift` - Shadow and lift effect
- `.hover-scale-105` - Scale up 5% on hover
- `.hover-scale-110` - Scale up 10% on hover

### Text Effects
- `.text-glow` - Glowing text
- `.text-gradient-red-blue` - Red to blue gradient text
- `.text-neon` - Neon glow text effect
- `.gradient-text-animate` - Animated gradient text

### Background & Glass Effects
- `.glass-sm` - Light glassmorphism
- `.glass-md` - Medium glassmorphism
- `.glass-lg` - Strong glassmorphism
- `.shadow-neon-sm` - Small neon shadow
- `.shadow-neon-md` - Medium neon shadow
- `.shadow-neon-lg` - Large neon shadow

### Layout & Structure
- `.section-bg-dark` - Dark section background
- `.hero-section` - Hero section with effects
- `.hero-content` - Hero content container
- `.hero-title` - Hero title with gradient
- `.hero-subtitle` - Hero subtitle
- `.divider-neon` - Neon divider line

### Typography
- `.section-heading` - Large section heading
- `.section-subheading` - Section subheading
- `.list-decorative` - Decorative bullet list

### Utilities
- `.page-container` - Max width container with padding
- `.stats-grid` - Grid for statistics
- `.container-padding` - Standard horizontal padding
- `.container-max-width` - Max width constraint
- `.focus-ring` - Enhanced focus ring
- `.focus-ring-inset` - Inset focus ring
- `.focus-ring-glow` - Glowing focus ring

## Color Scheme
- **Primary Red**: `rgb(239, 68, 68)` or `#ef4444`
- **Secondary Blue**: `rgb(56, 189, 248)` or `#38bdf8`
- **Dark Background**: `#05060d`
- **Surface Colors**: Various shades from `#0b0d14` to `#1f2937`

## Animation Delays
Use `.animate-delay-{100-1000}` classes for staggered animations:
```tsx
<div className="animate-fade-in-up animate-delay-100">Item 1</div>
<div className="animate-fade-in-up animate-delay-200">Item 2</div>
<div className="animate-fade-in-up animate-delay-300">Item 3</div>
```

## Best Practices

1. **Consistency**: Always use provided components for UI elements
2. **Theme**: Maintain the red (#ef4444) and blue (#38bdf8) color scheme
3. **Animations**: Use provided animation classes for smooth transitions
4. **Glassmorphism**: Apply `.glass-md` or `.backdrop-blur-glass` for modern effects
5. **Hover States**: Use `.hover-glow` or `.hover-lift` for interactive feedback
6. **Accessibility**: Ensure proper contrast and focus states

## Integration Example

```tsx
import {
  Section,
  FeatureCard,
  Button,
  Grid,
  Badge,
  NeonCard
} from '@/components/UIKit';

export default function HomePage() {
  return (
    <>
      <Section title="Welcome" subtitle="Explore our enhanced UI" variant="hero">
        <Button variant="neon">Get Started</Button>
      </Section>

      <Section title="Features" subtitle="What we offer">
        <Grid cols={3}>
          <FeatureCard
            title="Fast"
            description="Lightning quick performance"
            badge="New"
          />
          <FeatureCard
            title="Secure"
            description="Enterprise grade security"
          />
          <FeatureCard
            title="Scalable"
            description="Grows with your needs"
          />
        </Grid>
      </Section>
    </>
  );
}
```

## Notes
- All components follow TypeScript best practices
- Animations are GPU-accelerated for smooth performance
- Glassmorphism effects work best on modern browsers
- Neon glows are subtle but impactful
