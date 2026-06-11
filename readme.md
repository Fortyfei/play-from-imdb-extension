# IMDb Play Button

A lightweight Chrome extension that adds a **Play** button directly to IMDb movie and TV title pages. Clicking the button instantly opens the same title page on **playimdb.com**.

## Features

* Adds a prominent **Play** button next to the title on IMDb pages.
* Redirects the current IMDb title page to the corresponding page on playimdb.com.
* Runs on all IMDb title pages.

## Installation

### Load as an Unpacked Extension

1. Clone or download this repository.

2. Open Chrome and navigate to:

   ```
   chrome://extensions
   ```

3. Enable **`Developer mode`**.

4. Click **`Load unpacked`**.

5. Select the project folder.

The extension will now be active on IMDb title pages.

## How It Works

When visiting a page such as:

```
https://www.imdb.com/title/tt0111161/
```

the extension injects a circular yellow **Play** button beside the title.

Clicking the button redirects you to:

```
https://www.playimdb.com/title/tt0111161/
```

preserving the exact title ID and path.

## Permissions

This extension does not require any special permissions.

It only runs on:

```
https://www.imdb.com/title/*
```

and does not collect, store, or transmit user data.
