# Cinematic Travel Website

A high-end, cinematic travel catalog website featuring full-screen vertical scroll-snap, dynamic video backgrounds, and smooth animations. Built with React, Tailwind CSS, and Framer Motion.

## 🚀 Getting Started

### Prerequisites

* Node.js (v16 or higher)
* npm

### Installation

1. Clone the repository (or download the source).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open <http://localhost:5173> in your browser.

## 🛠️ Tech Stack

* **React** (Vite)
* **Tailwind CSS** - Styling
* **Framer Motion** - Animations
* **React Icons** - Icons

## 🎥 Video Backgrounds

The project currently uses placeholder videos from stock footage sources. To replace them with your own AI-generated videos:

1. Place your video files in the `public/videos` folder (create it if it doesn't exist) or host them on a CDN.
2. Open `src/App.jsx`.
3. Update the `SECTIONS` array with the paths to your videos:
   ```javascript
   const SECTIONS = [
     {
       id: 'japan',
       // ...
       video: '/videos/japan-cinematic.mp4', // Local file in public/videos
       // OR
       video: 'https://your-cdn.com/japan.mp4', // Remote URL
     },
     // ...
   ];
   ```

## 🎨 Customization

* **Typography**: The project uses the 'Inter' font. You can change this in `src/index.css` and `tailwind.config.js`.
* **Colors**: Custom colors are defined in `tailwind.config.js`.

## 📄 License

MIT
