# CalatoriiCuGust – Development Setup

This repository contains the custom development code for the **CalatoriiCuGust** project.

The project is organized so that:

- the **WordPress local installation** is kept separate
- the **custom theme and custom plugins** are version-controlled in a dedicated code workspace
- the **production-ready theme export** is generated automatically
- deployment to production is done manually via FTP

---

# Main Workspace Structure

The main project folder is:


CalatoriiCuGust


Inside it, the project is split into two major areas:


CalatoriiCuGust
│
├── code
│ └── calatoriicugust-code
│
└── local-site
└── calatoriicugust


---

# 1. `code/calatoriicugust-code`

This is the **development workspace** and the **Git repository**.

It contains only project-specific code:

- custom theme
- custom plugins
- documentation
- export folder for production-ready theme files

Structure:


code/calatoriicugust-code
│
├── .gitignore
├── README.md
│
├── export
│ └── ccg-theme
│
├── plugins
│ ├── ccg-core
│ ├── ccg-events
│ ├── ccg-gallery
│ ├── ccg-partners
│ ├── ccg-places
│ └── ccg-taxonomy
│
└── themes
├── index.php
└── ccg-theme


Git is initialized in:


CalatoriiCuGust/code/calatoriicugust-code


This folder is the only location where Git operations are performed.

Do **not** initialize Git inside the WordPress local installation.

---

# 2. `local-site/calatoriicugust`

This is the **local WordPress installation** used for running and testing the site.

Structure:


local-site/calatoriicugust


This folder contains:

- WordPress core
- uploads
- database-connected local site
- active plugins and theme in runtime
- all local environment files needed by WordPress

This folder is **not version controlled**.

---

# Development Philosophy

The project is split into two layers:

## Theme

The theme is responsible for:

- layout
- templates
- frontend structure
- visual presentation
- reusable card components
- integration with compiled assets

## Plugins

The plugins are responsible for:

- Custom Post Types
- taxonomies
- metadata
- business logic
- admin functionality
- REST API
- tourism modules

This separation must be respected during development.

---

# Theme Location

The custom theme is located in:


code/calatoriicugust-code/themes/ccg-theme


This is the main theme development folder.

It contains:

- WordPress template files
- assets
- Vite/Tailwind configuration
- compiled `dist` assets
- export script

Important development files include:


package.json
package-lock.json
vite.config.js
tailwind.config.js
postcss.config.js
scripts/export-theme.js


These files are required for local development, but they are **not needed on production**.

---

# Theme Export for Production

The production-ready exported theme is generated into:


code/calatoriicugust-code/export/ccg-theme


This folder contains only the files needed on the production server.

Examples of included files:

- PHP templates
- `functions.php`
- `style.css`
- `assets/`
- `dist/`
- `inc/`
- `template-parts/`

Examples of excluded files:


package.json
package-lock.json
vite.config.js
tailwind.config.js
postcss.config.js
node_modules
scripts
.git


The `export/ccg-theme` folder is the one used for FTP deployment of the theme.

---

# Plugins Location

Custom plugins are located in:


code/calatoriicugust-code/plugins


Current plugin folders include:


ccg-core
ccg-events
ccg-gallery
ccg-partners
ccg-places
ccg-taxonomy


These plugins contain the project-specific functionality.

The long-term architectural direction is that `ccg-core` should become the main modular plugin that centralizes platform logic, while additional plugins may remain only if they are intentionally separated by responsibility.

---

# Local Development Workflow

## Step 1 – Open the local site

Run the local WordPress site from:


CalatoriiCuGust/local-site/calatoriicugust


using your local development environment (for example Laragon).

---

## Step 2 – Open the code workspace

All code development happens in:


CalatoriiCuGust/code/calatoriicugust-code


This is the folder that should be opened in the editor/IDE.

---

## Step 3 – Work on the theme

Go to:


themes/ccg-theme


Install dependencies if needed:


npm install


Start development mode:


npm run dev


This enables the development workflow for Vite/Tailwind.

---

## Step 4 – Build production assets

When the theme changes are ready for production build:


npm run build


This generates compiled assets into:


themes/ccg-theme/dist


---

## Step 5 – Generate clean production export

Run:


npm run build:prod


This command:

1. runs the production build
2. creates a clean export of the theme
3. copies only production-relevant files into:


export/ccg-theme


This folder is then ready for FTP deployment.

---

# Deployment Workflow

Production deployment is currently done manually via FTP.

## Theme deployment

Upload the contents of:


code/calatoriicugust-code/export/ccg-theme


to the production server theme location:


wp-content/themes/ccg-theme


## Plugin deployment

Upload the required custom plugin folders from:


code/calatoriicugust-code/plugins


to the production server plugin location:


wp-content/plugins


---

# Git Workflow

Git operations are executed only inside:


CalatoriiCuGust/code/calatoriicugust-code


Typical workflow:

## Pull latest changes


git pull


## Work locally

- edit theme files
- edit plugin files
- run `npm run dev` if needed

## Build before commit if needed


npm run build


## Commit changes


git add .
git commit -m "Describe the change"
git push


---

# Theme Internal Structure

The theme currently includes folders such as:


assets/
dist/
inc/
scripts/
template-parts/


and template files such as:


front-page.php
home.php
archive-place.php
archive-event.php
archive-route.php
single-place.php
single-event.php
single-route.php
page.php
single.php
search.php
404.php


The `template-parts` folder contains reusable UI components such as:

- cards
- layout sections
- content partials
- navigation partials
- partner blocks
- place/event specific cards

---

# Important Theme Notes

## `dist/`

Contains the compiled frontend assets used in production.

## `assets/`

Contains source/static assets used by the theme.

## `inc/`

Contains theme setup and helper includes, such as:

- setup
- enqueue logic
- customizer
- template tags

## `scripts/export-theme.js`

Contains the automated export logic for generating the clean production theme folder.

---

# Important Plugin Notes

Custom plugins are currently split by responsibility.

Examples:

- `ccg-core` – shared architecture, helpers, REST, post type/taxonomy infrastructure
- `ccg-events` – events-specific logic
- `ccg-places` – places-specific logic
- `ccg-gallery` – gallery system
- `ccg-partners` – partners module
- `ccg-taxonomy` – taxonomy-related logic

As the project evolves, plugin responsibilities should remain clear and should avoid duplication.

---

# Recommended Working Rules

1. Work only inside `code/calatoriicugust-code`
2. Do not edit production files directly on the server unless absolutely necessary
3. Do not initialize Git inside `local-site/calatoriicugust`
4. Build and export the theme before deploying
5. Keep business logic out of the theme as much as possible
6. Keep frontend presentation concerns inside the theme
7. Keep reusable functionality inside plugins

---

# Summary

## Main project folder


CalatoriiCuGust


## Code workspace


CalatoriiCuGust/code/calatoriicugust-code


## Local WordPress site


CalatoriiCuGust/local-site/calatoriicugust


## Theme source


CalatoriiCuGust/code/calatoriicugust-code/themes/ccg-theme


## Theme production export


CalatoriiCuGust/code/calatoriicugust-code/export/ccg-theme


## Plugins source


CalatoriiCuGust/code/calatoriicugust-code/plugins


This setup keeps the project clean, scalable, and easier to manage across local development, Git versioning, and FTP deployment.