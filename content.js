// Scrape product title and price from Alibaba page
(() => {
  function getAlibabaProduct() {
    let title = document.querySelector("h1")?.innerText || "Unknown Product";
    let price = document.querySelector(".price")?.innerText || "Not found";
    return { title, price };
  }

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "GET_PRODUCT") {
      sendResponse(getAlibabaProduct());
    }
  });
})();

