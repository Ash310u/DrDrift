# Dr. Drift - Typography & Animation Reference Guide

A comprehensive documentation of all fonts, animation styles, and motion techniques used in the Dr. Drift cinematic parallax website.

---

## Hosted test URL
https://dr-drift-test.vercel.app/
## Table of Contents

1. [Typography System](#typography-system)
2. [Easing Functions](#easing-functions)
3. [CSS Keyframe Animations](#css-keyframe-animations)
4. [CSS Transitions](#css-transitions)
5. [GSAP Animations](#gsap-animations)
6. [Parallax Effects](#parallax-effects)
7. [Micro-interactions](#micro-interactions)
8. [Performance Optimizations](#performance-optimizations)

---

## Typography System

### Font Stack

| Variable | Font Family | Fallback | Usage |
|----------|-------------|----------|-------|
| `--font-display` | **Bebas Neue** | sans-serif | Headlines, titles, product names, navigation index |
| `--font-mono` | **Space Mono** | monospace | Labels, tags, subtitles, buttons, navigation links |
| `--font-body` | **Instrument Sans** | -apple-system, BlinkMacSystemFont, sans-serif | Body text, descriptions, paragraphs |

### Font Characteristics

#### Bebas Neue (Display Font)
- **Type:** Condensed sans-serif
- **Weight:** 400 (Regular)
- **Style:** Uppercase, bold, impactful
- **Letter Spacing:** 0.02em - 0.1em
- **Line Height:** 0.9 - 1.1
- **Use Cases:**
  - Hero title (`clamp(4rem, 12vw, 10rem)`)
  - Section titles (`clamp(2.5rem, 5vw, 4rem)`)
  - Product card names (`1.5rem`)
  - FAQ questions (`1.25rem`)
  - Navigation index (`clamp(3rem, 6vw, 5rem)`)

#### Space Mono (Technical Font)
- **Type:** Monospace
- **Weights:** 400, 700
- **Style:** Technical, precise, science-driven aesthetic
- **Letter Spacing:** 0.1em - 0.3em
- **Text Transform:** Uppercase
- **Use Cases:**
  - Navigation links (`0.75rem`)
  - Brand badge/tag (`0.75rem`)
  - Buttons (`0.75rem - 0.875rem`)
  - Subtitles (`0.875rem`)
  - Labels (`0.75rem`)
  - Loader percentage (`0.875rem`)

#### Instrument Sans (Body Font)
- **Type:** Modern sans-serif
- **Weights:** 400, 500, 600, 700
- **Style:** Clean, readable, professional
- **Line Height:** 1.6 - 1.8
- **Use Cases:**
  - Body paragraphs (`1rem - 1.125rem`)
  - Descriptions (`0.9375rem`)
  - Form inputs (`1rem`)

### Fluid Typography (Clamp)

```css
/* Hero Title - Scales from 4rem to 10rem */
font-size: clamp(4rem, 12vw, 10rem);

/* Section Titles - Scales from 2.5rem to 4rem */
font-size: clamp(2.5rem, 5vw, 4rem);

/* Loader Brand - Scales from 3rem to 5rem */
font-size: clamp(3rem, 8vw, 5rem);

/* Navigation Index - Scales from 3rem to 5rem */
font-size: clamp(3rem, 6vw, 5rem);
```

---

## Easing Functions

### Custom Cubic Bezier Curves

| Name | Value | Character | Usage |
|------|-------|-----------|-------|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast start, smooth deceleration | Primary easing for most animations |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric acceleration/deceleration | Subtle state changes |

### GSAP Easing

| Name | Description | Usage |
|------|-------------|-------|
| `expo.out` | Exponential ease-out | Hero entrance, content reveals |
| `power2.out` | Quadratic ease-out | Section scroll animations |

### Transition Duration Tokens

```css
--transition-fast: 0.2s var(--ease-out-expo);   /* Hover states, micro-interactions */
--transition-medium: 0.4s var(--ease-out-expo); /* Card animations, theme switching */
--transition-slow: 0.8s var(--ease-out-expo);   /* Page transitions, major reveals */
```

---

## CSS Keyframe Animations

### 1. Loader Pulse Animation
**Purpose:** Brand name breathing effect during page load

```css
@keyframes loaderPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```
- **Duration:** 2s
- **Iteration:** Infinite
- **Timing:** Linear (implied)

### 2. Spinner Rotation
**Purpose:** Loading indicator for product switching

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
```
- **Duration:** 1s
- **Iteration:** Infinite
- **Timing:** Linear

### 3. Scroll Indicator Pulse
**Purpose:** Draws attention to scroll capability

```css
@keyframes scrollPulse {
  0%, 100% { opacity: 1; transform: scaleY(1); }
  50% { opacity: 0.5; transform: scaleY(0.8); }
}
```
- **Duration:** 2s
- **Iteration:** Infinite
- **Properties:** Opacity + Scale

### 4. Reviews Carousel Scroll
**Purpose:** Infinite horizontal scrolling testimonials

```css
@keyframes reviewsScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
```
- **Duration:** 30s
- **Iteration:** Infinite
- **Timing:** Linear
- **Pause on Hover:** Yes (`animation-play-state: paused`)

---

## CSS Transitions

### Transition Patterns Used

| Element | Properties | Duration | Trigger |
|---------|------------|----------|---------|
| **Theme Switch** | `background-color`, `color` | 0.4s | Theme toggle |
| **Navbar Scroll** | `background-color`, `backdrop-filter` | 0.4s | Scroll position |
| **Buttons** | `all` | 0.2s | Hover |
| **Cards** | `all` (bg, border, transform) | 0.4s | Hover |
| **Nav Links** | `color`, underline `width` | 0.2s/0.4s | Hover/Active |
| **Hero WebP** | `opacity` | 0.6s | Product switch |
| **FAQ Answer** | `max-height` | 0.4s | Click toggle |
| **FAQ Icon** | `transform` (rotate) | 0.4s | Active state |

### Interactive State Transitions

```css
/* Button Hover - Background fill */
.btn-outline:hover {
  background: var(--text-primary);
  color: var(--bg-primary);
}

/* Card Lift Effect */
.product-card:hover {
  transform: translateY(-8px);
  border-color: var(--accent);
}

/* Image Zoom on Card Hover */
.product-card:hover .product-card-image img {
  transform: scale(1.05);
}

/* Nav Link Underline Grow */
.navbar-links a.active::after {
  width: 100%; /* from 0 */
}
```

---

## GSAP Animations

### Library Used
- **GSAP Core:** v3.12.2
- **Plugin:** ScrollTrigger

### Hero Entrance Sequence
**Technique:** Timeline with staggered reveals

```javascript
const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

tl.from(DOM.heroBadge, { opacity: 0, y: 20, duration: 0.8 })
  .from(DOM.heroTitle, { opacity: 0, y: 50, duration: 1 }, '-=0.5')
  .from(DOM.heroSubtitle, { opacity: 0, y: 30, duration: 0.8 }, '-=0.7')
  .from(DOM.heroDescription, { opacity: 0, y: 30, duration: 0.8 }, '-=0.6')
  .from('.hero-cta-group', { opacity: 0, y: 30, duration: 0.8 }, '-=0.6')
  .from('.hero-nav', { opacity: 0, x: 50, duration: 0.8 }, '-=0.6')
  .from('.hero-social', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
  .from('.scroll-indicator', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4');
```

**Animation Properties:**
| Element | From Values | Duration | Offset |
|---------|-------------|----------|--------|
| Badge | `opacity: 0, y: 20` | 0.8s | Start |
| Title | `opacity: 0, y: 50` | 1.0s | -0.5s |
| Subtitle | `opacity: 0, y: 30` | 0.8s | -0.7s |
| Description | `opacity: 0, y: 30` | 0.8s | -0.6s |
| CTA Group | `opacity: 0, y: 30` | 0.8s | -0.6s |
| Navigation | `opacity: 0, x: 50` | 0.8s | -0.6s |
| Social | `opacity: 0, y: 20` | 0.6s | -0.4s |
| Scroll Indicator | `opacity: 0, y: 20` | 0.6s | -0.4s |

### Product Switch Animation
**Technique:** Sequential fade out/in with content swap

```javascript
// Fade out
gsap.to([DOM.heroTitle, DOM.heroSubtitle, DOM.heroDescription], {
  opacity: 0,
  y: -20,
  duration: 0.3,
  stagger: 0.05,
  onComplete: () => { /* Update content */ }
});

// Fade in
gsap.to([DOM.heroTitle, DOM.heroSubtitle, DOM.heroDescription], {
  opacity: 1,
  y: 0,
  duration: 0.5,
  stagger: 0.05
});
```

### Section Scroll Reveals
**Technique:** ScrollTrigger with staggered children

```javascript
gsap.from(header.children, {
  opacity: 0,
  y: 40,
  duration: 0.8,
  stagger: 0.1,
  scrollTrigger: {
    trigger: header,
    start: 'top 80%',
    toggleActions: 'play none none none',
  }
});

gsap.from(cards, {
  opacity: 0,
  y: 40,
  duration: 0.6,
  stagger: 0.1,
  scrollTrigger: {
    trigger: cards[0],
    start: 'top 85%',
    toggleActions: 'play none none none',
  }
});
```

---

## Parallax Effects

### Hero Background Parallax
**Technique:** GSAP ScrollTrigger with scrub

```javascript
gsap.to('.hero-webp', {
  scale: 1.1,
  yPercent: 10,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
  }
});
```

**Properties:**
| Property | Start Value | End Value | Description |
|----------|-------------|-----------|-------------|
| `scale` | 1 | 1.1 | Subtle zoom in |
| `yPercent` | 0 | 10 | Vertical offset |

**Performance:**
- Uses `will-change: transform` on hero image
- GPU-accelerated transforms only (no layout/paint)
- Scrub value of 1 for smooth interpolation

### Navbar Scroll Effect
**Technique:** ScrollTrigger class toggle

```javascript
ScrollTrigger.create({
  trigger: '.hero',
  start: 'top top',
  end: '100px top',
  onLeave: () => DOM.navbar.classList.add('scrolled'),
  onEnterBack: () => DOM.navbar.classList.remove('scrolled'),
});
```

**Visual Change:**
- Background: Transparent → `rgba(10, 10, 10, 0.9)`
- Backdrop filter: None → `blur(20px)`

---

## Micro-interactions

### Hover Effects

| Element | Effect | Properties |
|---------|--------|------------|
| Buttons | Fill/unfill | Background, color |
| Cards | Lift + border highlight | `translateY(-8px)`, `border-color` |
| Card Images | Zoom | `scale(1.05)` |
| Nav Buttons | Lift | `translateY(-2px)` |
| Social Icons | Lift + color | `translateY(-2px)`, color change |
| Theme Toggle | Border highlight | `border-color: accent` |
| Nav Links | Underline grow | `width: 0 → 100%` |

### Click/Tap Feedback

| Element | Effect |
|---------|--------|
| FAQ Accordion | Icon rotate 45° |
| Product Cards | Smooth scroll to hero |
| Form Submit | Button state change (text + color) |

### Touch/Swipe Gestures

```javascript
// Vertical swipe on hero section
heroSection.addEventListener('touchstart', (e) => {
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

heroSection.addEventListener('touchend', (e) => {
  touchEndY = e.changedTouches[0].screenY;
  handleSwipe(); // Threshold: 50px
});
```

### Keyboard Navigation

```javascript
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') prevProduct();
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextProduct();
});
```

---

## Performance Optimizations

### GPU-Accelerated Properties
All animations use transform-based properties for optimal performance:
- `transform: translateX/Y()` - Position changes
- `transform: scale()` - Size changes
- `transform: rotate()` - Rotation
- `opacity` - Visibility changes

### Will-Change Hints
```css
.hero-webp {
  will-change: transform;
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .reviews-track {
    animation: none;
    flex-wrap: wrap;
    justify-content: center;
  }
}
```

### Passive Event Listeners
```javascript
heroSection.addEventListener('touchstart', handler, { passive: true });
heroSection.addEventListener('touchend', handler, { passive: true });
```

### RequestAnimationFrame for Scroll
```javascript
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateActiveNav();
      ticking = false;
    });
    ticking = true;
  }
});
```

---

## Animation Timeline Summary

```
Page Load
    │
    ├── [0ms] Loader appears with pulse animation
    │
    ├── [100ms intervals] Progress bar fills
    │
    ├── [WebP loaded] Progress hits 100%
    │
    ├── [500ms delay] Loader fades out
    │
    └── Hero Entrance Timeline
            │
            ├── [0.0s] Badge fades in ↑
            ├── [0.3s] Title fades in ↑↑
            ├── [0.5s] Subtitle fades in ↑
            ├── [0.6s] Description fades in ↑
            ├── [0.6s] CTA buttons fade in ↑
            ├── [0.6s] Navigation slides in ←
            ├── [0.8s] Social icons fade in ↑
            └── [0.8s] Scroll indicator fades in ↑

Scrolling
    │
    ├── Hero parallax (scale + translate)
    │
    ├── Navbar becomes solid (100px scroll)
    │
    └── Section reveals (80-85% viewport trigger)
            │
            ├── Headers with staggered children
            └── Cards with 0.1s stagger

Product Switch
    │
    ├── [0.0s] Content fades out ↑
    ├── [0.3s] Image crossfade begins
    ├── [0.5s] New image visible
    └── [0.5s] Content fades in ↓
```

---

## Quick Reference: CSS Variables

```css
/* Fonts */
--font-display: 'Bebas Neue', sans-serif;
--font-mono: 'Space Mono', monospace;
--font-body: 'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif;

/* Easing */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);

/* Transitions */
--transition-fast: 0.2s var(--ease-out-expo);
--transition-medium: 0.4s var(--ease-out-expo);
--transition-slow: 0.8s var(--ease-out-expo);
```

---

## External Dependencies

| Library | Version | CDN | Purpose |
|---------|---------|-----|---------|
| GSAP | 3.12.2 | cdnjs | Core animation engine |
| ScrollTrigger | 3.12.2 | cdnjs | Scroll-based animations |
| Google Fonts | - | fonts.googleapis.com | Typography |

---

*Documentation generated for Dr. Drift Cinematic Parallax Website*

