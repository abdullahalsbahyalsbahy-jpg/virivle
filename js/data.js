// ============================================================
//  data.js  —  All site data in one place
//  Edit this file to update products, collections, lookbook
// ============================================================

const COLLECTIONS = [
  {
    id: "formal",
    name: "Formal Wear",
    sub: "Suits · Tuxedos · Dress Shirts",
    img: "../images/col-formal.jpg",   // replace with your image path
    placeholder: "[ FORMAL WEAR PHOTO ]",
    href: "../pages/collections.html?cat=formal"
  },
  {
    id: "casual",
    name: "Casual Luxury",
    sub: "Knitwear · Trousers · Loafers",
    img: "../images/col-casual.jpg",
    placeholder: "[ CASUAL LUXURY PHOTO ]",
    href: "../pages/collections.html?cat=casual"
  },
  {
    id: "outerwear",
    name: "Outerwear",
    sub: "Coats · Jackets · Leather",
    img: "../images/col-outerwear.jpg",
    placeholder: "[ OUTERWEAR PHOTO ]",
    href: "../pages/collections.html?cat=outerwear"
  }
];

const PRODUCTS = [
  {
    id: 1,
    name: "The Milano Suit",
    price: "$1,290",
    tag: "new",
    tagLabel: "NEW",
    img: "../images/prod-milano.jpg",
    placeholder: "[ PRODUCT PHOTO ]",
    category: "formal"
  },
  {
    id: 2,
    name: "Merino Turtleneck",
    price: "$340",
    tag: "best",
    tagLabel: "BESTSELLER",
    img: "../images/prod-merino.jpg",
    placeholder: "[ PRODUCT PHOTO ]",
    category: "casual"
  },
  {
    id: 3,
    name: "Oxford Brogues",
    price: "$580",
    tag: null,
    tagLabel: null,
    img: "../images/prod-oxford.jpg",
    placeholder: "[ PRODUCT PHOTO ]",
    category: "formal"
  },
  {
    id: 4,
    name: "Cashmere Overcoat",
    price: "$1,850",
    tag: "limited",
    tagLabel: "LIMITED",
    img: "../images/prod-overcoat.jpg",
    placeholder: "[ PRODUCT PHOTO ]",
    category: "outerwear"
  }
];

const LOOKBOOK = [
  { id: 1, img: "../images/look-01.jpg", alt: "Look 01" },
  { id: 2, img: "../images/look-02.jpg", alt: "Look 02" },
  { id: 3, img: "../images/look-03.jpg", alt: "Look 03" },
  { id: 4, img: "../images/look-04.jpg", alt: "Look 04" },
  { id: 5, img: "../images/look-05.jpg", alt: "Look 05" },
];

const STATS = [
  { num: "350+", label: "UNIQUE PIECES" },
  { num: "28",   label: "YEARS OF CRAFT" },
  { num: "60+",  label: "COUNTRIES" },
  { num: "100%", label: "SUSTAINABLE MATERIALS" }
];
