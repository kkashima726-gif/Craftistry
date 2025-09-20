# How to Add Multiple Images to Your Craftistry Project

## Step 1: Create Directory Structure

Create the following directories in your `public/products/` folder:

```
public/products/
├── madhubani/
├── mandana/
├── gond/
├── warli/
├── kalighat/
├── pichwai/
├── kerala-mural/
├── kangra/
└── default/
```

## Step 2: Add Your Images

For each category, add 3 images with descriptive names:

### Madhubani Art
- `festival-scene-1.jpg`
- `festival-scene-2.jpg`
- `festival-scene-3.jpg`

### Mandana Drawing
- `decorative-pattern-1.jpg`
- `decorative-pattern-2.jpg`
- `decorative-pattern-3.jpg`

### Gond Art
- `peacock-feathers-1.jpg`
- `peacock-feathers-2.jpg`
- `peacock-feathers-3.jpg`

### Warli Painting
- `tribal-dance-1.jpg`
- `tribal-dance-2.jpg`
- `tribal-dance-3.jpg`

### Kalighat Art
- `goddess-durga-1.jpg`
- `goddess-durga-2.jpg`
- `goddess-durga-3.jpg`

### Pichwai Art
- `shrinathji-1.jpg`
- `shrinathji-2.jpg`
- `shrinathji-3.jpg`

### Kerala Mural
- `hanuman-1.jpg`
- `hanuman-2.jpg`
- `hanuman-3.jpg`

### Kangra Painting
- `nature-landscape-1.jpg`
- `nature-landscape-2.jpg`
- `nature-landscape-3.jpg`

## Step 3: Image Requirements

- **Format**: JPG, PNG, or WebP
- **Size**: Recommended 800x800px or larger
- **Quality**: High resolution for best display
- **Naming**: Use descriptive names with numbers (1, 2, 3)

## Step 4: Alternative: Use Your Own Image Names

If you want to use different image names, update the `getProductImages` function in `src/data/mockData.ts` to match your actual file names.

## Step 5: Test Your Images

After adding images, run your development server:
```bash
npm run dev
```

The images will be automatically loaded and displayed in your product galleries.

## Benefits of This Approach

1. **Performance**: Images are served directly from the public folder
2. **Organization**: Easy to manage and update images
3. **Scalability**: Can easily add more images per product
4. **SEO**: Better for search engine optimization
5. **Offline**: Works without internet connection
