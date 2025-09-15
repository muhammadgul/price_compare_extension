document.addEventListener("DOMContentLoaded", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(
      tabs[0].id,
      { type: "GET_PRODUCT" },
      (product) => {
        if (!product) {
          document.getElementById("alibaba").innerText = "Not on Alibaba page";
          return;
        }
        document.getElementById("alibaba").innerText =
          `Alibaba: ${product.title} | ${product.price}`;

        document.getElementById("checkAmazon").onclick = () => {
          // Replace with your backend API (deployed on Vercel)
          fetch(`https://your-vercel-app.vercel.app/api/search?keyword=${encodeURIComponent(product.title)}`)
            .then((res) => res.json())
            .then((data) => {
              document.getElementById("amazon").innerText =
                `Amazon: ${data.title} | ${data.price}`;
            })
            .catch(() => {
              document.getElementById("amazon").innerText =
                "Amazon search failed.";
            });
        };
      }
    );
  });
});

