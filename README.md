# iOS Safari Font Extractor

Extract loaded web font URLs directly from Safari on iPhone and iPad.

No Mac, third-party Safari extensions, or external JavaScript libraries required.

## Features

- Detects `.woff`, `.woff2`, `.ttf`, and `.otf` resources.
- Uses the browser Resource Timing API.
- Removes duplicate font URLs.
- Displays clickable font URLs.
- Includes a custom dark Safari bookmarklet popup.
- Supports Apple's built-in Shortcuts app.
- Works directly from Safari's Share Sheet.

## Requirements

- iPhone or iPad
- iOS or iPadOS
- Safari
- Shortcuts app (Option 2 only)

---

# Option 1: Safari Bookmarklet

The bookmarklet displays detected font URLs in a dark popup directly over the current webpage.

## Step 1 — Create a bookmark

1. Open Safari.
2. Visit any webpage.
3. Tap the Share button.
4. Select **Add Bookmark**.
5. Name it `Extract Web Fonts`.
6. Save the bookmark.

## Step 2 — Edit the bookmark

1. Open Safari's Bookmarks menu.
2. Find `Extract Web Fonts`.
3. Tap **Edit**.
4. Select the bookmark's URL field.
5. Replace the existing URL with the complete contents of `bookmarklet.js`.
6. Save the bookmark.

**Important:** The bookmarklet must begin with `javascript:`. Make sure Safari hasn't removed this prefix.

## Step 3 — Extract fonts

1. Open the webpage you want to inspect.
2. Allow the webpage and its fonts to load.
3. Open Safari's Bookmarks menu.
4. Tap `Extract Web Fonts`.
5. The font extractor popup will appear.

## Step 4 — View the results

The popup displays:

- Number of detected fonts.
- Individual clickable font URLs.
- A Close button.

Tap a font URL to open the font resource.

Tap **Close** to dismiss the popup.

Running the bookmarklet again while the popup is open also closes it.

---

# Option 2: Apple Shortcuts Share Sheet

This method uses Apple's built-in Shortcuts app and the `Run JavaScript on Web Page` action.

## Step 1 — Create a shortcut

1. Open the Shortcuts app.
2. Tap the `+` button.
3. Name the shortcut `Extract Web Fonts`.
4. Open the shortcut's details.
5. Enable **Show in Share Sheet**.
6. Configure the shortcut to receive **Safari Web Pages and URLs**.

## Step 2 — Add Run JavaScript on Web Page

1. Tap **Add Action**.
2. Search for `Run JavaScript on Web Page`.
3. Add the action.
4. Set its input to `Shortcut Input`.
5. Open the JavaScript editor.
6. Copy the complete contents of `extract-fonts.js`.
7. Paste the code into the editor.

The script returns an array containing the detected font URLs.

## Step 3 — Add Choose from List

1. Add a `Choose from List` action.
2. Set its input to `JavaScript Result`.

This allows you to select an individual font URL.

## Step 4 — Handle empty results

The JavaScript returns the message `No supported font URLs found.` when no matching fonts are detected.

To handle this:

1. Add an `If` action after `Choose from List`.
2. Set the condition to check whether `Selected Item` is `No supported font URLs found.`
3. Inside the If branch, add a `Show Alert` action.
4. Set the alert message to `Selected Item`.
5. Inside the Otherwise branch, continue with the URL and Open URL actions.

This prevents the no-results message from being treated as a font URL.

## Step 5 — Add URL

Inside the Otherwise branch:

1. Add a `URL` action.
2. Set its input to `Selected Item` from Choose from List.

This converts the selected font URL into a URL value.

## Step 6 — Add Open URL

1. Add an `Open URL` action after the URL action.
2. Set its input to the output of the URL action.

Safari will open the selected font resource.

## Final Shortcut Layout

Your completed shortcut should follow this order:

1. **Receive Safari Web Pages and URLs**
   - From Share Sheet.
2. **Run JavaScript on Web Page**
   - Input: Shortcut Input.
3. **Choose from List**
   - Input: JavaScript Result.
4. **If**
   - Selected Item is `No supported font URLs found.`
   - Show Alert.
5. **Otherwise**
   - URL
     - Input: Selected Item.
   - Open URL
     - Input: URL output.
6. **End If**

## Using the Shortcut

1. Open Safari.
2. Visit the webpage you want to inspect.
3. Allow its fonts to load.
4. Tap the Share button.
5. Select `Extract Web Fonts`.
6. Choose a detected font URL from the list.
7. Safari opens the selected font resource.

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

The extractor:

- Reads resource entries recorded by the webpage.
- Checks URLs for supported font extensions.
- Removes duplicate URLs.
- Displays or returns matching font URLs.

## Limitations

- Only detects resources recorded by the Resource Timing API.
- Fonts that have not loaded may not appear.
- Some websites may restrict JavaScript execution.
- Cross-origin resources may have limited visibility.
- Fonts embedded directly in CSS as data URLs are not extracted.
- Fonts served through extensionless URLs may not be detected.
- Results depend on the resources loaded by the current webpage.
- Safari may restrict bookmarklet execution on certain pages.

# Privacy

Both scripts execute locally within Safari.

No extracted URLs are uploaded to an external server.

# Legal Disclaimer

This project is intended for educational and font research purposes.

Finding a font URL does not grant permission to download, redistribute, modify, or use the font.

Always respect font licenses, copyright, and applicable website terms of service.

# License

This project is distributed under the MIT License.

See [LICENSE](LICENSE) for details.
