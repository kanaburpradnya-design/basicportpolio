# Personal Portfolio Website

A modern, responsive portfolio website with stunning design and smooth animations.

## 🎨 Features

- **Loader Animation** - Beautiful loading screen on page load
- **Sticky Navbar** - Responsive navigation with mobile menu
- **Hero Section** - Introduction with typing animation and liquid glass resume button with glow effect
- **Code Editor Display** - Live typing effect showing your skills in a code editor interface
- **Projects Showcase** - Grid layout displaying your featured projects
- **Experience Timeline** - Visual timeline of your work experience and education
- **Skills Section** - Interactive skill cards with hover animations
- **Contact Section** - Your contact information and social links
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices

## 🎨 Design Highlights

- **Gradient Background**: Deep indigo/purple (#1a0f3f to #2b1056) transitioning to dark violet/purple (#43125f to #4b1c73)
- **Plus Sign Pattern Overlay**: Subtle white plus signs (opacity 0.03) across the entire page
- **Liquid Glass Button**: Resume download button with glassmorphism effect and animated glow
- **Modern Typography**: Using Inter and Fira Code fonts from Google Fonts
- **Smooth Animations**: Scroll-triggered animations, hover effects, and micro-interactions

## 📁 Project Structure

```
basicportpolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styling and animations
├── js/
│   ├── constants.js    # Portfolio data (EDIT THIS!)
│   └── main.js         # JavaScript functionality
├── images/             # Project images
└── resume.pdf          # Your resume file
```

## 🚀 Getting Started

### 1. Update Your Content

Edit `js/constants.js` to add your personal information:

- **Personal Info**: Name, role, description, email, phone
- **Projects**: Title, description, technologies, images, links
- **Experience**: Work history and education
- **Skills**: Technologies you work with
- **Social Links**: GitHub, LinkedIn, Twitter, etc.

### 2. Add Your Resume

Replace `resume.pdf` with your actual resume file, or update the filename in `constants.js`.

### 3. Add Project Images

Add your project images to the `images/` folder and update the image paths in `constants.js`.

### 4. Open the Portfolio

Simply open `index.html` in your web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

Then navigate to `http://localhost:8000`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎯 Customization

### Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --gradient-top-start: #1a0f3f;
    --gradient-top-end: #2b1056;
    --gradient-bottom-start: #43125f;
    --gradient-bottom-end: #4b1c73;
    --primary-purple: #8b5cf6;
    /* ... more colors */
}
```

### Fonts

Current fonts:
- **Body**: Inter (Google Fonts)
- **Code**: Fira Code (Google Fonts)

Change fonts in the `<head>` of `index.html` and update CSS.

## 🌟 Key Sections

1. **Loader** - Displays while page loads
2. **Navbar** - Sticky navigation with smooth scroll
3. **Hero** - Your introduction with typing animation
4. **Projects** - Showcase your work
5. **Experience** - Timeline of your journey
6. **Skills** - Technologies you use
7. **Contact** - Get in touch section
8. **Footer** - Copyright and credits

## 💡 Tips

- Use high-quality images (recommended: 400x220px for projects)
- Keep descriptions concise and impactful
- Update social links to your actual profiles
- Test on multiple devices for responsiveness
- Optimize images for faster loading

## 🔧 Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript
- Google Fonts (Inter, Fira Code)

## 📝 Next Steps

1. **Customize Content**: Update `js/constants.js` with your information
2. **Add Images**: Replace placeholder images with your project screenshots
3. **Add Resume**: Upload your actual resume PDF
4. **Test**: Check all links and functionality
5. **Deploy**: Host on GitHub Pages, Netlify, or Vercel

## 🎨 Design Philosophy

This portfolio follows modern web design principles:
- **Clean & Minimal**: Focus on content, not clutter
- **Vibrant Colors**: Eye-catching gradients and purple theme
- **Smooth Animations**: Enhance user experience without being distracting
- **Responsive**: Works beautifully on all devices
- **Accessible**: Semantic HTML and proper contrast ratios

## 📄 License

Feel free to use this template for your personal portfolio!

---

**Built with 💜 and JavaScript**
