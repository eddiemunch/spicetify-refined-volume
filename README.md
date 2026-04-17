JavaScript snippet for **Spicetify** that adds intuitive volume controls to the Spotify Desktop client. 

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

## 💻 Platform-Specific Installation

The volume extension works on all operating systems, but the file paths for your `Extensions` folder vary.

### 1. Locate your Extensions Folder
Open your terminal/command prompt and run:
`spicetify path extensions`

This will print the exact folder where you need to save the `volumeScroll.js` file.

### 2. Save the Script
Create a file named `volumeScroll.js` in that folder and paste the "Rescue" code from above.

### 3. Apply via Terminal
Depending on your OS, run the following commands:

#### **🪟 Windows (PowerShell)**
```powershell
spicetify config extensions volumeScroll.js
spicetify apply
```

#### **🐧 Linux / 🍎 macOS (Bash/Zsh)**
```bash
spicetify config extensions volumeScroll.js
spicetify apply
```

---

## 📁 Default Path Reference
If you need to find the folders manually:

| OS | Path |
| :--- | :--- |
| **Windows** | `%AppData%\Spicetify\Extensions\` |
| **macOS** | `~/.spicetify/Extensions/` |
| **Linux** | `~/.config/spicetify/Extensions/` or `~/.spicetify/Extensions/` |

---

#  Known Issues
- Manually adjusting the slider (using your cursor) has slow, laggy updates on the volume display.
