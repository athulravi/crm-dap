# Guide selectors

Stable `data-guide` hooks for Usertour (use the CSS selector `[data-guide="..."]`).

| data-guide | Element | Page |
|---|---|---|
| `nav-dashboard` | Main nav: Dashboard tab | All pages |
| `nav-contacts` | Main nav: Contacts tab | All pages |
| `nav-companies` | Main nav: Companies tab | All pages |
| `nav-deals` | Main nav: Deals tab | All pages |
| `global-search` | Search box button in the header (opens the search dialog) | All pages |
| `user-menu` | Avatar button that opens the user menu | All pages |
| `dash-revenue` | Upcoming Deal Revenue block (heading and chart) | Dashboard `#/` |
| `dash-tasks` | Upcoming Tasks block (heading and card) | Dashboard `#/` |
| `dash-hot-contacts` | Hot Contacts block (heading and card) | Dashboard `#/` |
| `dash-activity` | Latest Activity block (heading and card) | Dashboard `#/` |
| `demo-persona-menu` | "Demo persona" group in the user menu | All pages (open the avatar menu) |
| `demo-persona-rep-new` / `demo-persona-rep-exp` / `demo-persona-mgr-01` | Persona options | User menu |
| `demo-reset` | "Reset demo" item (new Usertour user, reloads) | User menu |
| `new-contact` | "New contact" button | `#/contacts` (also empty state) |
| `contacts-list` | The contacts list card | `#/contacts` |
| `contacts-filters` | The filters sidebar (search plus filter categories) | `#/contacts` |
| `contacts-import` | "Import CSV" button | `#/contacts` |
| `contacts-export` | "Export" button | `#/contacts` |
| `contact-first-name` | First name field | `#/contacts/create` and contact edit |
| `contact-last-name` | Last name field | `#/contacts/create` and contact edit |
| `contact-title` | Title field | `#/contacts/create` and contact edit |
| `contact-company` | Company selector | `#/contacts/create` and contact edit |
| `contact-email` | Email field (first row) | `#/contacts/create` and contact edit |
| `contact-account-manager` | Account manager selector | `#/contacts/create` and contact edit |
| `contact-save` | Save button | `#/contacts/create` |
| `new-company` | "New company" button | `#/companies` |
| `companies-list` | The grid of company cards | `#/companies` |
| `companies-filters` | The filters sidebar | `#/companies` |
| `company-name` | Company name field | `#/companies/create` and company edit |
| `company-save` | Create company button | `#/companies/create` |
| `new-deal` | "New deal" button (a link, `<a>`) | `#/deals` (also empty state) |
| `deal-name` | Deal name field | New deal dialog (`#/deals/create`) |
| `deal-description` | Description text area | New deal dialog |
| `deal-company` | Company selector (the combobox button) | New deal dialog |
| `deal-contacts` | Contacts selector (the visible search input) | New deal dialog |
| `deal-close-date` | Expected closing date input | New deal dialog |
| `deal-category` | Category field (on the visible search input; click it to open the list) | New deal dialog |
| `deal-stage` | Stage select (on the select button) | New deal dialog |
| `deal-amount` | Amount (Budget) input | New deal dialog |
| `deal-save` | Save button | New deal dialog |
| `deal-pipeline` | Kanban board container | `#/deals` |
| `deals-filters` | "Add filter" button (the button itself) | `#/deals` |
| `deals-import` | "Import CSV" button | `#/deals` |
| `deal-column-<stage>` | One board column. Stages: `opportunity`, `proposal-sent`, `in-negociation` (sic, the app's own spelling), `won`, `lost`, `delayed` | `#/deals` |
| `note-text` | Add note text box | Contact page, Notes tab (and deal page) |
| `note-show-options` | "Show options" link under the note box. It disappears once clicked, because the options then stay open | Contact page, Notes tab |
| `note-status` | Note status dropdown (Cold / Warm / Hot / In Contract); on the select button itself. Hidden until "Show options" is clicked under the note box | Contact page, Notes tab |
| `note-save` | "Add this note" button | Contact page, Notes tab (and deal page) |
| `add-task` | "Add task" button | Contact page (Tasks tab) and dashboard task list |
| `task-text` | Task description field | Add task dialog |
| `task-type` | Task type selector | Add task dialog |
| `task-due-date` | Due date input | Add task dialog |
| `task-save` | Save button | Add task dialog |

Notes:
- The app uses hash URLs (for example `https://athulravi.github.io/crm-dap/#/deals`). Use "URL contains" rules on the part after `#`.
- Some fields exist twice in the DOM only when two forms are open at once (for example a dialog over a page); scope with a parent selector if needed.

Page URLs (hash routing, base `https://athulravi.github.io/crm-dap/`): Dashboard `#/`, Contacts `#/contacts`, Companies `#/companies`, Deals `#/deals`, New deal dialog `#/deals/create`.

Notes on the global and dashboard hooks: `dash-*` and `contacts-filters` / `companies-filters` / `companies-list` sit on visible container elements (not buttons). Companies also have Import and Export buttons, and Deals also has Export; these have no hooks because they weren't requested.
