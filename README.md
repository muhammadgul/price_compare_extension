# Alibaba–Amazon Price Compare Extension

## Install
1. Clone this repo or download ZIP.
2. Go to Chrome → `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select this folder.
5. Open any Alibaba product page → click the extension icon → fetch Amazon prices.

## Backend
- The Amazon Product Advertising API requires a backend to sign requests.
- Deploy the `api/search.js` function (provided separately) on **Vercel**.
- Update the fetch URL in `popup.js` with your Vercel URL.

