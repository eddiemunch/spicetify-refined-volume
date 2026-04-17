A polished Spicetify extension that replaces Spotify's native volume scrolling with a more precise, predictable, and visually integrated experience.

## Features

- **Precise Volume Control**: Replaces the native (and often buggy) scroll behavior with consistent 5% increments.
- **Modifier Keys**:
  - **Shift + Scroll**: 10% increments for fast adjustments.
  - **Ctrl + Scroll**: 1% increments for surgical precision.
- **Centralized UI**: A sleek, Spotify-green indicator appears at the bottom center of the screen, showing the exact volume percentage.
- **Smart Hitbox**: Uses coordinate-based detection and a 30px padding buffer, ensuring the extension works even if your cursor is slightly off the volume bar.
- **Hard Zero/Full**: Includes snapping logic to ensure 0% is truly silent and 100% is truly maxed, avoiding floating-point "ghost volume."
- **Auto-Hide**: The volume indicator fades out gracefully after 1.5 seconds of inactivity.

## Installation

1.  **Locate your Extensions folder**:
    - Usually `~/.config/spicetify/Extensions/` on Linux/macOS.
    - `%AppData%\\spicetify\\Extensions\\` on Windows.
2.  **Add the script**:
    - Save the code as `volumeScroll.js` in that folder.
3.  **Enable the extension**:
    ```bash
    spicetify config extensions volumeScroll.js
    spicetify apply
    ```

## Why this extension?

Spotify's default volume behavior uses a logarithmic scale that can feel inconsistent when scrolling. This extension intercepts those events at the window level, providing a linear-feeling, step-based alternative that respects your intended volume changes without "drifting" or odd values.

## Technical Details

- **Event Interception**: Uses `capture: true` and `stopImmediatePropagation()` to block native Spotify listeners.
- **Coordinate Tracking**: Implements `getBoundingClientRect()` to maintain a reliable active area regardless of Spotify's dynamic UI updates.
- **Performance**: Zero-dependency, lightweight vanilla JavaScript.
"""

with open("README.md", "w") as f:
    f.write(readme_content)
