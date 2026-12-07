# Mary Nyangweso Foundation Website

[![React](https://img.shields.io/badge/React-18.0-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Node](https://img.shields.io/badge/Node-18+-339933?style=flat-square&logo=node.js)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-All_rights_reserved-lightgrey?style=flat-square)](LICENSE)

**Live:** [ngo-website-hazel.vercel.app](https://ngo-website-hazel.vercel.app)

> **A modern, professional, and accessible web platform for a Kenyan non-profit organization dedicated to empowering vulnerable children and women through quality education, integrated healthcare, and economic opportunities.**

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Development](#development)
- [Build & Deployment](#build--deployment)
- [Contributing](#contributing)
- [Contact](#contact)

---

## 🌍 Overview

The Mary Nyangweso Foundation is a **registered non-profit organization** committed to creating sustainable impact in Kenyan communities. Our digital presence reflects our commitment to transparency, accessibility, and effective communication.

### Our Mission
- 📚 Promote **access to quality education** for underprivileged children
- 🏥 Deliver **integrated healthcare services** to vulnerable populations
- 💼 **Empower women economically** through skills training and support
- 👨‍👩‍👧‍👦 Support **vulnerable families** with holistic development programs
- ⚖️ Advocate for **human rights** and community development

### What This Website Does
This is the official digital hub showcasing our mission, tracking impact metrics, sharing stories through blog content, managing events, and providing seamless ways for donors and volunteers to get involved.

---

## ✨ Key Features

### 💻 User Experience
- **Fully Responsive Design** – Optimized for mobile, tablet, and desktop devices
- **Accessibility First** – WCAG 2.1 compliant with semantic HTML and ARIA labels
- **Light & Dark Mode** – User-preferred theme toggle with persistent settings
- **Smooth Animations** – Performance-optimized transitions and interactions

### 📊 Content Management
- **Dynamic Content Management** – JSON-based data for projects, blog posts, events, and impact stats
- **Real-time Impact Counters** – Visual representation of organizational impact
- **Interactive Galleries** – Image galleries showcasing programs and community work
- **Blog Platform** – Publish stories, updates, and success narratives

### 🛠️ Advanced Functionality
- **Admin Dashboard** – Content management interface for authorized personnel
- **Donation Integration** – Seamless payment processing via Paystack
- **Volunteer & Donation Forms** – Integrated with Google Forms for easy submission
- **Contact Management** – Email notifications and form submission tracking

### 🔍 Technical Excellence
- **SEO Optimized** – Structured data (Schema.org), meta tags, and sitemap
- **Performance** – Fast page loads with lazy loading and code splitting
- **Security** – Environment-based configuration and secure API handling
- **PWA Ready** – Service worker for offline functionality and app-like experience

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend Framework** | React 18, Vite |
| **Routing** | React Router v6 |
| **State Management** | React Context API |
| **Styling** | UnoCSS, CSS-in-JS, Tailwind utilities |
| **UI Components** | Lucide React Icons, Font Awesome |
| **Data Visualization** | Recharts |
| **Code Quality** | ESLint |
| **Build Tool** | Vite (HMR, optimized bundling) |

---

## 📁 Project Structure

```
NGO-WEBSITE/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Contact.jsx
│   │   └── ...
│   ├── pages/               # Page components (routing targets)
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── BlogPage.jsx
│   │   └── ...
│   ├── context/             # Global state (Theme, Auth)
│   ├── hooks/               # Custom React hooks
│   ├── data/                # Static data and blog content
│   ├── services/            # API and data fetching
│   ├── assets/              # Images, fonts, and static files
│   ├── styles/              # Global CSS and animations
│   ├── utils/               # Helper functions and validators
│   ├── App.jsx
│   └── main.jsx
├── public/
│   ├── data/                # JSON files (blogs, events, projects)
│   ├── images/              # Static images
│   └── sw.js                # Service worker
├── api/
│   ├── send-email.js        # Email service
│   └── forms/               # Form submission handlers
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9+ or **yarn** v3+
- **Git** (optional, for version control)

### Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/pappi02/NGO-WEBSITE.git
cd NGO-WEBSITE

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local

# 4. Start development server
npm run dev
```

Visit `http://localhost:5173` to see the site in action.

---

## 🚀 Development

### Available Scripts

```bash
# Start development server with HMR
npm run dev

# Run ESLint to check code quality
npm run lint

# Fix linting issues automatically
npm run lint --fix

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_GOOGLE_CONTACT_FORM_URL=your_google_form_action_url
VITE_PAYSTACK_PUBLIC_KEY=your_paystack_key
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_key
```

---

## 📦 Build & Deployment

### Production Build

```bash
# Build optimized production bundle
npm run build

# Output will be in the 'dist' directory
```

### Deployment Options

- **Vercel** – Zero-config deployment (recommended)
- **Netlify** – Git-based continuous deployment
- **GitHub Pages** – Static hosting
- **Traditional Hosting** – Upload `dist` folder via FTP/SFTP

### Deployment Checklist
See [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) for comprehensive deployment guidelines.

---

## 🤝 Contributing

We welcome contributions from the community! Whether you're reporting bugs, suggesting features, or submitting code improvements, your input is valuable.

### How to Contribute

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to your branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request with a clear description

### Development Best Practices
- Follow existing code style and conventions
- Write meaningful commit messages
- Test your changes before submitting
- Update documentation as needed
- Ensure all tests pass

---

## 📞 Contact & Support

| Channel | Details |
|---------|---------|
| **Email** | marynyangwesofoundation@gmail.com |
| **Phone** | +254 722 383923 |
| **Location** | Ilungu Shopping Centre, Vihiga County, Kenya |
| **Website** | www.nyangwesofoundation.org |
| **Office Hours** | Mon-Thu: 8:30 AM - 5:00 PM<br/>Friday: 8:30 AM - 1:00 PM |

### Get Involved
- 🤲 [Donate](https://www.nyangwesofoundation.org/donate)
- 🙋 [Volunteer](https://www.nyangwesofoundation.org/get-involved)
- 🤝 [Partner With Us](https://www.nyangwesofoundation.org/contact)

---

## 📄 License

Copyright © David Baraka Nyongesa. All rights reserved. Published for viewing and portfolio purposes only; see [LICENSE](LICENSE).

---

## 🙏 Acknowledgments

- Built with ❤️ for the Mary Nyangweso Foundation
- Special thanks to all contributors and supporters
- Inspired by modern web standards and accessibility best practices

---

**Last Updated:** January 2026 | **Version:** 1.0.0
