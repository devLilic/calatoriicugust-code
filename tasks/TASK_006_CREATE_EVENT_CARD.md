# TASK 006
## Create Reusable Event Card

Specialist:
wordpress-template-engineer.md

Context:
The theme must provide clean presentation for the Events module.

Objective:
Create a reusable card component for tourism events.

Location:
themes/ccg-theme/template-parts/cards/card-event.php

Files Allowed to Modify:
themes/ccg-theme/template-parts/cards/card-event.php

Files NOT Allowed to Modify:
plugins/
export/
vite.config.js
tailwind.config.js
postcss.config.js

Requirements:
The card must include:
- featured image
- event title
- event date
- event location
- optional ticket or price
- CTA link

The card must be:
- clear
- not overloaded
- mobile friendly

Constraints:
Do not add business logic.
Do not query custom fields directly if helper functions already exist.

Definition of Done:
- reusable event card exists
- readable and clean
- suitable for archive and homepage use