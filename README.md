# Rewind Barbershop website

One-page site for Rewind Barbershop, 815 Shelby St, Suite 130, Bristol, TN 37620.
Plain HTML, CSS and JavaScript: no build step.

Preview: https://rewind-barbershop-preview.netlify.app

## Files

| File | What it is |
| --- | --- |
| `index.html` | All page content and sections |
| `styles.css` | Retro arcade design, mobile first |
| `script.js` | Booking links, barber picker, map, menu, scroll effects |
| `assets/favicon.svg` | Browser tab icon |

## Booking settings

All booking links live at the top of `script.js` in `BOOKING`:

- `shop`: main booking page.
- `barbers.marky` / `barbers.blake`: each barber's own booking page.
- `usePicker`: `true` makes every "Book now" button open the "Pick your barber" window.
  When the shop moves to one booking page that handles barber choice (e.g. Square),
  set `shop` to that link and `usePicker` to `false`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Deploy

Hosted on Netlify. The publish directory is the repo root; there is no build command.

## Before launch

- [ ] Remove the `noindex` robots meta tag in `index.html` (marked PROTOTYPE)
- [ ] Add real photos (barbers, shop, gallery) where placeholders are marked
- [ ] Add barber bios, prices, hours, walk-in policy and phone number (if listed)
- [ ] Add the photo gallery and Google reviews sections
- [ ] Add `og:image`, `telephone` and `openingHours` to the page metadata
- [ ] Connect the shop's domain
