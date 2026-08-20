const toggle = document.getElementById("toggle");

chrome.storage.local.get(["enabled"]).then((result) => {
  toggle.checked = result["enabled"] !== false;
});

toggle.addEventListener("change", () => {
  chrome.storage.local.set({ ["enabled"]: toggle.checked });
});
