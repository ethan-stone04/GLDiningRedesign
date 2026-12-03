# The Library Bar & Grill website

This is a small, static website. It uses HTML, CSS, and vanilla JavaScript; there is no build step, ordering system, or cart.

## Preview the site

1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Check each page at 375px, 768px, 1024px, and 1440px wide. Confirm the menu, forms, and navigation fit without horizontal page scrolling.

The site can also be opened locally without a web server because its editable content is loaded from `js/content.js` as a regular script.

## The one content file

Most information that changes is in `js/content.js`. Make a copy of that file before editing. Keep the surrounding quotation marks, commas, square brackets, and curly braces in place. Save the file and reload the site to see your changes.

### Change a menu price

In `js/content.js`, find the item by its name under `food` or `drinks`, then change only its `price` value. For example, change `price: "$11.95"` to the new price. Prices are text, so keep the dollar sign and quotation marks. To add an item, copy an existing item line in the same category, change its `name`, `desc`, and `price`, and keep the comma between items. To remove an item, delete its complete `{ ... }` item entry and remove any extra comma left behind.

Each menu group has a `category`, an optional `note`, and an `items` list. Keep the category names consistent with the existing ones so the site can display them in the right tab. Vegetarian items have `veg: true`; pizza items have `pizza: true` so the happy-hour price is calculated for them.

### Change hours

Edit the `hours` section in `js/content.js`. Times use 24-hour format: `11:00` is 11 AM, `15:00` is 3 PM, `24:00` is midnight, and `26:00` means 2 AM the following day. Do not write `12:00 AM` in this section. The site calculates the live open/closed label from these values, including after-midnight closing times.

Happy-hour times are in the `happyHour` section: `15:00` to `18:00` means 3–6 PM. Change the deal text in its `deals` list if the offers change. The Sunday all-day pizza deal is controlled by `sundayAllDayPizza`.

### Replace slideshow or patio photos

Put the five slideshow photos in `images/slides/` using these names:

- `slide-1.jpg` through `slide-5.jpg` (large/original images)
- `slide-1-640.jpg` through `slide-5-640.jpg` (smaller phone images)

The matching `alt` text for each photo is beside its path in the `slides` list in `js/content.js`; update it so it describes the actual photo. Use landscape source photos when possible; the site crops them to fit the screen. The first slide loads immediately; later slides load when needed. If a photo cannot load, a text fallback appears instead of a broken-image symbol.

Replace `images/patio.jpg` with the patio photo and `images/patio-640.jpg` with its smaller phone version, or change `patioImage` in `js/content.js` to a new path. Add `images/logo.png` for the business mark in the header and footer. If the logo is missing, the site displays the business name as text.

### Set up forms and contact details

In the `forms` section of `js/content.js`, replace `YOUR_CONTACT_FORM_ID` and `YOUR_JOBS_FORM_ID` with the form IDs from your Formspree account. The values should look like `https://formspree.io/f/xxxxabcd`. In Formspree, set each form's recipient/destination to the email address that should receive messages. The `business.email` value controls the email address shown on the Visit page.

The application form accepts an optional PDF or DOC résumé up to 5 MB. **Formspree file uploads require a paid Formspree plan.** Confirm the plan supports uploads before publishing the application form.

Update `business.instagram`, `business.facebook`, and `business.siteUrl` in `js/content.js` with the real profile links and public website address. Replace each `TODO` value before launch. The social links currently point to placeholders.

## Publish with Netlify drag-and-drop

1. Replace all placeholder Formspree IDs, the email, website address, social links, logo, and photos.
2. Test all four pages and submit both forms using the Formspree test setup.
3. In Netlify, create or open the site and choose the manual deploy/drag-and-drop option.
4. Drag the complete site folder (the folder containing `index.html`) into the upload area.
5. Open the published site, check the page links and forms, and confirm the site URL in `js/content.js` matches the published address.

For a later update, edit `js/content.js` or replace the photos, then upload the site folder again. Do not rename the site files or folders unless you also update their links.
