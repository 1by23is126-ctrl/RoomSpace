# RoomSpace - Premium Interior Design Homepage

A stunning, modern interior design homepage built with Next.js 14, React, Framer Motion, and Tailwind CSS.

## Design Philosophy

This is NOT a typical interior design website. It's designed like a $100M+ funded startup with:

- **Asymmetrical layouts** - Breaking the grid intentionally
- **Bold typography** - Typography as a design element (up to 140px)
- **Premium animations** - Fade, slide, stagger, text reveal, image reveal, hover tilt, card lifting
- **Poster-like aesthetic** - Editorial magazine meets graphic poster design
- **Minimal navigation** - Logo, one CTA, small menu icon
- **Limited color palette** - One strong brand color (#FF4A2A) on dark background (#090909)

## Features

✨ **Premium Animations**
- Smooth fade and slide transitions
- Staggered text reveals
- Hover tilt effects
- Card lifting on interaction
- Image reveals

🎨 **Modern Design**
- Dark theme with vibrant primary color
- Asymmetrical composition
- Overlapping elements and cards
- Rotated cards and intentional grid breaking
- Editorial-style layouts

📱 **Responsive**
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd RoomSpace
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
RoomSpace/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles & Tailwind directives
├── components/
│   ├── Navigation.tsx      # Header with menu
│   ├── Hero.tsx            # Hero section with search
│   ├── ProjectCards.tsx    # Featured projects grid
│   ├── FeaturedProjects.tsx # Editorial project showcase
│   ├── CTA.tsx             # Call-to-action section
│   └── Footer.tsx          # Footer with links
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Technologies

- **Next.js 14** - React framework for production
- **React 18** - UI library
- **Framer Motion** - Advanced animations
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript
- **Lucide React** - Beautiful icons

## Color Palette

```
Background:     #090909
Primary:        #FF4A2A
White:          #FFFFFF
Secondary Text: #A4A4A4
Borders:        rgba(255,255,255,0.08)
```

## Typography

- Font Family: **Space Grotesk**
- Style: **Bold, Heavy, Uppercase**
- Sizes: Up to 140px for headlines

## Build for Production

```bash
npm run build
npm start
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)

---

Designed to stand out. Built to impress.
