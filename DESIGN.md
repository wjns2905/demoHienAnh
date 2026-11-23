---
name: ULIS Connect Design System
description: Modern White-Pink Gradient Minimalist Design System for ULIS Connect U-Podcast Platform
colors:
  primary: "#E11D48"
  primary-deep: "#BE123C"
  primary-light: "#FB7185"
  accent-rose: "#F43F5E"
  neutral-bg: "#FFFFFF"
  neutral-surface: "#FFFFFF"
  neutral-surface-subtle: "#FFF5F8"
  neutral-surface-soft: "#FFF0F5"
  neutral-border: "#FFE4E6"
  neutral-text: "#0F172A"
  neutral-text-muted: "#64748B"
  neutral-text-tinted: "#881337"
typography:
  display:
    fontFamily: "Space Grotesk, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Space Grotesk, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent-rose}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.pill}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-secondary:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text-tinted}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card-default:
    backgroundColor: "{colors.neutral-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: ULIS Connect

## Overview

**Creative North Star: "The Modern Editorial Sanctuary"**

ULIS Connect is an editorial, humanist, and minimalist podcast platform designed specifically for students at the University of Languages and International Studies (ULIS – VNU). Rejecting both the dark techno-clutter of generic stream aggregators and the sterile look of standard university websites, ULIS Connect embodies a warm, sophisticated White-Pink Gradient aesthetic inspired by the VOXEN Framer architecture.

The interface pairs crisp modern geometry with gentle atmospheric warmth. Pure white surfaces (`#FFFFFF`) transition into soft blush gradients (`#FFF5F8` → `#FFF0F5`), anchored by punchy rose-cherry accents (`#E11D48` → `#F43F5E`) and authoritative Space Grotesk typography. Every component—from the docked audio player to the hardware simulator console and the electronic boarding pass ticket—celebrates craft, legibility, and psychological safety.

**Key Characteristics:**
- **Pristine White Canvas with Soft Blush Atmosphere**: Clean white backdrops layered with subtle rose tinting to eliminate harsh coldness while maintaining peak readability.
- **Editorial Typography Hierarchy**: High-contrast Space Grotesk headlines paired with Be Vietnam Pro body copy for impeccable Vietnamese text legibility.
- **Craft-Centered Visual Affordances**: Tactile pill buttons, hardware mixer fader strips, glowing oscilloscope waveforms, and perforated flight-ticket boarding passes.
- **Zero Anti-Patterns**: Tinted secondary copy on colored surfaces (`text-rose-900` on `bg-rose-50`), zero washed-out gray text, WCAG AA compliance throughout.

## Colors

The palette balances clean white purity with vibrant, compassionate rose-pink accents that convey empathy, youthfulness, and academic prestige.

### Primary
- **Rose Cherry Accent** (`#E11D48` / `#F43F5E`): The primary brand identifier, used for high-intent actions, active play buttons, key metric highlights, and live broadcast indicators.
- **Deep Crimson** (`#BE123C`): Hover and active states for primary actions, providing high-contrast depth.

### Secondary
- **Blush Rose Soft** (`#FB7185`): Secondary gradients, active borders, and highlight tags.

### Neutral
- **Pure White Canvas** (`#FFFFFF`): Base background and elevated card surface.
- **Whisper Rose Surface** (`#FFF5F8`): Subtle section alternates, table row alternating tint, and footer background.
- **Warm Blush Surface** (`#FFF0F5`): Highlighted container cards, leader badge backgrounds, and accent strips.
- **Deep Slate Text** (`#0F172A`): Primary headings and high-priority content (contrast ratio > 12:1).
- **Muted Slate Body** (`#64748B`): Secondary text on pure white surfaces (contrast ratio > 4.5:1).
- **Tinted Rose Text** (`#881337` / `#9F1239`): Secondary and label text placed on blush surfaces (`bg-rose-50`), eliminating washed-out gray-on-color artifacts.

### Named Rules
**The Tinted Neutral Rule.** Never render neutral gray text (`text-slate-500` or `text-gray-500`) directly on a colored surface (`bg-rose-50` or `bg-rose-100`). Always tint the text with a deeper shade of that color family (`text-rose-900` or `text-rose-950`) to maintain warmth and optical saturation.

**The One Voice Rule.** The primary gradient (`#E11D48` → `#F43F5E`) is reserved strictly for interactive calls-to-action, playback controls, and key quantitative data points. It occupies ≤10% of any viewport.

## Typography

**Display & Headline Font:** Space Grotesk (geometric, rhythmic, confident)  
**Body Font:** Be Vietnam Pro (warm, humanist, optimized for Vietnamese tone marks)  
**Script Accent Font:** Agbalumo (applied sparingly on logo signature and personal quotes)

