# Akpu Videos - Mini Movie App

A modern, responsive movie app with video cards, light/dark theme toggle, and smooth animations.

## Features

✨ **Movie Cards**
- Beautiful card design with video thumbnails
- Hover effects with video preview
- Category badges and ratings
- Duration display

🎬 **Video Player**
- Full-screen video modal
- Replaceable video sources
- Play/pause controls
- Close with ESC key or click outside

🔍 **Search & Filter**
- Real-time search functionality
- Category filtering (All, Action, Comedy, Drama, Horror)
- Smooth transitions

🎨 **Theme Toggle**
- Light theme (white background)
- Dark theme (dark background)
- Persistent theme preference
- Smooth color transitions

📱 **Responsive Design**
- Mobile-first approach
- Works on all screen sizes
- Touch-friendly interface

## File Structure

```
akpu-videos/
├── index.html       (Main HTML structure)
├── styles.css       (Styling with light/dark themes)
└── script.js        (JavaScript functionality)
```

## How to Use

### Basic Setup

1. Open `index.html` in your web browser
2. Click the sun/moon icon to toggle between light and dark themes
3. Search for movies using the search bar
4. Filter movies by category
5. Click on any movie card to watch the video

### Replacing Video Sources

To add your own videos, edit the `movies` array in `script.js`:

```javascript
const movies = [
    {
        id: 1,
        title: "Your Movie Title",
        description: "Your movie description here",
        category: "action", // Akpu, Rice, swallows, or Akpu only
        duration: "2h 15m",
        rating: 4.5,
        videoSrc: "path/to/your/video.mp4", // ← Replace this with your video URL
        thumbnail: "path/to/thumbnail.jpg"
    },
    // Add more movies...
];
```

### Video Source Options

You can use various types of video sources:

1. **Local Files:**
   ```javascript
   videoSrc: "videos/my-movie.mp4"
   ```

2. **External URLs:**
   ```javascript
   videoSrc: "https://example.com/video.mp4"
   ```

3. **YouTube (requires iframe):**
   For YouTube videos, you'll need to modify the video player structure

4. **Sample Videos (for testing):**
   ```javascript
   videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4"
   ```

### Adding New Movies

To add a new movie, simply add a new object to the `movies` array:

```javascript
{
    id: 10,
    title: "New Movie",
    description: "Amazing new movie description",
    category: "action",
    duration: "2h 00m",
    rating: 4.8,
    videoSrc: "videos/new-movie.mp4",
    thumbnail: "https://example.com/thumbnail.jpg"
}
```

### Customizing Categories

You can add new categories by:

1. Adding filter buttons in `index.html`:
   ```html
   <button class="filter-btn" data-category="sci-fi">Sci-Fi</button>
   ```

2. Using the new category in your movie data:
   ```javascript
   category: "sci-fi"
   ```

### Changing Theme Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --accent-color: #e74c3c;  /* Change this for different accent color */
    --accent-hover: #c0392b;  /* Hover state color */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features Breakdown

### Theme Toggle
- Click the sun/moon icon in the navbar
- Theme preference is saved to localStorage
- Automatically applied on page reload

### Search
- Type in the search box
- Searches through movie titles, descriptions, and categories
- Results update in real-time

### Filter
- Click any category button
- Shows only movies in that category
- "All" button shows all movies

### Video Modal
- Click any movie card to open
- Video plays automatically
- Close by:
  - Clicking the X button
  - Clicking outside the modal
  - Pressing ESC key

## Performance Tips

1. **Video Files:**
   - Use compressed video files (H.264 codec recommended)
   - Keep file sizes reasonable (<50MB for web)

2. **Thumbnails:**
   - Use optimized images
   - Recommended size: 500x300px

3. **Loading:**
   - Videos only play on hover or when opened
   - Lazy loading for better performance

## Customization Ideas

1. **Add More Categories:**
   - Sci-Fi, Romance, Thriller, Documentary, etc.

2. **Add More Information:**
   - Director, Cast, Release year
   - User reviews
   - Watch later list

3. **Enhanced Features:**
   - Favorites/Bookmarks
   - Watch history
   - User ratings
   - Playlists

## Troubleshooting

**Videos not playing?**
- Check video file paths are correct
- Ensure video format is supported (MP4 recommended)
- Check browser console for errors

**Theme not persisting?**
- Check if localStorage is enabled in your browser
- Clear browser cache and try again

**Cards not showing?**
- Check JavaScript console for errors
- Ensure all files are in the same directory

## Credits

- Icons: SVG icons (inline)
- Sample videos: W3Schools
- Fonts: System fonts (Segoe UI)

## License

Free to use for personal and commercial projects.

---

**Enjoy Akpu Videos! 🎬**
