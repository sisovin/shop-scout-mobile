# Shop Scout Mobile

Welcome to the Shop Scout Mobile Project! This repository contains a mobile-optimized e-commerce application designed to provide a seamless shopping experience for users on smartphones and tablets. The application combines modern design, intuitive navigation, and essential e-commerce features within a compact, responsive layout.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Page Structure](#page-structure)
  - [1. Fixed Top Navigation Bar](#1-fixed-top-navigation-bar-primary-menu)
  - [2. Header with Logo and Search](#2-header-with-logo-and-search)
  - [3. Promotional Banner](#3-promotional-banner)
  - [4. Featured Products Section](#4-featured-products-section)
  - [5. Search Bar](#5-search-bar)
  - [6. Horizontal Category Scroller](#6-horizontal-category-scroller)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Custom Domain](#custom-domain)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

**Objective:**  
Shop Scout Mobile serves as the homepage for a mobile e-commerce application. It features key navigation, product discovery, and promotional elements, offering users an engaging and efficient shopping experience.

---

## Features

- **Modern, responsive design** optimized for mobile devices.
- **Fixed top navigation bar** for quick access to essential pages.
- **Intuitive product search** and filtering.
- **Promotional banners** to highlight sales and special offers.
- **Category scroller** for easy product browsing.
- **Featured products** display with interactive cards.
- **Cart, wishlist, notifications, and user profile management.**

---

## Page Structure

### 1. Fixed Top Navigation Bar (Primary Menu)

- **Location:** Fixed to the top of the screen.
- **Design:** Dark background (`bg-gray-900`) for high contrast.
- **Icons & Functionality:**
  - **Home:** Blue house icon (active page).
  - **Categories:** Grid icon for browsing product categories.
  - **Cart:** Shopping cart icon with a red badge notification indicating items in the cart.
  - **Notifications:** Bell icon for alerts.
  - **Profile:** User icon for account management.
  - **Menu:** Hamburger icon for opening a navigation drawer.

### 2. Header with Logo and Search

- **Location:** Below the primary menu, also with a dark background.
- **Contents:**
  - Logo image and bold "E-Store" branding.
  - Action icons: Search and wishlist (heart).

### 3. Promotional Banner

- **Location:** Main content area, below categories.
- **Content:**
  - Large banner image (placeholder).
  - Semi-transparent overlay with:
    - **Headline:** "Summer Sale"
    - **Sub-headline:** "Up to 50% off on selected items"
    - **Call-to-Action Button:** "Shop Now" (white with blue text)

### 4. Featured Products Section

- **Location:** Main body, below the banner.
- **Title:** "Featured Products"
- **Layout:** 2-column grid displaying four product cards.
- **Product Card Elements:**
  - Product image (placeholder).
  - Wishlist button (heart icon).
  - Product title.
  - Star rating and numeric value.
  - Price (bold).
  - Add to Cart button (blue, circular).

### 5. Search Bar

- **Location:** Integrated within the header section, below the logo row.
- **Design:** Full-width input with rounded border and search icon.

### 6. Horizontal Category Scroller

- **Location:** Below the search bar.
- **Design:** Horizontally scrollable list of category filters.
- **Categories:**
  - "All Categories" (active)
  - Fashion
  - Electronics
  - Beauty
  - Home

---

## Technologies Used

- **Vite:** Fast build tool for modern web projects.
- **TypeScript:** Strongly typed JavaScript for scalable development.
- **React:** Component-based UI library.
- **shadcn-ui:** Modern React UI components.
- **Tailwind CSS:** Utility-first CSS framework for rapid styling.
- **Font Awesome:** Icon library (v6.4.0).
- **Placeholder Images:** [placehold.co](https://placehold.co/) (for development).

---

## Getting Started

### Prerequisites

- **Node.js & npm:** Install via [nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

### Installation Steps

```sh
# 1. Clone the repository using your Git URL:
git clone <YOUR_GIT_URL>

# 2. Navigate to the project directory:
cd shop-scout-mobile

# 3. Install dependencies:
npm i

# 4. Start the development server:
npm run dev
```

### Alternative Editing Options

- **Edit directly in GitHub:** Use the web editor and commit changes.
- **Use GitHub Codespaces:** Launch a cloud development environment from the repository page.
- **Use [Lovable](https://lovable.dev/projects/b1dfaadd-b2b2-4ed9-b534-647288bd4fff):** Make changes via prompting; commits are synced automatically.

---

## Deployment

You can publish your Shop Scout Mobile project easily using [Lovable](https://lovable.dev/projects/b1dfaadd-b2b2-4ed9-b534-647288bd4fff):

- Open the project in Lovable.
- Click on **Share → Publish**.

---

## Custom Domain

To connect a custom domain:

- Go to `Project > Settings > Domains` in Lovable.
- Click **Connect Domain**.
- [Read the step-by-step guide](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide).

---

## Contributing

We welcome your contributions! Please fork the repository, create a feature branch, and submit a pull request describing your changes.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Acknowledgements

- [Lovable](https://lovable.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Font Awesome](https://fontawesome.com/)
- [shadcn-ui](https://ui.shadcn.com/)
