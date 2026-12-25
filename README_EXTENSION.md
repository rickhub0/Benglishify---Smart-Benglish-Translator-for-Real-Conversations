# Benglishify Chrome Extension

This extension allows you to translate Benglish (Bengali in English letters) on any webpage.

## Features
- **Popup Translator**: Quick translation by clicking the extension icon.
- **Context Menu**: Select text on any page, right-click, and choose "Translate with Benglishify".
- **Tooltip**: Optional hover translation, off by default for new installs. When enabled, detected text may be submitted automatically; use on intended pages only.
- **Auto-Translate**: Optional automatic translation of detected Benglish text on pages, off by default for new installs. Existing saved settings are respected.
- **Voice Input**: Use your microphone to speak Benglish and get an English translation.

## How to Load the Unpacked Preview in Chrome

This is an unpacked preview, not a confirmed Chrome Web Store listing. Only load trusted project files. Automatic translation may send webpage text through Benglishify and Cloudflare Workers AI; settings, last input and cached page translations persist locally. Disable both automatic options and reload open pages to stop them. See the [privacy notice](https://benglishify.in/privacy).

1.  **Download the Code**: Ensure you have the `extension` folder from this project.
2.  **Open Chrome Extensions**:
    -   Open Google Chrome.
    -   Go to `chrome://extensions/` by typing it in the address bar.
3.  **Enable Developer Mode**:
    -   In the top right corner, toggle the **Developer mode** switch to ON.
4.  **Load Unpacked Extension**:
    -   Click the **Load unpacked** button in the top left.
    -   Navigate to and select the `extension` folder in your project directory.
5.  **Pin the Extension**:
    -   Click the puzzle piece icon (Extensions) in the Chrome toolbar.
    -   Find **Benglishify** and click the pin icon to keep it visible.

## Configuration
-   The extension connects to the Benglishify API hosted at your App URL.
-   Ensure your backend server is running for the extension to function.

## Note on Icons
The extension uses placeholder icons. For a production-ready look, please replace the files in the `extension/icons/` folder with your own PNG icons (16x16, 48x48, and 128x128 pixels).
