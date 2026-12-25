# Changelog

All notable changes to AdminPanel will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

Changes and improvements under development for the next release.

### Added

#### Blank Page

- Added a reusable blank page template.
- Added a minimal content layout for creating custom pages.
- Included the shared sidebar and navigation bar.
- Included breadcrumb navigation.
- Included the standard application footer.
- Maintained compatibility with light and dark themes.
- Maintained responsive dashboard layout behavior.

The Blank Page provides a starting point for developers who want to create new application pages without rebuilding the dashboard layout from scratch.

#### All Transactions

- Implemented the All Transactions page.
- Added transaction summary cards.
- Added total transaction statistics.
- Added completed transaction statistics.
- Added pending transaction statistics.
- Added completed revenue statistics.
- Added transaction history data table.
- Added transaction ID and customer search.
- Added transaction status filtering.
- Added payment method filtering.
- Added date range filtering.
- Added invalid date range validation.
- Added column sorting.
- Added pagination.
- Added page size selection.
- Added filtered CSV export.
- Added transaction details modal.
- Added transaction loading state.
- Added transaction empty state.
- Added transaction error state.
- Added responsive transaction table layout.
- Added separate transaction demonstration data.
- Added page-specific transaction controller.

New files:

- `assets/js/data/transactions-data.js`
- `assets/js/pages/transactions.js`

Updated page:

- `pages/transactions.html`

#### Pending Orders

- Implemented the Pending Orders page.
- Added pending order statistics.
- Added awaiting payment statistics.
- Added ready-to-process statistics.
- Added total pending order value.
- Added pending order data table.
- Added order search functionality.
- Added payment status filtering.
- Added date range filtering.
- Added column sorting.
- Added pagination.
- Added page size selection.
- Added CSV export.
- Added order details modal.
- Added sample order product information.
- Added simulated order confirmation.
- Added simulated order cancellation.
- Added dynamic order summary updates.
- Added separate order demonstration data.
- Added page-specific pending orders controller.

New files:

- `assets/js/data/orders-data.js`
- `assets/js/pages/pending-orders.js`

Updated page:

- `pages/pending-orders.html`

Order confirmation and cancellation are frontend demonstrations only. They do not interact with payment services, issue refunds, or update a database.

#### Charts Gallery

- Added a dedicated Charts Gallery page.
- Added 24 reusable Chart.js examples.
- Added chart category navigation.
- Added responsive chart containers.
- Added interactive chart tooltips.
- Added interactive legends where applicable.
- Added expandable View Code panels.
- Added copy-ready HTML and JavaScript examples.
- Added Copy Code functionality.
- Added manual copying fallback when clipboard access is unavailable.
- Added Randomize Data functionality.
- Added Reset Data functionality.
- Added PNG export functionality.
- Added theme-aware chart labels.
- Added theme-aware chart grid lines.
- Added light and dark mode integration.
- Added separate chart demonstration configurations.
- Added page-specific Charts Gallery controller.

##### Line and Area Charts

- Basic Line Chart.
- Multi-Series Line Chart.
- Stepped Line Chart.
- Area Chart.
- Stacked Area Chart.
- Sparkline.

##### Bar and Distribution Charts

- Vertical Bar Chart.
- Horizontal Bar Chart.
- Grouped Bar Chart.
- Stacked Bar Chart.
- Horizontal Stacked Bar Chart.
- Floating Bar Chart.
- 100% Stacked Bar Chart.
- Histogram.
- Waterfall Chart.

##### Circular Charts

- Pie Chart.
- Doughnut Chart.
- Polar Area Chart.
- Gauge Chart / Half Doughnut Chart.

##### Statistical and Mixed Charts

- Radar Chart.
- Scatter Chart.
- Bubble Chart.
- Bar and Line Chart.
- Dual Axis Chart.

The Charts Gallery covers the eight native Chart.js chart types and common variations without introducing additional chart plugins or external CDN dependencies.

New files:

- `pages/charts.html`
- `assets/js/data/chart-examples.js`
- `assets/js/pages/charts.js`

#### Navigation

- Added navigation access to the Blank Page.
- Added the Charts menu to the Components section.
- Extended shared navigation links to include the new application pages.

#### Developer Experience

- Added reusable chart configuration examples.
- Added copy-ready chart implementations.
- Added separate transaction and order datasets.
- Added page-specific controllers for new application pages.
- Extended the use of reusable data table components.
- Extended the use of reusable modal components.
- Maintained the static HTML-based template architecture.

### Changed

#### Application Pages

- Replaced the All Transactions placeholder with an interactive transaction management demonstration.
- Replaced the Pending Orders placeholder with an interactive order management demonstration.
- Extended the available HTML page templates.
- Separated order data from transaction data to improve maintainability.

#### Application Architecture

