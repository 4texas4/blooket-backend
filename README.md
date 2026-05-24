# Blooket Bot

## Setup

Requires [Node.js](https://nodejs.org).

```bash
npm install
npm start
```

Then open `http://localhost:3000` in your browser.

## Usage

Enter a game ID and nickname, hit Join. That's it.

## How it works

1. Uses CycleTLS to fetch the game token from `play.blooket.com` without getting blocked by Cloudflare
2. Uses Puppeteer (headless Chrome) to load the game landing page and grab the session cookie
3. Proxies the Firebase join request and returns the token to the frontend
