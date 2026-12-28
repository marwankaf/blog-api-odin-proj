export function toPlainText(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.body 
      .querySelectorAll("p, li, h1, h2, h3, h4, h5, h6, blockquote, br")
      .forEach((el) => el.after(" "));
    return doc.body.textContent.replace(/\s+/g, " ").trim();
}

export function readingTime(html) {
    const words = toPlainText(html).split(" ").length;
    const minutes = Math.max(1, Math.round(words / 200));
    return `${minutes} min read`
}

export function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}