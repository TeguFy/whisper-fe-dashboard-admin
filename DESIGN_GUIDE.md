# Design Guide - Whisper Admin Dashboard

## Design Philosophy: "Sound Wave Elegance"

The dashboard design is inspired by audio waveforms and transcription technology, combining modern aesthetics with functional elegance. The design balances sophistication with usability, creating a memorable user experience.

---

## 🎨 Color Palette

### Primary Colors
- **Primary Purple**: `#7c3aed` - Deep, confident purple representing AI/tech
- **Primary Light**: `#a78bfa` - Softer purple for hover states
- **Primary Dark**: `#6d28d9` - Darker variant for emphasis
- **Primary Glow**: `rgba(124, 58, 237, 0.15)` - Subtle glow effect

### Accent Colors
- **Accent Cyan**: `#06b6d4` - Electric cyan for highlights
- **Accent Light**: `#22d3ee` - Brighter cyan for active states
- **Accent Dark**: `#0891b2` - Deeper cyan for contrast
- **Accent Glow**: `rgba(6, 182, 212, 0.15)` - Cyan glow effect

### Semantic Colors
- **Success**: `#10b981` (Green)
- **Warning**: `#f59e0b` (Amber)
- **Error**: `#ef4444` (Red)
- **Info**: `#3b82f6` (Blue)

### Neutral Palette
Full grayscale from `gray-50` (#f9fafb) to `gray-900` (#111827)

---

## 📝 Typography

### Font Families
- **Primary Font**: `Outfit` - Modern geometric sans-serif for body text and UI
- **Monospace Font**: `JetBrains Mono` - Technical, readable font for code/keys
- **Fallbacks**: Geist Sans, system fonts

### Font Weights
- **Light**: 300 - Subtle text
- **Regular**: 400 - Body text
- **Medium**: 500 - Emphasis
- **Semibold**: 600 - Headings
- **Bold**: 700 - Strong emphasis
- **Extrabold**: 800 - Display text

### Type Scale
- **3xl**: 1.875rem (30px) - Page titles
- **2xl**: 1.5rem (24px) - Section titles
- **xl**: 1.25rem (20px) - Card titles
- **lg**: 1.125rem (18px) - Subheadings
- **base**: 1rem (16px) - Body text
- **sm**: 0.875rem (14px) - Secondary text
- **xs**: 0.75rem (12px) - Captions

---

## 🎭 Visual Effects

### Glass Morphism
```css
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

### Gradient Text
```css
.gradient-text {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Shadows & Elevation
- **sm**: Subtle cards - `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
- **md**: Cards - `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- **lg**: Elevated elements - `0 10px 15px -3px rgba(0, 0, 0, 0.1)`
- **xl**: Modals - `0 20px 25px -5px rgba(0, 0, 0, 0.1)`
- **glow**: Purple glow - `0 0 20px var(--primary-glow)`

---

## 🎬 Animations

### Keyframe Animations

#### Slide Up
```css
@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

#### Scale In
```css
@keyframes scale-in {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
```

#### Wave (Background Effect)
```css
@keyframes wave {
  0%, 100% { transform: scaleY(0.5); }
  50% { transform: scaleY(1); }
}
```

### Transition Timing
- **Fast**: 150ms - Instant feedback
- **Base**: 250ms - Standard interactions
- **Slow**: 350ms - Complex transitions
- **Bounce**: 500ms with cubic-bezier(0.68, -0.55, 0.265, 1.55)

### Utility Classes
- `.animate-slide-up` - Slide up with fade
- `.animate-slide-down` - Slide down with fade
- `.animate-fade-in` - Simple fade in
- `.animate-scale-in` - Scale up with fade
- `.stagger-1` to `.stagger-5` - Staggered delays (0.1s - 0.5s)

---

## 📐 Spacing & Layout

### Border Radius
- **sm**: 0.375rem (6px) - Small elements
- **md**: 0.5rem (8px) - Default
- **lg**: 0.75rem (12px) - Cards
- **xl**: 1rem (16px) - Large cards
- **2xl**: 1.5rem (24px) - Modals/containers

### Container Width
- **Max Width**: `max-w-7xl` (1280px)
- **Padding**: Responsive - px-4 sm:px-6 lg:px-8

---

## 🎯 Component Patterns

### Buttons

#### Primary Button (Gradient)
```tsx
<button className="px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200"
        style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)'
        }}>
  Button Text
</button>
```

#### Secondary Button
```tsx
<button className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm border border-gray-300 transition-all duration-200">
  Button Text
