# ARCHITECTURE.md
## Technical Architecture – CalatoriiCuGust Tourism Platform

This document describes the technical architecture of the **CalatoriiCuGust** tourism platform.

The goal of this architecture is to create a **scalable, modular, and maintainable system** built on WordPress.

---

# 1. Platform Overview

CalatoriiCuGust is a **tourism platform dedicated to Moldova**, combining:

- tourism locations
- cultural events
- travel routes
- wineries
- gastronomy
- monasteries
- tourism partners

The platform architecture separates:

- **presentation layer (theme)**
- **application logic (plugins)**
- **data layer (WordPress database + metadata)**

---

# 2. Architecture Layers

The system is organized into three logical layers.


Frontend Layer
Theme (ccg-theme)

Application Layer
Custom Plugins

Data Layer
WordPress + Metadata


---

# 3. Repository Structure

The repository contains only **custom code**.


CalatoriiCuGust
│
├── code
│ └── calatoriicugust-code
│
└── local-site
└── calatoriicugust


Inside the code repository:


calatoriicugust-code
│
├── export
│
├── plugins
│
├── themes
│ └── ccg-theme
│
├── README.md
├── CODEX_RULES.md
└── ARCHITECTURE.md


---

# 4. Theme Architecture

Theme location:


themes/ccg-theme


The theme is responsible for **presentation only**.

Responsibilities:

- layout
- page templates
- reusable UI components
- frontend styling
- card components
- hero sections
- navigation

The theme **must not contain business logic**.

Forbidden inside theme:

- CPT registration
- taxonomy registration
- REST endpoints
- admin logic
- data processing

---

# 5. Theme Structure


ccg-theme
│
├── assets
│ ├── css
│ ├── js
│ └── img
│
├── dist
│
├── inc
│
├── scripts
│
├── template-parts
│
├── functions.php
├── style.css
├── header.php
├── footer.php
├── index.php


---

# 6. Template System

The theme uses WordPress template hierarchy.

Important templates include:


front-page.php
home.php
archive.php
archive-place.php
archive-event.php
archive-route.php

single.php
single-place.php
single-event.php
single-route.php

page.php
search.php
404.php


---

# 7. Component System

Reusable UI components live inside:


template-parts/


Subfolders:


template-parts/cards
template-parts/layout
template-parts/navigation
template-parts/content
template-parts/events
template-parts/places
template-parts/partners
template-parts/blocks


Examples:


card-event.php
card-place.php
card-route.php
card-post.php


These cards are used across archives and homepage sections.

---

# 8. Build System

The theme uses:

- Vite
- TailwindCSS
- PostCSS

Configuration files:


vite.config.js
tailwind.config.js
postcss.config.js
package.json


Compiled assets are generated in:


dist/


---

# 9. Production Export

Production theme is exported to:


export/ccg-theme


This folder contains only production files and is used for FTP deployment.

---

# 10. Plugin Architecture

Plugins contain **application logic**.

Location:


plugins/


Current modules:


ccg-core
ccg-events
ccg-places
ccg-gallery
ccg-partners
ccg-taxonomy


---

# 11. Core Plugin

The **ccg-core** plugin provides shared infrastructure.

Structure:


ccg-core
│
├── assets
│
├── src
│ ├── Assets
│ ├── Blocks
│ ├── Helpers
│ ├── Meta
│ ├── PostTypes
│ ├── REST
│ ├── Roles
│ └── Taxonomies
│
├── Plugin.php
├── Autoloader.php
└── ccg-core.php


Responsibilities:

- plugin bootstrap
- shared helpers
- REST router
- role management
- block registration
- asset manager
- base plugin structure

---

# 12. Tourism Modules

Each tourism module has its own plugin.

Example modules:


Places
Events
Routes
Gallery
Partners
Taxonomies


Each module handles:

- CPT registration
- taxonomies
- metadata
- admin interface
- REST endpoints

---

# 13. Data Model

The platform is based on **Custom Post Types**.

Main entities:


Places
Events
Routes
Partners
Posts


---

## Places

Represents tourism locations.

Examples:

- villages
- cities
- wineries
- museums
- parks
- monasteries

Possible metadata:


coordinates
address
category
gallery
opening_hours
contact
transport_options


---

## Events

Represents tourism events.

Examples:

- festivals
- concerts
- cultural events
- wine events

Metadata examples:


start_date
end_date
location
ticket_price
organizer
coordinates


---

## Routes

Represents tourism routes.

Examples:

- cycling routes
- hiking routes
- wine routes
- cultural routes

Metadata examples:


distance
duration
difficulty
route_points
map_coordinates


---

# 14. REST API

Plugins expose data through WordPress REST API.

Example endpoints:


/wp-json/ccg/events
/wp-json/ccg/places
/wp-json/ccg/routes


These endpoints allow:

- map integration
- mobile apps
- external services

---

# 15. Future Map System

A major component of the platform will be an **interactive tourism map**.

Technology stack:


React
Leaflet
WP REST API


The map will display:

- tourism places
- events
- routes

Data will be loaded via REST endpoints.

---

# 16. Performance Strategy

Tourism platforms are image-heavy.

Optimization strategies:

- lazy loading images
- optimized queries
- minimal JavaScript
- modular components
- caching where possible

---

# 17. Naming Conventions

All functions must use prefix:


ccg_


Examples:


ccg_get_event_meta()
ccg_format_place_title()
ccg_render_card_event()


---

# 18. Security

All inputs must be sanitized.

Examples:


sanitize_text_field()
intval()
sanitize_email()


All output must be escaped.

Examples:


esc_html()
esc_attr()
esc_url()


---

# 19. Development Workflow

Development follows this cycle:


Plan
Task definition
Code generation
Review
Local testing
Commit
Deploy


---

# 20. Deployment

Deployment is currently manual via FTP.

Theme:


export/ccg-theme
→ wp-content/themes/ccg-theme


Plugins:


plugins/*
→ wp-content/plugins/


---

# 21. Long-Term Architecture Goals

The long-term vision for the platform includes:

- unified tourism database for Moldova
- interactive tourism map
- tourism routes explorer
- wine tourism system
- event calendar
- tourism partner directory
- SEO-optimized content system

---

# 22. Design Philosophy

The platform must remain:

- modular
- maintainable
- performant
- scalable

WordPress is used as the **content management layer**, while custom plugins implement the **application logic**.

---

# Final Principle

The architecture follows a simple rule:


Theme = Presentation
Plugins = Logic
WordPress = Data