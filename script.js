document.addEventListener("DOMContentLoaded", () => {
  const tierButtons = document.querySelectorAll(".select-tier-btn");
  const packageSelect = document.getElementById("packageSelect");
  const contactSection = document.getElementById("contact");
  const sponsorForm = document.getElementById("sponsorForm");
  const feedback = document.getElementById("formFeedback");

  // 1. Clicking "Select" on any sponsorship tier scrolls to the form & selects that package
  tierButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedPackage = button.getAttribute("data-package");
      packageSelect.value = selectedPackage;
      contactSection.scrollIntoView({ behavior: "smooth" });
      document.getElementById("companyName").focus();
    });
  });

    // 2. Send the inquiry through Formspree
  sponsorForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const value = (id) => document.getElementById(id).value.trim();
    feedback.textContent = "Sending...";

    try {
      const response = await fetch("https://formspree.io/f/xrpkraka", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          company: value("companyName"),
          email: value("contactEmail"),
          package: packageSelect.value,
          message: value("messageText")
        })
      });
      if (!response.ok) throw new Error();
      sponsorForm.reset();
      feedback.textContent = "Thank you! Your inquiry has been sent.";
    } catch {
      feedback.textContent = "Sorry, it didn't send. Please email kchingu@umpsa.edu.my.";
    }
  });
});

// Sticker: comes out when the card is visible, goes back when you scroll past
document.addEventListener("DOMContentLoaded", () => {
  const art = document.querySelector(".hero-art");
  const sticker = document.querySelector(".sticker");
  sticker.classList.add("hidden");
  let isOut = false;

  const update = () => {
    const top = art.getBoundingClientRect().top;
    const show = top > window.innerHeight * 0.1 && top < window.innerHeight * 0.8;
    if (show === isOut) return;
    isOut = show;
    sticker.classList.toggle("out", show);
    sticker.classList.toggle("in", !show);
  };

  window.addEventListener("scroll", update, { passive: true });
  setTimeout(update, 1500); // stays hidden for 1.5 seconds first
});

// Count up from 0 when the number comes into view
(() => {
  const DURATION = 2000; // milliseconds
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const show = (n) => (el.textContent = n.toLocaleString("en-MY") + suffix);
    show(0);

    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start;
      const step = (time) => {
        start ??= time;
        const t = Math.min((time - start) / DURATION, 1);
        show(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 }).observe(el);
  });
})();

// Photo sliders in the gallery
document.querySelectorAll(".slider").forEach((slider) => {
  const slides = slider.querySelector(".slides");
  const move = (dir) => {
    const width = slides.clientWidth;
    const count = slides.children.length;
    const current = Math.round(slides.scrollLeft / width);
    slides.scrollTo({ left: ((current + dir + count) % count) * width });
  };
  slider.querySelector(".prev").addEventListener("click", () => move(-1));
  slider.querySelector(".next").addEventListener("click", () => move(1));
});

// Slow, smooth section scrolling (mouse wheel / touchpad)
(() => {
  const DURATION = 1000; // bigger = slower
  let busy = false, quiet;
  console.log("glide v2 loaded");

  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || !e.deltaY) return;
    e.preventDefault();

    // ignore the rest of the same swipe
    clearTimeout(quiet);
    quiet = setTimeout(() => (quiet = null), 180);
    if (busy) return;

    const from = window.scrollY;
    const screen = window.innerHeight;
    const max = document.documentElement.scrollHeight - screen;
    const stops = [0, ...[...document.querySelectorAll("main > section")]
      .map((s) => Math.min(s.getBoundingClientRect().top + from, max)), max];
    const down = e.deltaY > 0;
    let to = down ? stops.find((p) => p > from + 5)
                  : stops.reverse().find((p) => p < from - 5);
    if (to === undefined) return;
        // only stop midway if a section is much taller than the window
    if (Math.abs(to - from) > screen * 1.35) to = from + (down ? 1 : -1) * screen * 0.85;

    busy = true;
    let start;
    const step = (time) => {
      start ??= time;
      const t = Math.min((time - start) / DURATION, 1);
      const ease = -(Math.cos(Math.PI * t) - 1) / 2;
      window.scrollTo({ top: from + (to - from) * ease, behavior: "instant" });
      if (t < 1) requestAnimationFrame(step);
      else busy = false;
    };
    requestAnimationFrame(step);
  }, { passive: false });
})();
