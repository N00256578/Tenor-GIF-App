# TENOR app

This is a GIF-viewer application.

On the homepage you get Featured GIFs.

There is a searchbar, to search per theme. When searching the title changes. You also get suggested search words.

The Random button gets a random word for a randomWordGenerator and gets 1 GIF with that word as the searchterm.

To run this application, you need to get a TENOR_API_KEY.

Create a .env-file like:

```
VITE_TENOR_URL=https://tenor.googleapis.com/v2
VITE_TENOR_KEY=YOUR_API_KEY
```

Then run

```
npm i
npm run dev
```
