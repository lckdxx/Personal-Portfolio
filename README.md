# Jaycee Thea L. Guarino — Personal Portfolio

A personal portfolio project built with React, Vite, and Tailwind CSS.

## About the Project

The project is being developed in phases. Phase 2 establishes reusable visual foundations and a temporary design-system preview; the portfolio website itself has not yet been built.

## Technology Stack

- React
- Vite
- JavaScript
- Tailwind CSS v4
- Lucide React
- Motion for React

## Phase 2

- CSS-first design tokens using Tailwind CSS v4
- Coordinated light and dark themes, with light mode as the first-visit default
- Saved theme preference using the `jaycee-portfolio-theme` localStorage key
- Reusable button and theme-toggle components
- Responsive temporary design-system preview

## Project Structure

```text
public/
  images/
  documents/

src/
  assets/
  components/
    preview/
      DesignSystemPreview.jsx
    ui/
      Button.jsx
      ThemeToggle.jsx
  context/
    ThemeProvider.jsx
  sections/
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

In Development — Phase 2: Reusable Design System and Theme Architecture.