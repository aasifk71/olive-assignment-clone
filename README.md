# Olive Landing Page Clone 🌿

A pixel-perfect recreation of the [Olive](https://www.oliveapp.com/) landing page, built as part of the Full Stack Developer Intern assessment for **Hire My Idea**.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen.svg)](https://olive-assignment-clone.vercel.app/)
[![GitHub](https://img.shields.io/badge/github-repo-black.svg)](https://github.com/aasifk71/olive-assignment-clone)

## 🚀 Overview

This project is a high-fidelity frontend implementation of the Olive app's hero section. The goal was to translate a static design into a functional, responsive, and performant web application using modern industry-standard tools.

### Key Features:
- **Pixel-Perfect UI:** Meticulous attention to typography (Instrument Serif), spacing, and brand colors.
- **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop views.
- **Hardware Mockup:** A custom-built, realistic iPhone mockup with internal product displays and hardware detailing.
- **Smooth Animations:** Integrated **Framer Motion** for subtle entrance animations and interactive hover states.
- **Type Safety:** Built with **TypeScript** for scalable and maintainable code.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/) & Custom SVGs
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── layout.tsx       # Global fonts, Metadata, and Layout
│   ├── page.tsx         # Hero section and Main entry point
│   └── globals.css      # Custom Tailwind utilities and brand colors
├── components/
│   ├── Navbar.tsx       # Interactive navigation with SVG branding
│   ├── Hero.tsx         # Headline, CTA, and Social proof
│   ├── SocialProof.tsx  # Dynamic avatar stack
│   └── PhoneMockup.tsx  # Advanced hardware mockup component
└── lib/
    └── utils.ts         # Tailwind class merging utility
```
## ⚙️ Getting Started

Follow these steps to run the project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/olive-assignment-clone.git

   ```
# 🚀 Project Setup Guide

***

## 📦 Install Dependencies

```bash
npm install
```

***

## 🧠 Set Up Memory Limits (Windows / PowerShell)

> Note: This ensures the Next.js compiler has enough RAM to build the project smoothly.

```powershell
$env:NODE_OPTIONS="--max-old-space-size=4096"
```


***

## ✅ Final Notes

- Make sure you have **Node.js** installed (recommended: latest LTS version)
- If you face build issues, try clearing cache:
  
```bash
npm cache clean --force
```

- Restart the development server after changing environment variables

***

## 🛠 Troubleshooting

- If port `3000` is already in use, run:
  
```bash
npm run dev -- -p 3001
```

- If dependencies fail to install, delete `node_modules` and `package-lock.json`, then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

***

## 📄 License

This project is for learning and development purposes.

***


***

## ▶️ Run the Development Server

```bash
npm run dev
```

***

## 🌐 Open in Browser

Navigate to the following URL in your browser:

```
http://localhost:3000
```

***
