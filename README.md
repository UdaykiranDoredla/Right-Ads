# Right Ads — Advertising & Print Studio website

Live site: https://udaykirandoredla.github.io/Right-Ads/

One page website for Right Ads, a print and advertising studio in Miryalaguda, Telangana.
The studio makes hoardings, blacklight boards, flex and vinyl banners, ID cards, brochures,
calendars, keychains and other physical advertising items.

## What the page does

- **3D preview.** A real 3D model of each product. Drag to turn it, scroll to zoom,
  double click to reset. Pick a product from the list to change it.
- **Three languages.** English, Hindi and Telugu. The choice is saved in the browser.
  A Telugu browser opens the site in Telugu.
- **Spoken guide.** A recorded voice explains the whole site in Telugu, Hindi and English.
  Tap the button under the hero headline, the "Voice help" button, or a footer guide button.
  The audio is a plain MP3 file, so it also works on phones with no Telugu voice installed.
  If the MP3 cannot play, the page falls back to the device speech voice.
- **Voice commands.** In Chrome, tap "Voice command" and say "services", "3D hoarding",
  "gallery", "listen", "call" or "WhatsApp". The buttons in the panel always work,
  even when the browser cannot take voice input.
- **Project starter.** The form builds a ready WhatsApp message with the service,
  quantity, timeline and notes.
- **Directions.** Google Maps and Apple Maps links, plus the studio photo and address.

## Edit the contact details

Open `docs/js/site-config.js`.

- `phone` — the number behind every "call" button.
- `whatsapp` — the number behind every WhatsApp button.
- `serviceImages` — the photo used on each service card.

## Edit text, prices or services

- `docs/js/translations.js` — all page text in the three languages.
- `docs/js/catalog.js` — the service list, the 3D model for each service, and the
  reference photo shown next to it.
- `docs/js/audio-config.js` — the three guide tracks and their labels.
- `docs/assets/audio/` — `te-guide.mp3`, `hi-guide.mp3`, `en-guide.mp3`.
  Replace a file with your own recording and keep the same name.

## Add your own photos

Put the photo in `docs/assets/`, save it as WebP, and point to it in
`docs/js/site-config.js` or in the image library section of `docs/index.html`.

## Speed notes

- Images are WebP. The logo went from 1.2 MB to 6 KB.
- No CSS framework is loaded. The page uses one stylesheet.
- Three.js is loaded from a free CDN only after the page is visible, and the 3D loop
  stops when the preview is off the screen or the tab is hidden.
- Gallery images load only when the visitor scrolls to them.

## Credits

Three.js (MIT), Google Fonts (Manrope, DM Mono, Noto Sans Devanagari, Noto Sans Telugu),
and the browser Web Speech API. All free to use.
