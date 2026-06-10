function addPlayButton() {
    if (document.getElementById("playimdb-button")) return;

    const h1 = document.querySelector("h1");
    if (!h1) return;

    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.alignItems = "center";
    wrapper.style.gap = "12px";

    h1.parentNode.insertBefore(wrapper, h1);

    wrapper.appendChild(h1);

    const button = document.createElement("button");
    button.id = "playimdb-button";
    button.innerHTML = "▶";

    button.onclick = () => {
        location.href = location.href.replace(
            "www.imdb.com",
            "www.playimdb.com"
        );
    };

    wrapper.prepend(button);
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