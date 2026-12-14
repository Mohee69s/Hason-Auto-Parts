# H&H Auto Parts

Open [dist/index.html](dist/index.html) in a browser. To publish on any static host, upload the contents of `dist` with `index.html` at the web root. No installation, build, server logic, database or payment service is required.

The site opens in English and remembers the visitor’s language and saved parts in their browser when storage is available. The language switch changes the layout direction and WhatsApp message. A shopper must send the prepared message in WhatsApp to contact the shop.

## Catalog maintenance

- Edit the groups in `dist/parts.js`. Each group contains an image key, English and Arabic names, category and space-separated part numbers. Use a single entry per distinct number.
- The packing list has 101 rows. LR122455 appears twice. The clipped fourth row on page 1 uses RNB501580. RNB501250 is a search alias based on the visible ending and supplier cross-reference. Confirm that row against the physical packaging.
- The `initial` array in `dist/app.js` prioritizes listings within each group. Listings with reviewed photos appear first by default. The same file holds the interface text, aliases and chat number. Update the displayed number in `dist/index.html` if the shop number changes.
- Use only photos showing the Land Rover name or oval on the part or its packaging. Check the exact part number, small labels and watermarks. Exclude unbranded photos and images that also show a different brand, including Jaguar. Review permissions before publishing supplier photos.
- Add a reviewed photo to `photos` in `dist/parts.js` and record it in [photo-sources.tsv](photo-sources.tsv). Prefer a local file in `dist/images/parts/`. Recheck externally hosted photos periodically because suppliers can change them. There are no automatic alternate sources.
- Leave a part out of `photos` when no qualifying image is available. The catalog keeps it searchable and orderable with a compact text card. The detail dialog offers a WhatsApp photo request in the selected language. A shopper must send the prepared message.
- Confirm LR143422 against the packaging. The list identifies a drive belt, while [Jaguar Land Rover](https://parts.jaguarlandroverclassic.com/lr143422-gear-steering.html) lists steering gear. The [belt supplier](https://www.ebay.com/itm/376388339650) references LR143422 for belt 316-22-S2M. Keep the warning in the detail view.
- The hero banner is AI-generated. Product photos do not guarantee fitment, stock or original equipment.
- The independent catalog follows part-number search and category navigation patterns seen on [LR Direct](https://www.lrdirect.com/orderbysku/), [Rimmer Bros](https://rimmerbros.com/c/Parts-Information) and [British Parts](https://www.britishparts.co.uk/sitemap). The [air suspension cross-reference](https://hindi.airsuspension-parts.com/photo/airsuspension-parts/document/20110/1.%20Land%20Rover%20Series.pdf) lists the paired codes.
