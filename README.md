# Anjali Mishra - Professional Portfolio Website

A modern, premium, and highly interactive personal portfolio website for a Software Engineer and AI/ML enthusiast. Built with React, Tailwind CSS, and Framer Motion for smooth animations and outstanding visual effects.

## 🎨 Features

### Design & UX
- **Modern & Premium Design** - Dark theme with elegant gradients and glassmorphism effects
- **Responsive Layout** - Fully responsive for mobile, tablet, and desktop devices
- **Smooth Animations** - Beautiful transitions and animations using Framer Motion
- **Interactive Elements** - Hover effects, particle backgrounds, and animated counters
- **Professional Typography** - Carefully selected fonts and spacing
- **Neumorphism & Glassmorphism** - Modern design patterns for depth and elegance
- **Animated Particle Background** - Dynamic canvas-based particle system with connections

### Sections

1. **Hero Section** - Engaging landing page with:
   - Professional profile image
   - Animated heading with typing effect
   - Call-to-action buttons
   - Social media icons
   - Scroll-down indicator

2. **About Me** - Introduction section with:
   - Professional summary
   - Career objectives
   - Key strengths
   - Achievement statistics with animated counters

3. **What I Do** - Service offerings with:
   - Software Development cards
   - AI & Machine Learning solutions
   - Cloud & DevOps expertise
   - Full-stack development capabilities

4. **Technical Skills** - Interactive skills dashboard with:
   - Animated progress bars
   - Skill categories (Languages, Frameworks, Databases, Cloud, AI/ML)
   - Additional technologies cloud

5. **Featured Projects** - Project showcase with:
   - Project filtering by category
   - Feature descriptions
   - Technology stacks
   - GitHub and live demo links
   - Featured project badges

6. **Professional Experience** - Timeline section with:
   - Experience cards with animated timeline
   - Role descriptions
   - Key achievements
   - Technologies used
   - Duration and location information

7. **Education** - Academic credentials with:
   - Degree information
   - Institution details
   - Academic achievements
   - Relevant coursework

8. **Certifications** - Professional certifications with:
   - Certificate cards with hover effects
   - Issuing organizations
   - Credential IDs
   - Skill tags
   - View credential links

9. **Achievements** - Statistics section with:
   - Animated counters for achievements
   - Core specializations
   - Recognition and awards

10. **Contact** - Contact section with:
    - Contact form with validation
    - Direct contact information (email, phone, location)
    - Social media links
    - Interactive elements

11. **Footer** - Professional footer with:
    - Quick navigation links
    - Social media links
    - Copyright information
    - Back to top button

### Advanced Features

- **Smooth Scrolling** - Entire website has smooth scroll behavior
- **Custom Scrollbar** - Styled scrollbar with gradient colors
- **Particle System** - Canvas-based particle background with connections
- **Form Submission** - Functional contact form with success messages
- **Mobile Navigation** - Hamburger menu for mobile devices
- **SEO Optimized** - Meta tags and semantic HTML
- **Performance** - Optimized for fast loading and smooth 60fps animations
- **Accessibility** - WCAG compliant with proper semantic markup

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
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
   - Navigate to `http://localhost:5173`
   - The app will automatically reload when you make changes

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── WhatIDo.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Achievements.jsx
│   │   │   └── Contact.jsx
│   │   ├── Navigation.jsx
│   │   ├── Footer.jsx
│   │   └── ParticleBackground.jsx
│   ├── css/
│   │   └── index.css (Global styles)
│   ├── App.jsx (Main app component)
│   └── main.jsx (Entry point)
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Technologies Used

### Frontend
- **React** - UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Styling
- **Custom CSS** - Global animations and effects
- **Tailwind CSS** - Component styling
- **CSS Animations** - Keyframe animations

### Tools
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

## 🎯 Customization

### Update Personal Information

1. **Hero Section** - Edit `src/components/sections/Hero.jsx`
   - Change name, introduction, and social links

2. **About Section** - Edit `src/components/sections/About.jsx`
   - Update professional summary and statistics

3. **Projects** - Edit `src/components/sections/Projects.jsx`
   - Add/modify your projects

4. **Experience** - Edit `src/components/sections/Experience.jsx`
   - Update work experience and internships

5. **Skills** - Edit `src/components/sections/Skills.jsx`
   - Customize technical skills and proficiencies

6. **Contact** - Edit `src/components/sections/Contact.jsx`
   - Update contact information and links

### Color Customization

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: '#0f172a',
  secondary: '#1e293b',
  accent: '#3b82f6',
  'accent-purple': '#8b5cf6',
}
```

### Animation Customization

Edit `tailwind.config.js` to modify animation settings:

```javascript
animation: {
  'float': 'float 3s ease-in-out infinite',
  'glow': 'glow 2s ease-in-out infinite',
  // ... more animations
}
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All components automatically adjust to different screen sizes.

## 🚄 Performance Optimization

- Lazy loading of components
- Optimized animations that don't block rendering
- Efficient particle system with canvas
- Minified production build
- CSS tree shaking with Tailwind
- Fast refresh during development

## 🔒 Security

- No sensitive data is hardcoded
- Form submissions can be integrated with backend services
- XSS protection through React's built-in sanitization

## 📈 SEO

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Fast page load times
- Mobile-friendly design

## 🤝 Contributing

Contributions are welcome! Feel free to fork this project and submit pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Resources

### Useful Links
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Vite Documentation](https://vitejs.dev)

## 📧 Contact

For questions or suggestions about this portfolio template:
- Email: contact@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com)
- GitHub: [Your GitHub](https://github.com)

## 🙏 Acknowledgments

- Design inspiration from modern developer portfolios
- Icons from Lucide React
- Animation library by Framer Motion
- Styling framework by Tailwind CSS
- Build tool by Vite

---

**Built with ❤️ by Anjali Mishra**

*Last Updated: June 2024*
