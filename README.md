<div align="center">

# AdminPanel

### Free Tailwind CSS Admin Dashboard Template

A free and open-source admin dashboard template built with
HTML5, Tailwind CSS v4, and Vanilla JavaScript.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success)

[Features](#features) ·
[Installation](#installation) ·
[Documentation](#documentation) ·
[Customization](#customization) ·
[Support](#support-the-project)

</div>

---

## Overview

![AdminPanel Dashboard](docs/screenshots/dashboard-light.png)

AdminPanel is a free, responsive admin dashboard template created by [NgulikLab](https://nguliklab.com) for developers who want to build administrative interfaces without starting from scratch.

Built with HTML5, Tailwind CSS v4, and Vanilla JavaScript, it includes reusable UI components, interactive charts, a modular design system, and starter pages. No React, Vue, Angular, or jQuery is required.

The compiled template runs on a static web server without a frontend build step. Use it as a starting point for internal business tools, school management systems, inventory applications, e-commerce administration, or other personal and commercial projects.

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
- Semantic design tokens
- Local vendor libraries
- Self-hosted fonts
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
| NPM | Dependency management and CSS compilation |

AdminPanel does not require a frontend JavaScript framework.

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

- All Transactions
- Pending Orders

### Reports

- Sales Report
- User Report

### UI Components

- Design System
- UI Components
- Forms
- Modals and Toast Notifications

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

> Some pages are provided as starter layouts or placeholders
> for further application development.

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

The sidebar, navigation bar, dashboard widgets, forms,
data tables, and modal dialogs are designed to adapt
to different screen sizes.

---

## Installation

AdminPanel provides two installation methods.

### Option 1 — Ready-to-Use Distribution

Recommended for users who want to use the template
without modifying its Tailwind CSS source.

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

No Node.js installation or CSS compilation is required
for the compiled distribution package.

### Option 2 — Source Code Installation

Recommended for developers who want to customize
or extend AdminPanel.

#### Requirements

- Node.js 22 LTS or newer supported LTS
- NPM
- Python 3
- Git
- A modern web browser
- A code editor

#### Step 1 — Clone the Repository

Clone the repository:

```bash
git clone https://github.com/nguliklab/tailwind-admin-dashboard.git
```

Enter the project directory.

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

Tailwind CSS will watch for changes and automatically
rebuild the stylesheet.

#### Step 4 — Start a Local Web Server

Open another terminal.

```bash
python3 -m http.server 5500
```

Alternatively:

```bash
npm run serve
```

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
│   │   ├── data/
│   │   ├── pages/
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

The `dist/` and `releases/` directories are generated
during the release process and are not required in
the source repository.

---

## Component Usage

Use semantic component classes to keep interfaces consistent across light and dark modes.

```html
<button type="button" class="btn ui-primary">Save Changes</button>
<button type="button" class="btn ui-secondary btn-outline">Cancel</button>
<span class="badge ui-success">Active</span>
```

Reusable JavaScript controllers provide interactive behavior:

```javascript
ToastManager.success('Changes saved successfully.');
ThemeManager.setTheme('dark');
AppearanceManager.set('density', 'compact');
```

Load the corresponding controllers before calling their APIs. See the [Component Documentation](docs/components.md) for form controls, alerts, modals, icons, and additional examples.

---

## Customization

Edit `src/input.css` to customize design tokens, typography, theme colors, and layout dimensions. Reusable component styles are located in `src/components/`.

For example, update the existing primary color tokens in the Tailwind `@theme` block:

```css
@theme {
    --color-primary-500: #6366f1;
    --color-primary-600: #4f46e5;
    --color-primary-700: #4338ca;
}
```

Update the remaining palette and related semantic tokens for consistent results. Rebuild the stylesheet after changing source styles or adding utility classes:

```bash
npm run build
```

Avoid editing the generated `assets/css/style.css` directly. See the [Customization Guide](docs/customization.md) for branding, sidebar dimensions, typography, and theme configuration.

---

## Backend Integration

AdminPanel is a frontend template and is not tied
to any specific backend framework.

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

When integrating AdminPanel with a backend,
replace demonstration data and client-side actions
with actual application logic.

### Laravel Integration

A typical Laravel integration may involve:

- Converting HTML pages into Blade templates.
- Extracting the sidebar and navbar into Blade partials.
- Moving public assets into Laravel's public directory.
- Connecting forms to Laravel routes and controllers.
- Replacing demonstration data with database records.
- Implementing authentication and authorization.
- Adding server-side validation and CSRF protection.

AdminPanel does not include a Laravel application or any other backend implementation.

If you are new to backend development, the PHP and Laravel tutorials on [NgulikLab](https://nguliklab.com) can help you build the foundations needed to turn a static template into a working application.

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

Run the static template audit:

```bash
npm run audit:template
```

Generate release packages:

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

### Distribution Package

The distribution package contains browser-ready
HTML, CSS, JavaScript, fonts, vendor libraries,
and documentation.

It does not require Node.js or Tailwind CSS
compilation to run.

### Source Package

The source package contains the template source,
Tailwind CSS configuration, development scripts,
dependencies configuration, and documentation.

It is recommended for developers who want to
customize or extend AdminPanel.

---

## Deployment

AdminPanel can be deployed to static hosting platforms,
including:

- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel
- Apache
- Nginx
- Shared hosting

Upload the compiled distribution while preserving
the original directory structure and relative asset paths.

For a real administrative application, implement
server-side authentication, authorization, validation,
and appropriate security controls before deployment.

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

Browser compatibility should be verified against
the requirements of your application.

---

## Roadmap

See the [Changelog](CHANGELOG.md) for completed work and version history.

### Future Development

- [ ] Complete product management pages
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

The roadmap may change based on community feedback
and future development priorities.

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

Example:

```bash
git checkout -b feature/new-component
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

Please keep contributions focused, maintainable,
and consistent with the existing design system.

---

## Reporting Issues

If you encounter a bug, please open an issue
in the GitHub repository.

Include the following information:

- A clear description of the issue.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Browser and operating system.
- AdminPanel version.
- Screenshots, if applicable.

Please avoid including passwords, API keys,
personal information, or other sensitive data
in public issue reports.

---

## Security and Disclaimer

AdminPanel is a frontend dashboard template.

The included authentication pages, user management
interfaces, notifications, charts, and application
actions are provided for demonstration purposes.

AdminPanel does not provide:

- Real authentication
- Authorization
- Database integration
- Server-side validation
- Email delivery
- Secure session management
- Production-ready business logic

Developers are responsible for implementing
the necessary backend functionality and security
controls before using AdminPanel in production.

Client-side validation must not be treated
as a replacement for server-side validation.

---

## Support the Project

If AdminPanel saves you time or helps you learn frontend development, consider starring the repository, sharing it with other developers, reporting issues, or contributing improvements.

You can also support ongoing maintenance and the development of new templates with a voluntary donation through my [Saweria profile (diongz)](https://saweria.co/diongz).

[![Donate via Saweria](https://img.shields.io/badge/Donate%20via-Saweria-FFA500?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://saweria.co/diongz)

Donations are optional and do not affect your rights under the MIT License. Thank you for supporting open-source development.

---

## Credits and Acknowledgements

AdminPanel is built using the following
open-source projects:

- [Tailwind CSS](https://tailwindcss.com/)
- [Chart.js](https://www.chartjs.org/)
- [Lucide Icons](https://lucide.dev/)
- [Inter Font](https://rsms.me/inter/)
- [Fontsource](https://fontsource.org/)

Special thanks to the open-source community
for creating and maintaining these tools.

---

## License

AdminPanel is released under the
[MIT License](LICENSE).

See the [LICENSE](LICENSE) file for the original copyright notice.

You are free to use, modify, and distribute
AdminPanel for personal and commercial projects,
subject to the terms of the MIT License.

The original copyright notice and license notice
must be retained in all copies or substantial
portions of the software.

Third-party libraries and fonts retain
their respective licenses.

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)
for additional information.

---

## About the Author

AdminPanel is developed and maintained by NgulikLab, an educational website focused on programming, technology, productivity, and practical digital skills.

The project brings together reusable frontend patterns and practical examples that developers can study, customize, and build upon.

---

<div align="center">

**AdminPanel — Build Better Dashboards.**

Free. Lightweight. Responsive. Developer Friendly.

[MIT License](LICENSE) · [Report an Issue](https://github.com/nguliklab/tailwind-admin-dashboard/issues) · [Support via Saweria](https://saweria.co/diongz)

</div>

