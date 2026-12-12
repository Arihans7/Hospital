# Nilaya Hospitals — demo website

A static multi-page website for a fictional multispeciality hospital in Pune. All names, doctors, numbers and patient stories are made up.

## Run it
Open `index.html` in a browser. No build step. An internet connection is needed for fonts, photos (Unsplash) and the animation libraries (GSAP, Lenis via jsDelivr).

## Pages
- `index.html` — home: hero with live emergency status, department explorer, patient journey, doctors, pinned facilities gallery, stories, health check packages
- `departments.html` — all nine centres with treatments and lead doctors
- `doctors.html` — searchable, filterable directory with profile popups
- `facilities.html` — equipment, rooms and patient amenities
- `about.html` — story, milestones, values
- `contact.html` — three-step appointment booking with validation and confirmation

## Editing content
All demo data (departments, doctors, facilities, stories, packages, phone numbers, address) lives in `js/data.js`. Change it there and every page updates.
Colours and type are CSS variables at the top of `css/style.css`.
