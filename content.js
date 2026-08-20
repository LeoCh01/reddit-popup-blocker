(() => {
  let observer = null;

  function removePopup() {
    for (const el of document.querySelectorAll("#desktop-dynamic-upsell")) {
      el.remove();
    }
  }

  function start() {
    if (observer) return;
    observer = new MutationObserver(() => removePopup());
    observer.observe(document.documentElement, { childList: true, subtree: true });
    removePopup();
  }

  function stop() {
    if (!observer) return;
    observer.disconnect();
    observer = null;
  }

  const setEnabled = (enabled) => (enabled ? start() : stop());

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes["enabled"]) {
      setEnabled(changes["enabled"].newValue !== false);
    }
  });

  chrome.storage.local
    .get(["enabled"])
    .then((result) => result["enabled"] !== false)
    .then(setEnabled);
})();
