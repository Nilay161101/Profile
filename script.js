(function () {
  "use strict";

  document.documentElement.classList.add("js-enhanced");

  const PROJECT_DATA = {
    medipulse: {
      period: "June 2026 – October 2026",
      title: "MediPulse AI – Clinical Triage & Drug Interaction Assistant",
      overview:
        "A client-side Clinical Decision Support System (CDSS) designed to assist with symptom triage, emergency detection, vital signs monitoring, and multi-drug conflict checking directly in the browser.",
      highlights: [
        "Built an AI-assisted symptom checker paired with an interactive body map and real-time vital signs monitoring.",
        "Implemented a rule-based NLP engine to extract user intent from reported symptoms and flag critical emergencies such as heart attacks, strokes, and severe allergic reactions.",
        "Designed a graph-based drug interaction checker to detect potential drug conflicts, unsafe dosage combinations, and increased bleeding risks across concurrent medications.",
        "Integrated voice input and text-to-speech playback using the Web Speech API, plus doctor-ready medical summary generation."
      ],
      tags: ["CDSS", "Rule-Based NLP", "Graph Algorithms", "Web Speech API", "Interactive Body Map"],
      github: "https://github.com/Nilay161101/Medical-Chatbot"
    },
    apexexpense: {
      period: "June 2026 – October 2026",
      title: "ApexExpense – Personal Finance & Expense Tracker",
      overview:
        "A responsive personal finance analytics application that processes transaction data on the client side, surfaces spending anomalies, and visualizes trends interactively.",
      highlights: [
        "Implemented trend analysis, anomaly detection, and heuristic-based scoring to identify spending patterns and unusual financial activity.",
        "Created and preprocessed synthetic transaction datasets with support for CSV and JSON ingestion and LocalStorage persistence.",
        "Built interactive Chart.js visualizations powered by JavaScript event handling, DOM manipulation, and responsive CSS layouts for mobile, tablet, and desktop screens."
      ],
      tags: ["Chart.js", "Anomaly Detection", "Heuristic Scoring", "CSV / JSON", "LocalStorage", "Responsive UI"],
      github: "https://github.com/Nilay161101/expense-tracker-application"
    }
  };

  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }
      showToast(next === "light" ? "Switched to Light theme" : "Switched to Dark theme");
    });
  }

  // Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) {
        setMenuOpen(false);
      }
    });
  }

  // Print / Save as PDF button
  const printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Project Detail Modal (<dialog>)
  const dialog = document.getElementById("project-dialog");
  const dialogPeriod = document.getElementById("dialog-period");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogOverview = document.getElementById("dialog-overview");
  const dialogHighlights = document.getElementById("dialog-highlights");
  const dialogTags = document.getElementById("dialog-tags");
  const dialogGithub = document.getElementById("dialog-github");
  const dialogClose = document.getElementById("dialog-close");
  const dialogDismiss = document.getElementById("dialog-dismiss");

  function openProjectModal(key) {
    const project = PROJECT_DATA[key];
    if (!project || !dialog) return;

    dialogPeriod.textContent = project.period;
    dialogTitle.textContent = project.title;
    dialogOverview.textContent = project.overview;
    dialogGithub.href = project.github;

    dialogHighlights.replaceChildren();
    project.highlights.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      dialogHighlights.appendChild(li);
    });

    dialogTags.replaceChildren();
    project.tags.forEach(function (tag) {
      const li = document.createElement("li");
      li.textContent = tag;
      dialogTags.appendChild(li);
    });

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      window.open(project.github, "_blank", "noopener,noreferrer");
    }
  }

  document.querySelectorAll(".project-detail-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (dialog) {
    [dialogClose, dialogDismiss].forEach(function (el) {
      if (el) {
        el.addEventListener("click", function () {
          dialog.close();
        });
      }
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  // Copy to Clipboard Buttons
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", async function () {
      const value = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-label") || "Text";
      try {
        await navigator.clipboard.writeText(value);
        showToast(label + " copied to clipboard");
      } catch (e) {
        showToast("Copy failed — please select and copy manually");
      }
    });
  });

  // Contact Form (Static mailto composer)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = (document.getElementById("sender-name")?.value || "").trim();
      const subject = (document.getElementById("sender-subject")?.value || "").trim();
      const message = (document.getElementById("sender-message")?.value || "").trim();

      const body = "Hi Nilay,\n\n" + message + "\n\nBest regards,\n" + name;
      const mailtoUrl =
        "mailto:shrivastavanilay4@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = mailtoUrl;
      showToast("Opening your email app...");
    });
  }

  // Scroll Reveal via IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Scroll-Spy for Desktop Nav
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav a"));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  // Toast Notification
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2600);
  }

  // Keep footer year current
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
