# Velvet Leaf Bookstore — Multi-Page Website (100 Books)

A complete multi-page online bookstore built with pure HTML, CSS, and JavaScript, featuring **100 curated books** across **10 genres**, bespoke SVG book covers, generated editorial imagery, search, multi-facet filtering, wishlist, shopping cart, promo codes (`BOOK20`, `READ10`, `FREESHIP`), and checkout.

## Folder Structure
- `index.html` — Home page (Hero, 10 Genres, Bestsellers, Staff Picks)
- `catalog.html` — Full 100-book catalog with search, filters, sorting, grid/list toggle & pagination
- `categories.html` — All 10 genre departments
- `book.html` — Individual book detail page (`book.html?id=1` through `100`) with format selector & reader reviews
- `authors.html` — Searchable author directory
- `deals.html` — Curated collector bundles & markdowns
- `wishlist.html` — Saved reading list
- `cart.html` — Interactive cart with shipping & promo codes
- `checkout.html` — Full checkout & confirmation receipt
- `about.html` — Store story & values
- `contact.html` — Contact form, flagship hours & FAQ accordion
- `css/styles.css` — Responsive light/dark stylesheet
- `js/books-data.js` — All 100 books, genres, authors, bundles & FAQs
- `js/app.js` — Shared storefront logic & SVG book cover generator
- `assets/images/` — Editorial photography (`hero-bookstore.jpg`, `reading-nook.jpg`, `curated-table.jpg`, `grand-library.jpg`) + `logo.svg` & `favicon.svg`

## How to Run
Simply double-click `index.html` in any modern browser, or serve the folder with `python3 -m http.server 8000`.
