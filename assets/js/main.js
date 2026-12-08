/**
 * Wasal Travel Agency — Interactive Site Controller
 * Handles navigation drawer, scroll reveal, destination details modal,
 * FAQ accordion, query pre-filling, and honest inquiry dispatch.
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const DESTINATIONS = {
    serbia: {
      name: "Serbia",
      region: "Southeast Europe",
      image: "assets/images/dest-serbia.jpg",
      imageAlt: "Kalemegdan Fortress and river confluence in Belgrade, Serbia at sunset",
      flagSvg:
        '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="13.33" fill="#C6363C"/><rect y="13.33" width="60" height="13.33" fill="#0C4076"/><rect y="26.66" width="60" height="13.34" fill="#FFFFFF"/><rect x="14" y="12" width="10" height="14" rx="4" fill="#C6363C" stroke="#E4C98C" stroke-width="1.2"/></svg>',
      tags: ["Tourist Consultation", "Business Travel", "Documentation Support"],
      summary:
        "We offer tourist, business, and travel consultation, visa application assistance, accommodation guidance, and travel documentation support for travelers planning visits to Serbia.",
      services: [
        "Tourist and business travel consultation tailored to your itinerary and purpose of visit.",
        "Visa application assistance and guidance on required supporting documents.",
        "Hotel and accommodation guidance along with international flight routing.",
        "Pre-departure travel documentation review and checklist verification."
      ],
      notice:
        "Eligibility, visa categories, and processing outcomes depend on your nationality, passport type, and the requirements set by Serbian immigration authorities."
    },
    belarus: {
      name: "Belarus",
      region: "Eastern Europe",
      image: "assets/images/dest-belarus.jpg",
      imageAlt: "Neoclassical boulevard in Minsk, Belarus illuminated at twilight",
      flagSvg:
        '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="26.67" fill="#C8313E"/><rect y="26.67" width="60" height="13.33" fill="#4AA657"/><rect width="8" height="40" fill="#FFFFFF"/><path d="M1 4L7 10L1 16L7 22L1 28L7 34" stroke="#C8313E" stroke-width="1.6" fill="none"/></svg>',
      tags: ["Study Abroad", "Tourist Consultation", "Business Travel"],
      summary:
        "We offer tourist, student, and business travel consultancy for Belarus, including international university admission guidance and structured application preparation.",
      services: [
        "International university admission guidance for prospective undergraduate and postgraduate applicants.",
        "Student, tourist, and business travel consultancy based on your travel purpose.",
        "Assistance organizing academic transcripts, invitations, and travel documentation.",
        "Flight arrangement support and accommodation guidance prior to departure."
      ],
      notice:
        "Admission availability, invitation procedures, and visa approvals depend on individual eligibility, nationality, and the relevant educational institutions and immigration authorities."
    },
    romania: {
      name: "Romania",
      region: "Central & Southeastern Europe",
      image: "assets/images/dest-romania.jpg",
      imageAlt: "Historic square and Carpathian mountain foothills in Brasov, Romania at sunset",
      flagSvg:
        '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="20" height="40" fill="#002B7F"/><rect x="20" width="20" height="40" fill="#FCD116"/><rect x="40" width="20" height="40" fill="#CE1126"/></svg>',
      tags: ["Student Consultation", "University Applications", "Tourist Visa Guidance"],
      summary:
        "We offer student and tourist visa consultation, university application support, and international travel guidance for applicants considering Romania.",
      services: [
        "Guidance on Romanian university programs, entry criteria, and academic application timelines.",
        "Student and tourist visa consultation with clear documentation checklists.",
        "Assistance preparing application packets, appointment steps, and travel itineraries.",
        "Accommodation and international flight planning guidance."
      ],
      notice:
        "All university admissions and visa decisions are determined strictly by the respective institutions and Romanian immigration authorities based on applicant nationality and eligibility."
    },
    "south-korea": {
      name: "South Korea",
      region: "East Asia",
      image: "assets/images/dest-south-korea.jpg",
      imageAlt: "Seoul skyline and Namsan Tower overlooking historic rooftops at dusk",
      flagSvg:
        '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="8.5" fill="#CD2E3A"/><path d="M21.5 20A8.5 8.5 0 0 0 38.5 20A4.25 4.25 0 0 1 30 20A4.25 4.25 0 0 0 21.5 20Z" fill="#0047A0"/><g stroke="#111111" stroke-width="1.6"><line x1="12" y1="11" x2="17" y2="7"/><line x1="13.8" y1="13.2" x2="18.8" y2="9.2"/><line x1="43" y1="7" x2="48" y2="11"/><line x1="12" y1="29" x2="17" y2="33"/><line x1="43" y1="33" x2="48" y2="29"/></g></svg>',
      tags: ["Study Abroad", "Scholarships", "Student Applications"],
      summary:
        "We offer study abroad guidance, scholarship opportunity exploration, and international student application assistance for South Korea.",
      services: [
        "Guidance on Korean universities, language pathways, and degree program options.",
        "Information on eligible scholarship opportunities and academic admission criteria.",
        "Structured support with academic application documents and student visa preparation.",
        "Personalized study abroad consultation from initial country selection through pre-departure."
      ],
      notice:
        "Scholarship awards, university admissions, and student visa approvals depend on academic merit, nationality requirements, and official South Korean authorities."
    },
    "united-kingdom": {
      name: "United Kingdom",
      region: "Western Europe",
      image: "assets/images/dest-uk.jpg",
      imageAlt: "Tower Bridge over the River Thames in London, United Kingdom at twilight",
      flagSvg:
        '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" stroke-width="6.5"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#FFFFFF" stroke-width="10"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="6"/></svg>',
      tags: ["Tourist Visa Assistance", "Hargeisa Resident Support", "Documentation Guidance"],
      summary:
        "We offer UK tourist visa application assistance, including dedicated guidance for Ethiopian passport holders residing in Hargeisa, alongside travel documentation support.",
      services: [
        "UK standard visitor / tourist visa application assistance and form review.",
        "Dedicated consultation for Ethiopian passport holders residing in Hargeisa.",
        "Clear checklists for financial, residency, and supporting travel documents.",
        "Flight itinerary and accommodation guidance aligned with your travel plans."
      ],
      notice:
        "Service eligibility and visa requirements depend strictly on your passport nationality, residency status, and UK Visas and Immigration (UKVI) rules. Visas are never guaranteed."
    },
    turkey: {
      name: "Turkey",
      region: "Eurasia",
      image: "assets/images/dest-turkey.jpg",
      imageAlt: "Sunset over the Bosphorus Strait and historic Istanbul skyline in Turkey",
      flagSvg:
        '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#E30A17"/><circle cx="25" cy="20" r="8.5" fill="#FFFFFF"/><circle cx="27.5" cy="20" r="6.8" fill="#E30A17"/><polygon points="37,20 40.5,21.2 39.2,17.8 41.5,15.3 38,15.5 36.6,12.2 35.4,15.5 31.9,15.6 34.4,17.9 33.4,21.3" fill="#FFFFFF"/></svg>',
      tags: ["University Admissions", "Student Visa Guidance", "Education Opportunities"],
      summary:
        "We offer university admission consultancy, student visa guidance, and international education opportunities across Turkey.",
      services: [
        "Consultancy for Turkish public and private university admissions across multiple disciplines.",
        "Student visa application guidance and required document preparation.",
        "Country and program selection tailored to your academic goals and budget.",
        "Flight arrangements and accommodation guidance for incoming students."
      ],
      notice:
        "Admission offers, tuition structures, and student visa decisions are governed solely by Turkish universities and immigration authorities and vary by nationality."
    }
  };

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const mobileToggle = document.querySelector("[data-mobile-toggle]");
  const mobileDrawer = document.querySelector("[data-mobile-drawer]");

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setDrawerOpen(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", function () {
      const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        mobileToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
  ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     Destination Details Modal (Homepage & Destinations Page)
  ------------------------------------------------------------------------ */
  const modalBackdrop = document.querySelector("[data-destination-modal]");
  const modalImg = modalBackdrop ? modalBackdrop.querySelector("[data-modal-img]") : null;
  const modalFlag = modalBackdrop ? modalBackdrop.querySelector("[data-modal-flag]") : null;
  const modalTitle = modalBackdrop ? modalBackdrop.querySelector("[data-modal-title]") : null;
  const modalSummary = modalBackdrop ? modalBackdrop.querySelector("[data-modal-summary]") : null;
  const modalList = modalBackdrop ? modalBackdrop.querySelector("[data-modal-list]") : null;
  const modalNotice = modalBackdrop ? modalBackdrop.querySelector("[data-modal-notice]") : null;
  const modalCta = modalBackdrop ? modalBackdrop.querySelector("[data-modal-cta]") : null;
  const modalCloseBtn = modalBackdrop ? modalBackdrop.querySelector("[data-modal-close]") : null;
  let lastFocusedTrigger = null;

  function openDestinationModal(key, triggerEl) {
    const data = DESTINATIONS[key];
    if (!modalBackdrop || !data) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    if (modalImg) {
      modalImg.src = data.image;
      modalImg.alt = data.imageAlt;
    }
    if (modalFlag) modalFlag.innerHTML = data.flagSvg;
    if (modalTitle) modalTitle.textContent = data.name;
    if (modalSummary) modalSummary.textContent = data.summary;
    if (modalNotice) modalNotice.textContent = data.notice;

    if (modalList) {
      modalList.innerHTML = data.services
        .map(function (item) {
          return (
            '<li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg><span>' +
            item +
            "</span></li>"
          );
        })
        .join("");
    }

    if (modalCta) {
      modalCta.href = "contact.html?destination=" + encodeURIComponent(data.name) + "#inquiry-form";
      modalCta.textContent = "Inquire About " + data.name;
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeDestinationModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-destination]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-open-destination");
      openDestinationModal(key, btn);
    });
  });

  if (modalBackdrop) {
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeDestinationModal);
    }
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) {
        closeDestinationModal();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modalBackdrop.hidden) {
        closeDestinationModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Inline Expandable Destination Details (destinations.html)
  ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-expand-destination]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("aria-controls");
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      btn.textContent = expanded ? "View Full Details" : "Hide Details";
    });
  });

  // Auto-expand destination card if arriving with a hash like #serbia
  if (window.location.hash) {
    const hashId = window.location.hash.slice(1);
    const card = document.getElementById(hashId);
    if (card) {
      const expandBtn = card.querySelector("[data-expand-destination]");
      const panel = card.querySelector(".destination-detail-panel");
      if (expandBtn && panel && panel.hidden) {
        expandBtn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
        expandBtn.textContent = "Hide Details";
      }
    }
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
  ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-faq-trigger]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const item = trigger.closest(".faq-item");
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!item || !panel) return;

      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isOpen));
      item.classList.toggle("is-open", !isOpen);
      panel.hidden = isOpen;
    });
  });

  /* ------------------------------------------------------------------------
     Hero Quick-Planner Bar -> Pre-filled Contact Inquiry
  ------------------------------------------------------------------------ */
  const heroQuickForm = document.querySelector("[data-hero-quick-form]");
  if (heroQuickForm) {
    heroQuickForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const dest = heroQuickForm.querySelector('[name="destination"]');
      const service = heroQuickForm.querySelector('[name="service"]');
      const params = new URLSearchParams();
      if (dest && dest.value) params.set("destination", dest.value);
      if (service && service.value) params.set("service", service.value);
      const query = params.toString();
      window.location.href = "contact.html" + (query ? "?" + query : "") + "#inquiry-form";
    });
  }

  /* ------------------------------------------------------------------------
     Inquiry Form Validation & Honest Direct Dispatch (WhatsApp / Email)
  ------------------------------------------------------------------------ */
  const inquiryForms = document.querySelectorAll("[data-inquiry-form]");

  function prefillFromQuery(form) {
    const params = new URLSearchParams(window.location.search);
    const dest = params.get("destination");
    const service = params.get("service");
    const destField = form.querySelector('[name="destination"]');
    const serviceField = form.querySelector('[name="service"]');

    if (dest && destField) {
      Array.from(destField.options).forEach(function (opt) {
        if (opt.value.toLowerCase() === dest.toLowerCase()) {
          destField.value = opt.value;
        }
      });
    }
    if (service && serviceField) {
      Array.from(serviceField.options).forEach(function (opt) {
        if (opt.value.toLowerCase() === service.toLowerCase()) {
          serviceField.value = opt.value;
        }
      });
    }
  }

  function setFieldError(field, message) {
    const group = field.closest(".form-group");
    const errorEl = group ? group.querySelector(".field-error") : null;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      field.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateField(field) {
    const name = field.name;
    const value = field.value.trim();

    if (name === "fullName") {
      if (value.length < 2) return "Please enter your full name.";
    } else if (name === "phone") {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 7) return "Please enter a valid phone or WhatsApp number.";
    } else if (name === "email") {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!emailOk) return "Please enter a valid email address.";
    } else if (name === "nationality") {
      if (value.length < 2) return "Please state your passport nationality.";
    } else if (name === "destination") {
      if (!value) return "Please select a destination.";
    } else if (name === "service") {
      if (!value) return "Please select the service you require.";
    } else if (name === "message") {
      if (value.length < 10) return "Please provide brief details about your travel or study inquiry (at least 10 characters).";
    }
    return "";
  }

  inquiryForms.forEach(function (form) {
    prefillFromQuery(form);

    const fields = Array.from(form.querySelectorAll("input, select, textarea"));
    const confirmationBox = form.parentElement.querySelector("[data-dispatch-confirmation]");
    const summaryEl = confirmationBox ? confirmationBox.querySelector("[data-dispatch-summary]") : null;
    const whatsappBtn = confirmationBox ? confirmationBox.querySelector("[data-dispatch-whatsapp]") : null;
    const emailBtn = confirmationBox ? confirmationBox.querySelector("[data-dispatch-email]") : null;
    const copyBtn = confirmationBox ? confirmationBox.querySelector("[data-dispatch-copy]") : null;

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        setFieldError(field, validateField(field));
      });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") {
          setFieldError(field, validateField(field));
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      let firstInvalid = null;
      fields.forEach(function (field) {
        const err = validateField(field);
        setFieldError(field, err);
        if (err && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = {
        fullName: form.querySelector('[name="fullName"]').value.trim(),
        phone: form.querySelector('[name="phone"]').value.trim(),
        email: form.querySelector('[name="email"]').value.trim(),
        nationality: form.querySelector('[name="nationality"]').value.trim(),
        destination: form.querySelector('[name="destination"]').value.trim(),
        service: form.querySelector('[name="service"]').value.trim(),
        message: form.querySelector('[name="message"]').value.trim()
      };

      const formattedText =
        "Hello Wasal Travel Agency,\n\n" +
        "New Consultation Inquiry:\n" +
        "- Full Name: " + data.fullName + "\n" +
        "- Phone / WhatsApp: " + data.phone + "\n" +
        "- Email: " + data.email + "\n" +
        "- Nationality: " + data.nationality + "\n" +
        "- Destination: " + data.destination + "\n" +
        "- Service Required: " + data.service + "\n" +
        "- Details: " + data.message;

      if (confirmationBox && summaryEl) {
        summaryEl.textContent = formattedText;
        if (whatsappBtn) {
          whatsappBtn.href = "https://wa.me/252639235696?text=" + encodeURIComponent(formattedText);
        }
        if (emailBtn) {
          const subject = "Wasal Inquiry: " + data.service + " — " + data.destination + " (" + data.fullName + ")";
          emailBtn.href =
            "mailto:info@wasaltravel.com?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(formattedText);
        }
        if (copyBtn) {
          copyBtn.textContent = "Copy Inquiry Details";
          copyBtn.onclick = function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(formattedText).then(function () {
                copyBtn.textContent = "Copied to Clipboard";
              });
            }
          };
        }
        confirmationBox.hidden = false;
        confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
})();
