// Copy Email button on /connect/
const copyBtn = document.querySelector("[data-copy-email]");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-copy-email");
    const defaultLabel = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied ✓";
      setTimeout(() => {
        copyBtn.textContent = defaultLabel;
      }, 2000);
    } catch {
      copyBtn.textContent = email;
    }
  });
}

// Full-screen Lightbox on /side/
const lightbox = document.getElementById("lightbox");
const tiles = Array.from(document.querySelectorAll("[data-lightbox-item]"));

if (lightbox && tiles.length) {
  const imgEl = lightbox.querySelector("#lightbox-img");
  const titleEl = lightbox.querySelector("#lightbox-title");
  const captionEl = lightbox.querySelector("#lightbox-caption");
  const counterEl = lightbox.querySelector("#lightbox-counter");
  const linkEl = lightbox.querySelector("#lightbox-link");
  const prevBtn = lightbox.querySelector("[data-lb-prev]");
  const nextBtn = lightbox.querySelector("[data-lb-next]");
  const closeBtn = lightbox.querySelector("[data-lb-close]");

  let activeIndex = 0;

  function renderSlide(index) {
    activeIndex = (index + tiles.length) % tiles.length;
    const tile = tiles[activeIndex];
    const src = tile.dataset.src;
    const title = tile.dataset.title || "";
    const caption = tile.dataset.caption || "";
    const url = tile.dataset.url || "";

    imgEl.src = src;
    imgEl.alt = title;
    titleEl.textContent = title;
    captionEl.textContent = caption;
    counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(tiles.length).padStart(2, "0")}`;

    if (url) {
      linkEl.href = url;
      linkEl.hidden = false;
    } else {
      linkEl.removeAttribute("href");
      linkEl.hidden = true;
    }
  }

  tiles.forEach((tile, idx) => {
    tile.addEventListener("click", () => {
      renderSlide(idx);
      lightbox.showModal();
    });
  });

  prevBtn.addEventListener("click", () => renderSlide(activeIndex - 1));
  nextBtn.addEventListener("click", () => renderSlide(activeIndex + 1));
  closeBtn.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") renderSlide(activeIndex - 1);
    if (e.key === "ArrowRight") renderSlide(activeIndex + 1);
  });
}