var FONT_PATTERN = /\.(?:woff2?|ttf|otf)(?:[?#]|$)/i;

var urls = [...new Set(
    performance.getEntriesByType("resource")
        .map(resource => resource.name)
        .filter(url => FONT_PATTERN.test(url))
)];

completion(
    urls.length > 0
        ? urls
        : ["No supported font URLs found."]
);
