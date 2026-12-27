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

  // 2. Handle form submission by opening a pre-filled sponsorship email
  sponsorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const company = document.getElementById("companyName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const tier = packageSelect.value;
    const notes = document.getElementById("messageText").value.trim();

    const clubEmail = "kchingu@umpsa.edu.my"; // Same address as shown on the page
    const subject = encodeURIComponent(`Sponsorship Inquiry: ${company} - ${tier}`);
    const body = encodeURIComponent(
      `Salam & Hello K-Chingu UMPSA Team,\n\n` +
      `We are interested in exploring a sponsorship/collaboration opportunity for your 2027 programmes.\n\n` +
      `• Company / Organization: ${company}\n` +
      `• Contact Email: ${email}\n` +
      `• Preferred Package: ${tier}\n` +
      `• Notes / Programme Interest: ${notes || "Please send us your official sponsorship proposal deck."}\n\n` +
      `Best regards,\n${company}`
    );

    feedback.textContent = "Opening your email client with the sponsorship inquiry...";
    window.location.href = `mailto:${clubEmail}?subject=${subject}&body=${body}`;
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
