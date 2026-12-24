
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent

SOURCE = ROOT / "index.html"
PAGES = ROOT / "pages"

pages = {
    "users.html": "All Users",
    "user-create.html": "Add User",
    "roles.html": "Roles",
    "permissions.html": "Permissions",
    "products.html": "All Products",
    "categories.html": "Categories",
    "product-create.html": "Add Product",
    "transactions.html": "All Transactions",
    "pending-orders.html": "Pending Orders",
    "sales-report.html": "Sales Report",
    "user-report.html": "User Report",
    "settings.html": "Settings",
    "profile.html": "My Profile",
    "help.html": "Help Center",
    "ui-components.html": "UI Components",
    "forms.html": "Forms",
    "modals.html": "Modals and Toasts",
}

PAGES.mkdir(exist_ok=True)

template = SOURCE.read_text(encoding="utf-8")

for filename, title in pages.items():

    destination = PAGES / filename

    # Never overwrite an existing page.
    if destination.exists():
        print(f"Skipped: {filename}")
        continue

    html = template

    # Adjust local asset paths.
    html = html.replace(
        '"./assets/',
        '"../assets/'
    )

    # Adjust navigation paths.
    html = html.replace(
        '"./pages/',
        '"./'
    )

    html = html.replace(
        '"./index.html"',
        '"../index.html"'
    )

    # Update document title.
    html = re.sub(
        r"<title>.*?</title>",
        f"<title>{title} | AdminPanel</title>",
        html,
        count=1,
        flags=re.DOTALL
    )

    # Update main content.
    content = f'''
    <main
        id="main-content"
        class="app-content"
        tabindex="-1">

        <nav aria-label="Breadcrumb"
             class="mb-5 text-sm">

            <a href="../index.html"
               class="text-content-muted">

                Home

            </a>

            <span class="mx-2">/</span>

            <span aria-current="page">
                {title}
            </span>

        </nav>

        <section class="mb-6">

            <h1 class="text-2xl font-bold">
                {title}
            </h1>

            <p class="mt-2 text-sm text-content-muted">
                Manage your application data.
            </p>

        </section>

        <section class="rounded-xl border border-line
                        bg-surface p-6 shadow-sm">

            <div class="flex min-h-80 flex-col
                        items-center justify-center
                        text-center">

                <i data-lucide="construction"
                   class="mb-4 size-12 text-content-muted">
                </i>

                <h2 class="text-lg font-semibold">
                    Page Under Development
                </h2>

                <p class="mt-2 text-sm text-content-muted">
                    This page will be implemented
                    in the next development stages.
                </p>

            </div>

        </section>

    </main>
    '''

    html = re.sub(
        r'<main\s+id="main-content".*?</main>',
        lambda match: content,
        html,
        count=1,
        flags=re.DOTALL
    )

    # Update navbar title.
    html = re.sub(
        r'(<span class="truncate text-sm font-semibold">)'
        r'\s*Dashboard\s*(</span>)',
        lambda match: (
            match.group(1)
            + title
            + match.group(2)
        ),
        html,
        count=1
    )

    destination.write_text(
        html,
        encoding="utf-8"
    )

    print(f"Created: {filename}")

print("Page generation completed.")
