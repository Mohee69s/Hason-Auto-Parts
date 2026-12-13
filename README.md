# Hasson Auto Parts

Open [dist/index.html](dist/index.html) in a browser. To publish on any static host, upload the contents of `dist` with `index.html` at the web root. No installation, build, server logic, database or payment service is required.

The site opens in English and remembers the visitor’s language and saved parts in their browser when storage is available. The language switch changes the layout direction and WhatsApp message. A shopper must send the prepared message in WhatsApp to contact the shop.

## Catalog maintenance

- Edit the groups in `dist/parts.js`. Each group contains an image key, English and Arabic names, category and space-separated part numbers. Use a single entry per distinct number.
- The packing list has 101 rows. LR122455 appears twice. The clipped fourth row on page 1 uses RNB501580. RNB501250 is a search alias based on the visible ending and supplier cross-reference. Confirm that row against the physical packaging.
- The first twelve product positions are set in `initial` in `dist/app.js`. The same file holds the interface text, aliases and chat number. Update the displayed number in `dist/index.html` if the shop number changes.
- Product photo URLs are in `photos` in `dist/parts.js`. [photo-sources.tsv](photo-sources.tsv) records the source pages. The external photos need internet access and may change or become unavailable. Verify commercial usage rights and product matches before public launch. Replace any image URL with a local path such as `images/LR020367.webp` to use your own photo.
- The banner and 18 category illustrations are AI-generated. Local illustrations remain visible while loading or if a photo fails. LR043154, LR028456, LR106429, LR171252, LR143422 and LR041868 use only illustrations. No fitment, stock, price or original-equipment guarantee is implied.
- The independent catalog follows part-number search and category navigation patterns seen on [LR Direct](https://www.lrdirect.com/orderbysku/), [Rimmer Bros](https://rimmerbros.com/c/Parts-Information) and [British Parts](https://www.britishparts.co.uk/sitemap). The [air suspension cross-reference](https://hindi.airsuspension-parts.com/photo/airsuspension-parts/document/20110/1.%20Land%20Rover%20Series.pdf) lists the paired codes.

# Hason-Auto-Parts
