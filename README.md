# iOS Safari Font Extractor

Extract loaded web font URLs directly from Safari on iPhone and iPad.

Two methods are included:

1. Safari Bookmarklet — displays detected font URLs in a dark popup.
2. Apple Shortcuts — extracts font URLs through the Safari Share Sheet.

No Mac, third-party Safari extensions, or external JavaScript libraries are required.

## Features

- Detects `.woff`, `.woff2`, `.ttf`, and `.otf`.
- Uses the browser Resource Timing API.
- Removes duplicate font URLs.
- Displays clickable font links.
- Supports iPhone and iPad.
- Works with Apple's built-in Safari and Shortcuts apps.

## Requirements

- iPhone or iPad
- iOS or iPadOS
- Safari
- Shortcuts app (Option 2 only)

---

# Option 1: Safari Bookmarklet

## Step 1 — Create a bookmark

1. Open Safari.
2. Visit any webpage.
3. Tap the Share button.
4. Select Add Bookmark.
5. Save the bookmark with the name `Extract Web Fonts`.

## Step 2 — Edit the bookmark

1. Open Safari's Bookmarks menu.
2. Find `Extract Web Fonts`.
3. Tap Edit.
4. Select the bookmark's URL field.
5. Replace the existing URL with the complete single-line contents of `bookmarklet.js`.
6. Save the bookmark.

Important: The URL must begin with `javascript:`.

If Safari removes the JavaScript prefix while editing, enter it again in the URL field.

## Step 3 — Extract fonts

1. Open the webpage you want to inspect.
2. Allow the webpage and its fonts to finish loading.
3. Open Safari's Bookmarks menu.
4. Tap `Extract Web Fonts`.
5. The font extractor popup will appear.

## Step 4 — View the results

The popup displays:

- Detected font count.
- Individual font URLs.
- Clickable links to the font resources.
- A Close button.

Tap a font URL to open that resource in a new tab.

Tap Close to dismiss the popup.

You can run the bookmarklet again to close an existing popup.

---

# Option 2: Apple Shortcuts Share Sheet

## Step 1 — Create a shortcut

1. Open Apple's Shortcuts app.
2. Tap the `+` button.
3. Name the shortcut `Extract Web Fonts`.
4. Open the shortcut's details.
5. Enable **Show in Share Sheet**.
6. Configure the shortcut to accept Safari Web Pages.

## Step 2 — Add the JavaScript action

1. Tap Add Action.
2. Search for `Run JavaScript on Web Page`.
3. Add the action.
4. Open its JavaScript editor.
5. Copy the complete contents of `extract-fonts.js`.
6. Paste the code into the editor.

## Step 3 — Add a results action

1. Add a `Quick Look` action after the JavaScript action.
2. Set its input to the result of `Run JavaScript on Web Page`.

This allows you to view the extracted font URLs.

## Step 4 — Save the shortcut

Tap Done.

## Step 5 — Use the shortcut

1. Open Safari.
2. Visit the webpage you want to inspect.
3. Allow its fonts to load.
4. Tap the Share button.
5. Select `Extract Web Fonts`.
6. Wait for JavaScript execution.
7. View the extracted URLs.

---

# Supported Font Formats

| Extension | Description |
|---|---|
| `.woff` | Web Open Font Format |
| `.woff2` | Web Open Font Format 2 |
| `.ttf` | TrueType Font |
| `.otf` | OpenType Font |

# Technical Notes

Both methods use:

`performance.getEntriesByType("resource")`

This API reports resources recorded by the webpage's Resource Timing API.

The extractor:
- Checks resource URLs for supported font extensions.
- Removes duplicate URLs.
- Returns or displays matching resources.

## Limitations

- Only detects resources recorded by the Resource Timing API.
- Fonts that have not loaded will not appear.
- Some websites may restrict JavaScript execution.
- Cross-origin resources and browser privacy restrictions may limit visibility.
- Fonts embedded directly in CSS as data URLs are not extracted.
- Fonts served through extensionless URLs may not be detected.
- Results depend on the resources loaded by the current webpage.

# Privacy

Both scripts execute locally within Safari.

They do not upload extracted URLs to an external server.

# Legal Disclaimer

This project is intended for educational and font research purposes.

Finding a font URL does not grant permission to download, redistribute, modify, or use the font.

Always respect the font owner's copyright, license terms, and applicable website terms of service.

# License

This project is distributed under the MIT License.

See [LICENSE](LICENSE).
