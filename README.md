# Jaycee Thea L. Guarino — Personal Portfolio

A personal portfolio project built with React, Vite, and Tailwind CSS.

## About the Project

The project is being developed in phases. Phase 2 established reusable visual foundations and a light/dark theme architecture. Phase 3, Stage 1 adds the homepage structure, shared navigation/footer, and project route placeholders.

## Technology Stack

- React
- Vite
- JavaScript
- React Router
- Tailwind CSS v4
- Lucide React
- Motion for React

## Design System

- CSS-first design tokens using Tailwind CSS v4
- Coordinated light and dark themes, with light mode as the first-visit default
- Saved theme preference using the `jaycee-portfolio-theme` localStorage key
- Reusable button and theme-toggle components

## Phase 3 — Stage 1

- Responsive homepage section structure
- Client-side routes for the homepage and two project placeholders
- Responsive navigation with theme toggle and section links
- Shared footer with reserved social-link space
- GitHub Pages fallback for direct project route visits

## Project Structure

```text
public/
  images/
  documents/

src/
  assets/
  components/
    layout/
      Footer.jsx
      Navbar.jsx
    preview/
      DesignSystemPreview.jsx
    routing/
      ScrollToHash.jsx
    ui/
      Button.jsx
      ThemeToggle.jsx
  context/
    ThemeContext.js
    ThemeProvider.jsx
    useTheme.js
  pages/
    HomePage.jsx
    ProjectPlaceholderPage.jsx
  sections/
    AboutSection.jsx
    ContactSection.jsx
    HeroSection.jsx
    ProjectsSection.jsx
    SkillsSection.jsx
  data/
  App.jsx
  App.css
  index.css
  main.jsx
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/lckdxx/Personal-Portfolio.git
```

Navigate to the project:

```bash
cd Personal-Portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Deployment

Deployment target: GitHub Pages. The Vite base path is `/Personal-Portfolio/`.

## Author

**Jaycee Thea L. Guarino**

BS Information Technology Student

## Project Status

In Development — Phase 3, Stage 1: Homepage Foundation.