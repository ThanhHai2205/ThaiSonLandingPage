# Thái Sơn Foods — reference design

Reference: https://thaisonfoods.vn/ (captured 2026-12-04). The existing React/Vite implementation is retained. The reference, rather than a new visual direction, defines the design.

## Measured tokens

Desktop measurements use a 1440px viewport with a 1425px content area; mobile measurements use 390px with a 375px content area. The browser reserves 15px for its scrollbar.

| Role | Extracted value |
| --- | --- |
| Brand and links | `#a53800` |
| Background | `#fff` |
| Border | `#e0e0e0` |
| Navigation | Helvetica Neue, Helvetica, Arial; 700, 16px/48px |
| Article cards | Helvetica Neue, Helvetica, Arial; 400, 21px/25px |
| Section labels | Helvetica Neue, Helvetica, Arial; 600, 15px |
| Introduction | Open Sans; 400, 16px/28px; mobile 15px/24px |
| Article text | Helvetica Neue, Helvetica, Arial; 400, 16px/25.6px |
| Footer | Helvetica Neue, Helvetica, Arial; 700, 16px/25.6px; mobile 15px/24px |
| Main container | 1068px; 980px below 1141px; 740px below 1019px |
| Desktop columns | 324px, 48px gutters |
| Mobile container | Full width with 20px side padding |
| Block spacing | Desktop 48px; mobile 32px |

Sources: computed styles and bounding rectangles of the live site, its linked theme stylesheets, and inline styles in the captured HTML. Typography varies between cards, category archives, and articles; branding extraction alone is insufficient.

## Layout and assets

The header has a 29px social strip, centered 271×81 logo, then 48px navigation. Mobile uses a 54px header and a 161×48 logo. The home hero uses a 1068×427.2 frame. The first advertising image is 550px high on desktop and mobile. The red-date banner is 400px high on desktop and 150px on mobile. The three square advertisements become three 350px-high rows on mobile. Social links remain visible in the mobile connection block and footer.

Original assets are used directly, including the Newspaper icon font. Original card thumbnails are separately cropped files; cropping the full-size cover with `object-fit` does not always reproduce them.

- Logo: https://thaisonfoods.vn/wp-content/uploads/2018/12/logo_Th%E1%BB%B1c-ph%E1%BA%A9m-Th%C3%A1i-S%C6%A1n-_01.png
- Icons: https://thaisonfoods.vn/wp-content/themes/Newspaper/images/icons/newspaper.woff?24
- First vertical ad: https://thaisonfoods.vn/wp-content/uploads/2026/03/shs-625x958-1.png
- Red-date banner: https://thaisonfoods.vn/wp-content/uploads/2026/12/td-1100x440-1.jpg
- Experience banner: https://thaisonfoods.vn/wp-content/uploads/2026/12/shs-1100x440-1.jpg
- Footer QR: https://thaisonfoods.vn/wp-content/uploads/2021/02/qr-code-chinh-sach.png

Representative page types: [home](https://thaisonfoods.vn/), [lifestyle](https://thaisonfoods.vn/loi-song/), [food](https://thaisonfoods.vn/mon-ngon-que-viet/), [experience](https://thaisonfoods.vn/trai-nghiem/), [archive](https://thaisonfoods.vn/category/loisong/comnha/), [article](https://thaisonfoods.vn/huong-que-vuong-van-niu-chan-ai/).

## Verification and limits

Use `node scripts/capture-reference.mjs` to refresh HTML/CSS evidence under the ignored `.audit/reference/` directory. Compare the rendered original and local pages at the same viewport after resize has settled. Reference screenshots were inspected during implementation; temporary screenshots remain untracked under `.audit/`.

`node scripts/capture-article-layouts.mjs` captures the categories, previous/next links, sidebar images, recommended cards, and figure spacing for the 84 existing articles. It reuses ignored HTML captures; pass `--refresh` to retrieve them again. `node scripts/verify-reference-content.mjs` checks the article text, image counts, metadata coverage, and captured internal routes against those source captures.

Verification completed: production build; all 84 article text/image comparisons; slider controls, card pagination, and mobile menu navigation. Representative desktop/mobile bounding rectangles were checked for home, three sections, archive, and article. At 1440px the checked home, experience, lifestyle, and article templates align within one CSS pixel at their main section boundaries. Mobile article text and the checked home section boundaries also align within one CSS pixel. This is a measured sample, not certification of every viewport or state.

Slider timing and third-party embeds (Maps and YouTube) can differ between visits. Remote images and web fonts depend on their source servers. Exact equality across all browsers and every animated state is not established by a static screenshot.
The original's recommended articles vary between requests; the local version retains the captured selection for each article.
