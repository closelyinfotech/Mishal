# Mishal - Fashion Model Portfolio

A premium, animated single-page portfolio website built with React, Vite, Tailwind CSS, Framer Motion, GSAP, and Lenis smooth scroll.

## ✨ Features

- 🎨 **Bold Editorial Design** - Dark creative-agency look with glowing orange gradients
- ⚡ **Smooth Animations** - Framer Motion, GSAP ScrollTrigger, and Lenis smooth scroll
- 📱 **Fully Responsive** - Mobile-first design that looks great on all devices
- 🎭 **Custom Cursor** - Interactive orange cursor that grows on hover
- 🖼️ **Portfolio Gallery** - Masonry grid with lightbox and category filters
- 📊 **Animated Counters** - Stats that count up when scrolled into view
- 🎪 **Infinite Marquee** - Scrolling text strips between sections
- 🎯 **Smooth Scroll** - Buttery smooth scrolling with Lenis
- ♿ **Accessible** - Respects prefers-reduced-motion
- 🔧 **Easy to Edit** - All content in one `data.js` file

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Images

Add your images to the `public/images/` folder:
- `hero.jpg` - Your magazine-cover style portrait
- `About.webp` - Photo for the About section  
- `og-image.jpg` - Social media preview image (1200x630px)

### 3. Update Content

Edit `src/data.js` to customize:
- Personal information (name, tagline, location)
- About text
- Model measurements and details
- Contact links (Instagram, WhatsApp, Email)
- Portfolio images
- Stats and values

### 4. Run Development Server

```bash
npm run dev
```

The site will open at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

The optimized site will be in the `dist/` folder, ready to deploy.

## 📁 Project Structure

```
mishal-portfolio/
├── public/
│   └── images/           # Image assets
│       ├── hero.jpg
│       ├── About.webp
│       └── og-image.jpg
├── src/
│   ├── components/       # React components
│   │   ├── Loader.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Values.jsx
│   │   ├── ModelDetails.jsx
│   │   ├── Marquee.jsx
│   │   ├── Portfolio.jsx
│   │   ├── FeaturedCover.jsx
│   │   ├── Journey.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data.js          # All content (EDIT THIS!)
│   ├── index.css        # Global styles
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Color Theme

- **Background Dark**: `#140A06` (deep brown-black)
- **Primary Orange**: `#F2480F` to `#FF7A1A` (gradients)
- **Cream Cards**: `#FFF8EA`
- **Text on Dark**: `#FFFFFF`
- **Muted Text**: `#C9B8AD`

## 🔧 Customization Guide

### Changing Colors

Edit `tailwind.config.js`:

```js
colors: {
  dark: '#140A06',
  'orange-primary': '#F2480F',
  'orange-light': '#FF7A1A',
  cream: '#FFF8EA',
  muted: '#C9B8AD',
}
```

### Adding More Gallery Images

Edit `src/data.js`:

```js
gallery: [
  {
    src: "/images/your-image.jpg",
    alt: "Description of image",
    category: "Editorial" // or "Portrait", "Lifestyle"
  },
  // Add more images...
]
```

### Updating Contact Information

Edit `src/data.js`:

```js
contact: {
  instagram: "https://instagram.com/your_username",
  whatsapp: "https://wa.me/919876543210",
  email: "your.email@example.com"
}
```

### Changing Model Details

Edit `src/data.js`:

```js
details: {
  height: "5'6\" (168 cm)",
  bust: "34\"",
  waist: "28\"",
  hips: "36\"",
  hair: "Black",
  eyes: "Brown",
  skinTone: "Warm Medium",
  shoeSize: "7 (US)",
  location: "Your City, State",
  languages: ["English", "Tamil", "Hindi"]
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repo on [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite and deploy

### Deploy to Netlify

1. Run `npm run build`
2. Drag the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to GitHub Pages

```bash
npm run build
# Then deploy the dist/ folder to gh-pages branch
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is for personal use. Feel free to customize and deploy for your portfolio.

## 🙏 Credits

Built with:
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP](https://greensock.com/gsap/)
- [Lenis](https://lenis.darkroom.engineering/)

---

**Made with ❤️ for Mishal**
