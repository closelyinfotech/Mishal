# Setting Up Your Images

## Step 1: Save Your Photos

You mentioned you have photos. Please save them with these exact names in the `public/images/` folder:

### Required Images:

1. **hero.jpg** 
   - The magazine-cover style portrait you uploaded (the one you want on the hero section)
   - Recommended size: 800-1200px width
   
2. **About.webp**
   - The black dress photo (looking down with cream background)
   - Recommended size: 600-1000px width

3. **og-image.jpg** (Optional but recommended)
   - Any portrait for social media sharing
   - Recommended size: 1200x630px

## Step 2: Add to the Project

Simply copy your photos into this folder:
```
d:\Mishal\mishal-portfolio\public\images\
```

Make sure the filenames match exactly:
- `hero.jpg` (or `hero.png`)
- `About.webp` (or `about.png`)
- `og-image.jpg` (or `og-image.png`)

## Step 3: Using Your Uploaded Photo

The photo you uploaded (black dress, looking down) should be saved as:
```
d:\Mishal\mishal-portfolio\public\images\About.webp
```

## Step 4: If You Have More Photos

To add more photos to the gallery:

1. Save them in `public/images/` with any name (e.g., `photo1.jpg`, `photo2.jpg`)
2. Edit `src/data.js`
3. Add entries to the `gallery` array:

```javascript
gallery: [
  {
    src: "/images/photo1.jpg",
    alt: "Description of the photo",
    category: "Editorial" // or "Portrait" or "Lifestyle"
  },
  {
    src: "/images/photo2.jpg",
    alt: "Another description",
    category: "Portrait"
  },
  // Add more...
]
```

## Temporary Solution

Until you add your real photos, the site will show broken image icons. To test with placeholders:

1. Download any placeholder images from:
   - https://placeholder.com/
   - https://picsum.photos/800/1000
   
2. Save them as `hero.jpg` and `About.webp` in `public/images/`

3. Replace them with your real photos later

## Image Optimization Tips

For best performance:
- Use JPG format for photos
- Compress images to under 500KB each
- Recommended tools:
  - TinyPNG.com (online)
  - Squoosh.app (online)
  - ImageOptim (Mac)
  - FileOptimizer (Windows)
