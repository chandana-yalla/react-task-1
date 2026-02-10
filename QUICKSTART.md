# Quick Start Guide

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v20.16.0 or higher
- **npm** (comes with Node.js)

### 2. Installation (One-time setup)

```bash
# Navigate to project directory
cd "C:\Users\God\Desktop\new task"

# Install all dependencies
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:5173/**

The browser will automatically reload when you make changes to the code.

## 📝 How to Use the App

1. **Open the application** in your web browser
2. **Enter a GitHub username** in the search field (e.g., "torvalds", "gvanrossum", "octocat")
3. **Click "Search"** or press **Enter**
4. **Wait for the profile to load** - you'll see a loading spinner
5. **View the profile information:**
   - Avatar image
   - Full name and username
   - Bio
   - Location
   - Website (if available)
   - Followers and Following counts
   - Number of public repositories
6. **Click "View on GitHub"** to visit the user's GitHub profile

## 🧪 Testing the App

### Try these GitHub usernames:
- `octocat` - GitHub's mascot profile
- `torvalds` - Linus Torvalds (Linux creator)
- `gvanrossum` - Guido van Rossum (Python creator)
- `markdownmirror` - Any valid GitHub username works!

### Test error handling:
- Try searching for a non-existent username (e.g., "xyzabc12345notreal")
- You should see an error message

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview production build:
```bash
npm run preview
```

## 📁 Project Files

### Main Application Files
- `src/App.jsx` - Main application component
- `src/components/SearchForm.jsx` - Search input component
- `src/components/UserProfile.jsx` - Profile display component
- `src/index.css` - Global styles
- `src/main.jsx` - Application entry point

### Configuration Files
- `vite.config.js` - Vite build configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `package.json` - Project dependencies and scripts

### Documentation
- `README.md` - Full project documentation
- `IMPLEMENTATION.md` - Implementation details

## 🔧 Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | Build for production to `dist/` folder |
| `npm run preview` | Preview production build locally |

## 🐛 Troubleshooting

### Port 5173 Already in Use?
Vite will automatically use the next available port (5174, 5175, etc.). Check the terminal for the correct URL.

### Styles not loading?
Try:
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run dev
```

### Blank page showing?
- Check browser console for errors (F12)
- Ensure you're visiting http://localhost:5173/
- Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [GitHub API Docs](https://docs.github.com/en/rest)

## 🌟 Features

✅ Search GitHub users  
✅ View user profiles  
✅ See follower/following counts  
✅ Check public repositories  
✅ Responsive design (mobile, tablet, desktop)  
✅ Beautiful dark theme  
✅ Real-time error handling  
✅ Loading indicators  

## 🎯 Next Steps

1. Try searching for different GitHub users
2. Explore the code in `src/components/`
3. Customize the styling in `tailwind.config.js`
4. Build the app with `npm run build`
5. Deploy to GitHub Pages, Vercel, or Netlify!

Enjoy! 🎉
