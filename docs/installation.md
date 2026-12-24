
# Installation Guide

This guide explains how to install, configure, develop,
build, and deploy AdminPanel.

AdminPanel is a free and open-source admin dashboard
template developed by [NgulikLab](https://nguliklab.com).

## Table of Contents

- [Requirements](#requirements)
- [Quick Start](#quick-start)
- [Source Installation](#source-installation)
- [Development Workflow](#development-workflow)
- [Available Commands](#available-commands)
- [Production Build](#production-build)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Requirements

### Ready-to-Use Template

To use the compiled template, you only need:

- A modern web browser.
- A static web server.
- A text editor if customization is required.

Node.js and Python development scripts are not required
when using the compiled distribution with an existing
web server.

### Development Environment

To modify and rebuild the template, you need:

| Software | Recommended Version |
| --- | --- |
| Node.js | Node.js 22 LTS or newer supported LTS |
| NPM | Compatible with the installed Node.js version |
| Python | Python 3.10 or newer |
| Git | Recent stable version |
| Code Editor | Visual Studio Code or equivalent |

Verify your development environment:

```bash
node --version
npm --version
python3 --version
git --version
```

## Quick Start

Download the repository or a compiled distribution
package from GitHub Releases, when available.

- [GitHub Repository](https://github.com/nguliklab/tailwind-admin-dashboard)
- [GitHub Releases](https://github.com/nguliklab/tailwind-admin-dashboard/releases)

Extract the downloaded archive.

Open a terminal inside the extracted directory.

Start a local web server:

```bash
python3 -m http.server 5500
```

Open the following URL:

```text
http://localhost:5500
```

AdminPanel includes compiled CSS, local JavaScript
libraries, and self-hosted fonts.

## Source Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/nguliklab/tailwind-admin-dashboard.git
```

### Step 2: Enter the Project Directory

```bash
cd tailwind-admin-dashboard
```

### Step 3: Install Dependencies

```bash
npm ci
```

Using `npm ci` is recommended because it installs
dependencies according to `package-lock.json`.

Use `npm install` when intentionally adding or
updating dependencies.

### Step 4: Start Tailwind CSS Watch Mode

```bash
npm run dev
```

Tailwind CSS will monitor source files and rebuild
the compiled stylesheet when changes are detected.

The source stylesheet is located at:

```text
src/input.css
```

The compiled stylesheet is located at:

```text
assets/css/style.css
```

### Step 5: Start a Local Server

Open another terminal in the project directory.

```bash
python3 -m http.server 5500
```

Visit:

```text
http://localhost:5500
```

## Development Workflow

The recommended development workflow is:

1. Start the Tailwind CSS watcher.
2. Start a local web server.
3. Modify HTML, CSS, or JavaScript files.
4. Review changes in the browser.
5. Test light and dark modes.
6. Test responsive layouts.
7. Run the production build.
8. Run the static template audit.
9. Commit the verified changes.

Avoid modifying `assets/css/style.css` directly.

Changes made directly to the compiled stylesheet
will be overwritten during the next build.

## Available Commands

### Core Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start CSS watch mode |
| `npm run build` | Build minified production CSS |

### Development Scripts

| Command | Description |
| --- | --- |
| `python3 scripts/audit-template.py` | Audit HTML templates |
| `python3 scripts/sync-layout.py` | Synchronize shared layouts |
| `python3 scripts/generate-pages.py` | Generate starter pages |
| `python3 scripts/generate-system-pages.py` | Generate system pages |
| `python3 scripts/build-release.py` | Generate release packages |

If additional NPM aliases are configured in
`package.json`, they can also be used.

Run the following command to list available scripts:

```bash
npm run
```

Review generator behavior before overwriting
existing customized pages.

## Production Build

Generate optimized production CSS:

```bash
npm run build
```

Run the template audit:

```bash
python3 scripts/audit-template.py
```

Check JavaScript syntax:

```bash
find assets/js -name "*.js" -print0 | xargs -0 -n 1 node --check
```

Generate distribution packages:

```bash
python3 scripts/build-release.py
```

The release process is designed to generate
distribution files in:

```text
dist/
releases/
```

Review the generated packages before publishing them.

## Deployment

AdminPanel can be deployed to any hosting
environment that supports static files.

### GitHub Pages

1. Open the GitHub repository.
2. Navigate to Settings.
3. Open the Pages section.
4. Select Deploy from a branch.
5. Select the main branch.
6. Select the root directory.
7. Save the configuration.

Once deployment is complete, GitHub provides
the public website URL.

Keep all relative asset paths intact.

### Apache or Nginx

Upload the compiled template to the configured
document root.

Ensure that the following files and directories
are available:

```text
index.html
assets/
pages/
```

Configure the web server to serve static HTML,
CSS, JavaScript, fonts, and other assets.

### Shared Hosting

1. Build the production stylesheet.
2. Prepare the distribution files.
3. Open the hosting file manager.
4. Upload the distribution.
5. Extract the files if necessary.
6. Open the configured domain or subdirectory.

Do not upload sensitive development files,
private credentials, or unnecessary dependencies.

### Backend Integration

AdminPanel can be integrated with Laravel,
PHP, Django, Express.js, and other frameworks.

Replace demonstration data and actions with
actual backend functionality.

Authentication, authorization, server-side
validation, and database integration must
be implemented separately.

## Troubleshooting

### Tailwind CSS Command Not Found

Install the project dependencies:

```bash
npm ci
```

Then rebuild:

```bash
npm run build
```

### Styles Are Not Updated

Verify that the Tailwind watcher is running.

Alternatively, rebuild manually:

```bash
npm run build
```

Refresh the browser and clear cached assets
if necessary.

### Icons Are Not Displayed

Verify that the local Lucide library exists:

```text
assets/vendor/lucide/lucide.min.js
```

Check the script path and browser console.

After inserting dynamic icons, run:

```javascript
window.lucide?.createIcons();
```

### Charts Are Not Displayed

Verify that Chart.js is available:

```text
assets/vendor/chartjs/chart.umd.js
```

Ensure that Chart.js is loaded before the
dashboard chart controller.

### Page or Asset Not Found

Check that:

- The local server is running.
- Relative file paths are correct.
- Required assets exist.
- File names match their exact capitalization.
- The original directory structure is preserved.

### Port Already in Use

Use another available port:

```bash
python3 -m http.server 5501
```

Open:

```text
http://localhost:5501
```

## Additional Documentation

- [Component Documentation](components.md)
- [Customization Guide](customization.md)
- [Project Structure](project-structure.md)
- [Changelog](../CHANGELOG.md)

## Support

Report installation problems through
[GitHub Issues](https://github.com/nguliklab/tailwind-admin-dashboard/issues).

Developed by [NgulikLab](https://nguliklab.com).

Released under the [MIT License](../LICENSE).
