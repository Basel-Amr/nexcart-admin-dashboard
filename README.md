# NexCart Admin Dashboard

NexCart Admin Dashboard is a responsive React control center for managing an e-commerce store. It gives administrators a single interface for monitoring store activity, managing customers and products, reviewing orders and carts, inspecting wishlist analytics, and configuring dashboard preferences.

**Repository:** [github.com/Basel-Amr/nexcart-admin-dashboard](https://github.com/Basel-Amr/nexcart-admin-dashboard.git)

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Technology](#technology)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Application Workflow](#application-workflow)
- [Responsive Experience](#responsive-experience)
- [Quality Checks](#quality-checks)
- [Deployment](#deployment)
- [Future Improvements](#future-improvements)
- [Learning Outcomes](#learning-outcomes)
- [Author](#author)
- [License](#license)

## Overview

NexCart is an administration interface for an e-commerce REST API. The application authenticates administrators against the API, protects dashboard routes, and presents operational data through reusable React components and service modules.

The dashboard is designed around a responsive shell with a fixed sidebar, top navigation, theme controls, loading skeletons, empty states, error states, toast notifications, and data-driven pages for the main store-management workflows.

## Screenshots

### Dashboard

| Light mode | Dark mode |
| --- | --- |
| ![NexCart dashboard in light mode](src/assets/output/dashboard_light.png) | ![NexCart dashboard in dark mode](src/assets/output/dashboard_dark.png) |

### Authentication and management screens

| Login | Users | Products |
| --- | --- | --- |
| ![NexCart login screen](src/assets/output/login_page.png) | ![NexCart users screen](src/assets/output/users_page.png) | ![NexCart products screen](src/assets/output/product_page.png) |

### Store operations and insights

| Orders | Carts | Wishlists |
| --- | --- | --- |
| ![NexCart orders screen](src/assets/output/orders_page.png) | ![NexCart carts screen](src/assets/output/cart_page.png) | ![NexCart wishlists screen](src/assets/output/wishlist_page.png) |

### Additional screens

| Add product | Analytics | Settings |
| --- | --- | --- |
| ![NexCart add product screen](src/assets/output/AddProduct_page.png) | ![NexCart analytics screen](src/assets/output/analysis_Page.png) | ![NexCart settings screen](src/assets/output/settings_page.png) |

## Features

### Administration

- Email/password administrator login with role validation.
- Protected routing for dashboard pages.
- Session-based authentication state with optional bearer-token support.
- Administrator profile display and logout flow.
- Customer listing, creation, editing, deletion, and role changes.

### Store management

- Product listing with search, filtering, sorting, pagination, and category data.
- Product creation and editing with validation, pricing, inventory, organization, settings, and image handling.
- Product deletion with confirmation feedback.
- Orders list with pagination, status/payment filters, date filters, sorting, and order details.
- Admin order-status updates.
- Active cart monitoring with paginated cart data.
- Wishlist listing, search, pagination, product details, and wishlist statistics.

### Dashboard and user experience

- Dashboard overview with statistics, revenue overview, order-status visualization, recent orders, and top products.
- Analytics page with chart-based store insights.
- Light and dark themes with automatic system-theme detection and local persistence.
- Responsive sidebar navigation for mobile, tablet, and desktop layouts.
- Loading skeletons for dashboard, products, orders, carts, analytics, users, and product forms.
- Toast notifications and inline error, empty, and loading states.
- Lazy-loaded product images and reusable formatting/normalization helpers.

## Technology

| Area | Tools |
| --- | --- |
| UI | React 19, JSX, React DOM |
| Routing | React Router DOM 7 |
| Styling | Tailwind CSS 4, custom CSS, CSS variables |
| Charts | Recharts 3 |
| Forms | React Hook Form |
| HTTP | Axios |
| Notifications | React Toastify |
| Icons | Font Awesome |
| Build tool | Vite 8 with the Tailwind Vite plugin |
| Code quality | ESLint with React Hooks and React Refresh rules |
| Deployment | GitHub Actions and GitHub Pages |

The project also enables the React Compiler through the Vite React/Babel configuration.

## Getting Started

### Prerequisites

- Node.js 22 or a compatible current Node.js release.
- npm.
- Access to a compatible NexCart/Koda Store REST API server.

### Installation

~~~
git clone https://github.com/Basel-Amr/nexcart-admin-dashboard.git
cd nexcart-admin-dashboard
npm install
~~~

Create a local environment file and configure the API base URL:

~~~
copy .env.example .env.local
~~~

On macOS or Linux, use:

~~~
cp .env.example .env.local
~~~

Update .env.local, then start the development server:

~~~
npm run dev
~~~

The application requires VITE_API_BASE_URL at runtime. Without it, the shared Axios client intentionally stops startup with a configuration error.

### Production build

~~~
npm run build
npm run preview
~~~

## Environment Variables

Create .env.local from .env.example:

| Variable | Purpose |
| --- | --- |
| VITE_API_BASE_URL | Base URL for the NexCart-compatible REST API used by the Axios client. |

Do not commit credentials, tokens, or environment-specific secrets.

## Project Structure

~~~
nexcart-admin-dashboard/
├── public/                         # Public favicon and icon assets
├── src/
│   ├── api/                        # Axios client and REST API services
│   ├── assets/                     # Logo and README screenshots
│   ├── components/
│   │   ├── auth/                   # Login and protected-route components
│   │   ├── common/                 # Shared actions, empty states, skeletons
│   │   ├── dashboard/              # Dashboard cards, charts, and summaries
│   │   ├── layout/                 # Admin shell, navbar, and sidebar
│   │   ├── orders/                 # Order filters, tables, and status UI
│   │   ├── products/               # Product cards, forms, and toolbars
│   │   └── users/                  # Customer management components
│   ├── context/                    # Theme context and persistence
│   ├── pages/                      # Route-level dashboard pages
│   ├── routes/                     # Public and protected route definitions
│   ├── styles/                     # Theme, login, loading, and page styles
│   ├── utils/                      # Product parsing, formatting, and validation
│   ├── App.jsx                     # Toast container and application shell
│   └── main.jsx                    # React entry point and providers
├── .env.example                    # Environment variable template
├── eslint.config.js                # ESLint configuration
├── package.json                    # Scripts and dependencies
├── vite.config.js                  # Vite, React, Babel, and Tailwind setup
└── README.md
~~~

## Architecture

The application follows a page/component/service structure:

1. main.jsx initializes React, the ThemeProvider, and BrowserRouter.
2. AppRoutes.jsx defines public, protected, nested admin-layout, and 404 routes.
3. ProtectedRoute checks the current session token and administrator role before rendering dashboard content.
4. Page components coordinate data loading, local UI state, forms, pagination, and error handling.
5. Modules in src/api/ keep Axios calls outside the UI and return the API response body to pages and components.
6. Shared components provide the dashboard shell, charts, tables, forms, skeletons, notifications, and reusable interactions.

The Axios client uses a configured base URL, a 15-second timeout, JSON headers, withCredentials, and an optional in-memory bearer token that is synchronized with the current browser session.

### API service coverage

The service layer includes modules for:

- Authentication and administrator verification.
- Users and role management.
- Products and multipart image uploads.
- Orders and order-status updates.
- Carts and coupon operations.
- Product reviews.
- Customer and administrator wishlists.

## Application Workflow

1. A visitor is redirected to /login unless an authenticated administrator session exists.
2. The login form sends credentials to the configured API.
3. Successful administrator authentication stores the token and user summary in session storage, then redirects to the requested page or dashboard.
4. The admin shell renders the responsive sidebar, navbar, theme controls, notifications, and nested page content.
5. Dashboard pages request data through the relevant service module and render loading, success, empty, or error states.
6. Product and user forms validate input before sending changes to the API.
7. Mutating actions provide confirmation or toast feedback and refresh the affected data.

## Responsive Experience

The interface uses responsive Tailwind utilities and custom theme styles across mobile, tablet, and desktop breakpoints. On smaller screens, the sidebar becomes an overlay menu; on larger screens, it remains fixed beside the main content. Forms, tables, cards, charts, filters, and pagination adapt their layout for narrower viewports.

The dashboard supports light mode, dark mode, and a system preference during initialization. The selected theme is saved in localStorage under the nexcart-theme key.

## Quality Checks

Available npm scripts:

~~~
npm run dev      # Start the Vite development server
npm run build    # Create the production bundle
npm run preview  # Preview the production bundle locally
npm run lint     # Run ESLint
~~~

No automated unit, integration, or end-to-end test suite is configured in the repository. The production build is the primary automated validation currently provided by the project scripts.

## Deployment

The repository includes a GitHub Actions workflow at .github/workflows/deploy.yml that deploys the production bundle to GitHub Pages when changes are pushed to main, or when the workflow is manually dispatched.

The workflow uses Node.js 22, installs dependencies with npm ci, supplies VITE_API_BASE_URL from the GitHub Actions variable of the same name, builds dist, and publishes it through the GitHub Pages deployment action.

No live demo URL has been supplied yet.

## Future Improvements

Potential next steps include:

- Add automated component and end-to-end coverage for authentication and CRUD workflows.
- Add a documented API contract or local mock server for easier onboarding.
- Add role-specific permissions beyond the current administrator gate.
- Improve bundle splitting for the largest production chunks.
- Add a formal license and contribution guidelines.

## Learning Outcomes

This project demonstrates practical experience with:

- Building a multi-page React dashboard with nested protected routes.
- Designing reusable component systems for tables, forms, charts, and loading states.
- Integrating Axios service modules with authenticated REST APIs.
- Handling multipart product forms and image uploads.
- Managing theme state with React Context and browser storage.
- Building responsive layouts with Tailwind CSS and custom CSS variables.
- Validating production builds and configuring GitHub Pages deployment through GitHub Actions.

## Author

**Basel Amr** — Frontend / Full Stack Developer

Cairo, Egypt

- [GitHub](https://github.com/Basel-Amr)
- [LinkedIn](https://www.linkedin.com/in/baselamrbarakat)
- [HackerRank](https://www.hackerrank.com/profile/BaselAmr1998)
- [Kaggle](https://www.kaggle.com/baselamr1998)

## License

No license has been specified for this project yet.

