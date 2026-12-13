# Right Ads — advertising and printing studio website

Live site: https://udaykirandoredla.github.io/Right-Ads/

Right Ads is a print and advertising studio on Lalitha Theatre Road, Miryalaguda, Telangana.
The studio advertises every physical object: hoardings, blacklight boards, auto rickshaw and bus
branding, flex and vinyl banners, glow sign boards, acrylic letters, wall stickers, ID cards,
files, book labels, visiting cards, letterheads, offset printing, brochures, pamphlets, calendars,
bill books, mugs, pens, keychains, umbrellas, bags, standees, flags and backdrops.

## What the page does

- **29 objects in six categories.** Tap any object and the enquiry form opens with that object
  already chosen. There is one enquiry form and one WhatsApp message, not a button on every item.
- **Live 3D preview.** Every object has a 3D model. Drag to turn it, scroll to zoom, double click
  to reset. The list in the preview jumps to any object.
- **Recorded audio guide.** Telugu, Hindi and English, read by a free neural voice and stored as
  plain MP3. It plays on any phone, with no microphone and no installed language voice.
  One audio button in the hero, one in the footer and one in the mobile bar open the same panel.
- **WhatsApp in four places only:** the hero, the floating button, the mobile bar and the
  enquiry form. Everything else sends the visitor to the form.
- **Three languages.** English, Hindi and Telugu. The browser language is used on the first visit
  and the choice is saved.
- **Project starter.** The form builds a ready WhatsApp message with the object, quantity and
  timeline, or copies the same message.

## Edit the contact details

Open `docs/js/site-config.js`.

- `phone` — the number behind every call button.
- `whatsapp` — the number behind every WhatsApp button.
- `maps` — the Google and Apple map links.
- `serviceImages` — one photo per category.

## Edit the catalogue or the text

- `docs/js/catalog.js` — the six categories, the 29 objects, the 3D model for each object,
  the reference photo and the image library.
- `docs/js/translations.js` — all page text in the three languages. Keys match the
  `data-i18n` attributes in `docs/index.html`.
- `docs/js/audio-config.js` and `docs/assets/audio/` — the three guide tracks. Replace a file
  with your own recording and keep the same name.

## Add your own photos

Put the photo in `docs/assets/` as WebP, then point to it in `site-config.js`, `catalog.js`
or in the image library section of `index.html`. Keep the width and height numbers so the page
does not jump while loading.

## How it is built

- One hand-written stylesheet. No CSS framework.
- Three.js loads from a free CDN only after the page is visible, and the render loop stops when
  the preview scrolls away or the tab is hidden.
- Images are WebP and load as the visitor scrolls.
- The audio files load only when a visitor presses play.

## Credits

Three.js (MIT), Google Fonts (Manrope, DM Mono, Noto Sans Devanagari, Noto Sans Telugu),
Edge neural text-to-speech for the guide recordings.
