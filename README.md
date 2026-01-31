# EchoSearch 🔍

A beautiful, modern search engine with dark mode and domain detection. Built with vanilla HTML, CSS, and JavaScript.

## Features ✨

- 🌙 **Dark Mode & Light Mode** - Toggle between themes with one click
- 🔍 **Real Search Results** - Integrated Wikipedia search API
- 🌐 **Domain Detection** - Type any domain (google.com, github.com) and go directly there
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Fast & Lightweight** - No frameworks, pure vanilla JavaScript
- 🎨 **Beautiful UI** - Smooth animations and modern design

## Quick Start

1. Clone this repository:
```bash
git clone https://github.com/Nklbmdq/echosearch.git
cd echosearch
```

2. Open `index.html` in your browser:
   - **Windows:** Double-click `index.html`
   - **Mac/Linux:** Right-click → Open with → Your browser

3. Start searching!

## How to Use

### Search the Web
- Type any search term (e.g., "python programming")
- Click "Search" or press Enter
- Results appear instantly with Wikipedia integration

### Go to a Website
- Type a domain (e.g., `google.com`, `github.com`, `reddit.com/r/programming`)
- Click Search
- You'll be taken directly to that website in a new tab

### Toggle Dark Mode
- Click the 🌙 (moon) button in the top-right corner
- Your preference is saved automatically

## File Structure

```
echosearch/
├── index.html      # Main HTML file
├── styles.css      # Styling with dark/light mode
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript (Vanilla)** - No dependencies
- **Wikipedia API** - Free search results
- **LocalStorage** - Theme persistence

## Features in Detail

### Dark Mode
- Click the theme toggle button (top-right)
- Automatically saved to your browser
- Uses CSS variables for easy switching
- Smooth transitions between modes

### Search Results
- Real results powered by Wikipedia
- Click any link to open in new tab
- Shows URL, title, and description
- Hover effects for better UX

### Domain Detection
- Automatically detects domain patterns
- Supports TLDs: .com, .org, .net, .edu, .gov, etc.
- Works with subdomains and paths
- Example: `github.com/username/repo` → opens GitHub

## Browser Support

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Customization

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary: #667eea;
    --primary-dark: #764ba2;
    /* ... other colors ... */
}
```

### Change Logo
Replace the text in `index.html`:
```html
<h1 class="logo">YourBrandName</h1>
```

## Live Demo

Visit your live site: **https://nklbmdq.github.io/echosearch/**

## Future Enhancements

- [ ] Add custom search engine options (Google, Bing, DuckDuckGo)
- [ ] Search history
- [ ] Bookmarks feature
- [ ] Custom themes
- [ ] Search suggestions autocomplete

## License

MIT License - Feel free to use this for personal or commercial projects

## Contributing

Feel free to fork and submit pull requests!

---

Made with ❤️ by Nklbmdq
