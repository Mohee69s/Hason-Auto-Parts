# H&H Auto Parts

Open [dist/index.html](dist/index.html) in a browser. To publish on any static host, upload the contents of `dist` with `index.html` at the web root. No installation, build, server logic, database or payment service is required.

The site opens in English and remembers the visitor’s language and saved parts in their browser when storage is available. The language switch changes the layout direction and WhatsApp message. A shopper must send the prepared message in WhatsApp to contact the shop.

## Catalog maintenance

- Edit the groups in `dist/parts.js`. Each group contains an image key, English and Arabic names, category and space-separated part numbers. Use a single entry per distinct number.
- The packing list has 101 rows. LR122455 appears twice. The clipped fourth row on page 1 uses RNB501580. RNB501250 is a search alias based on the visible ending and supplier cross-reference. Confirm that row against the physical packaging.
- The first twelve product positions are set in `initial` in `dist/app.js`. The same file holds the interface text, aliases and chat number. Update the displayed number in `dist/index.html` if the shop number changes.
- The catalog uses external photos for all 100 parts. For 88 of these, `backupPhotos` in `dist/parts.js` supplies a second source on a different host. If a link fails or returns a tiny image, the catalog tries the backup and remembers the working URL until the page reloads. [photo-sources.tsv](photo-sources.tsv) records the source pages, image URLs and pictured numbers. Check usage rights and product matches before publishing. To use a local photo, replace the primary URL with a local path such as `images/LR020367.webp`.
- Three listings use photos of documented replacements. LR028456 shows LR043420, LR106429 shows LR116437 and LR041868 shows LR089050. Keep the `replacements` map and source list in sync. The original number stays in the order message.
- Confirm LR143422 against the packaging. The list identifies a drive belt, while [Jaguar Land Rover](https://parts.jaguarlandroverclassic.com/lr143422-gear-steering.html) lists steering gear. The [belt supplier](https://www.ebay.com/itm/376388339650) references LR143422 for belt 316-22-S2M. The catalog labels the belt photo as a reference and uses a smaller copy from the same supplier as a fallback. Verify the actual item before ordering.
- The hero banner is AI-generated. Product cards, saved parts and details use a category icon when a supplier photo is unavailable. Photos do not guarantee fitment, stock or original equipment.
- The independent catalog follows part-number search and category navigation patterns seen on [LR Direct](https://www.lrdirect.com/orderbysku/), [Rimmer Bros](https://rimmerbros.com/c/Parts-Information) and [British Parts](https://www.britishparts.co.uk/sitemap). The [air suspension cross-reference](https://hindi.airsuspension-parts.com/photo/airsuspension-parts/document/20110/1.%20Land%20Rover%20Series.pdf) lists the paired codes.