</button>
```

### Cards

#### Glass Card
```tsx
<div className="glass rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
     style={{ background: 'rgba(255, 255, 255, 0.8)' }}>
  Card Content
</div>
```

### Status Badges
```tsx
// Success
<span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800 border border-green-200">
  Active
</span>

// Processing
<span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
  Processing
</span>

// Warning
<span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800 border border-yellow-200">
  Pending
</span>

// Error
<span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-200">
  Failed
</span>
```

### Modals
```tsx
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
  <div className="glass rounded-3xl shadow-2xl w-full max-w-md animate-scale-in"
       style={{ background: 'rgba(255, 255, 255, 0.95)' }}>
    Modal Content
  </div>
</div>
```

---

## 🎪 Special Effects

### Sound Wave Background (Login Page)
- 20 animated bars with varying heights
- Wave animation with staggered delays
- Opacity: 10% for subtle effect
- White color to blend with gradient background

### Floating Orbs (Login Page)
- Multiple colored orbs (purple, pink, cyan)
- Blur filter: 3xl (blur-3xl)
- Mix blend mode: multiply
- Pulse animation with different durations
- Opacity: 15-20%

### Gradient Backgrounds
```css
/* Primary Gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Login Page Background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);

/* Subtle Page Background */
background: linear-gradient(to bottom, #fafbfc 0%, #f3f4f6 100%);
```

---

## 📱 Responsive Design

### Breakpoints (Tailwind)
- **sm**: 640px - Small tablets
- **md**: 768px - Tablets
- **lg**: 1024px - Laptops
- **xl**: 1280px - Desktops
- **2xl**: 1536px - Large screens

### Mobile Considerations
- Hidden desktop nav on mobile (md:hidden)
- Bottom navigation bar for mobile
- Stacked layouts on small screens
- Touch-friendly buttons (min 44px height)
- Reduced animations on mobile

---

## ♿ Accessibility

### Focus States
- 2px solid outline in primary color
- 2px offset for visibility
- Rounded corners to match design

### Color Contrast
- All text meets WCAG AA standards (4.5:1 minimum)
- Interactive elements have clear hover states
- Disabled states have reduced opacity (50%)

### Semantic HTML
- Proper heading hierarchy (h1, h2, h3)
- Descriptive button text
- ARIA labels where needed
- Keyboard navigation support

---

## 🚀 Performance Optimizations

### CSS
- Custom properties for theming
- Minimal external dependencies (2 Google Fonts)
- Efficient animations (CSS-only where possible)
- Hardware-accelerated transforms

### Images
- SVG icons for scalability
- No heavy background images
- Gradient backgrounds via CSS

### Animations
- Reduced motion preference respected
- GPU-accelerated transforms (translate, scale)
- Animation delays for staggered effects
- Avoid animating layout properties

---

## 🎨 Design Principles

1. **Consistency** - Reusable components and patterns
2. **Hierarchy** - Clear visual organization
3. **Feedback** - Immediate response to interactions
4. **Delight** - Subtle animations and micro-interactions
5. **Performance** - Fast, smooth, optimized
6. **Accessibility** - Usable by everyone
7. **Responsive** - Works on all devices
8. **Memorable** - Unique aesthetic that stands out

---

## 🔧 Implementation Notes

### Using CSS Variables
All design tokens are defined in `:root` in `globals.css` and can be used throughout the app:

```css
background: var(--primary);
color: var(--foreground);
border-radius: var(--radius-lg);
transition: all var(--transition-base);
```

### Adding New Components
1. Use existing utility classes first
2. Reference design system colors and spacing
3. Apply appropriate animations
4. Ensure responsive behavior
5. Test accessibility

### Maintaining Consistency
- Follow existing component patterns
- Use the same border radius values
- Apply consistent shadows and elevations
- Maintain color palette
- Keep animation durations aligned

---

## 📚 Resources

- **Tailwind CSS**: https://tailwindcss.com
- **Google Fonts**: Outfit, JetBrains Mono
- **Color Inspiration**: Audio/sound wave themes
- **Animation Easing**: cubic-bezier.com

---

## 🎉 Future Enhancements

- [ ] Dark mode toggle
- [ ] Custom color theme selector
- [ ] More micro-interactions
- [ ] Loading skeleton screens
- [ ] Empty state illustrations
- [ ] Confetti animation on success
- [ ] Sound effects (optional)
- [ ] Advanced data visualizations

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Designer**: AI-Assisted Modern UI Design
