# GitHub User Search App

A modern React application that allows users to search for GitHub user profiles and view their profile information.

## Features

- ✨ **Search GitHub Users** - Enter any GitHub username to fetch user data
- 👤 **User Profile Display** - View comprehensive profile information including:
  - Avatar image
  - User name and login handle
  - Bio
  - Location
  - Website link
  - Followers count
  - Following count
  - Public repositories count
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- ⚡ **Real-time Search** - Uses GitHub API for live data
- 📱 **Fully Responsive** - Works seamlessly on all devices

## Tech Stack

- **React.js** - UI library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Fetch API** - For API requests to GitHub
- **JavaScript ES6+** - Modern JavaScript features

## Project Structure

```
src/
├── components/
│   ├── SearchForm.jsx      # Search input and button component
│   └── UserProfile.jsx     # Profile display component with stats
├── App.jsx                  # Main application component
├── App.css                  # Application styles
├── index.css               # Global styles with Tailwind directives
├── main.jsx                # Entry point
└── index.html              # HTML template
```

## Installation

1. **Clone or extract the project**
   ```bash
   cd "C:\Users\God\Desktop\new task"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173/`
   - The app will automatically hot-reload as you make changes

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## Usage

1. Enter a GitHub username in the search field
2. Click the "Search" button or press Enter
3. Wait for the data to load (loading spinner will appear)
4. View the user's profile information displayed below
5. Click "View on GitHub" to visit their GitHub profile directly

## API Reference

The app uses the [GitHub REST API](https://docs.github.com/en/rest/reference/users):

**Endpoint:** `https://api.github.com/users/{username}`

**Response includes:**
- `avatar_url` - User's profile picture
- `name` - Full name
- `login` - GitHub username
- `bio` - User biography
- `location` - Location information
- `blog` - Website URL
- `followers` - Number of followers
- `following` - Number of users following
- `public_repos` - Number of public repositories
- `html_url` - Link to GitHub profile

## Features Breakdown

### SearchForm Component
- Text input for GitHub username
- Search button with loading state
- Input validation
- Error handling

### UserProfile Component
- Avatar display with border
- User name and handle
- Bio display
- Location information
- Website link (clickable)
- Statistics cards:
  - Followers count
  - Following count
  - Public repositories count
- Direct link to GitHub profile

### Error Handling
- Displays user-friendly error messages for:
  - User not found (404)
  - Network errors
  - Invalid input

### Loading State
- Animated loading spinner
- Disabled input during search
- Button state feedback

## Styling Highlights

- **Dark theme** with gradient background
- **Responsive design** - adapts to all screen sizes
- **Smooth animations** - loading spinner and transitions
- **Color-coded stats** - different colors for different metrics
- **Icon integration** - using Lucide React for professional icons

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Browser Support

Works on all modern browsers that support ES6+:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements

Potential improvements for the app:
- Add pagination for repositories
- Show recent repositories
- Add followers/following list
- Search history
- Theme toggle (light/dark)
- User statistics charts
- Organization profiles
- Sort/filter options

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the correct URL.

### CORS Issues
The GitHub API doesn't require authentication for basic requests, so CORS shouldn't be an issue for public profiles.

### Build Errors
Make sure all dependencies are installed:
```bash
npm install
npm run build
```

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [GitHub API Documentation](https://docs.github.com/en/rest)
- [Lucide Icons](https://lucide.dev)

