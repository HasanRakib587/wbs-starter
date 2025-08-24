# Webpack 5 + Bootstrap 5 + SCSS Starter Template

A modern starter template for building websites with **Webpack 5**, **Bootstrap 5**, **SCSS**, and support for **images, videos, and multiple HTML pages**.

---

## 🚀 Features

- Webpack 5 build system (development + production)
- SCSS compilation with PostCSS (Autoprefixer included)
- Bootstrap 5 (via SCSS import)
- Image & video asset handling (copied to `dist/` automatically)
- Multi-page HTML support (add as many pages as you like)
- Development server with live reload
- Source maps for easier debugging
- Production build with minification & tree-shaking

---

## 📂 Project Structure

```bash
project/
│── src/
│ ├── js/
│ │ └── main.js # Main JavaScript entry
│ ├── scss/
│ │ ├── bootstrap.scss # Bootstrap SCSS imports
│ │ └── main.scss # Custom styles
│ ├── images/ # Images (copied automatically if exists)
│ ├── videos/ # Videos (copied automatically if exists)
│ ├── index.html # Home page
│ └── about.html # Example additional page
│
│── dist/ # Auto-generated build output
│── webpack.config.js # Webpack configuration
│── package.json
└── README.md
```

---

## 📦 Installation

Clone this repo and install dependencies:

```bash
git clone https://github.com/HasanRakib587/wbs-starter.git .
```

## Or

```bash
git clone --depth 1 https://github.com/HasanRakib587/wbs-starter.git .
rm -rf .git
```

## Then

```bash
npm install
```

# 🛠️ Development

Run the local development server:

```bash
npm run start
```

- Runs on http://localhost:3000/
- Live reload enabled
- Source maps included

# 🏗️ Production Build

Generate an optimized build:

```bash
npm run build
```

- Minifies JS & CSS
- Tree-shakes unused code
- Copies images/videos to dist/
- Cleans old builds

# 📄 Adding More HTML Pages

1. Add a new HTML file in src/ (e.g., contact.html).

2. Webpack automatically picks it up and outputs it to dist/.

Example:

```bash
src/
├── index.html
├── about.html
└── contact.html
```

After build:

```bash
dist/
 ├── index.html
 ├── about.html
 └── contact.html
```

# 🖼️ Images & Videos

- Place images inside src/images/
- Place videos inside src/videos/
- They will be copied into dist/images/ and dist/videos/ automatically during build.

```html
<img src="./images/logo.png" alt="Logo" class="img-fluid" />
<video src="./videos/demo.mp4" controls></video>
```

# ⚙️ Available Scripts

| Command         | Description                         |
| --------------- | ----------------------------------- |
| `npm run start` | Start dev server with live reload   |
| `npm run build` | Production build (optimized output) |

✅ License

- This starter template is provided under the MIT License.
- You can freely use it for personal or commercial projects.
