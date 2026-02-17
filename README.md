# HKT Group - React Website

Complete React website for HKT Group Real Estate, built from your HTML design.

## 🎯 Features

✅ **Complete 5-Page Website**
- Home Page with Hero, Capabilities, Projects, Partnerships
- About Page with Team & Values
- Capabilities Page with Detailed Services
- Projects Page with Filterable Portfolio
- Contact Page with Form & Map

✅ **Fully Responsive**
- Mobile-first design
- Tablet & Desktop optimized
- Hamburger menu for mobile

✅ **Modern React Architecture**
- React Router for navigation
- Component-based structure
- CSS modules for styling
- Smooth animations & transitions

✅ **HKT Brand Design**
- Brown & Gold color scheme (#4a2522, #cfa046)
- Garamond serif typography
- Professional layouts
- All content from your HTML files

## 📁 Project Structure

```
hkt-react-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Capabilities.jsx
│   │   ├── Capabilities.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory:**
```bash
cd hkt-react-website
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```

The website will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🎨 Customization Guide

### Update Logo

The logo is currently text-based. To add your HKT logo image:

1. Add `HKT-Group-Logo-5000x5000px.png` to `public/` folder
2. Update `Header.jsx`:

```jsx
<Link to="/" className="logo">
  <img src="/HKT-Group-Logo-5000x5000px.png" alt="HKT Group" className="logo-img" />
</Link>
```

3. Adjust `.logo-img` size in `Header.css`

### Update Colors

All brand colors are defined in `src/styles/global.css`:

```css
:root {
  --primary-color: #4a2522;  /* Brown */
  --accent-color: #cfa046;   /* Gold */
  /* ... */
}
```

### Add More Projects

Edit `src/pages/Projects.jsx` and add to the `projects` array:

```jsx
{
  title: 'Your Project Name',
  location: 'Location',
  type: 'residential', // or commercial, township, etc.
  status: 'completed', // or ongoing
  area: '100 sq.ft',
  image: 'image-url',
  description: 'Project description'
}
```

### Update Contact Information

Edit `src/pages/Contact.jsx` to update:
- Address
- Phone
- Email
- Google Maps embed URL
- Working hours

## 📱 Pages Overview

### 1. Home Page (`/`)
- Hero section with CTA buttons
- About preview
- Capabilities cards (Residential, Commercial, Townships)
- Featured projects grid
- Partnerships section
- Buyer's corner CTA

### 2. About Page (`/about`)
- Company vision & values
- Core values cards (Integrity, Sustainability, Community)
- Why HKT section (4 USPs)
- Team members (3 people)

### 3. Capabilities Page (`/capabilities`)
- 6 detailed capability cards
- Services lists for each capability
- CTA section

### 4. Projects Page (`/projects`)
- Filter buttons (All, Residential, Commercial, etc.)
- 6 project cards with details
- Filterable by project type

### 5. Contact Page (`/contact`)
- Contact information cards
- Working contact form
- Google Maps embed
- Success message on submit

## 🎯 Key Components

### Header
- Sticky navigation
- Mobile hamburger menu
- Active link highlighting
- Top bar with contact info

### Footer
- 4-column layout
- Company info
- Quick links
- Social links (ready to add)

## 🌐 Deployment Options

### Option 1: Netlify (Recommended - FREE)

1. Create account at https://netlify.com
2. Connect GitHub repository
3. Build command: `npm run build`
4. Publish directory: `build`
5. Deploy!

### Option 2: Vercel (FREE)

1. Create account at https://vercel.com
2. Import GitHub repository
3. Auto-detects React
4. Deploy!

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/hkt-website",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

## 📊 Performance Features

- ✅ Lazy loading images
- ✅ Optimized CSS
- ✅ Responsive images
- ✅ Minified production build
- ✅ Fast page transitions

## 🔧 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📝 Content Management

All content is stored in JavaScript arrays in each page component. To update:

1. **Text content:** Edit the component files directly
2. **Images:** Update image URLs in component arrays
3. **Navigation:** Edit links in `Header.jsx`
4. **Footer:** Edit `Footer.jsx`

## 🎨 Design System

### Colors
- Primary Brown: `#4a2522`
- Accent Gold: `#cfa046`
- Text Dark: `#2a2a2a`
- Text Grey: `#666666`

### Typography
- Headings: Garamond, Georgia (Serif)
- Body: Segoe UI (Sans-serif)

### Spacing
- Section padding: 80px
- Container max-width: 1200px
- Grid gaps: 30-40px

## 🚨 Common Issues & Solutions

### Issue: npm install fails
**Solution:** Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Images not loading
**Solution:** Check image URLs are accessible. Use absolute URLs for external images.

### Issue: React Router not working after deployment
**Solution:** Configure server to redirect all routes to index.html (included in Netlify/Vercel configs)

## 📞 Support

For questions or issues:
- Check the code comments in each file
- Review React documentation: https://react.dev
- Contact: info@hktgroup.in

## 📄 License

© 2025 HKT Group. All Rights Reserved.

---

**Built with ❤️ for HKT Group**
**React version of your HTML design - Fully responsive & production-ready!**
