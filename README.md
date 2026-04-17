A refined, "human-written" JavaScript snippet for **Spicetify** that adds intuitive volume controls to the Spotify Desktop client. 

This script allows you to control volume by scrolling anywhere over the right-hand control section and provides a clean, modern visual indicator so you always know your exact volume level.

---

## ✨ Features

- **Precise Scrolling:** Adjust volume using the mouse wheel over the volume bar or the right-side control area.
- **Smart Snapping:** Automatically snaps to clean increments (5%, 10%, or 1%) to avoid messy decimals.
- **Visual Feedback:** A sleek, Spotify-themed popup appears showing the current volume percentage.
- **Hover Awareness:** Simply hover over the volume area to see your current level without changing it.
- **Modifier Keys:**
  - **Normal Scroll:** 5% increments.
  - **Shift + Scroll:** 10% increments (Fast).
  - **Ctrl + Scroll:** 1% increments (Fine-tuning).

---

## 🚀 Installation

### 1. Requirements
You must have [Spicetify CLI](https://spicetify.app/docs/getting-started) installed and configured.

### 2. Implementation
1. Open your Spicetify `Extensions` folder.
2. Create a new file named `volumeScroll.js`.
3. Paste the provided script into this file.
4. Run the following commands in your terminal:
5. 
   ```
   spicetify config extensions volumeScroll.js
   spicetify apply

   ```
