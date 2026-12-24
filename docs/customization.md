
# Customization Guide

AdminPanel is designed to be customized without
requiring a complete rewrite of its components.

This guide explains how to modify branding,
colors, typography, themes, and layouts.

## Table of Contents

- [Customization Workflow](#customization-workflow)
- [Design Tokens](#design-tokens)
- [Primary Colors](#primary-colors)
- [Semantic Colors](#semantic-colors)
- [Light and Dark Modes](#light-and-dark-modes)
- [Typography](#typography)
- [Layout Dimensions](#layout-dimensions)
- [Sidebar Navigation](#sidebar-navigation)
- [Branding](#branding)
- [Footer](#footer)
- [Creating New Pages](#creating-new-pages)
- [Custom Components](#custom-components)
- [Dashboard Data](#dashboard-data)
- [Production Build](#production-build)

## Customization Workflow

The recommended workflow is:

1. Install the project dependencies.
2. Start Tailwind CSS watch mode.
3. Modify source CSS or HTML.
4. Review the changes in a browser.
5. Test light and dark modes.
6. Test mobile and desktop layouts.
7. Generate a production build.

Start development mode:

```bash
npm run dev
```

Do not edit the generated stylesheet directly:

```text
assets/css/style.css
```

Instead, modify:

```text
src/input.css
src/components/
```

## Design Tokens

AdminPanel uses Tailwind CSS v4 design tokens
and semantic CSS variables.

The main configuration is located in:

```text
src/input.css
```

Design tokens control:

- Color palettes.
- Typography.
- Semantic colors.
- Sidebar dimensions.
- Navigation dimensions.
- Theme-dependent surfaces.
- Text and border colors.

Tailwind CSS v4 uses CSS-first configuration.

A traditional `tailwind.config.js` file is
not required for this project.

## Primary Colors

The default primary palette uses blue.

To change the primary color, locate the
primary color tokens inside the `@theme` block.

Example indigo palette:

```css
@theme {

    --color-primary-50: #eef2ff;
    --color-primary-100: #e0e7ff;
    --color-primary-200: #c7d2fe;
    --color-primary-300: #a5b4fc;
    --color-primary-400: #818cf8;
    --color-primary-500: #6366f1;
    --color-primary-600: #4f46e5;
    --color-primary-700: #4338ca;
    --color-primary-800: #3730a3;
    --color-primary-900: #312e81;
    --color-primary-950: #1e1b4b;

}
```

Replace the existing primary color declarations
rather than removing unrelated theme tokens.

Also review semantic component colors such as:

```css
--ui-primary
--ui-primary-hover
--ui-primary-soft
--ui-primary-text
--ui-primary-border
```

Changing the Tailwind primary palette alone
may not update independently defined semantic
component colors.

## Semantic Colors

AdminPanel provides semantic colors for:

| Variant | Purpose |
| --- | --- |
| Primary | Main application actions |
| Secondary | Secondary actions |
| Success | Successful operations |
| Warning | Warnings and pending states |
| Danger | Errors and destructive actions |
| Info | Informational messages |

Prefer semantic classes:

```html
<button class="btn ui-primary">
    Save
</button>
```

Instead of hardcoded color combinations:

```html
<button class="bg-blue-600 text-white">
    Save
</button>
```

Semantic classes make global customization
and theme maintenance easier.

## Light and Dark Modes

Theme-dependent CSS variables are defined
inside `:root` and `.dark`.

Example:

```css
:root {

    color-scheme: light;

    --app-background: #f1f5f9;
    --app-surface: #ffffff;
    --app-text: #0f172a;
    --app-text-secondary: #475569;
    --app-text-muted: #64748b;
    --app-border: #e2e8f0;
    --app-hover: #f8fafc;

}

.dark {

    color-scheme: dark;

    --app-background: #020617;
    --app-surface: #0f172a;
    --app-text: #f8fafc;
    --app-text-secondary: #cbd5e1;
    --app-text-muted: #94a3b8;
    --app-border: #334155;
    --app-hover: #1e293b;

}
```

Preserve other variables defined in the
existing stylesheet.

### Semantic Utility Classes

| Class | Purpose |
| --- | --- |
| `bg-app` | Application background |
| `bg-surface` | Card and panel background |
| `bg-hover` | Hover background |
| `text-content` | Primary text |
| `text-content-secondary` | Secondary text |
| `text-content-muted` | Muted text |
| `border-line` | Theme-aware border |

Example:

```html
<div class="rounded-xl border border-line bg-surface p-6">

    <h2 class="text-lg font-semibold text-content">
        Dashboard Card
    </h2>

    <p class="mt-2 text-sm text-content-muted">
        This card supports light and dark modes.
    </p>

</div>
```

### Theme Preferences

Use the theme controller:

```javascript
ThemeManager.setTheme('light');

ThemeManager.setTheme('dark');

ThemeManager.setTheme('system');
```

Preserve the existing theme initialization
script in the document head to minimize
theme flashing during page loading.

## Typography

AdminPanel uses Inter as its default font.

Font files are stored locally:

```text
assets/fonts/
```

The font family is configured in:

```text
src/input.css
```

Example:

```css
@theme {

    --font-sans: "Inter", ui-sans-serif,
                 system-ui, sans-serif;

}
```

To use a different font:

1. Obtain the required font files.
2. Verify the font license.
3. Store the files in `assets/fonts/`.
4. Define the appropriate `@font-face`.
5. Update the font family token.
6. Rebuild the stylesheet.

Include any required font license notices.

### Typography Guidelines

| Element | Suggested Classes |
| --- | --- |
| Page title | `text-2xl font-bold` |
| Section title | `text-xl font-semibold` |
| Card title | `text-lg font-semibold` |
| Body text | `text-sm` |
| Supporting text | `text-xs text-content-muted` |
| Statistic value | `text-3xl font-bold` |

## Layout Dimensions

The main layout dimensions are configured
through Tailwind CSS theme tokens.

```css
@theme {

    --spacing-sidebar: 256px;
    --spacing-sidebar-collapsed: 72px;
    --spacing-navbar: 64px;

}
```

| Layout Element | Default Size |
| --- | --- |
| Expanded sidebar | 256px |
| Collapsed sidebar | 72px |
| Navigation bar | 64px |

When modifying layout dimensions, review:

- Sidebar positioning.
- Main content spacing.
- Collapsed navigation.
- Mobile navigation.
- Sticky navbar behavior.
- Dropdown positioning.

### Content Width

```javascript
AppearanceManager.set('contentWidth', 'fluid');
```

```javascript
AppearanceManager.set('contentWidth', 'contained');
```

### Content Density

```javascript
AppearanceManager.set('density', 'comfortable');
```

```javascript
AppearanceManager.set('density', 'compact');
```

## Sidebar Navigation

The main sidebar layout is defined in:

```text
index.html
```

Add new navigation items to the existing
sidebar structure.

Example:

```html
<a
    href="./pages/customers.html"
    class="sidebar-link"
    data-nav-link
    data-tooltip="Customers"
    aria-label="Customers"
>

    <i data-lucide="users" class="sidebar-icon"></i>

    <span class="sidebar-label">
        Customers
    </span>

</a>
```

Synchronize the shared layout:

```bash
python3 scripts/sync-layout.py
```

Review generated changes before committing.

The synchronization script updates shared
dashboard layout sections and adjusts
relative paths for pages in the `pages/`
directory.

Standalone authentication and system pages
use separate layouts.

## Branding

The default product name is AdminPanel.

To customize the application identity,
review the following locations:

| Location | Purpose |
| --- | --- |
| `index.html` | Main dashboard branding |
| `pages/` | Page titles and standalone branding |
| `assets/images/` | Logos and visual assets |
| `package.json` | Package name and version |
| `README.md` | Project identity |
| `scripts/` | Generated page branding |

### Application Logo

Replace the existing brand element with
your own logo or text-based identity.

Example:

```html
<a href="./index.html" aria-label="Dashboard">

    <img
        src="./assets/images/logo.svg"
        alt="Application Name"
        width="120"
        height="32"
    >

</a>
```

Ensure that the referenced logo file exists.

Adjust relative paths when using the logo
inside the `pages/` directory.

### Favicon

Place your favicon inside the assets directory.

Example:

```text
assets/images/favicon.svg
```

Add the following element to the document head:

```html
<link
    rel="icon"
    type="image/svg+xml"
    href="./assets/images/favicon.svg"
>
```

For pages inside the `pages/` directory,
use the appropriate relative path.

## Footer

AdminPanel includes footer credits identifying
NgulikLab as the original developer.

Example:

```html
<footer class="app-footer">

    <div class="footer-content">

        <p class="footer-copyright">

            &copy; <span data-current-year>2026</span>

            AdminPanel. Developed by

            <a
                href="https://nguliklab.com"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-credit"
            >
                NgulikLab
            </a>.

        </p>

        <span class="footer-version">
            Version 1.0.0
        </span>

    </div>

</footer>
```

If the footer synchronization script is available,
run:

```bash
python3 scripts/sync-footer.py
```

Review the script configuration before
customizing footer branding globally.

Visual attribution is appreciated but is
not an additional requirement of the MIT License.

The original copyright and license notices
must be retained as required by the license.

## Creating New Pages

To create a new dashboard page:

1. Copy an existing dashboard page.
2. Rename the HTML file.
3. Update the document title.
4. Update the breadcrumb.
5. Replace the main content.
6. Add a sidebar navigation link.
7. Include any page-specific scripts.
8. Synchronize the shared layout.
9. Rebuild the stylesheet.
10. Test the new page.

Example:

```bash
cp pages/users.html pages/customers.html
```

Remove JavaScript files that are specific
to the original page if they are not needed.

A basic content section may look like this:

```html
<main
    id="main-content"
    class="app-content"
    tabindex="-1"
>

    <div class="page-header">

        <div class="page-header-content">

            <h1 class="page-title">
                Customers
            </h1>

            <p class="page-description">
                Manage customer information.
            </p>

        </div>

    </div>

    <section class="widget-card">
        Page content goes here.
    </section>

</main>
```

Preserve the existing shared layout and
required initialization scripts.

## Custom Components

Reusable component styles should be placed in:

```text
src/components/
```

For example, create:

```text
src/components/customer-card.css
```

Add:

```css
@layer components {

    .customer-card {

        @apply rounded-xl border border-line
               bg-surface p-5 shadow-sm;

    }

    .customer-card-title {

        @apply text-lg font-semibold text-content;

    }

    .customer-card-description {

        @apply mt-2 text-sm text-content-muted;

    }

}
```

Import the component in `src/input.css`:

```css
@import "./components/customer-card.css";
```

Keep CSS imports before other stylesheet
declarations where required.

Use the component:

```html
<div class="customer-card">

    <h2 class="customer-card-title">
        Customer Information
    </h2>

    <p class="customer-card-description">
        Customer details are displayed here.
    </p>

</div>
```

## Dashboard Data

Demonstration data is stored separately
from component controllers.

```text
assets/js/data/
├── dashboard-data.js
├── chart-data.js
└── users-data.js
```

Replace demonstration data with actual
application records or API responses.

Keep data retrieval separate from
presentation logic whenever possible.

When rendering external data, escape
untrusted values or use safe DOM APIs.

Never expose API secrets or database
credentials in frontend JavaScript.

## Production Build

After completing customization, run:

```bash
npm run build
```

Audit the template:

```bash
python3 scripts/audit-template.py
```

Review all changes:

```bash
git diff --stat
git status
```

Before deployment, test:

- Light mode.
- Dark mode.
- Mobile navigation.
- Desktop navigation.
- Forms and validation.
- Dropdowns.
- Modals.
- Data tables.
- Charts.
- Local assets.
- Keyboard accessibility.

## Additional Documentation

- [Installation Guide](installation.md)
- [Component Documentation](components.md)
- [Project Structure](project-structure.md)

Developed by [NgulikLab](https://nguliklab.com).

Released under the [MIT License](../LICENSE).