### Hierarchy
- **Display** (700 weight, `clamp(2rem, 5vw, 3.75rem)`, line-height 1.1, tracking `-0.03em`): Hero title and section master headlines.
- **Headline** (700 weight, `clamp(1.5rem, 3.5vw, 2.25rem)`, line-height 1.2, tracking `-0.02em`): Section titles, modal headers, major feature titles.
- **Title** (700 weight, `1.125rem`–`1.25rem`, line-height 1.3, tracking `-0.01em`): Episode card titles, component group labels, board ticket headers.
- **Body** (400 weight, `0.875rem`–`1rem`, line-height 1.6, tracking `normal`): General copy, descriptions, testimonials, and advisory details. Optimal line measure 65–75ch.
- **Label / Code** (600 weight, `0.6875rem`–`0.75rem`, letter-spacing `0.08em`, uppercase): Category kickers, timestamp indicators, metadata badges.

### Named Rules
**The Tabular Numerals Rule.** All timestamps, financial amounts, percentage metrics, and step numbers must enforce `font-variant-numeric: tabular-nums` to guarantee vertical digit alignment across frames and tables.

## Layout

- **Container Scale**: Global layout follows `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` for consistent horizontal margin rhythm.
- **Vertical Rhythm**: Major sections breathe with `py-24` (96px) spacing, punctuated by delicate 1px rose dividers (`border-t border-rose-100/80`).
- **Responsive Viewport Fit**: Every hero and interactive block adapts seamlessly between 390px (mobile iPhone) and 1440px+ (desktop) with zero horizontal overflow (`hasOverflow: false`).

## Elevation & Depth

ULIS Connect uses a modern hybrid depth model: crisp delicate borders (`1px solid rgba(225, 29, 72, 0.12)`) supported by directional ambient blur shadows (`box-shadow: 0 4px 20px -2px rgba(225, 29, 72, 0.04)`).

### Shadow Vocabulary
- **Shadow Clean** (`0 4px 20px -2px rgba(225, 29, 72, 0.04)`): Rest state for white cards on blush backgrounds.
- **Shadow Elevated** (`0 12px 30px -4px rgba(225, 29, 72, 0.10)`): Hover state for episode cards and active docked player container.
- **Shadow Pink Glow** (`0 8px 24px -2px rgba(244, 63, 94, 0.35)`): Primary action buttons and play controls to signal tactile clickability.

### Named Rules
**The Single Elevation Rule.** Never layer heavy dark box-shadows on top of thick borders. A 1px border paired with an atmospheric rose blur shadow conveys lightness and luxury.

## Shapes

- **Base Cards**: 16px to 20px (`rounded-2xl` / `rounded-3xl`) with gentle inner padding (24px to 36px).
- **Interactive Controls**: Pill-shaped (`rounded-full`) for all buttons, search chips, and tab filters.
- **Hardware Chassis**: 16px radius with recessed dark displays (`bg-[#160912]`) for oscilloscopes and console meters.

## Components

### Primary Button
- **Shape**: Pill (`rounded-full`, 9999px).
- **Background**: Rose-Pink Gradient (`linear-gradient(to right, #F43F5E, #EC4899, #FB7185)`).
- **Text**: Pure White (`#FFFFFF`), font weight 700, 12px to 14px.
- **States**: `hover:opacity-95`, `active:scale-98`, `focus-visible:ring-2 focus-visible:ring-rose-500`.

### Secondary Pill Button
- **Shape**: Pill (`rounded-full`).
- **Background**: White (`#FFFFFF`) with 1px `border-rose-200/80`.
- **Text**: Tinted Rose (`text-rose-900`), font weight 600.
- **States**: `hover:bg-rose-50 hover:text-rose-950`, `active:scale-98`.

### Episode Horizontal Card
- **Shape**: 16px border-radius (`rounded-2xl`).
- **Surface**: White (`#FFFFFF`) with 1px `border-rose-100`.
- **States**: `hover:border-rose-300 hover:shadow-clean`, active streaming state adds `ring-1 ring-rose-300 bg-rose-50/50`.

### Boarding Pass E-Ticket
- **Shape**: Dual-section perforated card with semicircular notch cutouts.
- **Typography**: Space Grotesk display codes (`VN-ULIS`, `SEAT A6-01`), barcode strip, and QR validation stamp.

## Do's and Don'ts

### Do:
- **Do** tint secondary and label text on colored backgrounds using deeper shades of the background hue (`text-rose-900` on `bg-rose-50`).
- **Do** preserve the Space Grotesk and Be Vietnam Pro font pairing for all headings and body copy.
- **Do** ensure all numerical indicators (percentages, timestamps, financial figures) use `tabular-nums`.
- **Do** provide smooth transitions (`0.2s`–`0.3s cubic-bezier(0.16, 1, 0.3, 1)`) for all button and card interactions.

### Don't:
- **Don't** use generic gray text on pink/rose colored cards or buttons.
- **Don't** reintroduce harsh matte-black backgrounds or heavy neobrutalist offset drop-shadows.
- **Don't** allow horizontal scroll overflow on any mobile or desktop screen width.
- **Don't** alter or delete the 2 core proposal documents in `Tài liệu/`.