- Extended the main application initialization to support the new page controllers.
- Kept dashboard analytics separate from the Charts Gallery.
- Preserved existing reusable JavaScript components.
- Preserved the local vendor library structure.
- Maintained compatibility with the existing Tailwind CSS architecture.
- Maintained frontend framework independence.
- Kept Node.js and Python as development tools rather than runtime requirements.

#### Documentation

- Updated the project README.
- Updated the available pages documentation.
- Updated the feature overview.
- Updated the project structure documentation in the README.
- Added Charts Gallery documentation.
- Added chart usage examples.
- Added custom page creation instructions.
- Added demonstration data customization instructions.
- Updated the development roadmap.
- Clarified the limitations of frontend transaction and order management.
- Improved documentation for backend integration.
- Retained the MIT License information.
- Retained the NgulikLab website and attribution.
- Updated project support information.

### Fixed

- Added missing JavaScript dependencies to the All Transactions page.
- Added missing All Transactions controller initialization.
- Restored transaction statistics and data table rendering after correcting the initialization script references.

### Security

- Reused CSV export safeguards for spreadsheet formulas.
- Applied HTML escaping to dynamic transaction table content.
- Used safe text rendering patterns for transaction details.
- Clarified that demonstration order actions do not perform real payment operations.
- Preserved the separation between frontend validation and backend security responsibilities.

These improvements do not constitute a complete application security implementation.

### Known Limitations

- Transaction and order records use demonstration data.
- Order confirmation and cancellation are frontend simulations.
- Changes to demonstration order data are not persistent.
- No payment gateway or refund processing is included.
- Specialized chart types requiring external plugins are not included.
- Browser compatibility and responsive behavior require final testing.
- Shared layout generation scripts may require updates to preserve newly added navigation links.
- Some application pages remain starter layouts.

---

## [1.0.0]

Initial public version of AdminPanel.

AdminPanel is a modern, lightweight, and responsive admin dashboard template built with HTML5, Tailwind CSS v4, and Vanilla JavaScript.

### Added

#### Core Architecture

- Initial project structure.
- HTML5 page templates.
- Tailwind CSS v4 integration.
- Modular CSS architecture.
- Reusable JavaScript component controllers.
- Page-specific JavaScript controllers.
- Separate demonstration datasets.
- Local runtime dependencies.
- Self-hosted Inter font.

#### Design System

- Primary color palette.
- Semantic color variants.
- Theme-aware background colors.
- Theme-aware text and border colors.
- Consistent typography.
- Reusable spacing and layout conventions.
- Design system demonstration page.

#### Dashboard

- Responsive dashboard layout.
- Statistics and summary cards.
- Revenue indicators.
- Dashboard period selection.
- Revenue target progress.
- Quick action widgets.
- Loading skeletons.
- Empty and error states.

#### Navigation

- Responsive application sidebar.
- Collapsible desktop sidebar.
- Mobile off-canvas navigation.
- Nested navigation menus.
- Automatic active link detection.
- Sidebar tooltips.
- Sticky navigation bar.
- Global navigation search.
- Keyboard search shortcut.
- Notification dropdown.
- User profile dropdown.
- Fullscreen toggle.

#### Charts

- Chart.js integration.
- Revenue line chart.
- Order status doughnut chart.
- User growth bar chart.
- Responsive chart containers.
- Theme-aware chart configuration.
- Demonstration chart datasets.

#### Data Tables

- Reusable data table controller.
- Search functionality.
- Column sorting.
- Pagination.
- Page size selection.
- Multiple filters.
- Row selection.
- Bulk actions.
- CSV export.
- Loading states.
- Empty states.
- Error state handling.
- User management demonstration.

#### UI Components

- Semantic buttons.
- Button size variants.
- Outline button variants.
- Soft button variants.
- Ghost button variants.
- Icon buttons.
- Loading button states.
- Button groups.
- Badges and status indicators.
- Dismissible alerts.
- Modal dialogs.
- Confirmation dialogs.
- Toast notifications.
- UI component demonstration page.

#### Forms

- Text inputs.
- Email inputs.
- Password inputs.
- Select controls.
- Textarea controls.
- Checkboxes.
- Radio buttons.
- Toggle switches.
- Input groups.
- Password visibility controls.
- Password strength indicators.
- Password confirmation validation.
- Character counters.
- File input validation.
- Image previews.
- Client-side form validation.
- User creation demonstration.

#### Authentication Templates

- Login page.
- Registration page.
- Forgot password page.
- Reset password page.
- Email verification page.
- Lock screen page.

Authentication pages are frontend demonstrations and do not provide real authentication services.

#### Error and System Templates

- 403 Access Forbidden page.
- 404 Page Not Found page.
- 500 Internal Server Error page.
- 503 Service Unavailable page.
- Maintenance page.
- Coming Soon page.

