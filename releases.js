// Release info for the App Store and "Join the TestFlight Beta" buttons on each
// app's home page and the matching pills on the site's home page. Each button
// shows its version and date on a second line.
// Update this one file when you ship; leave a value as null to hide it.
//
//   link     App Store page (https://apps.apple.com/app/id…) or TestFlight
//            public link (https://testflight.apple.com/join/…)
//   version  Version number shown to people, e.g. "1.2"
//   build    TestFlight build number, e.g. "14"
//   date     When that build went out, as "YYYY-MM-DD"

window.RELEASES = {
  "nestling": {
    appStore:   { link: "https://apps.apple.com/us/app/nestling-baby-tracker/id6821444890", version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/XyQPqrRD", version: "1.5", build: "2", date: "2026-12-03" }
  },
  "daybook": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/DrC7afmF", version: "1.0", build: "2", date: "2026-12-06" }
  },
  "pantrypal": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/ASTVEzBK", version: "1.0", build: "1", date: "2026-12-06" }
  },
  "privacy-agent": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/7xXRbDZ9", version: "1.0", build: "2", date: "2026-12-06" }
  },
  "restaurant-roulette": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/wZrUJr52", version: "1.0", build: "1", date: "2026-12-06" }
  },
  "floor-plan": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: null, version: null, build: null, date: null }
  },
  "claude-notes": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: null, version: null, build: null, date: null }
  }
};

// Fills in the page. Nothing below needs editing for a new release.
(function () {
  function formatDate(iso) {
    if (!iso) return null;
    var d = new Date(iso + "T00:00:00Z");
    if (isNaN(d)) return null;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  }

  // Fills a button or pill with its label and, when known, a smaller second line
  // such as "Version 1.2 (14) · Dec 4, 2026".
  function fill(el, label, version, build, date) {
    el.textContent = "";
    var main = document.createElement("span");
    main.className = "btn-label";
    main.textContent = label;
    el.appendChild(main);
    var parts = [];
    if (version) parts.push("Version " + version + (build ? " (" + build + ")" : ""));
    var when = formatDate(date);
    if (when) parts.push(when);
    if (parts.length) {
      var sub = document.createElement("span");
      sub.className = "btn-sub";
      sub.textContent = parts.join(" · ");
      el.appendChild(sub);
    }
  }

  // An app's home page: the App Store and TestFlight buttons in the hero.
  function renderPage(box) {
    var info = window.RELEASES[box.getAttribute("data-release")];
    if (!info) return;
    var store = info.appStore || {};
    var beta = info.testFlight || {};

    var storeButton = box.querySelector("[data-app-store]");
    if (storeButton && store.link) {
      storeButton.href = store.link;
      fill(storeButton, "Download on the App Store", store.version, null, store.date);
    }
    var betaButton = box.querySelector("[data-testflight]");
    if (betaButton && beta.link) {
      betaButton.href = beta.link;
      fill(betaButton, "Join the TestFlight Beta", beta.version, beta.build, beta.date);
      betaButton.hidden = false;
    }
  }

  function addPill(box, kind, label, link, version, build, date) {
    var pill = document.createElement(link ? "a" : "span");
    pill.className = "pill pill-" + kind;
    if (link) pill.href = link;
    fill(pill, label, version, build, date);
    box.appendChild(pill);
  }

  // The site's home page: App Store and TestFlight pills on each app's card.
  function renderCard(box) {
    var info = window.RELEASES[box.getAttribute("data-release-card")];
    if (!info) return;
    var store = info.appStore || {};
    var beta = info.testFlight || {};
    addPill(box, "store", store.link ? "App Store" : "App Store · Coming soon", store.link,
            store.version, null, store.date);
    if (beta.link) {
      addPill(box, "beta", "Join TestFlight Beta", beta.link, beta.version, beta.build, beta.date);
    }
  }

  function render() {
    var box = document.querySelector("[data-release]");
    if (box) renderPage(box);
    Array.prototype.forEach.call(document.querySelectorAll("[data-release-card]"), renderCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
