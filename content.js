function addPlayButton() {
    // Avoid duplicates
    if (document.getElementById("playimdb-button")) {
        return;
    }

    // IMDb title pages typically have the movie title in an h1
    const titleElement = document.querySelector("h1");

    if (!titleElement) {
        return;
    }

    const button = document.createElement("button");
    button.id = "playimdb-button";
    button.textContent = "▶ Play";

    button.addEventListener("click", () => {
        const playUrl = window.location.href.replace(
            "www.imdb.com",
            "www.playimdb.com"
        );

        window.location.href = playUrl;
    });

    titleElement.insertAdjacentElement("afterend", button);
}

function init() {
    addPlayButton();

    // IMDb is a SPA and changes content dynamically
    const observer = new MutationObserver(() => {
        addPlayButton();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

init();