#### Application Pages

- User management page.
- User creation page.
- Roles starter page.
- Permissions starter page.
- Product management starter page.
- Product categories starter page.
- Product creation starter page.
- Transactions starter page.
- Pending orders starter page.
- Sales report starter page.
- User report starter page.
- Profile starter page.
- Help center starter page.
- Appearance settings page.

#### Appearance

- Light mode.
- Dark mode.
- System theme preference.
- Persistent theme preferences.
- Expanded and collapsed sidebar.
- Fluid and contained content layouts.
- Comfortable and compact density.
- Appearance reset functionality.

#### Accessibility

- Semantic HTML structure.
- Skip navigation link.
- Keyboard navigation support.
- Visible focus indicators.
- Accessible form labels.
- Accessible names for icon controls.
- Dialog focus management.
- Reduced motion support.

#### Developer Tools

- Tailwind CSS development watcher.
- Production CSS build command.
- Shared layout synchronization script.
- Starter page generation script.
- System page generation script.
- Static template audit script.
- Release packaging script.
- Git exclusion configuration.

#### Documentation

- Project README.
- Installation guide.
- Component documentation.
- Customization guide.
- Project structure documentation.
- Changelog.
- MIT License.
- Third-party license notices.
- Voluntary donation information.

### Security

- Client-side form validation helpers.
- CSV export safeguards for spreadsheet formulas.
- Safe rendering patterns for selected dynamic content.
- Local dependency delivery.
- Documentation of frontend security limitations.

These measures do not constitute a complete application security implementation.

### Known Limitations

- AdminPanel is a frontend template only.
- Authentication requires backend integration.
- Authorization is not implemented.
- Database integration is not included.
- Demonstration data is not persistent.
- Some application pages are starter layouts.
- System error templates do not configure HTTP status codes.
- Browser compatibility requires application-specific testing.
- Accessibility features have not been independently certified.

---

## Versioning Policy

AdminPanel follows Semantic Versioning.

```text
MAJOR.MINOR.PATCH
```

### Major Version

Example:

```text
1.0.0 → 2.0.0
```

Used for significant changes that introduce breaking compatibility changes.

Examples include:

- Major architectural changes.
- Breaking component API changes.
- Major changes to the template structure.
- Removal of previously supported functionality.

### Minor Version

Example:

```text
1.0.0 → 1.1.0
```

Used for new features and improvements that maintain backward compatibility.

Examples include:

- New application pages.
- New dashboard components.
- New chart examples.
- New form components.
- Additional layout options.
- New reusable JavaScript functionality.

### Patch Version

Example:

```text
1.0.0 → 1.0.1
```

Used for bug fixes and compatible maintenance updates.

Examples include:

- JavaScript bug fixes.
- CSS corrections.
- Responsive layout fixes.
- Incorrect asset path fixes.
- Performance improvements.
- Minor accessibility corrections.

---

## Change Categories

Release entries may use the following categories:

| Category | Description |
| --- | --- |
| Added | New features |
| Changed | Changes to existing functionality |
| Deprecated | Features scheduled for removal |
| Removed | Removed features |
| Fixed | Bug fixes |
| Security | Security-related changes |

---

## Release Process

New features, improvements, and fixes are documented under the Unreleased section during development.

Before publishing a new release:

1. Complete the planned development tasks.
2. Verify the HTML page structure.
3. Check JavaScript syntax.
4. Test interactive functionality.
5. Test responsive layouts.
6. Test light and dark themes.
7. Build the production stylesheet.
8. Run the static template audit.
9. Update the README documentation.
10. Update the package version.
11. Update the application version where applicable.
12. Move completed Unreleased entries into the new version section.
13. Generate the release packages.
14. Create a Git tag.
15. Publish the release on GitHub.

Release dates should be recorded using the ISO date format:

```text
YYYY-MM-DD
```

---

## Release Links

- [GitHub Repository](https://github.com/nguliklab/tailwind-admin-dashboard)
- [Live Demo](https://nguliklab.github.io/tailwind-admin-dashboard/)
- [All Releases](https://github.com/nguliklab/tailwind-admin-dashboard/releases)
- [Commit History](https://github.com/nguliklab/tailwind-admin-dashboard/commits/main/)
- [Report an Issue](https://github.com/nguliklab/tailwind-admin-dashboard/issues)

[Unreleased]: https://github.com/nguliklab/tailwind-admin-dashboard/commits/main/

---

## License

AdminPanel is released under the [MIT License](LICENSE).

Third-party libraries and fonts retain their respective licenses.

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for additional information.

---

Developed and maintained by [NgulikLab](https://nguliklab.com).

Support continued development through [Saweria](https://saweria.co/diongz).