# CNC Infotech Website

A modern, responsive, SEO-friendly React website for CNC Infotech - an IT education platform based in Jaipur, India.

## Features

- ✅ **Fully Responsive Design** - Works seamlessly on all devices (desktop, tablet, mobile)
- ✅ **SEO Optimized** - Meta tags, structured data, semantic HTML
- ✅ **Lead Generation Forms** - Multiple contact forms for course inquiries
- ✅ **Modern UI/UX** - Clean, professional design with smooth animations
- ✅ **React Router** - Multi-page navigation
- ✅ **Performance Optimized** - Fast loading with Vite build tool

## Tech Stack

- **React 18** - UI library
- **React Router DOM** - Routing
- **React Helmet Async** - SEO meta tags management
- **Vite** - Build tool and dev server
- **CSS3** - Modern styling with CSS variables

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cnc
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
cnc/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── CourseCategories.jsx
│   │   ├── AboutSection.jsx
│   │   ├── PopularCourses.jsx
│   │   ├── Teachers.jsx
│   │   ├── Testimonials.jsx
│   │   ├── LeadForm.jsx
│   │   └── BlogSection.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Courses.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Pages

- **Home** (`/`) - Main landing page with all sections
- **Courses** (`/courses`) - Complete list of all courses
- **About** (`/about`) - About CNC Infotech
- **Contact** (`/contact`) - Contact form and information

## SEO Features

- Meta tags for all pages
- Open Graph tags for social sharing
- Structured data (JSON-LD) for search engines
- Semantic HTML5 elements
- Canonical URLs
- Proper heading hierarchy

## Lead Generation

The website includes multiple lead generation forms:
- Hero section CTA buttons
- Lead form section on homepage
- Contact page form
- Course enrollment buttons

## Customization

### Colors

Edit CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #1e40af;
  /* ... */
}
```

### Content

- Update course information in `src/pages/Courses.jsx`
- Modify company details in `src/components/Footer.jsx` and `src/pages/Contact.jsx`
- Edit homepage content in respective component files

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software for CNC Infotech.

## Contact

For inquiries about this website:
- Email: cncdost@gmail.com
- Phone: +91-9649900725
- Address: 3/322 Near Sabji Mandi, Sector 3, Malviya Nagar, Jaipur 302017
