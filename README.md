# Kianabarnak

Personal portfolio of Kian Abarnak. Static site, Persian and English, no build step.

Live: https://mkabarnak.github.io/Kianabarnak/

## Structure

```
index.html              Page markup
css/
  fonts.css             Self-hosted fonts
  styles.css            All styles
  estimate.css          Price estimate section
js/
  config.js             All text, links, projects and changelog (edit content here)
  estimate-prices.js    Every price and text of the price estimate (edit prices here)
  estimate.js           How the price estimate works
  environment.js        Device detection, safe storage, shared state
  language.js           Renders text for the selected language
  showcase.js           3D project slider and the padlock that reveals it (css/showcase.css)
  lab.js                Newton's cradle, Schrödinger's cat, black hole (css/lab.css)
  laws.js               Planet orbits and the shared canvas loop; lab.js loads it when the lab is near
  craft.js              Live site builder and the portrait drawn with its own code; loaded after laws.js
  gravity.js            Makes the page fall and turns back time; lab.js loads it, with matter.js, on request
  sections.js, skills-timeline.js, project-modal.js, contact.js, likes.js, notifications.js
  navigation.js         Menu, scroll state, active links, language button
  entrance.js           Preloader and entrance animation
  background.js, cursor.js, tilt.js, eyes.js, playground.js, code-terminal.js
                        Visual effects
  protection.js         Copy and right-click protection
  main.js               Starts everything (loaded last)
  vendor/               GSAP 3.12.7, matter.js 0.20.0 (MIT)
samples/                Sample sites opened from the price estimate (?type=cafe&style=luxury)
  data.js               Name, text, colour and pictures of each sample
  sample.js, sample.css Builds a sample; every design style is one block in the CSS
backend/
  order-form.gs         Sends the order form to email and Telegram (runs in Google Apps Script)
assets/
  fonts/                Vazirmatn, JetBrains Mono
  images/               Images used by the site
  samples/objects/      3D pictures used in the samples
  samples/shots/        Screenshot of every type in every style, named type-style.webp
  samples/fonts/        Lalezar, Lemonada, Markazi Text, Rubik (SIL Open Font License)
  images/originals/     Source images, not loaded by the site
```

## Good to know

- The order form posts to `contactInfo.formEndpoint` in `js/config.js`. Setup steps are at the top of `backend/order-form.gs`. The repository is public, so the bot token stays in the Google account only.
- The files in `js/` are plain scripts that share one scope and load in the order listed in `index.html`.
- After changing a CSS or JS file, raise its `?v=` number in `index.html` so visitors get the new version.
- A new site type needs a row in `js/estimate-prices.js`, a row with the same id in `samples/data.js`, and one 640x400 screenshot per style in `assets/samples/shots/` with a 320x200 copy in its `sm/` folder.
- To preview, open `index.html` in a browser.
