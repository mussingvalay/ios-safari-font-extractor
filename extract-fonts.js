(() => {
    const FONT_PATTERN = /\.(?:woff2?|ttf|otf)(?:[?#]|$)/i;

    const resources = performance.getEntriesByType("resource");

    const fontURLs = [...new Set(
        resources
            .map(resource => resource.name)
            .filter(url => FONT_PATTERN.test(url))
    )];

    const output = fontURLs.length > 0
        ? fontURLs.join("\n")
        : "No loaded web fonts found.";

    completion(output);
})();
