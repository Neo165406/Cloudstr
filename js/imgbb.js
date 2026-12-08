/**
 * cloudStr — imgbb image upload for the admin product form.
 * Adds "Upload photo" under Product images; each uploaded photo's URL
 * is filled into an image field. A key typed in the dashboard overrides
 * DEFAULT_KEY in that browser.
 */
(function () {
  const KEY_STORAGE = "cloudstr_imgbb_key";
  const DEFAULT_KEY = "90190545c139a9442906f08503d04465";
  const MAX_BYTES = 32 * 1024 * 1024; // imgbb limit

  function readKey() {
    try { return localStorage.getItem(KEY_STORAGE) || DEFAULT_KEY; } catch (e) { return DEFAULT_KEY; }
  }
  function writeKey(value) {
    try { localStorage.setItem(KEY_STORAGE, value); } catch (e) { /* storage blocked */ }
  }

  async function uploadToImgbb(file, key) {
    const body = new FormData();
    body.append("image", file);
    let response;
    try {
      response = await fetch("https://api.imgbb.com/1/upload?key=" + encodeURIComponent(key), { method: "POST", body });
    } catch (e) {
      throw new Error("Network error. Check your internet and try again.");
    }
    const result = await response.json().catch(() => null);
    if (!response.ok || !result || !result.success) {
      throw new Error((result && result.error && result.error.message) || "Upload failed (" + response.status + ")");
    }
    return result.data.display_url || result.data.url;
  }

  function fillImageField(url) {
    const empty = Array.from(document.querySelectorAll(".product-image-input")).find((el) => !el.value.trim());
    if (empty) empty.value = url;
    else addImageInput(url); // from admin.js
  }

  function init() {
    const holder = document.getElementById("image-inputs");
    const form = document.getElementById("product-form");
    if (!holder || !form) return;

    const box = document.createElement("div");
    box.style.cssText = "margin-top:.6rem;display:flex;flex-direction:column;gap:.45rem;";
    box.innerHTML =
      '<input type="file" id="imgbb-file" accept="image/*" multiple hidden>' +
      '<button type="button" class="btn btn-primary btn-block" id="imgbb-upload-btn">Upload photo (imgbb)</button>' +
      '<div id="imgbb-status" role="status" style="font-size:.8rem;color:var(--muted);"></div>' +
      '<details id="imgbb-key-box"><summary style="font-size:.8rem;cursor:pointer;">imgbb API key</summary>' +
      '<input type="password" id="imgbb-key" placeholder="Paste key from api.imgbb.com" autocomplete="off" style="width:100%;margin-top:.4rem;">' +
      '</details>';
    holder.parentElement.appendChild(box);

    const fileInput = box.querySelector("#imgbb-file");
    const button = box.querySelector("#imgbb-upload-btn");
    const status = box.querySelector("#imgbb-status");
    const keyBox = box.querySelector("#imgbb-key-box");
    const keyInput = box.querySelector("#imgbb-key");
    const saveButton = form.querySelector('button[type="submit"]');

    keyInput.value = readKey();
    keyInput.addEventListener("input", () => writeKey(keyInput.value.trim()));
    // Enter in the key field must not save the product.
    keyInput.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); });

    button.addEventListener("click", () => {
      if (!keyInput.value.trim()) {
        keyBox.open = true;
        keyInput.focus();
        status.textContent = "Paste your imgbb API key first.";
        return;
      }
      fileInput.click();
    });

    fileInput.addEventListener("change", async () => {
      const files = Array.from(fileInput.files || []);
      fileInput.value = "";
      if (!files.length) return;

      // The marker disappears if the form is reopened for another product mid-upload.
      const marker = document.createElement("span");
      holder.appendChild(marker);
      button.disabled = true;
      saveButton.disabled = true;

      let done = 0;
      const errors = [];
      for (let i = 0; i < files.length; i++) {
        status.textContent = "Uploading " + (i + 1) + " of " + files.length + "…";
        try {
          if (files[i].size > MAX_BYTES) throw new Error("File is larger than 32 MB.");
          const url = await uploadToImgbb(files[i], keyInput.value.trim());
          if (!marker.isConnected) break;
          fillImageField(url);
          done++;
        } catch (err) {
          errors.push(files[i].name + ": " + err.message);
        }
      }

      status.textContent = !marker.isConnected ? "" :
        errors.length ? errors.join(" | ") :
        done + " photo uploaded. Press Save product.";
      marker.remove();
      button.disabled = false;
      saveButton.disabled = false;
    });

    // Clear the old message whenever the form is reset for a new/edited product.
    form.addEventListener("reset", () => {
      status.textContent = "";
      keyInput.value = keyInput.defaultValue = readKey();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
