# Hotel Himalton Website — How To Make Changes

## Quick Reference

| What you want to change | File to edit |
|------------------------|-------------|
| Any text (headings, descriptions, room info…) | `data.js` |
| Add / remove team members | `data.js` → `team.members` section |
| Add / remove rooms | `data.js` → `rooms.types` section |
| Change images | `data.js` → update the `image:` path |
| Add gallery photos | `data.js` → `gallery.images` section |
| Colours (gold, navy, cream…) | `styles.css` → `:root { --gold: ... }` at the top |
| Fonts | `styles.css` → `:root { --serif: ... --sans: ... }` |
| Layout / spacing | `styles.css` |
| Add new sections | `index.html` + `main.js` + `data.js` |

---

## How to Edit Content (data.js)

1. Open `data.js` in any text editor (Notepad, VS Code, etc.)
2. Find the section you want to change (use Ctrl+F to search)
3. Change the text inside the quotes — e.g.:
   ```
   heading: "Old Heading"   →   heading: "New Heading"
   ```
4. Save the file
5. Refresh your browser — changes appear instantly!

### Rules to follow when editing data.js:
- ✅ Only change the text/values **inside** the quotes `" "`
- ✅ Keep commas at the end of each line
- ❌ Do NOT remove `{`, `}`, `[`, `]`, or `;`
- ❌ Do NOT remove the quotes themselves

---

## How to Change an Image

1. Copy your new image into the `images/` folder
2. Open `data.js`
3. Find the section you want (e.g., `rooms`, `gallery`, `about`)
4. Change the image path:
   ```
   image: "images/page-059.jpg"   →   image: "images/my-new-photo.jpg"
   ```
5. Save and refresh browser.

---

## How to Add a Gallery Photo

In `data.js`, find the `gallery` section:
```javascript
gallery: {
  images: [
    { src: "images/page-025.jpg", alt: "Hotel Aerial View" },
    // ← add a new line here:
    { src: "images/your-new-photo.jpg", alt: "Description of photo" },
  ],
},
```

---

## How to Add a Team Member

In `data.js`, find the `team` section:
```javascript
members: [
  { image: "images/directors/dir-ramesh.jpg", name: "Ramesh Prasad Dhamala", role: "Chairman" },
  // ← add a new line here:
  { image: "images/directors/dir-new.jpg", name: "New Person Name", role: "Their Role" },
],
```

---

## How to Change Colours

Open `styles.css` and find the `:root` block at the very top:
```css
:root {
  --gold:   #C8A96E;   ← gold/accent colour
  --navy:   #0D1B2A;   ← dark background colour
  --cream:  #F8F4ED;   ← light background colour
}
```
Change the hex colour codes to your preferred colours.

---

## File Structure

```
hotel-himalton/
├── index.html      ← The webpage skeleton (rarely edit)
├── data.js         ← ✏️ ALL CONTENT IS HERE — edit this!
├── main.js         ← Render engine (rarely edit)
├── styles.css      ← 🎨 All visual styles — edit for design changes
├── HOW-TO-EDIT.md  ← This guide
└── images/
    ├── directors/  ← Director photos
    └── page-*.jpg  ← Hotel render images
```
