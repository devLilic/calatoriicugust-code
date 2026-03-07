# TASK 005
## Create Reusable Place Card

Specialist:
wordpress-template-engineer.md

Context:
The theme is responsible for presentation.
Places already exist as a custom content type handled by plugins.

Objective:
Create a reusable place card component for archives, homepage sections and other listings.

Location:
themes/ccg-theme/template-parts/cards/card-place.php

Files Allowed to Modify:
themes/ccg-theme/template-parts/cards/card-place.php

Files NOT Allowed to Modify:
plugins/
export/
vite.config.js
tailwind.config.js
postcss.config.js

Requirements:
The card must include:
- featured image
- place title
- category or type
- short supporting meta
- CTA link

The card must avoid:
- overcrowded labels
- unclear icon-only metadata
- business logic

Constraints:
Keep PHP logic minimal.
Use WordPress template functions.
Make the card reusable.

Definition of Done:
- reusable place card exists
- readable on mobile
- uses existing theme structure
- clean markup