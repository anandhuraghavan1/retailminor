# RetailMiner page prompts

Paste the **Shared rules** together with one page prompt.

## Shared rules

```text
This is the existing RetailMiner project (Next.js App Router, TypeScript, Tailwind CSS v4, Lucide icons). It is an in-store smart basket platform, not a delivery service.

Design
- Simple and clean, like a real supermarket brand. It must not look AI-generated.
- Reuse the existing colour tokens (forest, cream, ink, muted, line), fonts, header and footer.
- Content width max-w-[1520px] with px-4.
- Buttons: 3px corners, solid colour, sentence case. Secondary actions are underlined text links.
- Page header: title and one line of text on the cream background. No large hero banner.
- No gradients, glass effects, floating cards, cartoon illustrations, pill buttons or heavy shadows.
- No delivery, shipping, address or time slot content.

Code
- Keep page.tsx for data calls and layout; put UI in src/components.
- All demo data goes in src/mock and is read only through src/services. Update scripts/clear-mock-data.mjs for any new mock export.
- Show an empty state when there is no data.
- No Add to Cart: products are billed by the physical basket. Use "Save to list".
- No new dependencies. Do not change other pages.
- Check desktop, tablet and mobile (390px) before finishing.
```

## 1. Shop Products (/products)

```text
Redesign the /products page. Keep its search, category filter and ?q= / ?category= links working.
- Header: "Shop products" with the number of products shown.
- Desktop: filter sidebar on the left (category, brand, price range, in stock, on offer). Mobile: a "Filters" button that opens a bottom sheet.
- Sort: popularity, price low to high, price high to low, discount.
- Grid: 5 columns on wide screens, 4 on laptop, 3 on tablet, 2 on mobile, using the existing ShowcaseCard.
- Each product shows its aisle so shoppers can find it in the store.
- Remove the recommendation strip, bundle banner and technical wording such as "SKUs" and "association mining".
```

## 2. Categories (/categories)

```text
Build the /categories page.
- Header: "Categories" and "Find every aisle in the store."
- A grid of the eight categories with name, aisle number and product count: 4 columns on desktop, 2 on mobile.
- Each tile links to /products with that category selected.
- Fruits and Vegetables, and Dairy and Bakery, currently share a product category. Give each tile its own filter so it shows only matching products.
- Use a photo when the category has an image, otherwise the current emoji.
```

## 3. Offers (/offers)

```text
Build the /offers page.
- Header: "Offers" and "Savings applied automatically at your basket."
- Tabs: All, Discounts, Combos.
- Discounts: products that have originalPrice above price, largest percentage first, using ShowcaseCard.
- Combos: the existing combos with item prices, total and "Save combo to list".
- State the existing basket rule: extra 5% off with 3 or more different items.
- Do not invent coupon codes, countdowns or expiry dates.
```

## 4. How It Works (/how-it-works)

```text
Build the /how-it-works page.
- Header: "How it works".
- Five numbered steps in a vertical list: Connect, Scan, Verify, Pay, Exit. Two sentences each.
- A short section on weight checking: what the shopper sees when the weight does not match, and what to do.
- Payment methods: UPI and card.
- Six FAQs in an accordion using the native details element.
- End with a "Connect your basket" button linking to /connect-basket.
```
