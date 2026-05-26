# VIRILE — Men's Fashion Website

A fully structured frontend project for a luxury men's fashion brand.

---

## 📁 Project Structure

```
virile/
├── index.html              ← Homepage
├── pages/
│   ├── collections.html    ← Collections page (with filter)
│   ├── lookbook.html       ← Editorial lookbook
│   ├── about.html          ← Brand story & values
│   └── contact.html        ← Contact form
├── css/
│   ├── reset.css           ← Box-sizing, scrollbar, base styles
│   ├── variables.css       ← Colors, fonts, animations, shared utilities
│   ├── navbar.css
│   ├── hero.css
│   ├── stats.css
│   ├── collections.css
│   ├── products.css
│   ├── about.css
│   ├── lookbook.css
│   ├── newsletter.css
│   ├── footer.css
│   └── responsive.css      ← All breakpoints in one place
├── js/
│   ├── data.js             ← ⭐ Edit this to update products & collections
│   ├── components.js       ← Renders cards from data.js
│   ├── cart.js             ← Add to bag + localStorage
│   └── main.js             ← Navbar scroll, reveal observer, newsletter
└── images/                 ← Place your images here
```

---

## 🚀 Getting Started

1. Open the folder in **VSCode**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. Done!

---

## 🖼️ Adding Images

Replace the placeholder text in `js/data.js`:

```js
// Before
img: "../images/col-formal.jpg",

// Just drop your image in the /images folder with that name
```

---

## 🎨 Changing Colors

All colors are in `css/variables.css`:

```css
:root {
  --gold:  #D9B359;   /* Main accent color */
  --bg:    #111113;   /* Background */
  --white: #ffffff;
  /* ... */
}
```

---

## 🛍️ Adding Products

Edit the `PRODUCTS` array in `js/data.js`:

```js
{
  id: 5,
  name: "Your Product Name",
  price: "$999",
  tag: "new",          // "new" | "best" | "limited" | null
  tagLabel: "NEW",
  img: "../images/your-image.jpg",
  placeholder: "[ PHOTO ]",
  category: "formal"   // "formal" | "casual" | "outerwear"
}
```

---

## ✨ Features

- Navbar with scroll effect
- Scroll reveal animations
- Add to Bag with localStorage
- Collections filter by category
- Fully responsive (mobile, tablet, desktop)
- Contact form with validation
- Newsletter subscribe
