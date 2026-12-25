<div align="center">

# AdminPanel

### Free Tailwind CSS Admin Dashboard Template

A free and open-source admin dashboard template built with HTML5, Tailwind CSS v4, and Vanilla JavaScript.

Responsive page templates, reusable UI components, interactive data tables, and a dedicated gallery of 24 Chart.js examples.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success)

[Live Demo](https://nguliklab.github.io/tailwind-admin-dashboard/) ·
[Features](#features) ·
[Available Pages](#available-pages) ·
[Installation](#installation) ·
[Documentation](#documentation) ·
[Customization](#customization) ·
[Support](#support-the-project)

</div>

---

## Overview

![AdminPanel Dashboard](docs/screenshots/dashboard-light.png)

AdminPanel is a free, responsive admin dashboard template created by [NgulikLab](https://nguliklab.com) for developers who want to build administrative interfaces without starting from scratch.

Built with HTML5, Tailwind CSS v4, and Vanilla JavaScript, AdminPanel includes reusable UI components, interactive charts, transaction and order management examples, a modular design system, and starter pages.

No React, Vue, Angular, or jQuery is required.

Every page is provided as a regular HTML file, making it easy to understand, modify, and integrate with your preferred backend technology.

AdminPanel can be used as a starting point for:

- Administrative dashboards
- Business management systems
- School management systems
- Inventory management systems
- E-commerce administration
- Customer relationship management systems
- Internal business applications
- SaaS dashboards
- Personal and commercial projects

The compiled template runs on a static web server without requiring a frontend build process.

**[Explore the Live Demo](https://nguliklab.github.io/tailwind-admin-dashboard/)**

---

## Features

### Dashboard

- Responsive dashboard layout
- Revenue and statistics cards
- Interactive analytics charts
- Revenue progress indicators
- Dashboard period filters
- Loading skeletons
- Empty and error states
- Quick action widgets

### Charts Gallery

AdminPanel includes a dedicated Charts Gallery containing 24 reusable Chart.js examples, separate from the dashboard analytics.

#### Line and Area Charts

- Basic Line Chart
- Multi-Series Line Chart
- Stepped Line Chart
- Area Chart
- Stacked Area Chart
- Sparkline

#### Bar and Distribution Charts

- Vertical Bar Chart
- Horizontal Bar Chart
- Grouped Bar Chart
- Stacked Bar Chart
- Horizontal Stacked Bar Chart
- Floating Bar Chart
- 100% Stacked Bar Chart
- Histogram
- Waterfall Chart

#### Circular Charts

- Pie Chart
- Doughnut Chart
- Polar Area Chart
- Gauge Chart / Half Doughnut Chart

#### Statistical and Mixed Charts

- Radar Chart
- Scatter Chart
- Bubble Chart
- Bar and Line Chart
- Dual Axis Chart

### Charts Gallery Features

- 24 reusable chart examples
- Interactive tooltips
- Interactive legends where applicable
- View Code panels
- Copy Code functionality
- Randomize sample data
- Reset sample data
- Download charts as PNG
- Responsive chart containers
- Theme-aware chart labels and grid lines
- Local Chart.js library
- No external chart CDN required

The gallery covers the eight native Chart.js chart types and common variations. Specialized charts requiring additional plugins are not included by default.

### Transaction Management

The All Transactions page provides a reusable interface for displaying and managing transaction records.

- Transaction summary cards
- Total transactions
- Completed transactions
- Pending transactions
- Completed revenue
- Transaction history
- Search by transaction ID or customer
- Payment method filters
- Transaction status filters
- Date range filtering
- Column sorting
- Pagination
- CSV export
- Transaction details modal
- Editable demonstration data
- Responsive data table

### Pending Orders

The Pending Orders page provides an example interface for reviewing and managing incoming orders.

- Pending order statistics
- Awaiting payment overview
- Ready to process overview
- Total pending order value
- Order search
- Payment status filtering
- Date range filtering
- Order details
- Sample product information
- Simulated order confirmation
- Simulated order cancellation
- CSV export
- Dynamic summary updates

Order management actions are frontend demonstrations only. They do not process real payments, issue refunds, or update a database.

### Blank Page

A clean starter page is included for developers who want to create custom pages without building the dashboard layout from scratch.

- Shared dashboard layout
- Responsive sidebar
- Navigation bar
- Breadcrumb navigation
- Main content container
- Footer
- Light and dark mode support
- Easy customization

### Navigation

- Collapsible desktop sidebar
- Mobile off-canvas sidebar
- Multi-level navigation menus
- Automatic active menu detection
- Sidebar tooltips
- Sticky navigation bar
- Global search
- Keyboard search shortcut
- Notification dropdown
- User profile dropdown
- Fullscreen toggle

### UI Components

- Buttons and button groups
- Semantic color variants
- Badges and status indicators
- Dismissible alerts
- Loading buttons
- Progress indicators
- Form controls
- Modal dialogs
- Confirmation dialogs
- Toast notifications

### Data Tables

- Search functionality
- Column sorting
- Pagination
- Page size selection
- Multiple filters
- Row selection
- Bulk actions
- CSV export
- Loading states
- Empty states
- Error states
- Responsive horizontal scrolling

### Forms

- Text inputs
- Email and password inputs
- Select controls
- Textarea controls
- Checkboxes
- Radio buttons
- Toggle switches
- Input groups
- File input controls
- Image previews
- Password visibility toggle
- Password strength indicator
- Character counters
- Client-side form validation

### Appearance

- Light mode
- Dark mode
- System theme preference
- Expanded and collapsed sidebar
- Fluid and contained content width
- Comfortable and compact content density
- Persistent appearance preferences
- Cross-tab theme synchronization
- Reset appearance settings

### Accessibility

- Semantic HTML structure
- Keyboard navigation
- Visible focus indicators
- Accessible icon buttons
- Skip navigation
- ARIA attributes
- Reduced motion support
- Accessible dialog patterns

### Developer Experience

- Modular CSS architecture
- Reusable JavaScript controllers
- Page-specific JavaScript controllers
- Separate demonstration data files
- Semantic design tokens
- Local vendor libraries
- Self-hosted fonts
- Copy-ready chart examples
- Blank HTML starter page
- Tailwind CSS CLI integration
- Layout synchronization scripts
- Static template auditing
- Automated release packaging
- Developer documentation

---

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and semantic markup |
| Tailwind CSS v4 | Styling and responsive design |
| Vanilla JavaScript | Interactive components |
| Chart.js | Data visualization |
| Lucide Icons | Interface icons |
| Inter Font | Typography |
| Python | Development and release automation |
| Node.js | Development environment |
| NPM | Dependency management and CSS compilation |

AdminPanel does not require a frontend JavaScript framework.

Node.js and Python are used for development, compilation, auditing, and release automation. They are not required to run the compiled template on a static web server.

---

## Available Pages

### Dashboard

- Dashboard Overview

### User Management

- All Users
- Add User
- Roles
- Permissions

### Product Management

- All Products
- Product Categories
- Add Product

### Transactions

- [All Transactions](pages/transactions.html)
- [Pending Orders](pages/pending-orders.html)

### Reports

- Sales Report
- User Report

### UI Components

- Design System
- UI Components
- Forms
- Modals and Toast Notifications
- [Charts Gallery](pages/charts.html)

### Authentication

- Login
- Register
- Forgot Password
- Reset Password
- Verify Email
- Lock Screen

### Error and System Pages

- 403 — Access Forbidden
- 404 — Page Not Found
- 500 — Internal Server Error
- 503 — Service Unavailable
- Maintenance
- Coming Soon

### Other Pages

- User Profile
- Appearance Settings
- Help Center
- [Blank Page](pages/blank.html)

> The template includes interactive demonstrations and starter layouts. Some pages, including areas of product management, roles and permissions, and reports, remain under development. A menu item or HTML file does not necessarily indicate a complete application workflow.

---

## Responsive Design

AdminPanel follows a mobile-first design approach.

| Breakpoint | Minimum Width | Target Device |
| --- | ---: | --- |
| Default | 0px | Mobile |
| sm | 640px | Large Mobile |
| md | 768px | Tablet |
| lg | 1024px | Laptop |
| xl | 1280px | Desktop |
| 2xl | 1536px | Widescreen |

The sidebar, navigation bar, dashboard widgets, charts, forms, data tables, and modal dialogs are designed to adapt to different screen sizes.

The Charts Gallery uses a single-column layout on smaller screens and a two-column layout on wider screens.

---

## Installation

AdminPanel provides two installation methods.

Choose the ready-to-use distribution if you only need the compiled HTML, CSS, and JavaScript files.

Choose the source installation if you want to customize the design system, rebuild Tailwind CSS, or extend the development tooling.

### Option 1 — Ready-to-Use Distribution

Recommended for users who want to use the template without modifying its Tailwind CSS source.

1. Download the distribution package from [GitHub Releases](https://github.com/nguliklab/tailwind-admin-dashboard/releases), when available.
2. Extract the ZIP file.
3. Open the extracted directory.
4. Serve the directory using a static web server.

For example, using Python:

```bash
python3 -m http.server 5500
```

Open your browser:

```text
http://localhost:5500
```

No Node.js installation or CSS compilation is required for the compiled distribution package.

Python is only an optional way to serve the files. Any static web server can be used.

### Option 2 — Source Code Installation

Recommended for developers who want to customize or extend AdminPanel.

#### Requirements

- Node.js 22 LTS or a newer supported LTS version
- NPM
- Python 3
- Git
- A modern web browser
- A code editor

#### Step 1 — Clone the Repository

```bash
git clone https://github.com/nguliklab/tailwind-admin-dashboard.git
```

Enter the project directory:

```bash
cd tailwind-admin-dashboard
```

#### Step 2 — Install Dependencies

```bash
npm ci
```

#### Step 3 — Start Development Mode

```bash
npm run dev
```

Tailwind CSS will watch for changes and automatically rebuild the stylesheet.

#### Step 4 — Start a Local Web Server

Open another terminal and run:

```bash
python3 -m http.server 5500
```

Alternatively, use:

```bash
npm run serve
```

If the `serve` script is available in your `package.json`.

You can also use a static-server extension such as Live Server in Visual Studio Code.

#### Step 5 — Open the Template

```text
http://localhost:5500
```

You can now start customizing AdminPanel.

---

## Available Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install locked project dependencies |
| `npm run dev` | Start Tailwind CSS watch mode |
| `npm run build` | Generate production CSS |
| `npm run serve` | Start the local development server |
| `npm run sync` | Synchronize shared dashboard layouts |
| `npm run audit:template` | Run the static template audit |
| `npm run release:draft` | Generate internal preview packages |
| `npm run release` | Generate release packages |
| `python3 scripts/audit-template.py` | Run the HTML template audit directly |

Available npm scripts may depend on the repository revision.

Run the following command to display all available npm scripts:

```bash
npm run
```

Review layout synchronization and page-generation scripts before running them over customized pages to ensure that new navigation links and page content are preserved.

---

## Project Structure

```text
tailwind-admin-dashboard/
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── fonts/
│   │   ├── inter-variable.woff2
│   │   └── LICENSE-Inter.txt
│   │
│   ├── images/
│   │
│   ├── js/
│   │   ├── components/
│   │   │
│   │   ├── data/
│   │   │   ├── chart-data.js
│   │   │   ├── chart-examples.js
│   │   │   ├── dashboard-data.js
│   │   │   ├── users-data.js
│   │   │   ├── transactions-data.js
│   │   │   └── orders-data.js
│   │   │
│   │   ├── pages/
│   │   │   ├── charts.js
│   │   │   ├── transactions.js
│   │   │   ├── pending-orders.js
│   │   │   └── ...
│   │   │
│   │   └── main.js
│   │
│   └── vendor/
│       ├── chartjs/
│       └── lucide/
│
├── docs/
│   ├── screenshots/
│   ├── installation.md
│   ├── components.md
│   ├── customization.md
│   └── project-structure.md
│
├── pages/
│   ├── users.html
│   ├── user-create.html
│   ├── products.html
│   ├── transactions.html
│   ├── pending-orders.html
│   ├── charts.html
│   ├── blank.html
│   ├── forms.html
│   ├── modals.html
│   ├── settings.html
│   ├── login.html
│   ├── register.html
│   ├── 404.html
│   └── ...
│
├── scripts/
│   ├── audit-template.py
│   ├── build-release.py
│   ├── generate-pages.py
│   ├── generate-system-pages.py
│   └── sync-layout.py
│
├── src/
│   ├── components/
│   └── input.css
│
├── dist/
├── releases/
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── CHANGELOG.md
├── LICENSE
├── THIRD-PARTY-NOTICES.md
└── .gitignore
```

### Directory Overview

| Directory | Description |
| --- | --- |
| `assets/css/` | Compiled production stylesheet |
| `assets/fonts/` | Self-hosted font files |
| `assets/images/` | Images and visual assets |
| `assets/js/components/` | Reusable JavaScript controllers |
| `assets/js/data/` | Demonstration data |
| `assets/js/pages/` | Page-specific controllers |
| `assets/vendor/` | Third-party runtime libraries |
| `pages/` | HTML page templates |
| `src/` | Tailwind CSS source files |
| `scripts/` | Development automation |
| `docs/` | Project documentation |
| `dist/` | Generated distribution |
| `releases/` | Generated ZIP packages |

The `dist/` and `releases/` directories are generated during the release process and are not required in the source repository.

---

## Component Usage

Use semantic component classes to keep interfaces consistent across light and dark modes.

```html
<button type="button" class="btn ui-primary">
    Save Changes
</button>

<button type="button" class="btn ui-secondary btn-outline">
    Cancel
</button>

<span class="badge ui-success">
    Active
</span>
```

Reusable JavaScript controllers provide interactive behavior:

```javascript
ToastManager.success('Changes saved successfully.');

ThemeManager.setTheme('dark');

AppearanceManager.set('density', 'compact');
```

Load the corresponding controllers before calling their APIs.

See the [Component Documentation](docs/components.md) for form controls, alerts, modals, icons, and additional examples.

---

## Using Charts

The Charts Gallery provides reusable examples that can be copied into custom pages.

### Using an Existing Chart Example

1. Open the Charts Gallery.
2. Select the chart you want to use.
3. Expand the View Code panel.
4. Click Copy Code.
5. Paste the example into your page.
6. Replace the sample data with your own data.

For pages inside the `pages/` directory, load the local Chart.js library before initializing your chart.

```html
<script src="../assets/vendor/chartjs/chart.umd.js"></script>
```

### Basic Chart Example

```html
<div style="position: relative; height: 300px;">

    <canvas id="sales-example"></canvas>

</div>

<script>
    new Chart(
        document.getElementById('sales-example'),
        {
            type: 'bar',

            data: {
                labels: [
                    'January',
                    'February',
                    'March'
                ],

                datasets: [{
                    label: 'Orders',

                    data: [
                        32,
                        51,
                        44
                    ],

                    backgroundColor: '#3b82f6'
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
</script>
```

Each chart should use a unique canvas ID.

Adjust the Chart.js library path according to the location of your HTML page.

The Charts Gallery controller automatically applies theme-aware styling to the gallery. Standalone copied examples can be styled independently.

---

## Creating a Custom Page

AdminPanel provides a Blank Page that can be used as a starting point for new application pages.

### Step 1 — Copy the Blank Page

Copy:

```text
pages/blank.html
```

For example:

```text
pages/custom-page.html
```

### Step 2 — Update Page Information

Update the following elements:

- HTML document title
- Page heading
- Breadcrumb navigation
- Main content

### Step 3 — Add Your Content

Add the components required by your application inside the main content area.

You can reuse existing components, forms, tables, cards, modals, and chart examples.

### Step 4 — Add Navigation

Add a link to the new page in the sidebar navigation.

### Step 5 — Add JavaScript if Required

For pages that require custom interactive behavior, create a page-specific JavaScript controller inside:

```text
assets/js/pages/
```

For example:

```text
assets/js/pages/custom-page.js
```

Keep relative asset paths and shared layout scripts intact.

If the new page introduces additional Tailwind CSS utility classes, rebuild the stylesheet:

```bash
npm run build
```

---

## Customization

Edit `src/input.css` to customize design tokens, typography, theme colors, and layout dimensions.

Reusable component styles are located in:

```text
src/components/
```

For example, update the existing primary color tokens in the Tailwind `@theme` block:

```css
@theme {
    --color-primary-500: #6366f1;
    --color-primary-600: #4f46e5;
    --color-primary-700: #4338ca;
}
```

Update the remaining palette and related semantic tokens for consistent results.

Rebuild the stylesheet after changing source styles or adding utility classes:

```bash
npm run build
```

Avoid editing the generated `assets/css/style.css` directly, because your changes may be overwritten during the next build.

See the [Customization Guide](docs/customization.md) for branding, sidebar dimensions, typography, and theme configuration.

### Customize Demonstration Data

AdminPanel separates demonstration data from page-specific JavaScript controllers.

| Feature | Data File |
| --- | --- |
| Dashboard Statistics | `assets/js/data/dashboard-data.js` |
| Dashboard Charts | `assets/js/data/chart-data.js` |
| Charts Gallery | `assets/js/data/chart-examples.js` |
| User Management | `assets/js/data/users-data.js` |
| All Transactions | `assets/js/data/transactions-data.js` |
| Pending Orders | `assets/js/data/orders-data.js` |

### Customize Page Behavior

| Feature | JavaScript Controller |
| --- | --- |
| Charts Gallery | `assets/js/pages/charts.js` |
| All Users | `assets/js/pages/users.js` |
| All Transactions | `assets/js/pages/transactions.js` |
| Pending Orders | `assets/js/pages/pending-orders.js` |
| Forms | `assets/js/pages/forms.js` |
| Appearance Settings | `assets/js/pages/settings.js` |

This approach makes it easier to modify the interface, replace demonstration data, and connect individual pages to a backend.

---

## Backend Integration

AdminPanel is a frontend template and is not tied to any specific backend framework.

It can be integrated with:

- Laravel
- Native PHP
- CodeIgniter
- Django
- Flask
- Express.js
- ASP.NET Core
- Ruby on Rails
- Other web application frameworks

When integrating AdminPanel with a backend, replace demonstration data and client-side actions with actual application logic.

### Laravel Integration

A typical Laravel integration may involve:

- Converting HTML pages into Blade templates.
- Extracting the sidebar and navigation bar into Blade partials.
- Creating a reusable Blade layout.
- Moving public assets into Laravel's public directory.
- Connecting forms to Laravel routes and controllers.
- Replacing demonstration data with database records.
- Implementing authentication and authorization.
- Adding server-side validation.
- Implementing CSRF protection.
- Connecting transaction and order management interfaces to application services.

AdminPanel does not include a Laravel application or any other backend implementation.

If you are new to backend development, the PHP and Laravel tutorials on [NgulikLab](https://nguliklab.com) can help you build the foundations needed to turn a static HTML template into a working web application.

---

## Documentation

Detailed documentation is available in the `docs` directory.

| Documentation | Description |
| --- | --- |
| [Installation Guide](docs/installation.md) | Setup and development instructions |
| [Component Documentation](docs/components.md) | Reusable UI components and JavaScript APIs |
| [Customization Guide](docs/customization.md) | Colors, typography, themes, and layouts |
| [Project Structure](docs/project-structure.md) | Directory and architecture overview |
| [Changelog](CHANGELOG.md) | Version history and notable changes |

---

## Production Build

Generate the minified production stylesheet:

```bash
npm run build
```

The compiled stylesheet is available at:

```text
assets/css/style.css
```

### Template Audit

Run the static template audit:

```bash
python3 scripts/audit-template.py
```

Alternatively, if the npm script is available:

```bash
npm run audit:template
```

The static audit helps identify template structure and asset reference issues. It does not replace runtime JavaScript testing or browser-based interface testing.

### Release Packages

Generate release packages using the configured release command:

```bash
npm run release
```

The release process is designed to produce:

```text
dist/

releases/
├── adminpanel-dist-v1.0.0.zip
└── adminpanel-source-v1.0.0.zip
```

The package names may change according to the configured release version.

### Distribution Package

The distribution package contains browser-ready files, including:

- HTML pages
- Compiled CSS
- JavaScript
- Fonts
- Vendor libraries
- Documentation

It does not require Node.js or Tailwind CSS compilation to run.

### Source Package

The source package contains:

- Template source files
- Tailwind CSS configuration
- CSS component source files
- JavaScript controllers
- Demonstration data
- Development scripts
- Dependency configuration
- Documentation

It is recommended for developers who want to customize or extend AdminPanel.

---

## Deployment

AdminPanel can be deployed to static hosting platforms and traditional web servers, including:

- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel
- Apache
- Nginx
- Shared hosting

Upload the compiled distribution while preserving the original directory structure and relative asset paths.

### GitHub Pages

The live demonstration of AdminPanel is hosted using GitHub Pages.

[View AdminPanel Live Demo](https://nguliklab.github.io/tailwind-admin-dashboard/)

For a real administrative application, implement server-side authentication, authorization, validation, and appropriate security controls before deployment.

---

## Browser Support

AdminPanel targets modern web browsers.

| Browser | Target Support |
| --- | --- |
| Google Chrome | Latest stable versions |
| Mozilla Firefox | Latest stable versions |
| Microsoft Edge | Latest stable versions |
| Apple Safari | Latest stable versions |
| Opera | Latest stable versions |

Internet Explorer is not supported.

Browser compatibility should be verified against the requirements of your application.

---

## Roadmap

AdminPanel is an ongoing open-source project focused on providing lightweight, reusable, and developer-friendly dashboard components.

See the [Changelog](CHANGELOG.md) for version history and notable improvements.

### Recent Development

- Blank Page starter layout
- All Transactions page
- Pending Orders page
- Transaction summary cards
- Order management demonstrations
- Transaction and order filters
- Transaction details modal
- CSV export
- Dedicated Charts Gallery
- 24 reusable Chart.js examples
- Chart code copying
- Randomize and reset chart data
- Chart PNG export

The live demo and published release packages may lag behind development on the main branch.

### Future Development

- [ ] Complete product management pages
- [ ] Advanced product categories
- [ ] Complete roles and permissions demonstrations
- [ ] Complete sales report pages
- [ ] Complete user report pages
- [ ] Advanced user profile
- [ ] Invoice and billing templates
- [ ] File manager
- [ ] Calendar and scheduling
- [ ] Kanban board
- [ ] Chat interface
- [ ] Multi-step form wizard
- [ ] Advanced data table features
- [ ] Additional dashboard layouts
- [ ] E-commerce dashboard
- [ ] CRM dashboard
- [ ] Expanded component documentation
- [ ] Additional accessibility improvements
- [ ] Additional performance improvements

The roadmap may change based on community feedback and future development priorities.

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

You can contribute by:

- Reporting bugs.
- Suggesting new features.
- Improving documentation.
- Improving accessibility.
- Optimizing performance.
- Creating reusable UI components.
- Improving existing pages.
- Improving browser compatibility.
- Submitting pull requests.

### Contribution Workflow

1. Fork the repository.
2. Clone your fork.
3. Create a new feature branch.
4. Make your changes.
5. Test your implementation.
6. Commit your changes.
7. Push your branch.
8. Open a pull request.

Create a feature branch:

```bash
git checkout -b feature/new-component
```

Install dependencies:

```bash
npm ci
```

Build the stylesheet:

```bash
npm run build
```

Run the template audit:

```bash
python3 scripts/audit-template.py
```

Review your changes:

```bash
git status
git diff --check
```

Commit your changes:

```bash
git add .
git commit -m "feat: add new component"
```

Push your branch:

```bash
git push origin feature/new-component
```

Please keep contributions focused, maintainable, and consistent with the existing AdminPanel design system.

---

## Reporting Issues

If you encounter a bug, please open an issue in the GitHub repository.

[Report an Issue](https://github.com/nguliklab/tailwind-admin-dashboard/issues)

Include the following information:

- A clear description of the issue.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Browser and operating system.
- AdminPanel version.
- JavaScript console errors, if applicable.
- Screenshots, if applicable.

Please avoid including passwords, API keys, personal information, or other sensitive data in public issue reports.

---

## Security and Disclaimer

AdminPanel is a frontend dashboard template.

The included authentication pages, user management interfaces, notifications, charts, transaction history, order management interfaces, and application actions are provided for demonstration purposes.

Sample customer records, payment statuses, revenue values, and order actions are illustrative only.

AdminPanel does not provide:

- Real authentication
- Authorization
- Database integration
- Server-side validation
- Email delivery
- Payment processing
- Refund processing
- Secure session management
- Production-ready business logic

Developers are responsible for implementing the necessary backend functionality and security controls before using AdminPanel in production.

Client-side validation must not be treated as a replacement for server-side validation.

---

## Support the Project

AdminPanel is free and open source.

If this template saves you development time or helps you learn frontend development, there are several ways you can support the project:

- Star the repository on GitHub.
- Share AdminPanel with other developers.
- Report bugs and technical issues.
- Suggest useful improvements.
- Contribute to the development.
- Improve the documentation.

You can also support ongoing maintenance and the development of new free templates through a voluntary donation to my [Saweria profile (diongz)](https://saweria.co/diongz).

<div align="center">

[![Donate via Saweria](https://img.shields.io/badge/Donate%20via-Saweria-FFA500?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://saweria.co/diongz)

</div>

Every contribution is appreciated and helps support the continued development of AdminPanel and other free educational resources.

Donations are completely optional and do not affect your rights under the MIT License.

Thank you for supporting open-source development.

---

## Credits and Acknowledgements

AdminPanel is built using the following open-source projects:

- [Tailwind CSS](https://tailwindcss.com/)
- [Chart.js](https://www.chartjs.org/)
- [Lucide Icons](https://lucide.dev/)
- [Inter Font](https://rsms.me/inter/)
- [Fontsource](https://fontsource.org/)

Special thanks to the open-source community for creating and maintaining these tools.

---

## License

AdminPanel is released under the [MIT License](LICENSE).

See the [LICENSE](LICENSE) file for the original copyright notice.

You are free to use, modify, and distribute AdminPanel for personal and commercial projects, subject to the terms of the MIT License.

The original copyright notice and license notice must be retained in all copies or substantial portions of the software.

Third-party libraries and fonts retain their respective licenses.

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for additional information.

---

## About the Author

AdminPanel is developed and maintained by NgulikLab, an educational website focused on programming, technology, productivity, and practical digital skills.

The project brings together reusable frontend patterns and practical examples that developers can study, customize, and build upon.

NgulikLab also publishes tutorials, learning resources, and practical guides for developers and anyone interested in improving their digital and technical skills.

Visit [nguliklab.com](https://nguliklab.com) to explore more learning resources and tutorials.

---

<div align="center">

**AdminPanel — Build Better Dashboards.**

Free. Lightweight. Responsive. Developer Friendly.

[Live Demo](https://nguliklab.github.io/tailwind-admin-dashboard/) ·
[MIT License](LICENSE) ·
[Report an Issue](https://github.com/nguliklab/tailwind-admin-dashboard/issues) ·
[Support via Saweria](https://saweria.co/diongz)

Developed by **[NgulikLab](https://nguliklab.com)**

</div>