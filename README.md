# Restaurant Page -- Webpack Project

A fully modular, Webpack-powered restaurant website built using
**JavaScript ES Modules**, **Webpack 5**, **CSS**, and
**feather-icons**.\
This project demonstrates modern frontend development practices:
component-based DOM generation, asset bundling, live development server,
and clean project organization.

------------------------------------------------------------------------

## 📌 **Table of Contents**

1.  [Introduction](#introduction)
2.  [Features](#features)
3.  [Project Structure](#project-structure)
4.  [Visual & Demo](#)
5.  [Installation](#installation)
6.  [Available Scripts](#available-scripts)
7.  [Webpack Configuration](#webpack-configuration)
8.  [Modules Overview](#modules-overview)
9.  [Styling](#styling)
10.  [Assets & Icons](#assets--icons)
11. [License](#license)
12. [Author](#author)

------------------------------------------------------------------------

## 🧩 **Introduction**

This restaurant page is built entirely using **JavaScript modules** and
DOM manipulation---no static HTML except the Webpack template file.\
Webpack handles: - Bundling and optimizing JS modules - Injecting CSS -
Managing images through the asset pipeline - Generating an HTML file
dynamically

This project is ideal for learning: - Webpack setup - ES module
architecture - Component-based UI design - Dynamic page rendering using
JavaScript

------------------------------------------------------------------------

## ✨ **Features**

### ✔ Modular ES6 JavaScript

Each page (Home, Menu, Contact) is created dynamically using reusable
DOM-builder functions.

### ✔ Fully Bundled Using Webpack

-   CSS bundling\
-   Image optimization with `asset/resource`\
-   Automatically generated HTML\
-   Development server with hot reload

### ✔ Reusable Utility Functions (`tools.js`)

Includes helper functions: - `makeElement()`\
- `appendElement()`\
- `makeFormElement()`\
- `makeCard()` (used for Menu cards)

### ✔ Dynamic Navigation

Navigation buttons load different pages by replacing the DOM root using:

``` js
document.body.replaceChildren();
```

### ✔ Icons Powered by feather-icons

Menu & contact sections use SVG icons dynamically injected via JS.

------------------------------------------------------------------------

## 🖥️ **Visual & Demo**
[live demo](https://unggie.github.io/restaurant-page/)

---

## 📁 **Project Structure**

    src/
    │── index.js
    │── navBar.js
    │── homePage.js
    │── menuPage.js
    │── contact.js
    │── tools.js
    │── style.css
    │── template.html
    │
    └── images/
        ├── pizza.png
        ├── pizza.jpg
        ├── classicBurger.jpg
        ├── grilledChicken.jpg
        ├── salad.jpg
        ├── spaghetti.jpg
        └── honeyGlazedChicken.jpg

------------------------------------------------------------------------

## ⚙️ **Installation**

### Clone the repository

``` bash
git clone https://github.com/unggie/restaurant-page.git
cd restaurant-page
```

### Install dependencies

``` bash
npm install
```

------------------------------------------------------------------------

## 📦 **Available Scripts**

### Start development server

``` bash
npm run dev
```

-   Opens local dev server\
-   Auto rebuilds on changes\
-   Uses Webpack DevServer

### Build for production

``` bash
npm run bundle
```

-   Outputs compiled files into the `dist/` directory\
-   Cleans old build files

------------------------------------------------------------------------

## 🛠️ **Webpack Configuration**

Your Webpack config includes loaders, plugins, and build settings
optimized for this project.

### **Entry Point**

``` js
entry: './src/index.js'
```

### **Output**

``` js
output: {
  filename: 'main.js',
  path: path.resolve(__dirname, 'dist'),
  clean: true,
}
```

### **Loaders**

#### CSS Loader

Adds support for importing CSS inside JS:

``` js
{
  test: /\.css$/i,
  use: ['style-loader', 'css-loader']
}
```

#### Asset Loader

Allows importing images directly:

``` js
{
  test: /\.(png|jpg|jpeg|gif|svg)$/i,
  type: 'asset/resource'
}
```

### **Plugins**

#### HtmlWebpackPlugin

Generates `dist/index.html` from your template:

``` js
new HtmlWebpackPlugin({
  template: "./src/template.html"
})
```

------------------------------------------------------------------------

## 🧱 **Modules Overview**

### 📌 `index.js`

Controls: - Importing global CSS - Loading navigation + default Home
page - Switching between pages based on button click - Applying active
state styles to nav buttons

### 📌 `navBar.js`

Creates: - Logo\
- Home/Menu/Contact buttons\
- Sign Up button\
Using reusable helper functions.

### 📌 `homePage.js`

Renders: - Hero text\
- Description paragraph\
- Working hours\
- Buttons (Order / Delivery)\
- Hero image with decorative shapes

### 📌 `menuPage.js`

Generates a grid of 6 menu cards: - Background image (imported asset) -
Title + category text - Bookmark icon from feather-icons - A reusable
card is created via `makeCard()`

### 📌 `contact.js`

Creates: - Contact info (phone, email, location) - Uses SVG icons from
feather-icons - Full contact form with inputs & textarea

### 📌 `tools.js`

Contains core utility functions: - `makeElement()` - `appendElement()` -
`makeFormElement()` - `makeCard()` (used by menu page)

------------------------------------------------------------------------

## 🎨 **Styling (style.css)**

Includes: - Navigation bar styles\
- Home layout with circles & hero section\
- Menu grid & responsive card styling\
- Contact form layout with grid-based input design\
- Project-wide CSS variables:

    --bg-clr
    --shadow-clr
    --logo-clr

------------------------------------------------------------------------

## 🖼️ **Assets & Icons**

### Images

All menu images are imported in JS and bundled automatically through
Webpack.

### Icons

Feather icons loaded via:

``` js
import feather from 'feather-icons';
feather.icons.mail.toSvg()
```

------------------------------------------------------------------------

## 📄 **License**

This project is licensed under the **ISC License**.

------------------------------------------------------------------------

## 👤 **Author**

**Phiri Ungweru**\
📧 phiriungweru@gmail.com\
GitHub: https://github.com/unggie
