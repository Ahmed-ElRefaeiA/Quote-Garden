# 🌱 Quote Garden

A beautiful, responsive quote generator that serves up inspiration, wisdom and humor with a single click. Browse quotes by category, share them, copy them, and save your favorites. It is built with pure HTML, CSS and JavaScript, with no frameworks and no backend.

**[🚀 Live Demo](https://ahmed-elrefaeia.github.io/Quote-Garden/)**

| Light mode | Dark mode |
| :-: | :-: |
| ![Light mode](./screenshot-light.png) | ![Dark mode](./screenshot-dark.png) |

---

## ✨ Features

- **Random quotes:** click **New Quote** for a fresh quote with a smooth fade-in animation
- **Categories:** filter by All, Inspiration, Wisdom, Humor or Success
- **Share:** post a quote on Twitter/X or Facebook
- **Copy to clipboard:** one click to copy the quote with its author, with a ✓ confirmation
- **Favorites:** save the quotes you love with the heart button
  - Duplicates are ignored
  - You can remove favorites at any time
  - Favorites are saved in your browser, so they are still there next time
- **Dark mode:** switch between light and dark themes with the sun/moon button
- **Responsive design:** works on phones, tablets and desktops

## 🛠️ Built With

- **HTML5:** page structure
- **CSS3:** Flexbox, gradients, keyframe animations, media queries and a dark theme
- **JavaScript (vanilla):** DOM manipulation, the Clipboard API and `localStorage`
- **[Font Awesome 6](https://fontawesome.com/):** icons

## 📁 Project Structure

```text
Quote-Garden/
├── index.html      # Page structure
├── Css/
│   └── main.css    # Styles, animations and dark theme
└── Js/
    └── home.js     # Quotes list and all app logic
```

## ➕ Adding Your Own Quotes

All quotes live in the `quotes` array at the top of `Js/home.js`. Add an object with the quote text, its author, and one of the four categories (`inspiration`, `wisdom`, `humor` or `success`):

```js
{
    text: "Your quote goes here.",
    author: "Author Name",
    category: "wisdom"
}
```

## 🚀 Getting Started

No installation or build step is needed.

```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-ElRefaeiA/Quote-Garden.git

# 2. Go into the project folder
cd Quote-Garden

# 3. Open index.html in your browser
```

For a better development experience, use the **Live Server** extension in VS Code.

## 💾 How Your Favorites Are Stored

Favorites are saved in your browser's `localStorage` under the key `favorites`. They stay on your device, are separate for each browser, and are cleared if you clear your browser data.

## 🤝 Contributing

Suggestions and improvements are welcome. Feel free to open an issue or submit a pull request.

## 👤 Author

**Ahmed ElRefaei**

- GitHub: [@Ahmed-ElRefaeiA](https://github.com/Ahmed-ElRefaeiA)

---

⭐ If you like this project, consider giving it a star!
