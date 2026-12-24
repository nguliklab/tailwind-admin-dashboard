
# Component Documentation

AdminPanel provides reusable UI components built
with Tailwind CSS and Vanilla JavaScript.

This document describes component classes,
HTML structures, and JavaScript APIs.

## Table of Contents

- [Design Principles](#design-principles)
- [Semantic Variants](#semantic-variants)
- [Buttons](#buttons)
- [Badges](#badges)
- [Alerts](#alerts)
- [Forms](#forms)
- [Data Tables](#data-tables)
- [Modals](#modals)
- [Toast Notifications](#toast-notifications)
- [Sidebar](#sidebar)
- [Dropdowns](#dropdowns)
- [Theme Management](#theme-management)
- [Appearance Management](#appearance-management)
- [Charts](#charts)
- [Icons](#icons)
- [Accessibility](#accessibility)

## Design Principles

AdminPanel components follow these principles:

- Reusable HTML structures.
- Semantic CSS classes.
- Consistent design tokens.
- Mobile-first responsive layouts.
- Light and dark mode compatibility.
- Minimal JavaScript dependencies.
- Separation of presentation and behavior.

## Semantic Variants

The following semantic classes are available:

| Class | Purpose |
| --- | --- |
| `ui-primary` | Primary actions |
| `ui-secondary` | Secondary actions |
| `ui-success` | Successful operations |
| `ui-warning` | Warnings and pending states |
| `ui-danger` | Errors and destructive actions |
| `ui-info` | Informational messages |

These classes can be combined with supported
component classes.

## Buttons

### Basic Button

```html
<button type="button" class="btn ui-primary">
    Save Changes
</button>
```

### Semantic Variants

```html
<button class="btn ui-primary">Primary</button>
<button class="btn ui-secondary">Secondary</button>
<button class="btn ui-success">Success</button>
<button class="btn ui-warning">Warning</button>
<button class="btn ui-danger">Danger</button>
<button class="btn ui-info">Information</button>
```

### Button Styles

| Class | Description |
| --- | --- |
| `btn` | Default solid button |
| `btn-outline` | Outlined button |
| `btn-soft` | Soft background button |
| `btn-ghost` | Minimal background button |
| `btn-pill` | Fully rounded button |
| `btn-block` | Full-width button |
| `btn-icon` | Icon-only button |

Example:

```html
<button class="btn ui-primary btn-outline">
    Edit
</button>

<button class="btn ui-danger btn-soft">
    Delete
</button>
```

### Button Sizes

```html
<button class="btn ui-primary btn-xs">Extra Small</button>
<button class="btn ui-primary btn-sm">Small</button>
<button class="btn ui-primary btn-md">Medium</button>
<button class="btn ui-primary btn-lg">Large</button>
```

### Button With Icon

```html
<button class="btn ui-primary">
    <i data-lucide="plus" aria-hidden="true"></i>
    Add User
</button>
```

### Icon-Only Button

```html
<button
    type="button"
    class="btn ui-secondary btn-icon"
    aria-label="Edit user"
>
    <i data-lucide="pencil" aria-hidden="true"></i>
</button>
```

### Disabled Button

```html
<button class="btn ui-primary" disabled>
    Unavailable
</button>
```

### Loading Button

```html
<button
    type="button"
    id="save-button"
    class="btn ui-primary"
>
    Save Changes
</button>
```

```javascript
const button = document.getElementById('save-button');

UIManager.setButtonLoading(button, true, 'Saving...');

// Restore the original button.
UIManager.setButtonLoading(button, false);
```

For asynchronous operations:

```javascript
await UIManager.runButtonAction(
    button,
    async () => {
        await saveData();
    },
    'Saving...'
);
```

The `saveData()` function must be implemented
by the application developer.

## Badges

Badges are used for status indicators,
categories, labels, and counters.

```html
<span class="badge ui-success">Active</span>
<span class="badge ui-warning">Pending</span>
<span class="badge ui-danger">Failed</span>
<span class="badge ui-secondary">Inactive</span>
```

### Badge Styles

```html
<span class="badge ui-primary">Default</span>

<span class="badge ui-primary badge-solid">
    Solid
</span>

<span class="badge ui-primary badge-outline">
    Outline
</span>
```

### Status Dot

```html
<span class="badge ui-success">
    <span class="badge-dot" aria-hidden="true"></span>
    Active
</span>
```

### Badge Sizes

```html
<span class="badge ui-info badge-sm">Small</span>
<span class="badge ui-info">Default</span>
<span class="badge ui-info badge-lg">Large</span>
```

## Alerts

Alerts display contextual messages within
a page or component.

```html
<div class="alert ui-success" role="status">

    <i
        data-lucide="check-circle"
        class="alert-icon"
        aria-hidden="true"
    ></i>

    <div class="alert-content">
        <p class="alert-title">Success</p>

        <p class="alert-description">
            Your changes have been saved.
        </p>
    </div>

</div>
```

### Dismissible Alert

```html
<div class="alert ui-info" role="status">

    <div class="alert-content">
        <p class="alert-title">Information</p>
        <p class="alert-description">
            A new update is available.
        </p>
    </div>

    <button
        type="button"
        class="alert-close"
        data-alert-dismiss
        aria-label="Dismiss alert"
    >
        <i data-lucide="x" aria-hidden="true"></i>
    </button>

</div>
```

### JavaScript API

```javascript
const alertElement = document.querySelector('.alert');

UIManager.dismissAlert(alertElement);

UIManager.showAlert(alertElement);
```

## Forms

AdminPanel provides styled native HTML form controls.

### Text Input

```html
<div class="form-field">

    <label for="name" class="form-label">
        Full Name
    </label>

    <input
        type="text"
        id="name"
        name="name"
        class="form-input"
        placeholder="Enter your name"
        required
    >

</div>
```

### Select Control

```html
<div class="form-field">

    <label for="role" class="form-label">
        Role
    </label>

    <select
        id="role"
        name="role"
        class="form-select"
        required
    >
        <option value="">Select a role</option>
        <option value="admin">Administrator</option>
        <option value="staff">Staff</option>
    </select>

</div>
```

### Textarea

```html
<div class="form-field">

    <label for="description" class="form-label">
        Description
    </label>

    <textarea
        id="description"
        name="description"
        class="form-textarea"
        rows="4"
        maxlength="250"
    ></textarea>

</div>
```

### Checkbox

```html
<label class="form-choice">

    <input
        type="checkbox"
        name="notifications"
        class="form-checkbox"
    >

    <span>Enable notifications</span>

</label>
```

### Radio Button

```html
<label class="form-choice">

    <input
        type="radio"
        name="status"
        value="active"
        class="form-radio"
    >

    <span>Active</span>

</label>
```

### Toggle Switch

```html
<label class="form-switch">

    <input
        type="checkbox"
        name="enabled"
        class="form-switch-input"
    >

    <span class="form-switch-track"></span>

    <span>Enable feature</span>

</label>
```

### Form Validation

Add the `data-validate` attribute to enable
the reusable form validation controller.

```html
<form id="example-form" data-validate method="post">

    <div class="form-field">

        <label for="email" class="form-label">
            Email Address
        </label>

        <input
            type="email"
            id="email"
            name="email"
            class="form-input"
            required
        >

    </div>

    <button type="submit" class="btn ui-primary">
        Submit
    </button>

</form>
```

Listen for the validated form event:

```javascript
const form = document.getElementById('example-form');

form.addEventListener('form:valid', (event) => {

    const formData = event.detail.formData;

    // Connect the validated data to your backend.

    ToastManager.success('Form validation passed.');

});
```

Client-side validation improves usability but
does not replace server-side validation.

### Supported Form Features

- Required field validation.
- Email format validation.
- Minimum and maximum length.
- Password confirmation.
- Password visibility.
- Password strength indicators.
- Character counters.
- File size validation.
- File type validation.
- Image previews.

See [Forms Demo](../pages/forms.html) for
additional implementation examples.

## Data Tables

AdminPanel includes a reusable data table controller.

Source file:

```text
assets/js/components/datatable.js
```

### Supported Features

- Searching.
- Sorting.
- Pagination.
- Page size selection.
- Multiple filters.
- Row selection.
- Bulk actions.
- CSV export.
- Loading states.
- Empty states.
- Error states.

### Table Structure

A reusable data table uses HTML elements
with controller-specific data attributes.

```html
<section id="example-table" class="datatable-card">

    <div class="datatable-toolbar">

        <input
            type="search"
            class="form-input"
            data-table-search
            placeholder="Search..."
            aria-label="Search records"
        >

    </div>

    <div class="datatable-wrapper">

        <table class="datatable">

            <thead data-table-head></thead>

            <tbody data-table-body></tbody>

        </table>

    </div>

    <div class="datatable-footer">

        <p data-table-info aria-live="polite"></p>

        <nav
            data-table-pagination
            aria-label="Table pagination"
        ></nav>

    </div>

</section>
```

This is a structural example. A complete table
also requires controller initialization and
the controls expected by its configuration.

Use the following implementation as a reference:

- [Users Page](../pages/users.html)
- [Data Table Controller](../assets/js/components/datatable.js)
- [Users Page Controller](../assets/js/pages/users.js)
- [Example Data](../assets/js/data/users-data.js)

Replace demonstration records with application data
when integrating a backend.

## Modals

AdminPanel uses native HTML dialog elements
for modal interfaces.

### Modal Trigger

```html
<button
    type="button"
    class="btn ui-primary"
    data-modal-open="example-modal"
>
    Open Modal
</button>
```

### Modal Structure

```html
<dialog
    id="example-modal"
    class="modal"
    aria-labelledby="example-modal-title"
>

    <div class="modal-header">

        <h2
            id="example-modal-title"
            class="modal-title"
        >
            Example Modal
        </h2>

    </div>

    <div class="modal-body">
        Modal content goes here.
    </div>

    <div class="modal-footer">

        <button
            type="button"
            class="btn ui-secondary btn-outline"
            data-modal-close
        >
            Close
        </button>

    </div>

</dialog>
```

### Modal Sizes

| Class | Size |
| --- | --- |
| `modal-sm` | Small |
| `modal-md` | Medium |
| `modal-lg` | Large |
| `modal-xl` | Extra large |
| `modal-full` | Full-size layout |

### JavaScript API

```javascript
ModalManager.open('example-modal');

ModalManager.close('example-modal');
```

See [Modals Demo](../pages/modals.html) and
the modal controller for confirmation dialog
configuration and additional examples.

## Toast Notifications

Toast notifications provide temporary feedback
after an application action.

### Success

```javascript
ToastManager.success('Changes saved successfully.');
```

### Error

```javascript
ToastManager.error('Unable to save changes.');
```

### Warning

```javascript
ToastManager.warning('Please review your information.');
```

### Information

```javascript
ToastManager.info('A new notification is available.');
```

### Clear Notifications

```javascript
ToastManager.clear();
```

Toast notifications should describe actual
application results when connected to a backend.

## Sidebar

The sidebar provides responsive navigation,
collapsible desktop layouts, and nested menus.

### Navigation Link

```html
<a
    href="./users.html"
    class="sidebar-link"
    data-nav-link
    data-tooltip="Users"
    aria-label="Users"
>

    <i data-lucide="users" class="sidebar-icon"></i>

    <span class="sidebar-label">
        Users
    </span>

</a>
```

### Sidebar Collapse

```javascript
SidebarManager.setCollapsed(true);

SidebarManager.setCollapsed(false);
```

The sidebar controller manages active links,
submenu behavior, tooltips, and stored preferences.

Use the existing sidebar markup in `index.html`
as the canonical layout reference.

## Dropdowns

Dropdown components use a trigger and an
associated panel.

```html
<div class="dropdown">

    <button
        type="button"
        class="btn ui-secondary"
        data-dropdown-toggle
        aria-controls="example-dropdown"
        aria-expanded="false"
    >
        Options
    </button>

    <div
        id="example-dropdown"
        class="dropdown-panel"
        hidden
    >

        <button type="button" class="dropdown-item">
            Edit
        </button>

        <button type="button" class="dropdown-item">
            View Details
        </button>

    </div>

</div>
```

Each dropdown panel must have a unique ID.

## Theme Management

AdminPanel supports three theme preferences:

- Light.
- Dark.
- System.

```javascript
ThemeManager.setTheme('light');

ThemeManager.setTheme('dark');

ThemeManager.setTheme('system');
```

Read the resolved theme:

```javascript
const theme = ThemeManager.getTheme();
```

Read the selected preference:

```javascript
const preference = ThemeManager.getPreference();
```

Toggle between light and dark modes:

```javascript
ThemeManager.toggleTheme();
```

Theme preferences are stored locally
in the browser.

## Appearance Management

The appearance controller manages layout
preferences independently of theme colors.

### Content Width

```javascript
AppearanceManager.set('contentWidth', 'fluid');

AppearanceManager.set('contentWidth', 'contained');
```

### Content Density

```javascript
AppearanceManager.set('density', 'comfortable');

AppearanceManager.set('density', 'compact');
```

### Reset Preferences

```javascript
AppearanceManager.reset();
```

See [Appearance Settings](../pages/settings.html)
for the complete interface.

## Charts

AdminPanel uses Chart.js for dashboard analytics.

Supported dashboard examples include:

- Revenue line charts.
- Order status doughnut charts.
- User growth bar charts.

Relevant files:

```text
assets/vendor/chartjs/chart.umd.js
assets/js/components/charts.js
assets/js/data/chart-data.js
```

Chart.js must be loaded before the chart controller.

Destroy existing chart instances before recreating
charts on the same canvas.

For additional chart configuration, visit the
[Chart.js Documentation](https://www.chartjs.org/docs/latest/).

## Icons

AdminPanel uses Lucide Icons.

### Basic Usage

```html
<i data-lucide="home" aria-hidden="true"></i>

<i data-lucide="users" aria-hidden="true"></i>

<i data-lucide="settings" aria-hidden="true"></i>
```

### Dynamic Icons

After inserting new icon elements:

```javascript
window.lucide?.createIcons();
```

Browse available icons at:

[https://lucide.dev/icons/](https://lucide.dev/icons/)

## Accessibility

When creating new components:

- Use semantic HTML elements.
- Associate labels with form controls.
- Provide accessible names for icon-only buttons.
- Preserve visible keyboard focus indicators.
- Use unique element IDs.
- Support keyboard navigation.
- Do not communicate status using color alone.
- Respect reduced motion preferences.
- Test dialogs and focus management.

Accessibility should be verified through
manual testing and appropriate audit tools.

## Component Demonstrations

- [Design System](../pages/design-system.html)
- [UI Components](../pages/ui-components.html)
- [Forms](../pages/forms.html)
- [Modals](../pages/modals.html)
- [Data Tables](../pages/users.html)
- [Appearance Settings](../pages/settings.html)

## Additional Documentation

- [Installation Guide](installation.md)
- [Customization Guide](customization.md)
- [Project Structure](project-structure.md)

Developed by [NgulikLab](https://nguliklab.com).

Released under the [MIT License](../LICENSE).
