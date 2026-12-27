# Hetauda Dental Home

Website for Hetauda Dental Home, a dental clinic on School Road, Hetauda-4, Nepal. It is plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it locally

Serve the folder with any static server, for example:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

```
├── index.html            Home page
├── 404.html              Page not found
├── favicon.svg
├── robots.txt
├── vercel.json           Response headers for Vercel
├── _headers              Response headers for Netlify and Cloudflare Pages
└── assets/
    ├── css/style.css
    ├── fonts/            Inter
    ├── js/
    │   ├── config.js     WhatsApp number, treatments, reviews
    │   ├── data.js       Generated animation and map data, not edited by hand
    │   └── main.js       Page behaviour
    └── images/
        ├── backgrounds/  Hero, treatments and footer backgrounds
        ├── clinic/       Clinic photos
        ├── lotus/        Hero animation frames
        ├── map/          Map images
        ├── social/       Link preview picture
        ├── team/         Dentist photos
        └── treatments/   Treatment card photos
```

## Common changes

- **WhatsApp number for bookings, booking range, treatment choices, reviews:** edit `assets/js/config.js`. The phone and WhatsApp links elsewhere on the page are in `index.html` and `404.html`.
- **Text, opening hours, address:** edit `index.html`.

## Before going live

In `index.html`:

1. Remove the `noindex` line so search engines can list the site.
2. Remove the "Design preview" sentence in the footer.
3. Fill in the `og:image` tag with the site's address.

## Credits

- Hetauda city photo by [Sadmadd](https://commons.wikimedia.org/wiki/File:Hetauda_001.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), colours adjusted.
- Treatment photos by carocaro1987, dentistozkanguner, tdgphilippines and diana_pole on Unsplash.
- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
