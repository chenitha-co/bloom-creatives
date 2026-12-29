const menuButton = document.querySelector(".menu, .lt-menu");
const navLinks = document.querySelector(".navlinks, .lt-nav");

function closeMenu() {
  if (!menuButton || !navLinks) return;
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

// Discourage casual saving and dragging of portfolio images.
document.addEventListener("contextmenu", (event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
}, true);
document.addEventListener("dragstart", (event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
}, true);
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && (key === "s" || key === "u")) {
    event.preventDefault();
  }
}, true);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// BLOOM client feedback — submissions are saved as pending until approved.
const feedbackForm = document.getElementById("feedback-form");
if (feedbackForm && window.supabase) {
  const feedbackClient = window.supabase.createClient(
    "https://qenobhmetbarxepggocx.supabase.co",
    "sb_publishable_U3jXC6vggzC_bqHJxmAoEA_riJcQh29"
  );
  const ratingInput = document.getElementById("feedback-rating");
  const ratingHint = document.getElementById("rating-hint");
  const ratingButtons = [...feedbackForm.querySelectorAll(".rating-star")];
  const feedbackStatus = document.getElementById("feedback-status");
  const submitButton = feedbackForm.querySelector(".feedback-submit");
  const feedbackList = document.getElementById("feedback-list");

  function setFeedbackRating(value) {
    ratingInput.value = value || "";
    ratingButtons.forEach((button) => {
      const selected = Number(button.dataset.rating) <= value;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-checked", String(Number(button.dataset.rating) === value));
    });
    ratingHint.textContent = value ? value + (value === 1 ? " star" : " stars") : "Select a rating";
  }
  ratingButtons.forEach((button) => button.addEventListener("click", () => setFeedbackRating(Number(button.dataset.rating))));

  async function loadApprovedFeedback() {
    try {
      const { data, error } = await feedbackClient.from("client_feedback")
        .select("name, rating, feedback, created_at").eq("approved", true)
        .order("created_at", { ascending: false }).limit(6);
      if (error) throw error;
      const sampleFeedback = [
        {
          name: "Sample client",
          rating: 5,
          feedback: "I had a rough idea of what I wanted, but wasn't sure how to explain it. The final design came together really nicely and felt much more like my brand than I expected.",
          created_at: "2026-12-01",
          isSample: true
        },
        {
          name: "Sample client",
          rating: 5,
          feedback: "The communication was easy from start to finish. I could share a few references, talk through what I liked and see those little details come through in the design.",
          created_at: "2026-11-18",
          isSample: true
        },
        {
          name: "Sample client",
          rating: 4,
          feedback: "Really liked the overall look and the attention given to the small details. The design feels clean, stands out, and was delivered in a way that was easy to use.",
          created_at: "2026-10-29",
          isSample: true
        }
      ];
      const feedbackToShow = data && data.length ? data : sampleFeedback;
      feedbackList.replaceChildren(...feedbackToShow.map((item) => {
        const card = document.createElement("article");
        card.className = "feedback-item";
        if (item.isSample) card.classList.add("feedback-item-sample");
        const stars = document.createElement("div");
        stars.className = "feedback-item-stars";
        const rating = Math.min(5, Math.max(0, Number(item.rating) || 0));
        stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
        const message = document.createElement("p");
        message.textContent = item.feedback;
        const name = document.createElement("strong");
        name.textContent = item.name;
        const date = document.createElement("time");
        date.dateTime = item.created_at;
        date.textContent = item.isSample ? "Illustrative example" : new Date(item.created_at).toLocaleDateString(undefined, {year:"numeric",month:"short"});
        card.append(stars, message, name, date);
        return card;
      }));
    } catch (error) {
      console.error("BLOOM feedback loading:", error);
      feedbackList.innerHTML = '<p class="feedback-empty">Client feedback could not be loaded right now. Please refresh the page.</p>';
    }
  }

  feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(feedbackForm);
    const rating = Number(ratingInput.value);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("feedback") || "").trim();
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      feedbackStatus.textContent = "Please choose a star rating first.";
      return;
    }
    if (name.length < 2 || message.length < 10) {
      feedbackStatus.textContent = "Please enter your name and at least 10 characters of feedback.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "SUBMITTING...";
    feedbackStatus.textContent = "Sending your feedback securely...";
    try {
      const { error } = await feedbackClient.from("client_feedback")
        .insert({name,email,rating,feedback:message,approved:false});
      if (error) throw error;
      feedbackForm.reset();
      setFeedbackRating(0);
      feedbackStatus.textContent = "Thank you! Your feedback was received and is awaiting review.";
    } catch (error) {
      console.error("BLOOM feedback submission:", error);
      feedbackStatus.textContent = "Sorry, your feedback could not be sent. Please try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'SUBMIT FEEDBACK <span>↗</span>';
    }
  });
  loadApprovedFeedback();
} else if (feedbackForm) {
  document.getElementById("feedback-status").textContent = "Feedback form is temporarily unavailable. Please email us instead.";
}


/* Smoothly tuck the floating Contact action away while the page CTA is in view. */
(() => {
  const contactAction = document.querySelector(".mobile-contact-button");
  const pageCta = document.querySelector(".cta-band");
  if (!contactAction || !pageCta || !("IntersectionObserver" in window)) return;

  const ctaObserver = new IntersectionObserver(([entry]) => {
    contactAction.classList.toggle("is-cta-visible", entry.isIntersecting);
    contactAction.setAttribute("aria-hidden", String(entry.isIntersecting));
    contactAction.tabIndex = entry.isIntersecting ? -1 : 0;
  }, {
    threshold: 0,
    rootMargin: "-12% 0px -18% 0px"
  });

  ctaObserver.observe(pageCta);
})();
